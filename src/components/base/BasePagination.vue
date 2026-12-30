<script setup lang="ts">
import { Pagination } from 'antdv-next';
import { useScreen } from '@/composables/useScreen';

const { isMobile } = useScreen();
</script>

<template>
  <Pagination
    class="base-pagination"
    :simple="isMobile"
    :show-size-changer="!isMobile"
  />
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-pagination :deep(.ant-pagination-simple-pager input) {
  @apply max-md:text-base;
}
</style>
