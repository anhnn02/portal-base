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
    <template #prefix>
      <BaseIcon
        name="search"
        class="base-search-input__icon"
      />
    </template>
  </Input>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-search-input {
  @apply w-full md:max-w-80;
}

.base-search-input__icon {
  @apply text-secondary-text;
}
</style>
