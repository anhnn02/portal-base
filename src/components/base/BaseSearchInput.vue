<script setup lang="ts">
import { Input } from 'antdv-next';
import BaseIcon from '@/components/base/BaseIcon.vue';

const keyword = defineModel<string>({ required: true });
defineEmits<{ search: [] }>();
</script>

<template>
  <Input
    v-model:value="keyword"
    allow-clear
    class="base-search-input"
    @press-enter="$emit('search')"
    @clear="$emit('search')"
  >
    <template #suffix>
      <button
        type="button"
        class="base-search-input__button"
        aria-label="Tìm kiếm"
        @click="$emit('search')"
      >
        <BaseIcon name="search" />
      </button>
    </template>
  </Input>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-search-input {
  @apply w-full md:w-120;
}

.base-search-input__button {
  @apply flex cursor-pointer items-center rounded border-0 bg-transparent p-0 text-primary hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-primary;
}
</style>
