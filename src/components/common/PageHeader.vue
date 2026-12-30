<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import BaseBreadcrumb from '@/components/base/BaseBreadcrumb.vue';
import { ROUTE_NAME, type RouteName } from '@/constants/router';

defineProps<{ title: string }>();

const route = useRoute();
const router = useRouter();

const getCrumb = (name: RouteName) => {
  const target = router.resolve({ name });
  return { title: target.meta.title ?? '', path: target.path, parent: target.meta.parent };
};

const crumbs = computed(() => {
  const items: { title: string; path?: string }[] = [{ title: route.meta.title ?? '' }];
  let parent = route.meta.parent;
  while (parent) {
    const crumb = getCrumb(parent);
    items.unshift(crumb);
    parent = crumb.parent;
  }
  if (route.name !== ROUTE_NAME.DASHBOARD) items.unshift(getCrumb(ROUTE_NAME.DASHBOARD));
  return items;
});
</script>

<template>
  <header class="page-header">
    <div>
      <h1 class="page-header__title">{{ title }}</h1>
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
  @apply mb-1 text-lg font-semibold text-heading-text;
}

.page-header__actions {
  @apply flex flex-wrap gap-2;
}
</style>
