import type { App } from 'vue';
import { useToast } from '@/composables/useToast';
import { TEXT } from '@/constants/text';

interface ReportOptions {
  /** Đã báo cho người dùng ở nơi khác (ví dụ lỗi API), chỉ ghi về hệ thống */
  silent?: boolean;
}

/** Một lỗi có thể đi qua nhiều nơi bắt, chỉ báo lần đầu */
const reportedErrors = new WeakSet<object>();

const createErrorCode = () => `ERR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

/** Mọi lỗi không lường trước của app đều đi qua đây (mục 5.14) */
export const reportError = (
  error: unknown,
  source: string,
  { silent = false }: ReportOptions = {},
) => {
  if (typeof error === 'object' && error !== null) {
    if (reportedErrors.has(error)) return;
    reportedErrors.add(error);
  }
  const errorCode = createErrorCode();
  console.error(`[${errorCode}] ${source}`, error);
  // 5.14d: gửi mã lỗi, câu lỗi, stack, trang, người dùng, phiên bản app về API backend hoặc GlitchTip
  if (!silent) useToast().error(`${TEXT.UNEXPECTED_ERROR} Mã lỗi: ${errorCode}`);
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
