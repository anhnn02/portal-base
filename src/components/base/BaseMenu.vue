<script setup lang="ts">
import { Menu } from 'antdv-next';
import type { MenuProps } from 'antdv-next';
import { computed, h } from 'vue';
import type { AppIcon } from '@/assets/icons';
import BaseIcon from '@/components/base/BaseIcon.vue';

export interface MenuOption {
  key: string;
  label: string;
  icon?: AppIcon;
  danger?: boolean;
  disabled?: boolean;
  children?: MenuOption[];
}

type MenuItem = NonNullable<MenuProps['items']>[number];

const props = defineProps<{ items: MenuOption[] }>();

const toMenuItem = ({ icon, children, ...option }: MenuOption): MenuItem => ({
  ...option,
  icon: icon ? h(BaseIcon, { name: icon }) : undefined,
  children: children?.map(toMenuItem),
});
const menuItems = computed(() => props.items.map(toMenuItem));
</script>

<template>
  <Menu :items="menuItems" />
</template>
