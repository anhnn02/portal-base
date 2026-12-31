import { toTypedSchema } from '@vee-validate/yup';
import * as yup from 'yup';
import { emailSchema } from '@/utils/validators';

export const memberSchema = toTypedSchema(
  yup.object({
    name: yup.string().trim().required('Vui lòng nhập họ tên'),
    email: emailSchema,
    role: yup.string().required('Vui lòng chọn vai trò'),
  }),
);
