<script setup lang="ts">
import { Breadcrumb } from 'antdv-next';
import { computed } from 'vue';

const props = defineProps<{ items: { title: string; path?: string }[] }>();
const emit = defineEmits<{ navigate: [path: string] }>();

const crumbs = computed(() =>
  props.items.map(({ title, path }) => ({
    title,
    href: path,
    onClick: (event: MouseEvent) => {
      if (!path) return;
      event.preventDefault();
      emit('navigate', path);
    },
  })),
);
</script>

<template>
  <Breadcrumb :items="crumbs" />
</template>
