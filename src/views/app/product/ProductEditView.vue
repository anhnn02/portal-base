<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ROUTE_NAME } from '@/constants/router';
import PageForm from '@/components/common/PageForm.vue';
import { useProduct } from '@/composables/useProduct';
import type { ProductPayload } from '@/types/product';
import ProductForm from './components/ProductForm.vue';

const props = defineProps<{ id: string }>();

const router = useRouter();
const { detail, update } = useProduct();
const { data: product, loading: isLoading, error: detailError } = detail;
const { loading: isSaving } = update;

const backToList = () => router.push({ name: ROUTE_NAME.PRODUCT_LIST });

const handleUpdate = async (payload: ProductPayload) => {
  const { success } = await update.run(props.id, payload);
  if (success) await backToList();
};

const fetchProduct = async () => {
  await detail.run(props.id);
};

onMounted(fetchProduct);
</script>

<template>
  <ProductForm
    v-if="product"
    :product="product"
    :saving="isSaving"
    @submit="handleUpdate"
    @cancel="backToList"
  />
  <PageForm
    v-else
    :loading="isLoading"
    :error="detailError"
    :fields="2"
    @retry="fetchProduct"
    @cancel="backToList"
  />
</template>
