<script setup lang="ts">
import { Spin } from 'antdv-next';
</script>

<template>
  <Spin :delay="250">
    <template
      v-if="$slots.default"
      #default
    >
      <slot />
    </template>
  </Spin>
</template>
