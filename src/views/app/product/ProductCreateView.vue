<script setup lang="ts">
import { useTemplateRef } from 'vue';
import { useRouter } from 'vue-router';
import { ROUTE_NAME } from '@/constants/router';
import { useProduct } from '@/composables/useProduct';
import { PRODUCT_ERROR_CODE } from '@/constants/apiErrorCode';
import type { ProductPayload } from '@/types/product';
import ProductForm from './components/ProductForm.vue';

const router = useRouter();
const formRef = useTemplateRef('form');
const { create } = useProduct();
const { loading: isSaving } = create;

const backToList = () => router.push({ name: ROUTE_NAME.PRODUCT_LIST });

const handleCreate = async (payload: ProductPayload) => {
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
    :saving="isSaving"
    @submit="handleCreate"
    @cancel="backToList"
  />
</template>
