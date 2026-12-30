<script setup lang="ts">
import { Tag } from 'antdv-next';
import type { TagSlots } from 'antdv-next';

defineSlots<TagSlots>();
</script>

<template>
  <Tag>
    <template
      v-for="(_, name) in $slots"
      :key="name"
      #[name]="slotProps"
    >
      <slot
        :name="name as keyof TagSlots"
        v-bind="slotProps ?? {}"
      />
    </template>
  </Tag>
</template>
