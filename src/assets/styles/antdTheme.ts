import type { ThemeConfig } from 'antdv-next';

/** Đọc màu khai báo trong @theme của main.css */
const readColor = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

/** Theme của antd lấy màu từ Tailwind. Đổi màu thì sửa main.css, không sửa ở đây */
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: readColor('primary'),
    colorPrimaryHover: readColor('primary-hover'),
    colorLink: readColor('primary'),
    colorLinkHover: readColor('primary-hover'),
    colorSuccess: readColor('success'),
    colorSuccessBg: readColor('success-bg'),
    colorWarning: readColor('warning'),
    colorWarningBg: readColor('warning-bg'),
    colorError: readColor('error'),
    colorErrorBg: readColor('error-bg'),
    colorText: readColor('primary-text'),
    colorTextSecondary: readColor('secondary-text'),
    colorBgLayout: readColor('body'),
    colorBgContainer: readColor('surface'),
    colorBorderSecondary: readColor('border'),
  },
};
