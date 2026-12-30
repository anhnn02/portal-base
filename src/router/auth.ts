import type { RouteRecordRaw } from 'vue-router';
import { ROUTE_NAME, ROUTE_PATH } from '@/constants/router';

export const authRoutes: RouteRecordRaw = {
  path: '/',
  component: () => import('@/components/layouts/LayoutAuth.vue'),
  children: [
    {
      path: ROUTE_PATH.LOGIN,
      name: ROUTE_NAME.LOGIN,
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { title: 'Đăng nhập' },
    },
  ],
};
