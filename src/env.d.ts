/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_PROXY_TARGET?: string;
  /** 'true': tắt đăng nhập khi chạy dev, xem constants/app.ts */
  readonly VITE_AUTH_DISABLED?: string;
  /** 'true': dùng dữ liệu giả thay cho backend khi chạy dev, xem constants/app.ts */
  readonly VITE_USE_MOCK?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
