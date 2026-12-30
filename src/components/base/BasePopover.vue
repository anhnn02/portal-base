<script setup lang="ts">
import { Popover } from 'antdv-next';

defineSlots<{ default: () => unknown; content?: () => unknown }>();
</script>

<template>
  <Popover trigger="click">
    <slot />
    <template
      v-if="$slots.content"
      #content
    >
      <slot name="content" />
    </template>
  </Popover>
</template>
