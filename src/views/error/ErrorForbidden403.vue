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
  <div class="error-forbidden403">
    <h1 class="error-forbidden403__code">403</h1>
    <h2 class="error-forbidden403__title">Không có quyền truy cập</h2>
    <p class="error-forbidden403__desc">
      Bạn không có quyền truy cập vào tài nguyên này. Vui lòng liên hệ quản trị viên.
    </p>
    <BaseButton
      label="Về trang chủ"
      @click="goHome"
    />
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.error-forbidden403 {
  @apply flex min-h-[60vh] flex-col items-center justify-center p-6 text-center;
}

.error-forbidden403__code {
  @apply mb-2 text-6xl font-extrabold text-warning;
}

.error-forbidden403__title {
  @apply mb-4 text-xl font-semibold text-primary-text;
}

.error-forbidden403__desc {
  @apply mb-6 max-w-md text-secondary-text;
}
</style>
