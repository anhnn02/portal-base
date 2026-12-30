<script setup lang="ts">
import { Menu } from 'antdv-next';
import type { MenuProps } from 'antdv-next';
import { computed, h, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { AppIcon } from '@/assets/icons';
import BaseIcon from '@/components/base/BaseIcon.vue';
import { usePermission } from '@/composables/usePermission';
import { iconSize } from '@/components/base/BaseIcon.vue';
import { menuItemMarginInline } from '@/assets/styles/antdTheme';
import { PERMISSION, type Permission } from '@/constants/permission';
import { ROUTE_NAME, ROUTE_PATH, type RouteName } from '@/constants/router';

interface MenuLeaf {
  route: RouteName;
  label: string;
  path: string;
  icon?: AppIcon;
  permission?: Permission;
}

interface MenuParent {
  key: string;
  label: string;
  icon: AppIcon;
  children: MenuLeaf[];
}

type MenuEntry = MenuLeaf | MenuParent;
type ItemType = NonNullable<MenuProps['items']>[number];

const MENU: MenuEntry[] = [
  {
    route: ROUTE_NAME.DASHBOARD,
    label: 'Tổng quan',
    path: ROUTE_PATH.DASHBOARD,
    icon: 'dashboard',
  },
  {
    key: 'inventory',
    label: 'Quản lý kho',
    icon: 'product',
    children: [
      {
        route: ROUTE_NAME.PRODUCT_LIST,
        label: 'Sản phẩm',
        path: ROUTE_PATH.PRODUCT_LIST,
        permission: PERMISSION.PRODUCT_VIEW,
      },
      {
        route: ROUTE_NAME.INVENTORY_SETTING,
        label: 'Cấu hình',
        path: ROUTE_PATH.INVENTORY_SETTING,
      },
    ],
  },
];

const inlineIndent = iconSize.md + 10;
const subItemPadding = menuItemMarginInline;
const subItemStart = `${menuItemMarginInline + inlineIndent * 2 - subItemPadding}px`;
const itemMarginPx = `${menuItemMarginInline}px`;
const subItemPaddingPx = `${subItemPadding}px`;

const props = defineProps<{ collapsed?: boolean }>();

const route = useRoute();
const router = useRouter();
const { hasPermission } = usePermission();

const isParent = (entry: MenuEntry): entry is MenuParent => 'children' in entry;
const canSee = (leaf: MenuLeaf) => !leaf.permission || hasPermission(leaf.permission);

const renderIcon = (name: AppIcon) => h(BaseIcon, { name, size: 'md' });

const toItem = (leaf: MenuLeaf, level: 1 | 2): ItemType => ({
  key: leaf.route,
  label: leaf.label,
  icon: level === 1 && leaf.icon ? renderIcon(leaf.icon) : undefined,
});

const visibleMenu = computed(() =>
  MENU.map((entry) =>
    isParent(entry) ? { ...entry, children: entry.children.filter(canSee) } : entry,
  ).filter((entry) => (isParent(entry) ? entry.children.length > 0 : canSee(entry))),
);

const menuItems = computed<ItemType[]>(() =>
  visibleMenu.value.map((entry) =>
    isParent(entry)
      ? {
          key: entry.key,
          label: entry.label,
          icon: renderIcon(entry.icon),
          children: entry.children.map((leaf) => toItem(leaf, 2)),
        }
      : toItem(entry, 1),
  ),
);

const items = computed<ItemType[]>(() =>
  props.collapsed ? menuItems.value : [{ type: 'group', label: 'MENU', children: menuItems.value }],
);

const activeLeaf = computed(() => {
  const leaves = visibleMenu.value.flatMap((entry) => (isParent(entry) ? entry.children : [entry]));
  return leaves
    .filter((leaf) => route.path.startsWith(leaf.path))
    .sort((a, b) => b.path.length - a.path.length)[0];
});
const selectedKeys = computed(() => (activeLeaf.value ? [activeLeaf.value.route] : []));

const openKeys = ref<string[]>([]);
watch(
  activeLeaf,
  (leaf) => {
    const parent = visibleMenu.value.find(
      (entry) => isParent(entry) && entry.children.some((child) => child.route === leaf?.route),
    );
    if (parent && isParent(parent) && !openKeys.value.includes(parent.key)) {
      openKeys.value = [...openKeys.value, parent.key];
    }
  },
  { immediate: true },
);

const popupKeys = ref<string[]>([]);
watch(
  () => props.collapsed,
  () => (popupKeys.value = []),
);
const handleOpenChange = (keys: string[]) => {
  if (props.collapsed) popupKeys.value = keys;
  else openKeys.value = keys;
};

const openMenu = ({ key }: { key: string | number }) => router.push({ name: String(key) });
</script>

<template>
  <Menu
    class="app-sidebar-menu"
    mode="inline"
    :inline-collapsed="collapsed"
    :open-keys="collapsed ? popupKeys : openKeys"
    :items="items"
    :selected-keys="selectedKeys"
    :inline-indent="inlineIndent"
    @click="openMenu"
    @open-change="handleOpenChange"
  />
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.app-sidebar-menu :deep(.ant-menu-submenu-selected > .ant-menu-submenu-title) {
  @apply bg-primary-bg text-primary;
}

.app-sidebar-menu :deep(.ant-menu-sub.ant-menu-inline > .ant-menu-item) {
  width: calc(100% - v-bind(subItemStart) - v-bind(itemMarginPx));
  margin-inline-start: v-bind(subItemStart);
  padding-inline-start: v-bind(subItemPaddingPx) !important;
}
</style>
