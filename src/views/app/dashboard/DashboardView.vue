<script setup lang="ts">
import { useRouter } from 'vue-router';
import BaseButton from '@/components/base/BaseButton.vue';
import { useAuth } from '@/composables/useAuth';
import { PERMISSION } from '@/constants/permission';
import { ROUTE_NAME } from '@/constants/router';

/** Trang tạm. Dashboard thật (card, chart) làm ở giai đoạn 4 */
const router = useRouter();
const { userStore } = useAuth();
</script>

<template>
  <section class="dashboard-view">
    <h1 class="dashboard-view__title">Xin chào {{ userStore.displayName }}</h1>
    <p class="dashboard-view__desc">Màn mẫu gọi API: danh sách, thêm, sửa, xóa sản phẩm.</p>
    <div>
      <BaseButton
        label="Đến màn Sản phẩm"
        :permission="PERMISSION.PRODUCT_VIEW"
        @click="router.push({ name: ROUTE_NAME.PRODUCT_LIST })"
      />
    </div>
  </section>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.dashboard-view {
  @apply flex flex-col gap-4 rounded-lg border border-border bg-surface p-6;
}

.dashboard-view__title {
  @apply text-xl font-semibold;
}

.dashboard-view__desc {
  @apply text-secondary-text;
}
</style>
