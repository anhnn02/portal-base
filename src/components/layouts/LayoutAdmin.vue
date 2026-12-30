<script setup lang="ts">
import { Avatar, Badge, Button, Drawer, Dropdown } from 'antdv-next';
import type { MenuProps } from 'antdv-next';
import { computed, h, ref, useTemplateRef, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { AppIcon } from '@/assets/icons';
import BaseIcon from '@/components/base/BaseIcon.vue';
import AppSidebarMenu from '@/components/layouts/AppSidebarMenu.vue';
import { useAuth } from '@/composables/useAuth';
import { useScreen } from '@/composables/useScreen';
import { ROUTE_NAME } from '@/constants/router';

const { isDesktop } = useScreen();
const route = useRoute();
const router = useRouter();
const { logout, userStore } = useAuth();
const isMenuOpen = ref(false);
const isCollapsed = ref(false);

const toggleMenu = () => {
  if (isDesktop.value) isCollapsed.value = !isCollapsed.value;
  else isMenuOpen.value = true;
};
const menuButtonLabel = computed(() => {
  if (!isDesktop.value) return 'Mở menu';
  return isCollapsed.value ? 'Mở rộng menu' : 'Thu gọn menu';
});
const menuButtonIcon = computed<AppIcon>(() => {
  if (!isDesktop.value) return 'menu';
  return isCollapsed.value ? 'sidebarExpand' : 'sidebarCollapse';
});
const contentRef = useTemplateRef('contentRef');

const avatarText = computed(() => userStore.displayName.trim().split(/\s+/).pop()?.[0] ?? '');

const handleLogout = async () => {
  await logout.run();
  router.push({ name: ROUTE_NAME.LOGIN });
};

const userMenu: MenuProps = {
  items: [{ key: 'logout', label: 'Đăng xuất', icon: h(BaseIcon, { name: 'logout' }) }],
  onClick: ({ key }) => {
    if (key === 'logout') handleLogout();
  },
};

watch(
  () => route.path,
  () => contentRef.value?.scrollTo(0, 0),
  { flush: 'post' },
);

watch(
  () => route.fullPath,
  () => (isMenuOpen.value = false),
);
</script>

<template>
  <div class="layout-admin">
    <aside
      class="layout-admin__sidebar"
      :class="{ 'layout-admin__sidebar--collapsed': isCollapsed }"
    >
      <div
        class="layout-admin__brand"
        :class="{ 'layout-admin__brand--collapsed': isCollapsed }"
      >
        <span class="layout-admin__logo">
          <BaseIcon
            name="logo"
            size="md"
          />
        </span>
        <span
          v-if="!isCollapsed"
          class="layout-admin__brand-name"
        >
          Portal
        </span>
      </div>
      <nav class="layout-admin__nav">
        <AppSidebarMenu :collapsed="isCollapsed" />
      </nav>
    </aside>

    <Drawer
      :open="isMenuOpen && !isDesktop"
      placement="left"
      :size="280"
      title="Portal"
      :styles="{ body: { paddingInline: 0 } }"
      @close="isMenuOpen = false"
    >
      <AppSidebarMenu />
    </Drawer>

    <div class="layout-admin__body">
      <header class="layout-admin__header">
        <Button
          :aria-label="menuButtonLabel"
          :title="menuButtonLabel"
          @click="toggleMenu"
        >
          <template #icon>
            <BaseIcon :name="menuButtonIcon" />
          </template>
        </Button>

        <div class="layout-admin__toolbar">
          <Button
            shape="circle"
            aria-label="Chế độ tối"
          >
            <template #icon>
              <BaseIcon name="darkMode" />
            </template>
          </Button>
          <Badge dot>
            <Button
              shape="circle"
              aria-label="Thông báo"
            >
              <template #icon>
                <BaseIcon name="notification" />
              </template>
            </Button>
          </Badge>

          <Dropdown
            :menu="userMenu"
            :trigger="['click']"
            placement="bottomRight"
          >
            <button
              type="button"
              class="layout-admin__user"
            >
              <Avatar class="layout-admin__avatar">
                <template
                  v-if="!avatarText"
                  #icon
                >
                  <BaseIcon name="user" />
                </template>
                {{ avatarText }}
              </Avatar>
              <span
                id="who"
                class="layout-admin__user-name"
              >
                {{ userStore.displayName }}
              </span>
              <BaseIcon
                name="chevronDown"
                class="layout-admin__chevron"
              />
            </button>
          </Dropdown>
        </div>
      </header>
      <main
        ref="contentRef"
        class="layout-admin__main"
      >
        <div class="layout-admin__content">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.layout-admin {
  @apply flex h-dvh bg-body;
}

.layout-admin__sidebar {
  @apply hidden w-64 shrink-0 flex-col border-r border-border bg-surface transition-[width] lg:flex;
}

.layout-admin__sidebar--collapsed {
  @apply w-20;
}

.layout-admin__brand {
  @apply flex h-16 shrink-0 items-center gap-3 px-6;
}

.layout-admin__brand--collapsed {
  @apply justify-center px-0;
}

.layout-admin__logo {
  @apply flex size-8 items-center justify-center rounded-lg bg-primary text-white;
}

.layout-admin__brand-name {
  @apply text-lg font-semibold text-heading-text;
}

.layout-admin__nav {
  @apply min-h-0 flex-1 overflow-x-hidden overflow-y-auto py-3;
}

.layout-admin__body {
  @apply flex min-w-0 flex-1 flex-col;
}

.layout-admin__header {
  @apply flex h-16 shrink-0 items-center gap-3 border-b border-border bg-surface px-4 md:px-6;
}

.layout-admin__toolbar {
  @apply ml-auto flex items-center gap-3;
}

.layout-admin__user {
  @apply flex items-center gap-2 rounded-lg p-1 hover:bg-hover;
}

.layout-admin__avatar {
  @apply bg-primary;
}

.layout-admin__user-name {
  @apply hidden font-medium text-primary-text sm:inline;
}

.layout-admin__chevron {
  @apply text-secondary-text;
}

.layout-admin__main {
  @apply min-h-0 flex-1 overflow-y-auto;
}

.layout-admin__content {
  @apply mx-auto w-full max-w-(--breakpoint-2xl) p-4 md:p-6;
}
</style>
