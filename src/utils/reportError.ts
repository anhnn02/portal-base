import type { App } from 'vue';

type ErrorNotifier = (errorCode: string) => void;

let notify: ErrorNotifier | null = null;
/** Một lỗi có thể đi qua nhiều nơi bắt, chỉ báo lần đầu */
const reportedErrors = new WeakSet<object>();

/** Component nằm trong AApp đăng ký cách hiện toast, vì toast cần theme của antd */
export const setErrorNotifier = (notifier: ErrorNotifier) => {
  notify = notifier;
};

const createErrorCode = () => `ERR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

/** Mọi lỗi không lường trước của app đều đi qua đây (mục 5.14) */
export const reportError = (error: unknown, source: string) => {
  if (typeof error === 'object' && error !== null) {
    if (reportedErrors.has(error)) return;
    reportedErrors.add(error);
  }
  const errorCode = createErrorCode();
  console.error(`[${errorCode}] ${source}`, error);
  // Chờ chốt 5.14d: gửi mã lỗi, câu lỗi, stack, trang, người dùng, phiên bản app về nơi nhận lỗi
  notify?.(errorCode);
};

/** Bắt lỗi ở 3 nơi: trong Vue, lỗi thường ngoài Vue, Promise lỗi ngoài Vue */
export const setupErrorReporting = (app: App) => {
  app.config.errorHandler = (error, _instance, info) => reportError(error, `vue: ${info}`);
  window.addEventListener('error', (event) =>
    reportError(event.error ?? event.message, 'window error'),
  );
  window.addEventListener('unhandledrejection', (event) =>
    reportError(event.reason, 'unhandledrejection'),
  );
};
