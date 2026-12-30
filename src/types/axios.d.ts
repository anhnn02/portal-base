import 'axios';

declare module 'axios' {
  export interface AxiosRequestConfig {
    /** Hiện thông báo khi thành công: true là câu của backend, chuỗi là câu tự đặt. */
    showSuccess?: boolean | string;
    /** Không hiện thông báo lỗi: true là mọi lỗi, danh sách là chỉ các code hoặc HTTP status đó. */
    skipError?: boolean | number[];
    /** Request đọc dùng chung cho nhiều trang, chuyển trang không bị hủy. */
    keepOnRouteChange?: boolean;
  }
}
