<script setup lang="ts">
import BaseError from '@/components/base/BaseError.vue';

defineEmits<{ retry: [] }>();
</script>

<template>
  <BaseError
    class="page-error"
    @retry="$emit('retry')"
  />
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.page-error {
  @apply py-10;
}
</style>
