<script lang="ts">
export const iconSize = { sm: 14, md: 16, lg: 20, xl: 24 } as const;
</script>

<script setup lang="ts">
import { AppIcons, type AppIcon } from '@/assets/icons';

interface Props {
  name: AppIcon;
  size?: keyof typeof iconSize;
  label?: string;
}

withDefaults(defineProps<Props>(), { size: 'md', label: undefined });
</script>

<template>
  <component
    :is="AppIcons[name]"
    :size="iconSize[size]"
    :stroke-width="1.75"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : true"
  />
</template>
