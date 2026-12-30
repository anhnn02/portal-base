<script setup lang="ts" generic="T extends object">
import { Table, type TableColumnType, type TableProps } from 'antdv-next';
import { computed, h, useAttrs, type FunctionalComponent } from 'vue';
import BaseError from '@/components/base/BaseError.vue';
import SkeletonTable from '@/components/common/SkeletonTable.vue';
import { useScreen } from '@/composables/useScreen';

defineOptions({ inheritAttrs: false });

const props = defineProps<{
  columns: TableColumnType<T>[];
  rows?: T[] | null;
  loading?: boolean;
  error?: Error | null;
}>();
const emit = defineEmits<{ retry: [] }>();
defineSlots<{ cell?: (props: { column: TableColumnType<T>; record: T }) => unknown }>();

const attrs = useAttrs() as TableProps;
const isFirstLoad = computed(() => props.loading && !props.rows);

const TableBody: FunctionalComponent = (_, { slots }) => {
  const content = slots.default?.() ?? [];
  if (!isFirstLoad.value) return h('tbody', content);

  const [measureRow, emptyRow] = content;
  const columns = Number(emptyRow?.props?.colSpan) || props.columns.length;
  const pageSize = (attrs.pagination && attrs.pagination.pageSize) || 10;
  return h('tbody', [measureRow, h(SkeletonTable, { columns, rows: Math.min(pageSize, 20) })]);
};
const components = { body: { wrapper: TableBody } };

const errorContent = computed(() => h(BaseError, { onRetry: () => emit('retry') }));
const locale = computed(() => (props.error ? { emptyText: errorContent.value } : undefined));

const { screens, isMobile } = useScreen();
const tablePagination = computed(() =>
  attrs.pagination === false
    ? false
    : { simple: isMobile.value, showSizeChanger: !isMobile.value, ...attrs.pagination },
);

const hiddenColumns = computed(() =>
  props.columns.filter(
    ({ responsive }) => responsive && !responsive.some((size) => screens.value?.[size]),
  ),
);
const expandable = computed(() =>
  hiddenColumns.value.length ? { columnWidth: 44, expandRowByClick: true } : undefined,
);
const getText = (record: T, column: TableColumnType<T>) => record[column.dataIndex as keyof T];
</script>

<template>
  <Table
    v-bind="$attrs"
    row-key="id"
    :columns="columns"
    :data-source="error || !rows ? [] : rows"
    :loading="loading && !isFirstLoad"
    :components="components"
    :locale="locale"
    :expandable="expandable"
    :pagination="tablePagination"
    :scroll="{ x: true, ...attrs.scroll }"
    class="base-table"
  >
    <template #bodyCell="{ column, record, text }">
      <slot
        name="cell"
        :column="column as TableColumnType<T>"
        :record="record as T"
      >
        {{ text }}
      </slot>
    </template>
    <template
      v-if="hiddenColumns.length"
      #expandedRowRender="{ record }"
    >
      <dl class="base-table__extra">
        <template
          v-for="column in hiddenColumns"
          :key="column.key"
        >
          <dt class="base-table__extra-label">{{ column.title }}</dt>
          <dd>
            <slot
              name="cell"
              :column="column"
              :record="record as T"
            >
              {{ getText(record as T, column) }}
            </slot>
          </dd>
        </template>
      </dl>
    </template>
  </Table>
</template>

<style>
@reference '@/assets/styles/main.css';

.base-table .ant-table-thead > tr > th {
  @apply whitespace-nowrap;
}

.base-table__extra {
  @apply grid grid-cols-[auto_1fr] gap-x-4 gap-y-2;
}

.base-table__extra-label {
  @apply text-secondary-text;
}

@media (width < 768px) {
  .base-table .ant-pagination-simple-pager input {
    @apply text-base;
  }
}
</style>
