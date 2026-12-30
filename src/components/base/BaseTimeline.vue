<script setup lang="ts">
import { Timeline, type TimelineProps } from 'antdv-next';

defineSlots<{
  contentRender?: (props: {
    item: NonNullable<TimelineProps['items']>[number];
    index: number;
  }) => unknown;
}>();
</script>

<template>
  <Timeline>
    <template
      v-if="$slots.contentRender"
      #contentRender="{ item, index }"
    >
      <slot
        name="contentRender"
        :item="item"
        :index="index"
      />
    </template>
  </Timeline>
</template>
