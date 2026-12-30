import axios from 'axios';
import { getCurrentScope, onScopeDispose, ref, shallowRef } from 'vue';
import { API_ERROR_CODE } from '@/constants/apiErrorCode';
import { TEXT } from '@/constants/text';
import { useToast } from '@/composables/useToast';
import { ApiError } from '@/types/apiError';

export type AsyncResult<T> =
  { success: true; data: T; error: null } | { success: false; data: null; error: ApiError | null };

const CANCELED = { success: false, data: null, error: null } as const;

/** Lỗi API đã được useApi báo. Lỗi khác là lỗi code phía giao diện. */
const toApiError = (err: unknown) => {
  if (err instanceof ApiError) return err;
  console.error(err);
  useToast().error(TEXT.ERROR_OCCURRED, { keepOnRouteChange: true });
  return new ApiError(API_ERROR_CODE.UNKNOWN, TEXT.ERROR_OCCURRED);
};

/** Giữ loading, error, data của một hàm gọi API. */
export const useAsync = <T, Args extends unknown[]>(asyncFn: (...args: Args) => Promise<T>) => {
  const loading = ref(false);
  const error = shallowRef<ApiError | null>(null);
  const data = shallowRef<T | null>(null);
  let latestCallId = 0;
  let isDisposed = false;

  // Rời màn hình rồi thì không chạy tiếp bước sau, ví dụ không tự kéo người dùng về danh sách
  if (getCurrentScope()) {
    onScopeDispose(() => {
      isDisposed = true;
    });
  }

  /** Kết quả trả về là của chính lần gọi này. loading, error, data chỉ theo lần gọi mới nhất. */
  const run = async (...args: Args): Promise<AsyncResult<T>> => {
    const callId = ++latestCallId;
    const isLatest = () => callId === latestCallId;
    loading.value = true;
    error.value = null;
    try {
      const result = await asyncFn(...args);
      if (isDisposed) return CANCELED;
      if (isLatest()) data.value = result;
      return { success: true, data: result, error: null };
    } catch (err) {
      if (axios.isCancel(err)) return CANCELED;
      const apiError = toApiError(err);
      if (isDisposed) return CANCELED;
      if (isLatest()) {
        error.value = apiError;
        data.value = null;
      }
      return { success: false, data: null, error: apiError };
    } finally {
      if (isLatest()) loading.value = false;
    }
  };

  return { loading, error, data, run };
};
