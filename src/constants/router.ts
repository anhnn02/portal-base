export const ROUTE_NAME = {
  LOGIN: 'login',
  DASHBOARD: 'dashboard',
  PRODUCT_LIST: 'productList',
  PRODUCT_CREATE: 'productCreate',
  PRODUCT_EDIT: 'productEdit',
  INVENTORY_SETTING: 'inventorySetting',
  FORBIDDEN_PAGE: 'forbidden',
  NOT_FOUND: 'notFound',
} as const;

export type RouteName = (typeof ROUTE_NAME)[keyof typeof ROUTE_NAME];

export const ROUTE_PATH = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  PRODUCT_LIST: '/products',
  PRODUCT_CREATE: '/products/create',
  PRODUCT_EDIT: '/products/:id/edit',
  INVENTORY_SETTING: '/inventory/settings',
  FORBIDDEN_PAGE: '/403',
  NOT_FOUND: '/404',
} as const;
