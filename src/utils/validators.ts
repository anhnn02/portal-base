import * as yup from 'yup';

export const passwordSchema = yup
  .string()
  .required('Mật khẩu bắt buộc')
  .min(8, 'Tối thiểu 8 ký tự')
  .matches(/[A-Z]/, 'Cần ít nhất 1 chữ hoa')
  .matches(/[0-9]/, 'Cần ít nhất 1 chữ số');

export const createConfirmPasswordSchema = (passwordFieldName = 'password') => {
  return yup
    .string()
    .required('Vui lòng nhập lại mật khẩu')
    .oneOf([yup.ref(passwordFieldName)], 'Mật khẩu không trùng khớp');
};

export const emailSchema = yup
  .string()
  .required('Email không được để trống')
  .email('Email không đúng định dạng');
