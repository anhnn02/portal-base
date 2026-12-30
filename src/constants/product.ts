export const PRODUCT_CATEGORIES = [
  'Thời trang',
  'Giày dép',
  'Phụ kiện',
  'Điện tử',
  'Gia dụng',
] as const;

export const SALE_TYPE = {
  AVAILABLE: 'available',
  PREORDER: 'preorder',
} as const;

export const SALE_TYPE_OPTIONS = [
  { label: 'Bán ngay', value: SALE_TYPE.AVAILABLE },
  { label: 'Đặt trước', value: SALE_TYPE.PREORDER },
];

export const PRODUCT_LIMIT = { CODE: 25, NAME: 40, BRAND: 50, DESCRIPTION: 500 } as const;
