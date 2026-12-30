import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import router from '@/router';
import { FILE_TIMEOUT, HTTP_TIMEOUT } from '@/constants/app';
import { API_ERROR_CODE, API_SUCCESS_CODES } from '@/constants/apiErrorCode';
import { HTTP_STATUS } from '@/constants/httpStatus';
import { ROUTE_NAME } from '@/constants/router';
import { HTTP_ERROR_TEXT, TEXT } from '@/constants/text';
import { refreshPermissions } from '@/composables/useAuth';
import { useToast } from '@/composables/useToast';
import { useUserStore } from '@/store/userStore';
import { reportError } from '@/utils/reportError';
import { ApiError } from '@/types/apiError';

interface ApiBody {
  code: number;
  message?: unknown;
  data?: unknown;
}

interface SentRequest {
  config: InternalAxiosRequestConfig;
  controller: AbortController;
  response: Promise<AxiosResponse>;
}

let api: AxiosInstance | null = null;
let writeCount = 0;
const sentRequests = new Map<string, SentRequest>();
const sendRequest = axios.getAdapter(axios.defaults.adapter);

/** Gọi khi chuyển trang. Chỉ hủy request đọc: request ghi có thể đã tới backend, phải báo kết quả. */
export const cancelReadRequests = () => {
  sentRequests.forEach(({ config, controller }) => {
    if (config.method === 'get' && !config.keepOnRouteChange) controller.abort();
  });
};

/** Hai request giống hệt nhau chạy cùng lúc thì chỉ gửi một, cả hai nơi gọi cùng nhận kết quả. */
const sendOnce = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
  const isUpload = config.data instanceof FormData;
  const isFile = isUpload || config.responseType === 'blob';
  if (isFile && config.timeout === HTTP_TIMEOUT) config.timeout = FILE_TIMEOUT;
  if (isUpload || config.signal) return sendRequest(config);

  // writeCount: vừa ghi xong thì phải đọc lại từ backend, không dùng chung request gửi trước đó
  const key = [
    writeCount,
    config.method,
    axios.getUri(config),
    config.responseType,
    config.data,
  ].join(' ');
  let sent = sentRequests.get(key);
  if (!sent) {
    const controller = new AbortController();
    const response = sendRequest({ ...config, signal: controller.signal }).finally(() => {
      sentRequests.delete(key);
      if (config.method !== 'get') writeCount += 1;
    });
    sent = { config, controller, response };
    sentRequests.set(key, sent);
  }

  try {
    return { ...(await sent.response), config };
  } catch (error) {
    if (!(error instanceof AxiosError) || axios.isCancel(error)) throw error;
    const response = error.response && { ...error.response, config };
    throw new AxiosError(error.message, error.code, config, error.request, response);
  }
};

const isApiBody = (body: unknown): body is ApiBody =>
  typeof body === 'object' && body !== null && 'code' in body;

/**
 * Câu báo của backend: có code khác 0, hoặc lỗi 4xx chỉ có message.
 * Máy chủ tự sinh lỗi thì body có trường error, đó là câu kỹ thuật, không cho người dùng thấy.
 */
const getServerMessage = (body: unknown, status = 0): string => {
  if (typeof body !== 'object' || body === null) return '';
  const { code, message, error } = body as Partial<ApiBody> & { error?: unknown };
  const isTrusted =
    code || (code === undefined && !error && status < HTTP_STATUS.INTERNAL_SERVER_ERROR);
  return isTrusted && typeof message === 'string' ? message : '';
};

/** Tải file mà backend báo lỗi thì JSON bị gói trong Blob */
const readBody = async (body: unknown): Promise<unknown> => {
  if (!(body instanceof Blob) || !body.type.includes('json')) return body;
  try {
    return JSON.parse(await body.text());
  } catch {
    return body;
  }
};

const endSession = (message: string) => {
  useToast().error(message, { keepOnRouteChange: true });
  useUserStore().$reset();
  router.replace({ name: ROUTE_NAME.LOGIN });
};

const getClientErrorCode = (error: AxiosError) => {
  if (error.code === AxiosError.ECONNABORTED || error.code === AxiosError.ETIMEDOUT)
    return API_ERROR_CODE.TIMEOUT;
  return error.code === AxiosError.ERR_NETWORK ? API_ERROR_CODE.NETWORK : API_ERROR_CODE.UNKNOWN;
};

/** Nơi duy nhất xử lý và báo lỗi API: HTTP status, code trong body, mất mạng, quá thời gian */
const handleError = (
  config: InternalAxiosRequestConfig,
  body: unknown,
  status?: number,
  clientCode: number = API_ERROR_CODE.UNKNOWN,
) => {
  const { code, data }: Partial<ApiBody> = isApiBody(body) ? body : {};
  const errorCode = code || status || clientCode;
  const fallback = HTTP_ERROR_TEXT[status ?? clientCode] ?? TEXT.ERROR_OCCURRED;
  const content = getServerMessage(body, status) || fallback;
  const authorization = config.headers.Authorization;

  if (status === HTTP_STATUS.UNAUTHORIZED && authorization) {
    // Hiện câu của backend, không có thì câu hết phiên. Request của phiên cũ trả về muộn thì không đăng xuất phiên mới
    const message = getServerMessage(body, status) || TEXT.SESSION_EXPIRED;
    if (authorization === `Bearer ${useUserStore().accessToken}`) endSession(message);
    return new ApiError(errorCode, message, data, status);
  }
  const error = new ApiError(errorCode, content, data, status);
  // Lỗi máy chủ thì ghi về hệ thống để dev biết (5.14). Lỗi 4xx là lỗi nghiệp vụ, không ghi
  if (status && status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) {
    reportError(error, `api: ${config.method?.toUpperCase()} ${config.url}`, { silent: true });
  }
  if (status === HTTP_STATUS.FORBIDDEN) refreshPermissions(config);

  const { skipError = false } = config;
  const isSkipped = Array.isArray(skipError) ? skipError.some((item) => error.is(item)) : skipError;
  if (!isSkipped) useToast().error(error.message, { keepOnRouteChange: true });
  return error;
};

const setupInterceptors = (instance: AxiosInstance) => {
  instance.interceptors.request.use((config) => {
    const { accessToken } = useUserStore();
    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
  });

  instance.interceptors.response.use(
    async (response) => {
      const { config } = response;
      const body = await readBody(response.data);
      // Cổng mạng trả trang HTML kèm HTTP 200, hoặc JSON bị cụt
      const isUnreadable = !config.responseType && typeof body === 'string' && body !== '';
      if (isUnreadable || (isApiBody(body) && !API_SUCCESS_CODES.includes(body.code))) {
        throw handleError(config, body);
      }

      if (config.showSuccess) {
        const message = isApiBody(body) && typeof body.message === 'string' ? body.message : '';
        const content = typeof config.showSuccess === 'string' ? config.showSuccess : message;
        useToast().success(content || TEXT.SUCCESS, { keepOnRouteChange: true });
      }
      if (isApiBody(body)) response.data = body.data;
      return response;
    },
    async (error: AxiosError) => {
      if (axios.isCancel(error) || !error.config) throw error;
      const { config, response } = error;
      throw handleError(
        config,
        await readBody(response?.data),
        response?.status,
        getClientErrorCode(error),
      );
    },
  );
};

export const createApi = (config?: AxiosRequestConfig) => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: HTTP_TIMEOUT,
    adapter: sendOnce,
    ...config,
  });
  setupInterceptors(instance);
  return instance;
};

export const useApi = () => {
  api ??= createApi();
  return api;
};
