<script setup lang="ts">
import { Tabs, type TabsProps } from 'antdv-next';

defineSlots<{
  contentRender?: (props: {
    item: NonNullable<TabsProps['items']>[number];
    index: number;
  }) => unknown;
}>();
</script>

<template>
  <Tabs>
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
  </Tabs>
</template>
