<script setup lang="ts">
import { Descriptions } from 'antdv-next';
import type { DescriptionsSlots } from 'antdv-next';

defineSlots<DescriptionsSlots>();
</script>

<template>
  <Descriptions :column="{ xs: 1, sm: 1, md: 2, xl: 3 }">
    <template
      v-for="(_, name) in $slots"
      :key="name"
      #[name]="slotProps"
    >
      <slot
        :name="name as keyof DescriptionsSlots"
        v-bind="slotProps ?? {}"
      />
    </template>
  </Descriptions>
</template>
