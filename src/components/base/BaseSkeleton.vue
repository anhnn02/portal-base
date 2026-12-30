<script setup lang="ts">
import { Skeleton, SkeletonInput, SkeletonNode } from 'antdv-next';

defineProps<{ variant?: 'line' | 'input' | 'block' }>();
</script>

<template>
  <SkeletonInput
    v-if="variant === 'input'"
    active
    block
    class="base-skeleton"
  />
  <SkeletonNode
    v-else-if="variant === 'block'"
    active
    :styles="{
      root: { width: '100%', height: '100%' },
      content: { width: '100%', height: '100%' },
    }"
    class="base-skeleton"
  >
    <span />
  </SkeletonNode>
  <Skeleton
    v-else-if="variant === 'line'"
    active
    :title="false"
    :paragraph="{ rows: 1 }"
    class="base-skeleton base-skeleton--line"
  />
  <Skeleton
    v-else
    active
    class="base-skeleton"
  />
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-skeleton {
  @apply animate-[base-skeleton-in_0.2s_ease_250ms_both];
}

.base-skeleton--line {
  @apply h-5.5 pt-0.75;
}

@keyframes base-skeleton-in {
  from {
    opacity: 0;
  }
}
</style>
