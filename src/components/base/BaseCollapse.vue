<script setup lang="ts">
import { Collapse, type CollapseProps } from 'antdv-next';

defineSlots<{
  contentRender?: (props: {
    item: NonNullable<CollapseProps['items']>[number];
    index: number;
  }) => unknown;
}>();
</script>

<template>
  <Collapse>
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
  </Collapse>
</template>
