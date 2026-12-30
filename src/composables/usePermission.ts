import type { Permission } from '@/constants/permission';
import { useUserStore } from '@/store/userStore';

export const usePermission = () => {
  const userStore = useUserStore();
  const hasPermission = (keys: Permission | Permission[], acceptAll = false) =>
    userStore.hasPermission(keys, acceptAll);
  return { hasPermission };
};
