import { createRouter, createWebHistory } from 'vue-router';
import { cancelReadRequests } from '@/composables/useApi';
import { useAuth } from '@/composables/useAuth';
import { usePermission } from '@/composables/usePermission';
import { useToast } from '@/composables/useToast';
import { APP_NAME, IS_AUTH_DISABLED } from '@/constants/app';
import { ROUTE_NAME } from '@/constants/router';
import { adminRoutes } from '@/router/admin';
import { authRoutes } from '@/router/auth';
import { useUserStore } from '@/store/userStore';

const router = createRouter({ history: createWebHistory(), routes: [adminRoutes, authRoutes] });

let permissionLoaded = false;

router.beforeEach(async (to, from) => {
  if (to.path !== from.path) {
    useToast().closeAll();
    cancelReadRequests();
  }

  // Đang tắt đăng nhập (chỉ khi chạy dev): vào thẳng mọi màn
  if (IS_AUTH_DISABLED) return to.name === ROUTE_NAME.LOGIN ? { name: ROUTE_NAME.DASHBOARD } : true;

  const userStore = useUserStore();
  if (!userStore.isLoggedIn) {
    permissionLoaded = false;
    userStore.$reset();
    return to.name === ROUTE_NAME.LOGIN ? true : { name: ROUTE_NAME.LOGIN };
  }
  if (!permissionLoaded) {
    // Lỗi thì dùng tạm quyền đang lưu, lần chuyển trang sau gọi lại
    const { success } = await useAuth().me.run();
    permissionLoaded = success;
    if (!userStore.isLoggedIn) return { name: ROUTE_NAME.LOGIN };
  }
  if (to.name === ROUTE_NAME.LOGIN) return { name: ROUTE_NAME.DASHBOARD };
  if (to.meta.permission && !usePermission().hasPermission(to.meta.permission)) {
    return { name: ROUTE_NAME.FORBIDDEN_PAGE };
  }
  return true;
});

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} | ${APP_NAME}` : APP_NAME;
});

export default router;
