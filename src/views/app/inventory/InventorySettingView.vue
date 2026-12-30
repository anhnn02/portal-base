<script setup lang="ts">
import { useForm } from 'vee-validate';
import { useRouter } from 'vue-router';
import * as yup from 'yup';
import BaseInputNumber from '@/components/base/BaseInputNumber.vue';
import BaseSwitch from '@/components/base/BaseSwitch.vue';
import PageForm from '@/components/common/PageForm.vue';
import { useToast } from '@/composables/useToast';
import { ROUTE_NAME } from '@/constants/router';
import { TEXT } from '@/constants/text';

const router = useRouter();
const toast = useToast();

const { handleSubmit } = useForm({
  validationSchema: yup.object({
    lowStockThreshold: yup.number().required('Vui lòng nhập ngưỡng').min(0, 'Không được âm'),
    allowOutOfStockSale: yup.boolean(),
  }),
  initialValues: { lowStockThreshold: 10, allowOutOfStockSale: false },
});

const handleSave = handleSubmit(() => toast.success(TEXT.SUCCESS));
</script>

<template>
  <PageForm
    title="Cấu hình kho"
    @submit="handleSave"
    @cancel="router.push({ name: ROUTE_NAME.DASHBOARD })"
  >
    <BaseInputNumber
      name="lowStockThreshold"
      label="Ngưỡng cảnh báo sắp hết hàng"
    />
    <BaseSwitch
      name="allowOutOfStockSale"
      label="Cho phép bán khi hết hàng"
    />
  </PageForm>
</template>
