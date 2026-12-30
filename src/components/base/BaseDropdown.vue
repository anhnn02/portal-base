<script setup lang="ts">
import { Dropdown } from 'antdv-next';
import type { MenuProps } from 'antdv-next';
import { computed, h } from 'vue';
import type { AppIcon } from '@/assets/icons';
import BaseIcon from '@/components/base/BaseIcon.vue';
import { usePermission } from '@/composables/usePermission';
import type { Permission } from '@/constants/permission';

export interface DropdownOption {
  key: string;
  label: string;
  icon?: AppIcon;
  permission?: Permission | Permission[];
  danger?: boolean;
  disabled?: boolean;
}

const props = defineProps<{ items: DropdownOption[] }>();
const emit = defineEmits<{ select: [key: string] }>();
defineSlots<{ default: () => unknown }>();

const { hasPermission } = usePermission();

const visibleItems = computed(() =>
  props.items.filter((item) => !item.permission || hasPermission(item.permission)),
);
const menu = computed<MenuProps>(() => ({
  items: visibleItems.value.map(({ key, label, icon, danger, disabled }) => ({
    key,
    label,
    danger,
    disabled,
    icon: icon ? h(BaseIcon, { name: icon }) : undefined,
  })),
  onClick: ({ key }) => emit('select', String(key)),
}));
</script>

<template>
  <Dropdown
    v-if="visibleItems.length"
    :trigger="['click']"
    :menu="menu"
  >
    <slot />
  </Dropdown>
</template>
