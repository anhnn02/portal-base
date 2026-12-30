import { API_ERROR_CODE } from '@/constants/apiErrorCode';
import { HTTP_STATUS } from '@/constants/httpStatus';

export const TEXT = {
  SUCCESS: 'Thao tác thành công',
  ERROR_OCCURRED: 'Đã có lỗi xảy ra',
  FORBIDDEN: 'Bạn không có quyền thực hiện thao tác này',
  SESSION_EXPIRED: 'Phiên đăng nhập đã hết hạn',
  UNEXPECTED_ERROR: 'Có lỗi xảy ra, vui lòng thử lại.',
} as const;

const SERVER_BUSY = 'Máy chủ đang bận, vui lòng thử lại sau';

/** Câu báo khi backend không kèm câu nào. Khóa là HTTP status hoặc mã lỗi phía trình duyệt. */
export const HTTP_ERROR_TEXT: Record<number, string> = {
  [HTTP_STATUS.FORBIDDEN]: TEXT.FORBIDDEN,
  [HTTP_STATUS.NOT_FOUND]: 'Không tìm thấy dữ liệu',
  [HTTP_STATUS.PAYLOAD_TOO_LARGE]: 'File quá lớn',
  [HTTP_STATUS.TOO_MANY_REQUESTS]: 'Bạn thao tác quá nhanh, vui lòng thử lại sau',
  [HTTP_STATUS.BAD_GATEWAY]: SERVER_BUSY,
  [HTTP_STATUS.SERVICE_UNAVAILABLE]: SERVER_BUSY,
  [HTTP_STATUS.GATEWAY_TIMEOUT]: SERVER_BUSY,
  [API_ERROR_CODE.NETWORK]: 'Không kết nối được máy chủ, vui lòng kiểm tra mạng',
  [API_ERROR_CODE.TIMEOUT]:
    'Máy chủ phản hồi quá lâu. Vui lòng kiểm tra lại dữ liệu trước khi thử lại',
};
