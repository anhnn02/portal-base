<script setup lang="ts">
import { Drawer } from 'antdv-next';

defineSlots<{ default?: () => unknown; footer?: () => unknown }>();
</script>

<template>
  <Drawer>
    <slot />
    <template
      v-if="$slots.footer"
      #footer
    >
      <slot name="footer" />
    </template>
  </Drawer>
</template>
