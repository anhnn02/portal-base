<script setup lang="ts">
import { Image } from 'antdv-next';
import type { ImageSlots } from 'antdv-next';

defineSlots<ImageSlots>();
</script>

<template>
  <Image>
    <template
      v-for="(_, name) in $slots"
      :key="name"
      #[name]="slotProps"
    >
      <slot
        :name="name as keyof ImageSlots"
        v-bind="slotProps ?? {}"
      />
    </template>
  </Image>
</template>
