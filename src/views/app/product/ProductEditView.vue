<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from '@/composables/useToast';
import { TEXT } from '@/constants/text';
import { IS_AUTH_DISABLED } from '@/constants/app';
import { ROUTE_NAME } from '@/constants/router';
import PageForm from '@/components/common/PageForm.vue';
import { useProduct } from '@/composables/useProduct';
import type { ProductPayload } from '@/types/product';
import ProductForm from './components/ProductForm.vue';
import { getMockProduct } from './productMock';

const props = defineProps<{ id: string }>();

const router = useRouter();
const toast = useToast();
const { detail, update } = useProduct();
const { data: product, loading: isLoading, error: detailError } = detail;
const { loading: isSaving } = update;

const backToList = () => router.push({ name: ROUTE_NAME.PRODUCT_LIST });

const handleUpdate = async (payload: ProductPayload) => {
  if (IS_AUTH_DISABLED) {
    toast.success(TEXT.SUCCESS);
    return backToList();
  }
  const { success } = await update.run(props.id, payload);
  if (success) await backToList();
};

const fetchProduct = async () => {
  // Chạy dev không có backend: lấy bản ghi trong dữ liệu giả
  if (IS_AUTH_DISABLED) {
    product.value = getMockProduct(props.id);
    return;
  }
  await detail.run(props.id);
};

onMounted(fetchProduct);
</script>

<template>
  <ProductForm
    v-if="product"
    title="Sửa sản phẩm"
    :product="product"
    :saving="isSaving"
    @submit="handleUpdate"
    @cancel="backToList"
  />
  <PageForm
    v-else
    title="Sửa sản phẩm"
    :loading="isLoading"
    :error="detailError"
    :fields="2"
    @retry="fetchProduct"
    @cancel="backToList"
  />
</template>
