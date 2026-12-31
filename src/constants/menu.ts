import type { AppIcon } from '@/assets/icons';
import { PERMISSION, type Permission } from '@/constants/permission';
import { ROUTE_NAME, ROUTE_PATH, type RouteName } from '@/constants/router';

export interface MenuLeaf {
  route: RouteName;
  label: string;
  path: string;
  icon?: AppIcon;
  permission?: Permission;
}

export interface MenuParent {
  key: string;
  label: string;
  icon: AppIcon;
  children: MenuLeaf[];
}

export type MenuEntry = MenuLeaf | MenuParent;

export interface MenuGroup {
  key: string;
  label?: string;
  items: MenuEntry[];
}

export const MENU: MenuGroup[] = [
  {
    key: 'general',
    items: [
      {
        route: ROUTE_NAME.DASHBOARD,
        label: 'Tổng quan',
        path: ROUTE_PATH.DASHBOARD,
        icon: 'dashboard',
      },
    ],
  },
  {
    key: 'showcase',
    label: 'Showcase',
    items: [
      {
        key: 'showcase',
        label: 'Showcase',
        icon: 'product',
        children: [
          {
            route: ROUTE_NAME.PRODUCT_LIST,
            label: 'List',
            path: ROUTE_PATH.PRODUCT_LIST,
            permission: PERMISSION.PRODUCT_VIEW,
          },
          {
            route: ROUTE_NAME.SHOWCASE_FORM,
            label: 'Form',
            path: ROUTE_PATH.SHOWCASE_FORM,
          },
          {
            route: ROUTE_NAME.SHOWCASE_DETAIL,
            label: 'Detail',
            path: ROUTE_PATH.SHOWCASE_DETAIL,
          },
          {
            route: ROUTE_NAME.SHOWCASE_MODAL,
            label: 'Modal',
            path: ROUTE_PATH.SHOWCASE_MODAL,
          },
          {
            route: ROUTE_NAME.SHOWCASE_FEEDBACK,
            label: 'Feedback',
            path: ROUTE_PATH.SHOWCASE_FEEDBACK,
          },
          {
            route: ROUTE_NAME.SHOWCASE_UPLOAD,
            label: 'Upload',
            path: ROUTE_PATH.SHOWCASE_UPLOAD,
          },
          {
            route: ROUTE_NAME.SHOWCASE_DASHBOARD,
            label: 'Dashboard',
            path: ROUTE_PATH.SHOWCASE_DASHBOARD,
          },
          {
            route: ROUTE_NAME.SHOWCASE_PERMISSION,
            label: 'Phân quyền',
            path: ROUTE_PATH.SHOWCASE_PERMISSION,
          },
        ],
      },
    ],
  },
  {
    key: 'admin',
    label: 'Quản trị',
    items: [
      {
        route: ROUTE_NAME.USER_LIST,
        label: 'Người dùng',
        path: ROUTE_PATH.USER_LIST,
        icon: 'userGroup',
      },
      {
        route: ROUTE_NAME.ROLE_LIST,
        label: 'Phân quyền',
        path: ROUTE_PATH.ROLE_LIST,
        icon: 'role',
      },
    ],
  },
  {
    key: 'report',
    label: 'Báo cáo',
    items: [
      {
        route: ROUTE_NAME.REVENUE_REPORT,
        label: 'Doanh thu',
        path: ROUTE_PATH.REVENUE_REPORT,
        icon: 'report',
      },
    ],
  },
];
