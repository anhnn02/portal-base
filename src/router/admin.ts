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
      meta: { title: 'List', permission: PERMISSION.PRODUCT_VIEW },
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
      path: ROUTE_PATH.SHOWCASE_FORM,
      name: ROUTE_NAME.SHOWCASE_FORM,
      component: () => import('@/views/app/showcase/form/ShowcaseFormView.vue'),
      meta: { title: 'Form' },
    },
    {
      path: ROUTE_PATH.SHOWCASE_DETAIL,
      name: ROUTE_NAME.SHOWCASE_DETAIL,
      component: () => import('@/views/app/showcase/detail/ShowcaseDetailView.vue'),
      meta: { title: 'Detail' },
    },
    {
      path: ROUTE_PATH.SHOWCASE_MODAL,
      name: ROUTE_NAME.SHOWCASE_MODAL,
      component: () => import('@/views/app/showcase/modal/ShowcaseModalView.vue'),
      meta: { title: 'Modal' },
    },
    {
      path: ROUTE_PATH.SHOWCASE_FEEDBACK,
      name: ROUTE_NAME.SHOWCASE_FEEDBACK,
      component: () => import('@/views/app/showcase/feedback/ShowcaseFeedbackView.vue'),
      meta: { title: 'Feedback' },
    },
    {
      path: ROUTE_PATH.SHOWCASE_UPLOAD,
      name: ROUTE_NAME.SHOWCASE_UPLOAD,
      component: () => import('@/views/app/showcase/upload/ShowcaseUploadView.vue'),
      meta: { title: 'Upload' },
    },
    {
      path: ROUTE_PATH.SHOWCASE_DASHBOARD,
      name: ROUTE_NAME.SHOWCASE_DASHBOARD,
      component: () => import('@/views/app/showcase/dashboard/ShowcaseDashboardView.vue'),
      meta: { title: 'Dashboard' },
    },
    {
      path: ROUTE_PATH.SHOWCASE_PERMISSION,
      name: ROUTE_NAME.SHOWCASE_PERMISSION,
      component: () => import('@/views/app/showcase/permission/ShowcasePermissionView.vue'),
      meta: { title: 'Phân quyền' },
    },
    {
      path: ROUTE_PATH.USER_LIST,
      name: ROUTE_NAME.USER_LIST,
      component: () => import('@/views/app/ComingSoonView.vue'),
      meta: { title: 'Người dùng' },
    },
    {
      path: ROUTE_PATH.ROLE_LIST,
      name: ROUTE_NAME.ROLE_LIST,
      component: () => import('@/views/app/ComingSoonView.vue'),
      meta: { title: 'Phân quyền' },
    },
    {
      path: ROUTE_PATH.REVENUE_REPORT,
      name: ROUTE_NAME.REVENUE_REPORT,
      component: () => import('@/views/app/ComingSoonView.vue'),
      meta: { title: 'Doanh thu' },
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
