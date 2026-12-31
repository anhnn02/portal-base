<script setup lang="ts">
import { Popover } from 'antdv-next';

defineSlots<{ default: () => unknown; content?: () => unknown }>();
</script>

<template>
  <Popover
    trigger="click"
    :arrow="false"
    :classes="{ root: 'base-popover', container: 'base-popover__container' }"
  >
    <slot />
    <template
      v-if="$slots.content"
      #content
    >
      <slot name="content" />
    </template>
  </Popover>
</template>

<style>
@reference '@/assets/styles/main.css';

.base-popover {
  @apply filter-none;
}

.base-popover__container {
  @apply border border-border shadow-none;
}
</style>
