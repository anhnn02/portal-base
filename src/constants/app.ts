/** Tên app, hiện ở tiêu đề tab: "Sản phẩm | Base Portal" */
export const APP_NAME = 'Base Portal';

/** Pagination mặc định. */
export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_PAGE_SIZES = [10, 20, 50, 100] as const;

/** Định dạng ngày theo cú pháp dayjs */
export const DATE_FORMAT = 'DD/MM/YYYY';
export const DATETIME_FORMAT = 'DD/MM/YYYY HH:mm:ss';
export const TIME_FORMAT = 'HH:mm:ss';

/** Toast configurations. */
export const TOAST_DURATION = 3;

/** HTTP timeout (ms). */
export const HTTP_TIMEOUT = 30_000;

/** Gửi file, xuất file chờ lâu hơn (ms). */
export const FILE_TIMEOUT = 120_000;

/** Debounce/throttle defaults (ms). */
export const DEBOUNCE_DELAY = 300;
export const THROTTLE_DELAY = 500;

/** Sidebar breakpoints (px). */
export const SIDEBAR_COLLAPSED_BREAKPOINT = 1024;

/**
 * Tắt đăng nhập để xem giao diện khi chưa có backend: bỏ qua kiểm tra đăng nhập và coi như có mọi quyền.
 * Chỉ có tác dụng khi chạy dev (npm run dev), bản build luôn bắt đăng nhập.
 */
export const IS_AUTH_DISABLED =
  import.meta.env.DEV && import.meta.env.VITE_AUTH_DISABLED === 'true';

/** Dùng dữ liệu giả trong `services/mocks` thay cho backend. Chỉ có tác dụng khi chạy dev. */
export const IS_MOCK = import.meta.env.DEV && import.meta.env.VITE_USE_MOCK === 'true';
