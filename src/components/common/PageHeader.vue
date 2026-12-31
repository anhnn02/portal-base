<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import BaseBreadcrumb from '@/components/base/BaseBreadcrumb.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';
import { MENU } from '@/constants/menu';
import { isMenuParent } from '@/utils/menu';
import type { RouteName } from '@/constants/router';

const route = useRoute();
const router = useRouter();

const findMenu = (name: RouteName) => {
  for (const entry of MENU.flatMap((group) => group.items)) {
    if (!isMenuParent(entry)) {
      if (entry.route === name) return { icon: entry.icon };
      continue;
    }
    if (entry.children.some((child) => child.route === name)) {
      return { icon: entry.icon, group: entry.label };
    }
  }
};

const pages = computed(() => {
  const items = [{ name: route.name as RouteName, title: route.meta.title ?? '', path: '' }];
  let parent = route.meta.parent;
  while (parent) {
    const target = router.resolve({ name: parent });
    items.unshift({ name: parent, title: target.meta.title ?? '', path: target.path });
    parent = target.meta.parent;
  }
  return items;
});

const menu = computed(() => findMenu(pages.value[0]!.name));

const crumbs = computed(() => [
  ...(menu.value?.group ? [{ title: menu.value.group }] : []),
  ...pages.value.map(({ title, path }) => ({ title, path: path || undefined })),
]);
</script>

<template>
  <header class="page-header">
    <div class="page-header__title">
      <BaseIcon
        v-if="menu?.icon"
        :name="menu.icon"
        size="md"
        class="page-header__icon"
      />
      <BaseBreadcrumb
        :items="crumbs"
        @navigate="router.push"
      />
    </div>
    <div class="page-header__actions"><slot name="actions" /></div>
  </header>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.page-header {
  @apply flex flex-wrap items-center justify-between gap-3;
}

.page-header__title {
  @apply flex min-w-0 items-center gap-2;
}

.page-header__icon {
  @apply shrink-0 text-secondary-text;
}

.page-header__actions {
  @apply flex flex-wrap gap-2;
}
</style>
