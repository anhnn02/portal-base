<script setup lang="ts">
import { Badge } from 'antdv-next';
import type { BadgeSlots } from 'antdv-next';

defineSlots<BadgeSlots>();
</script>

<template>
  <Badge>
    <template
      v-for="(_, name) in $slots"
      :key="name"
      #[name]="slotProps"
    >
      <slot
        :name="name as keyof BadgeSlots"
        v-bind="slotProps ?? {}"
      />
    </template>
  </Badge>
</template>
