import type { OrderStatus } from './dashboardMock';

export const ORDER_STATUS: Record<OrderStatus, { label: string; color: string }> = {
  pending: { label: 'Chờ xử lý', color: 'warning' },
  shipping: { label: 'Đang giao', color: 'processing' },
  completed: { label: 'Hoàn thành', color: 'success' },
  cancelled: { label: 'Đã hủy', color: 'error' },
};
