<script setup lang="ts">
import { Statistic } from 'antdv-next';

type SlotName = 'title' | 'prefix' | 'suffix' | 'formatter';

defineSlots<Partial<Record<SlotName, (props: { value?: number | string }) => unknown>>>();
</script>

<template>
  <Statistic>
    <template
      v-for="(_, name) in $slots"
      :key="name"
      #[name]="slotProps"
    >
      <slot
        :name="name as SlotName"
        v-bind="slotProps ?? {}"
      />
    </template>
  </Statistic>
</template>
