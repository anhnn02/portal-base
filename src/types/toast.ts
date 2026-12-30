export type ToastType = 'success' | 'warning' | 'info' | 'error';

export interface ToastCustomOptions {
  /** Số giây hiện, mặc định TOAST_DURATION */
  duration?: number;
  key?: string;
  /** Giữ lại toast qua lần chuyển route tiếp theo */
  keepOnRouteChange?: boolean;
}
