<script setup lang="ts">
import PageHeader from '@/components/common/PageHeader.vue';

defineProps<{ title: string }>();
</script>

<template>
  <section class="page-list">
    <PageHeader
      :title="title"
      class="page-list__header"
    >
      <template #actions><slot name="actions" /></template>
    </PageHeader>
    <div
      v-if="$slots.toolbar"
      class="page-list__toolbar"
    >
      <slot name="toolbar" />
    </div>
    <div
      v-if="$slots.filter"
      class="page-list__filter"
    >
      <slot name="filter" />
    </div>
    <slot />
  </section>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.page-list {
  @apply overflow-hidden rounded-xl border border-border bg-surface;
}

.page-list__header,
.page-list__toolbar {
  @apply border-b border-border px-4 py-4 md:px-5;
}

.page-list__toolbar {
  @apply flex flex-wrap items-center justify-between gap-3;
}

.page-list__filter {
  @apply border-b border-border;
}

.page-list :deep(.ant-table-pagination) {
  @apply px-4 md:px-5;
}
</style>
