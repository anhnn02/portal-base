import type { Permission } from '@/constants/permission';
import { useUserStore } from '@/store/userStore';

/**
 * Kiểm tra quyền của người đang đăng nhập, dùng ở nơi không phải component (router, service).
 * @param keys Một quyền hoặc nhiều quyền
 * @param acceptAll true: phải có đủ tất cả, false: có một trong các quyền là đủ
 */
export const checkPermissions = (keys: Permission | Permission[], acceptAll = false): boolean =>
  useUserStore().hasPermission(keys, acceptAll);
