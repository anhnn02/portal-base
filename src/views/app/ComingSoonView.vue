<script setup lang="ts">
import BaseEmpty from '@/components/base/BaseEmpty.vue';
import PageList from '@/components/common/PageList.vue';
</script>

<template>
  <PageList>
    <BaseEmpty
      class="coming-soon-view"
      description="Màn này đang được xây dựng"
    />
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.coming-soon-view {
  @apply py-16;
}
</style>
