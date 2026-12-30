<script setup lang="ts">
import { useTemplateRef } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from '@/composables/useToast';
import { TEXT } from '@/constants/text';
import { IS_AUTH_DISABLED } from '@/constants/app';
import { ROUTE_NAME } from '@/constants/router';
import { useProduct } from '@/composables/useProduct';
import { PRODUCT_ERROR_CODE } from '@/constants/apiErrorCode';
import type { ProductPayload } from '@/types/product';
import ProductForm from './components/ProductForm.vue';

const router = useRouter();
const toast = useToast();
const formRef = useTemplateRef('form');
const { create } = useProduct();
const { loading: isSaving } = create;

const backToList = () => router.push({ name: ROUTE_NAME.PRODUCT_LIST });

const handleCreate = async (payload: ProductPayload) => {
  if (IS_AUTH_DISABLED) {
    toast.success(TEXT.SUCCESS);
    return backToList();
  }
  const { success, error } = await create.run(payload, {
    skipError: [PRODUCT_ERROR_CODE.NAME_EXISTED],
  });
  if (success) return backToList();
  if (error?.is(PRODUCT_ERROR_CODE.NAME_EXISTED))
    formRef.value?.setFieldError('name', error.message);
};
</script>

<template>
  <ProductForm
    ref="form"
    title="Thêm sản phẩm"
    :saving="isSaving"
    @submit="handleCreate"
    @cancel="backToList"
  />
</template>
