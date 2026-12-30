<script setup lang="ts">
import { Progress } from 'antdv-next';

defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <Progress>
    <template
      v-if="$slots.default"
      #default
    >
      <slot />
    </template>
  </Progress>
</template>
