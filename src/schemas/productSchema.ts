import { toTypedSchema } from '@vee-validate/yup';
import { mixed, number, object, string } from 'yup';
import { PRODUCT_LIMIT, SALE_TYPE } from '@/constants/product';
import { REGEX } from '@/constants/regex';
import dayjs, { type Dayjs } from '@/utils/dayjs';

export const productSchema = toTypedSchema(
  object({
    code: string()
      .trim()
      .required('Mã sản phẩm không được để trống')
      .matches(REGEX.DIGITS, 'Chỉ nhập số')
      .max(PRODUCT_LIMIT.CODE),
    name: string()
      .trim()
      .required('Tên sản phẩm không được để trống')
      .matches(REGEX.NO_SPECIAL_CHARACTER, 'Tên không được chứa ký tự đặc biệt')
      .max(PRODUCT_LIMIT.NAME),
    category: string().required('Vui lòng chọn danh mục'),
    brand: string().trim().max(PRODUCT_LIMIT.BRAND).default(''),
    price: number()
      .typeError('Giá phải là số')
      .required('Vui lòng nhập giá')
      .positive('Giá phải lớn hơn 0'),
    saleType: string().required().oneOf(Object.values(SALE_TYPE)),
    stock: number().when('saleType', {
      is: SALE_TYPE.AVAILABLE,
      then: (schema) =>
        schema
          .typeError('Tồn kho phải là số')
          .required('Vui lòng nhập tồn kho')
          .integer('Tồn kho phải là số nguyên')
          .min(0, 'Tồn kho không được âm'),
    }),
    openSaleAt: mixed<Dayjs>().when('saleType', {
      is: SALE_TYPE.PREORDER,
      then: (schema) =>
        schema
          .required('Vui lòng chọn ngày mở bán')
          .test(
            'future',
            'Ngày mở bán phải từ hôm nay',
            (value) => !value || !value.isBefore(dayjs(), 'day'),
          ),
    }),
    description: string().trim().max(PRODUCT_LIMIT.DESCRIPTION).default(''),
  }),
);
