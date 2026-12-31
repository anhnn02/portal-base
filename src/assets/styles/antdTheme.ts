import type { ThemeConfig } from 'antdv-next';

/** Đọc màu khai báo trong @theme của main.css */
const readColor = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

const borderRadius = 8;
/** Khoảng chừa hai bên mục menu, AppSidebarMenu dùng lại để tính lề mục con */
export const menuItemMarginInline = 12;

/** Theme của antd lấy màu từ Tailwind. Đổi màu thì sửa main.css, không sửa ở đây */
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: readColor('primary'),
    colorPrimaryHover: readColor('primary-hover'),
    colorPrimaryBg: readColor('primary-bg'),
    colorLink: readColor('primary'),
    colorLinkHover: readColor('primary-hover'),
    colorSuccess: readColor('success'),
    colorSuccessBg: readColor('success-bg'),
    colorSuccessBorder: readColor('success-border'),
    colorWarning: readColor('warning'),
    colorWarningBg: readColor('warning-bg'),
    colorWarningBorder: readColor('warning-border'),
    colorError: readColor('error'),
    colorErrorBg: readColor('error-bg'),
    colorErrorBorder: readColor('error-border'),
    colorInfo: readColor('info'),
    colorInfoBg: readColor('info-bg'),
    colorInfoBorder: readColor('info-border'),
    colorTextHeading: readColor('heading-text'),
    colorText: readColor('primary-text'),
    colorTextSecondary: readColor('secondary-text'),
    colorTextTertiary: readColor('muted-text'),
    colorBgLayout: readColor('body'),
    colorBgContainer: readColor('surface'),
    colorBorder: readColor('border'),
    colorBorderSecondary: readColor('border'),
    borderRadius,
    /** Card, Modal: góc mềm hơn nút và ô nhập */
    borderRadiusLG: 12,
  },
  components: {
    Menu: {
      itemBg: 'transparent',
      subMenuItemBg: 'transparent',
      itemColor: readColor('primary-text'),
      itemHoverBg: readColor('hover'),
      itemSelectedBg: readColor('primary-bg'),
      itemSelectedColor: readColor('primary'),
      groupTitleColor: readColor('muted-text'),
      itemBorderRadius: borderRadius,
      /** Chừa hai bên để mục đang chọn là một khối bo góc nằm trong sidebar */
      itemMarginInline: menuItemMarginInline,
      /** Bỏ viền phải của menu inline, chỉ giữ viền của sidebar */
      activeBarBorderWidth: 0,
    },
  },
};
