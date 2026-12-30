export const PERMISSION = {
  // Product module (màn mẫu)
  PRODUCT_VIEW: 'product.view',
  PRODUCT_CREATE: 'product.create',
  PRODUCT_EDIT: 'product.edit',
  PRODUCT_DELETE: 'product.delete',
} as const;

export type Permission = (typeof PERMISSION)[keyof typeof PERMISSION];
