import { toTypedSchema } from '@vee-validate/yup';
import * as yup from 'yup';

export const loginSchema = toTypedSchema(
  yup.object({
    username: yup.string().required('Tài khoản không được để trống'),
    password: yup.string().required('Mật khẩu không được để trống'),
  }),
);
