import { toTypedSchema } from '@vee-validate/yup';
import { array, boolean, mixed, number, object, ref, string } from 'yup';
import { REGEX } from '@/constants/regex';
import dayjs, { type Dayjs } from '@/utils/dayjs';
import { GENDER, SHOWCASE_FORM_LIMIT } from './showcaseForm.constant';

export const showcaseFormSchema = toTypedSchema(
  object({
    fullName: string()
      .trim()
      .required('Họ tên không được để trống')
      .matches(REGEX.FULL_NAME, 'Họ tên chỉ gồm chữ cái và khoảng trắng')
      .max(SHOWCASE_FORM_LIMIT.FULL_NAME, `Họ tên tối đa ${SHOWCASE_FORM_LIMIT.FULL_NAME} ký tự`),
    email: string()
      .trim()
      .required('Email không được để trống')
      .matches(REGEX.EMAIL, 'Email không đúng định dạng')
      .max(SHOWCASE_FORM_LIMIT.EMAIL, `Email tối đa ${SHOWCASE_FORM_LIMIT.EMAIL} ký tự`),
    phone: string()
      .trim()
      .required('Số điện thoại không được để trống')
      .matches(REGEX.PHONE_VN, 'Số điện thoại không đúng định dạng'),
    password: string()
      .required('Mật khẩu không được để trống')
      .matches(REGEX.PASSWORD_STRONG, 'Mật khẩu ít nhất 8 ký tự, có chữ hoa, chữ thường và số'),
    confirmPassword: string()
      .required('Vui lòng nhập lại mật khẩu')
      .oneOf([ref('password')], 'Mật khẩu nhập lại không khớp'),
    experience: number()
      .typeError('Số năm kinh nghiệm phải là số')
      .required('Vui lòng nhập số năm kinh nghiệm')
      .integer('Số năm kinh nghiệm phải là số nguyên')
      .min(SHOWCASE_FORM_LIMIT.EXPERIENCE_MIN, 'Số năm kinh nghiệm không được âm')
      .max(
        SHOWCASE_FORM_LIMIT.EXPERIENCE_MAX,
        `Số năm kinh nghiệm tối đa ${SHOWCASE_FORM_LIMIT.EXPERIENCE_MAX}`,
      ),
    department: string().required('Vui lòng chọn phòng ban'),
    skills: array(string().required())
      .min(1, 'Chọn ít nhất 1 kỹ năng')
      .max(SHOWCASE_FORM_LIMIT.SKILLS_MAX, `Chọn tối đa ${SHOWCASE_FORM_LIMIT.SKILLS_MAX} kỹ năng`)
      .default([]),
    gender: string().required('Vui lòng chọn giới tính').oneOf(Object.values(GENDER)),
    workDays: array(string().required()).min(1, 'Chọn ít nhất 1 ngày làm việc').default([]),
    birthday: mixed<Dayjs>()
      .required('Vui lòng chọn ngày sinh')
      .test(
        'past',
        'Ngày sinh phải trước hôm nay',
        (value) => !value || value.isBefore(dayjs(), 'day'),
      ),
    startDate: mixed<Dayjs>().required('Vui lòng chọn ngày bắt đầu'),
    endDate: mixed<Dayjs>()
      .required('Vui lòng chọn ngày kết thúc')
      .test(
        'after-start',
        'Ngày kết thúc phải từ ngày bắt đầu',
        (value, context) =>
          !value || !context.parent.startDate || !value.isBefore(context.parent.startDate, 'day'),
      ),
    checkInTime: mixed<Dayjs>().required('Vui lòng chọn giờ vào làm'),
    hasReferrer: boolean().default(false),
    referrerName: string()
      .trim()
      .when('hasReferrer', {
        is: true,
        then: (schema) =>
          schema
            .required('Vui lòng nhập tên người giới thiệu')
            .max(
              SHOWCASE_FORM_LIMIT.REFERRER_NAME,
              `Tên người giới thiệu tối đa ${SHOWCASE_FORM_LIMIT.REFERRER_NAME} ký tự`,
            ),
      }),
    bio: string()
      .trim()
      .max(SHOWCASE_FORM_LIMIT.BIO, `Giới thiệu tối đa ${SHOWCASE_FORM_LIMIT.BIO} ký tự`)
      .default(''),
  }),
);
