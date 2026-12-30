<script setup lang="ts">
import { Tooltip } from 'antdv-next';

defineSlots<{ default: () => unknown }>();
</script>

<template>
  <Tooltip>
    <slot />
  </Tooltip>
</template>
