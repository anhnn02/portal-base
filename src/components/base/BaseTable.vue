<script setup lang="ts" generic="T extends object">
import {
  Table,
  type TableColumnType,
  type TableEmits,
  type TablePaginationConfig,
  type TableRowSelection,
  type TableProps,
} from 'antdv-next';
import { computed, Fragment, h, useAttrs, type FunctionalComponent, type VNode } from 'vue';
import BaseError from '@/components/base/BaseError.vue';
import SkeletonTable from '@/components/common/SkeletonTable.vue';
import { useScreen } from '@/composables/useScreen';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    columns: TableColumnType<T>[];
    rows?: T[] | null;
    loading?: boolean;
    error?: Error | null;
    showCheckbox?: boolean;
    showIndex?: boolean;
    sortable?: boolean | string[];
  }>(),
  { rows: undefined, error: null, showIndex: true, sortable: false },
);
const selected = defineModel<T[]>('selected', { default: () => [] });
const emit = defineEmits<{ retry: []; change: Parameters<TableEmits<T>['change']> }>();
defineSlots<{ cell?: (props: { column: TableColumnType<T>; record: T }) => unknown }>();

const attrs = useAttrs() as TableProps;

const isSortable = ({ key, dataIndex }: TableColumnType<T>) => {
  if (!dataIndex) return false;
  if (props.sortable === true) return true;
  return Boolean(props.sortable && props.sortable.includes(String(key ?? dataIndex)));
};
const indexKey = 'index';
const indexColumn: TableColumnType<T> = { title: 'STT', key: indexKey, width: 60, align: 'center' };

const tableColumns = computed(() => [
  ...(props.showIndex ? [indexColumn] : []),
  ...props.columns.map((column) => ({ ...column, sorter: isSortable(column) })),
]);

const getRowNumber = (index: number) => {
  const { current = 1, pageSize = 10 } = attrs.pagination || {};
  return (current - 1) * pageSize + index + 1;
};
const rowKey = computed(() => (typeof attrs.rowKey === 'string' ? attrs.rowKey : 'id'));
const getKey = (record: T) => record[rowKey.value as keyof T];

const updateSelected = (records: T[], checked: boolean) => {
  const keys = new Set(records.map(getKey));
  const others = selected.value.filter((record) => !keys.has(getKey(record)));
  selected.value = checked ? [...others, ...records] : others;
};

const rowSelection = computed<TableRowSelection<T> | undefined>(() =>
  props.showCheckbox
    ? {
        selectedRowKeys: selected.value.map(getKey) as TableRowSelection<T>['selectedRowKeys'],
        preserveSelectedRowKeys: true,
        onSelect: (record, checked) => updateSelected([record], checked),
        onSelectAll: (checked, _, changeRows) =>
          updateSelected(changeRows.filter(Boolean) as T[], checked),
      }
    : undefined,
);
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
const showTotal = (total: number, [from, to]: [number, number]) =>
  `Hiển thị ${from} đến ${to} trong số ${total} mục`;

let lastFilters: Parameters<TableEmits<T>['change']>[1] = {};
let lastSorter: Parameters<TableEmits<T>['change']>[2] = {};

const handleChange: TableEmits<T>['change'] = (pagination, filters, sorter, extra) => {
  lastFilters = filters;
  lastSorter = sorter;
  emit('change', pagination, filters, sorter, extra);
};

const goToPage = (page: number) => {
  if (!attrs.pagination) return;
  emit('change', { ...attrs.pagination, current: page }, lastFilters, lastSorter, {
    action: 'paginate',
    currentDataSource: props.rows ?? [],
  });
};

const renderJump = (direction: 'first' | 'last') => {
  const { current = 1, pageSize = 10, total = 0 } = attrs.pagination || {};
  const lastPage = Math.max(1, Math.ceil(total / pageSize));
  const target = direction === 'first' ? 1 : lastPage;
  return h(
    'button',
    {
      type: 'button',
      class: 'base-table__jump',
      disabled: current === target,
      onClick: (event: MouseEvent) => {
        event.stopPropagation();
        goToPage(target);
      },
    },
    direction === 'first' ? 'Trang đầu' : 'Trang cuối',
  );
};

const itemRender: TablePaginationConfig['itemRender'] = (_, type, element) => {
  if (type === 'prev') return h(Fragment, [renderJump('first'), element as VNode]);
  if (type === 'next') return h(Fragment, [element as VNode, renderJump('last')]);
  return element;
};

const tablePagination = computed(() =>
  attrs.pagination === false
    ? false
    : {
        simple: isMobile.value,
        showSizeChanger: !isMobile.value,
        showTotal: isMobile.value ? undefined : showTotal,
        itemRender,
        locale: { items_per_page: '' },
        ...attrs.pagination,
      },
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
    :row-key="rowKey"
    :columns="tableColumns"
    :data-source="error || !rows ? [] : rows"
    :loading="loading && !isFirstLoad"
    :components="components"
    :locale="locale"
    :expandable="expandable"
    :pagination="tablePagination"
    :row-selection="rowSelection"
    :scroll="{ x: true, ...attrs.scroll }"
    class="base-table"
    @change="handleChange"
  >
    <template #bodyCell="{ column, record, text, index }">
      <template v-if="column.key === indexKey">{{ getRowNumber(index) }}</template>
      <slot
        v-else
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

.base-table .ant-pagination-total-text {
  @apply order-last ms-auto text-secondary-text;
}

.base-table .ant-pagination-prev,
.base-table .ant-pagination-next {
  @apply inline-flex items-center gap-2 align-middle;
}

.base-table .ant-pagination-options {
  @apply ms-4;
}

.base-table .base-table__jump {
  @apply inline-flex h-6 items-center justify-center rounded-md px-2 whitespace-nowrap text-primary-text;
}

.base-table .ant-pagination-prev .ant-pagination-item-link,
.base-table .ant-pagination-next .ant-pagination-item-link {
  @apply inline-flex min-w-6 items-center justify-center;
}

.base-table .ant-pagination-prev:hover .ant-pagination-item-link,
.base-table .ant-pagination-next:hover .ant-pagination-item-link {
  @apply bg-transparent;
}

.base-table .ant-pagination-prev:not(.ant-pagination-disabled) .ant-pagination-item-link:hover,
.base-table .ant-pagination-next:not(.ant-pagination-disabled) .ant-pagination-item-link:hover,
.base-table .base-table__jump:not(:disabled):hover {
  @apply bg-black/6;
}

.base-table .base-table__jump:disabled {
  @apply cursor-not-allowed text-muted-text;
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
