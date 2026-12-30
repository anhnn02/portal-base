import type { RouteRecordRaw } from 'vue-router';
import { PERMISSION } from '@/constants/permission';
import { ROUTE_NAME, ROUTE_PATH } from '@/constants/router';

export const adminRoutes: RouteRecordRaw = {
  path: '/',
  component: () => import('@/components/layouts/LayoutAdmin.vue'),
  redirect: ROUTE_PATH.DASHBOARD,
  children: [
    {
      path: ROUTE_PATH.DASHBOARD,
      name: ROUTE_NAME.DASHBOARD,
      component: () => import('@/views/app/dashboard/DashboardView.vue'),
      meta: { title: 'Tổng quan' },
    },
    {
      path: ROUTE_PATH.PRODUCT_LIST,
      name: ROUTE_NAME.PRODUCT_LIST,
      component: () => import('@/views/app/product/ProductListView.vue'),
      meta: { title: 'Sản phẩm', permission: PERMISSION.PRODUCT_VIEW },
    },
    {
      path: ROUTE_PATH.PRODUCT_CREATE,
      name: ROUTE_NAME.PRODUCT_CREATE,
      component: () => import('@/views/app/product/ProductCreateView.vue'),
      meta: {
        title: 'Thêm sản phẩm',
        permission: PERMISSION.PRODUCT_CREATE,
        parent: ROUTE_NAME.PRODUCT_LIST,
      },
    },
    {
      path: ROUTE_PATH.PRODUCT_EDIT,
      name: ROUTE_NAME.PRODUCT_EDIT,
      props: true,
      component: () => import('@/views/app/product/ProductEditView.vue'),
      meta: {
        title: 'Sửa sản phẩm',
        permission: PERMISSION.PRODUCT_EDIT,
        parent: ROUTE_NAME.PRODUCT_LIST,
      },
    },
    {
      path: ROUTE_PATH.INVENTORY_SETTING,
      name: ROUTE_NAME.INVENTORY_SETTING,
      component: () => import('@/views/app/inventory/InventorySettingView.vue'),
      meta: { title: 'Cấu hình' },
    },
    {
      path: ROUTE_PATH.FORBIDDEN_PAGE,
      name: ROUTE_NAME.FORBIDDEN_PAGE,
      component: () => import('@/views/error/ErrorForbidden403.vue'),
      meta: { title: '403' },
    },
    {
      path: ROUTE_PATH.NOT_FOUND,
      name: ROUTE_NAME.NOT_FOUND,
      component: () => import('@/views/error/ErrorNotFound404.vue'),
      meta: { title: '404' },
    },
    { path: '/:pathMatch(.*)*', redirect: ROUTE_PATH.NOT_FOUND },
  ],
};
