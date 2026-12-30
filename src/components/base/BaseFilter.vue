<script setup lang="ts">
import { computed, ref } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';

const props = withDefaults(defineProps<{ activeCount?: number }>(), { activeCount: 0 });
defineEmits<{ search: []; reset: [] }>();

const isOpen = ref(false);
const openLabel = computed(() => (props.activeCount ? `Bộ lọc (${props.activeCount})` : 'Bộ lọc'));
</script>

<template>
  <form
    class="base-filter"
    @submit.prevent="$emit('search')"
  >
    <div
      class="base-filter__grid"
      :class="{ 'base-filter__grid--closed': !isOpen }"
    >
      <slot />
      <div class="base-filter__actions">
        <BaseButton
          label="Tìm"
          type="submit"
        />
        <BaseButton
          class="base-filter__open"
          :label="openLabel"
          variant="secondary"
          @click="isOpen = true"
        />
        <BaseButton
          class="base-filter__reset"
          label="Đặt lại"
          variant="secondary"
          @click="$emit('reset')"
        />
      </div>
    </div>
  </form>
</template>

<style>
@reference '@/assets/styles/main.css';

.base-filter {
  @apply @container rounded-lg bg-surface p-3;
}

.base-filter__grid {
  @apply grid gap-x-3 @lg:grid-cols-2 @3xl:grid-cols-4;
}

.base-filter__actions {
  @apply flex items-center gap-2 max-md:*:flex-1;
}

.base-filter__open {
  @apply hidden;
}

@media (width < 768px) {
  .base-filter__grid--closed:has(> :nth-child(4)) {
    > :not(:first-child, :last-child),
    .base-filter__reset {
      @apply hidden;
    }

    .base-filter__open {
      @apply inline-flex;
    }
  }
}
</style>
