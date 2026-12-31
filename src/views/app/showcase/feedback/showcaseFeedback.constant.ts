import type { ToastType } from '@/types/toast';

export const FEEDBACK_SAMPLES: { type: ToastType; label: string; message: string }[] = [
  { type: 'success', label: 'Thành công', message: 'Đã lưu thay đổi' },
  { type: 'error', label: 'Lỗi', message: 'Không lưu được, vui lòng thử lại' },
  { type: 'warning', label: 'Cảnh báo', message: 'Phiên đăng nhập sắp hết hạn' },
  { type: 'info', label: 'Thông tin', message: 'Đã có phiên bản mới' },
];

export const RETRY_DELAY_MS = 1000;
