import type { AppIcon } from '@/assets/icons';
import { PERMISSION, type Permission } from '@/constants/permission';

export interface DemoRole {
  key: string;
  label: string;
  permissions: Permission[];
}

export interface DemoCheck {
  key: string;
  label: string;
  permission?: Permission;
  allowedText: string;
  deniedText: string;
}

export interface DemoButton {
  key: string;
  label: string;
  icon: AppIcon;
  variant: 'primary' | 'secondary';
  danger?: boolean;
  permission?: Permission;
}

export interface CodeUsage {
  key: string;
  label: string;
  file: string;
  snippet: string;
  note: string;
}

export const PERMISSION_ITEMS: { key: Permission; label: string }[] = [
  { key: PERMISSION.PRODUCT_VIEW, label: 'Xem sản phẩm' },
  { key: PERMISSION.PRODUCT_CREATE, label: 'Thêm sản phẩm' },
  { key: PERMISSION.PRODUCT_EDIT, label: 'Sửa sản phẩm' },
  { key: PERMISSION.PRODUCT_DELETE, label: 'Xóa sản phẩm' },
];

export const DEMO_ROLES: DemoRole[] = [
  { key: 'admin', label: 'Quản trị', permissions: Object.values(PERMISSION) },
  {
    key: 'staff',
    label: 'Nhân viên',
    permissions: [PERMISSION.PRODUCT_VIEW, PERMISSION.PRODUCT_CREATE, PERMISSION.PRODUCT_EDIT],
  },
  { key: 'viewer', label: 'Chỉ xem', permissions: [PERMISSION.PRODUCT_VIEW] },
  { key: 'guest', label: 'Chưa cấp quyền', permissions: [] },
];

export const DEMO_BUTTONS: DemoButton[] = [
  {
    key: 'create',
    label: 'Thêm',
    icon: 'add',
    variant: 'primary',
    permission: PERMISSION.PRODUCT_CREATE,
  },
  {
    key: 'edit',
    label: 'Sửa',
    icon: 'edit',
    variant: 'secondary',
    permission: PERMISSION.PRODUCT_EDIT,
  },
  {
    key: 'delete',
    label: 'Xóa',
    icon: 'delete',
    variant: 'secondary',
    danger: true,
    permission: PERMISSION.PRODUCT_DELETE,
  },
  { key: 'export', label: 'Xuất file', icon: 'download', variant: 'secondary' },
];

export const DEMO_CHECKS: DemoCheck[] = [
  {
    key: 'route',
    label: 'Mở trang /products',
    permission: PERMISSION.PRODUCT_VIEW,
    allowedText: 'Vào được',
    deniedText: 'Chuyển sang 403',
  },
  {
    key: 'menu',
    label: 'Mục menu "List"',
    permission: PERMISSION.PRODUCT_VIEW,
    allowedText: 'Hiện',
    deniedText: 'Ẩn',
  },
  {
    key: 'create',
    label: 'Nút "Thêm sản phẩm"',
    permission: PERMISSION.PRODUCT_CREATE,
    allowedText: 'Hiện',
    deniedText: 'Ẩn',
  },
  {
    key: 'edit',
    label: 'Thao tác "Sửa" trên dòng',
    permission: PERMISSION.PRODUCT_EDIT,
    allowedText: 'Hiện',
    deniedText: 'Ẩn',
  },
  {
    key: 'delete',
    label: 'Thao tác "Xóa" trên dòng',
    permission: PERMISSION.PRODUCT_DELETE,
    allowedText: 'Hiện',
    deniedText: 'Ẩn',
  },
  {
    key: 'export',
    label: 'Nút "Xuất file"',
    allowedText: 'Luôn hiện',
    deniedText: 'Luôn hiện',
  },
];

export const CODE_USAGES: CodeUsage[] = [
  {
    key: 'declare',
    label: 'Khai báo mã quyền',
    file: 'src/constants/permission.ts',
    snippet: "PRODUCT_CREATE: 'product.create'",
    note: 'Mã quyền phải khớp danh sách quyền backend trả về cho người dùng.',
  },
  {
    key: 'route',
    label: 'Chặn route',
    file: 'src/router/admin.ts',
    snippet: 'meta: { permission: PERMISSION.PRODUCT_VIEW }',
    note: 'Guard trong src/router/index.ts kiểm tra meta.permission, thiếu quyền thì chuyển sang /403.',
  },
  {
    key: 'menu',
    label: 'Ẩn mục menu',
    file: 'src/constants/menu.ts',
    snippet: 'permission: PERMISSION.PRODUCT_VIEW',
    note: 'AppSidebarMenu.vue bỏ mục thiếu quyền, nhóm không còn mục nào cũng bị ẩn.',
  },
  {
    key: 'button',
    label: 'Ẩn nút, thao tác',
    file: 'src/views/app/product/ProductListView.vue',
    snippet: '<BaseButton :permission="PERMISSION.PRODUCT_CREATE" />',
    note: 'BaseButton và BaseDropdown nhận prop permission. Chỗ khác gọi usePermission().hasPermission.',
  },
];
