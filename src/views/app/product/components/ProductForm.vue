<script setup lang="ts">
import { useForm } from 'vee-validate';
import BaseDatePicker from '@/components/base/BaseDatePicker.vue';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseInputNumber from '@/components/base/BaseInputNumber.vue';
import BaseRadioGroup from '@/components/base/BaseRadioGroup.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import BaseTextarea from '@/components/base/BaseTextarea.vue';
import PageForm from '@/components/common/PageForm.vue';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_LIMIT,
  SALE_TYPE,
  SALE_TYPE_OPTIONS,
} from '@/constants/product';
import { productSchema } from '@/schemas/productSchema';
import type { Product, ProductPayload } from '@/types/product';
import dayjs, { type Dayjs } from '@/utils/dayjs';

const props = defineProps<{ title: string; saving?: boolean; product?: Product }>();
const emit = defineEmits<{ submit: [payload: ProductPayload]; cancel: [] }>();

const categoryOptions = PRODUCT_CATEGORIES.map((category) => ({
  label: category,
  value: category,
}));

const { values, handleSubmit, setFieldError } = useForm({
  validationSchema: productSchema,
  initialValues: props.product
    ? {
        ...props.product,
        openSaleAt: props.product.openSaleAt ? dayjs(props.product.openSaleAt) : undefined,
      }
    : { saleType: SALE_TYPE.AVAILABLE },
});

const isBeforeToday = (date: Dayjs) => date.isBefore(dayjs(), 'day');

const submitForm = handleSubmit(({ stock, openSaleAt, ...rest }) => {
  const isAvailable = rest.saleType === SALE_TYPE.AVAILABLE;
  emit('submit', {
    ...rest,
    stock: isAvailable ? (stock ?? 0) : 0,
    openSaleAt: isAvailable ? undefined : openSaleAt?.toISOString(),
  });
});

defineExpose({ setFieldError });
</script>

<template>
  <PageForm
    :title="title"
    :saving="saving"
    @submit="submitForm"
    @cancel="$emit('cancel')"
  >
    <BaseInput
      name="code"
      label="Mã sản phẩm"
      required
      placeholder="Nhập mã sản phẩm"
      :maxlength="PRODUCT_LIMIT.CODE"
    />
    <BaseInput
      name="name"
      label="Tên sản phẩm"
      required
      placeholder="Nhập tên sản phẩm"
      :maxlength="PRODUCT_LIMIT.NAME"
    />
    <BaseSelect
      name="category"
      label="Danh mục"
      required
      placeholder="Chọn danh mục"
      :options="categoryOptions"
    />
    <BaseInput
      name="brand"
      label="Thương hiệu"
      placeholder="Nhập thương hiệu"
      :maxlength="PRODUCT_LIMIT.BRAND"
    />
    <BaseInputNumber
      name="price"
      label="Giá (đ)"
      required
      placeholder="Nhập giá"
      :min="0"
      class="product-form__number"
    />
    <BaseRadioGroup
      name="saleType"
      label="Hình thức bán"
      required
      :options="SALE_TYPE_OPTIONS"
    />
    <BaseInputNumber
      v-if="values.saleType === SALE_TYPE.AVAILABLE"
      name="stock"
      label="Tồn kho"
      required
      placeholder="Nhập số lượng"
      :min="0"
      :precision="0"
      class="product-form__number"
    />
    <BaseDatePicker
      v-else
      name="openSaleAt"
      label="Ngày mở bán"
      required
      placeholder="Chọn ngày"
      :disabled-date="isBeforeToday"
    />
    <div class="product-form__full">
      <BaseTextarea
        name="description"
        label="Mô tả"
        placeholder="Nhập mô tả sản phẩm"
        :rows="4"
        :maxlength="PRODUCT_LIMIT.DESCRIPTION"
        show-count
      />
    </div>
  </PageForm>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.product-form__full {
  @apply col-span-full;
}

:deep(.product-form__number) {
  @apply w-full;
}
</style>
