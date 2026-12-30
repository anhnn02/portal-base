<script setup lang="ts">
import { useRouter } from 'vue-router';
import { ROUTE_NAME } from '@/constants/router';
import BaseButton from '@/components/base/BaseButton.vue';

const router = useRouter();

const goHome = () => {
  router.push({ name: ROUTE_NAME.DASHBOARD });
};
</script>

<template>
  <div class="error-not-found404">
    <h1 class="error-not-found404__code">404</h1>
    <h2 class="error-not-found404__title">Không tìm thấy trang</h2>
    <p class="error-not-found404__desc">
      Trang bạn đang tìm kiếm không tồn tại, đã bị xóa hoặc đường dẫn bị sai.
    </p>
    <BaseButton
      label="Về trang chủ"
      @click="goHome"
    />
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.error-not-found404 {
  @apply flex min-h-[60vh] flex-col items-center justify-center p-6 text-center;
}

.error-not-found404__code {
  @apply mb-2 text-6xl font-extrabold text-error;
}

.error-not-found404__title {
  @apply mb-4 text-xl font-semibold text-primary-text;
}

.error-not-found404__desc {
  @apply mb-6 max-w-md text-secondary-text;
}
</style>
