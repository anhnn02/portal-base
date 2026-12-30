<script setup lang="ts">
import BaseSkeleton from '@/components/base/BaseSkeleton.vue';

defineProps<{ fields: number }>();
</script>

<template>
  <div
    v-for="field in fields"
    :key="field"
    class="skeleton-form"
  >
    <BaseSkeleton
      variant="line"
      class="skeleton-form__label"
    />
    <BaseSkeleton variant="input" />
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.skeleton-form {
  @apply mb-6;
}

.skeleton-form__label {
  @apply mb-2 w-24;
}
</style>
