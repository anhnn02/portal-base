<script setup lang="ts">
import type { TableColumnType, TableEmits } from 'antdv-next';
import { useForm } from 'vee-validate';
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseAvatar from '@/components/base/BaseAvatar.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseDropdown, { type DropdownOption } from '@/components/base/BaseDropdown.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';
import BaseModal from '@/components/base/BaseModal.vue';
import BasePopover from '@/components/base/BasePopover.vue';
import BaseSearchInput from '@/components/base/BaseSearchInput.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import BaseTable from '@/components/base/BaseTable.vue';
import BaseTag from '@/components/base/BaseTag.vue';
import ModalDelete from '@/components/common/ModalDelete.vue';
import ModalReason from '@/components/common/ModalReason.vue';
import PageList from '@/components/common/PageList.vue';
import { PRODUCT_ERROR_CODE } from '@/constants/apiErrorCode';
import { DEFAULT_PAGE_SIZE } from '@/constants/app';
import { useProduct } from '@/composables/useProduct';
import { PERMISSION } from '@/constants/permission';
import { PRODUCT_CATEGORIES, SALE_TYPE, SALE_TYPE_OPTIONS } from '@/constants/product';
import { ROUTE_NAME } from '@/constants/router';
import type { Product, ProductFilter, ProductSort, StockStatus } from '@/types/product';
import { downloadFile } from '@/utils/download';
import { formatCurrency, formatDate } from '@/utils/format';

const router = useRouter();
const { list, remove, exportFile, reject } = useProduct();
const { data: productPage, loading: isLoading, error: listError } = list;

const columns: TableColumnType<Product>[] = [
  { title: 'Sản phẩm', dataIndex: 'name', key: 'name' },
  { title: 'Danh mục', dataIndex: 'category', key: 'category', responsive: ['lg'] },
  { title: 'Thương hiệu', dataIndex: 'brand', key: 'brand', responsive: ['xl'] },
  { title: 'Giá', dataIndex: 'price', key: 'price', responsive: ['sm'] },
  { title: 'Tồn kho', dataIndex: 'stock', key: 'stock', responsive: ['md'] },
  { title: 'Ngày tạo', dataIndex: 'createdAt', key: 'createdAt', responsive: ['lg'] },
  { title: '', key: 'action', width: 56, align: 'center' },
];

const stockOptions: { label: string; value: StockStatus }[] = [
  { label: 'Còn hàng', value: 'inStock' },
  { label: 'Hết hàng', value: 'outOfStock' },
];

const categoryOptions = PRODUCT_CATEGORIES.map((category) => ({
  label: category,
  value: category,
}));

const rowActions: DropdownOption[] = [
  { key: 'edit', label: 'Sửa', icon: 'edit', permission: PERMISSION.PRODUCT_EDIT },
  { key: 'reject', label: 'Từ chối', icon: 'close', permission: PERMISSION.PRODUCT_EDIT },
  {
    key: 'delete',
    label: 'Xóa',
    icon: 'delete',
    danger: true,
    permission: PERMISSION.PRODUCT_DELETE,
  },
];

const stockTag = ({ saleType, stock }: Product) => {
  if (saleType === SALE_TYPE.PREORDER) return { label: 'Đặt trước', color: 'processing' };
  return stock > 0
    ? { label: 'Còn hàng', color: 'success' }
    : { label: 'Hết hàng', color: 'error' };
};

const keyword = ref('');
const isFilterOpen = ref(false);
type ProductFilterField = Pick<ProductFilter, 'stockStatus' | 'category' | 'saleType'>;
const { values: filterValues, resetForm } = useForm<ProductFilterField>();

const query = reactive<{ page: number; pageSize: number } & ProductFilter & ProductSort>({
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  keyword: '',
});

const selectedProducts = ref<Product[]>([]);

const fetchProductList = async () => {
  await list.run({ ...query });
};

const handleSearch = () => {
  selectedProducts.value = [];
  Object.assign(query, { keyword: keyword.value, ...filterValues, page: 1 });
  return fetchProductList();
};

const activeFilterCount = computed(
  () => [query.stockStatus, query.category, query.saleType].filter(Boolean).length,
);
const filterLabel = computed(() =>
  activeFilterCount.value ? `Lọc (${activeFilterCount.value})` : 'Lọc',
);

const handleFilterOpenChange = (open: boolean) => {
  if (open) return;
  const { stockStatus, category, saleType } = query;
  resetForm({ values: { stockStatus, category, saleType } });
};

const handleApplyFilter = () => {
  isFilterOpen.value = false;
  return handleSearch();
};

const handleResetFilter = () => {
  resetForm({ values: {} });
  return handleApplyFilter();
};

const handleTableChange: TableEmits<Product>['change'] = (pagination, _, sorter) => {
  const { field, order } = Array.isArray(sorter) ? {} : sorter;
  Object.assign(query, {
    page: pagination.current ?? 1,
    pageSize: pagination.pageSize ?? query.pageSize,
    sortBy: order ? (field as keyof Product) : undefined,
    sortOrder: order ? (order === 'ascend' ? 'asc' : 'desc') : undefined,
  });
  return fetchProductList();
};

const pagination = computed(() => ({
  current: query.page,
  pageSize: query.pageSize,
  total: productPage.value?.total ?? 0,
}));

const handleExport = async () => {
  const { keyword: exportKeyword, stockStatus, category, saleType, sortBy, sortOrder } = query;
  const { data } = await exportFile.run({
    keyword: exportKeyword,
    stockStatus,
    category,
    saleType,
    sortBy,
    sortOrder,
  });
  if (data) downloadFile(data);
};

const selected = ref<Product | null>(null);
const isDeleteOpen = ref(false);
const isInUseOpen = ref(false);
const isRejectOpen = ref(false);

const handleRowAction = (key: string, product: Product) => {
  selected.value = product;
  if (key === 'edit') router.push({ name: ROUTE_NAME.PRODUCT_EDIT, params: { id: product.id } });
  if (key === 'reject') isRejectOpen.value = true;
  if (key === 'delete') isDeleteOpen.value = true;
};

const handleDelete = async () => {
  const { success, error } = await remove.run(selected.value!.id, {
    skipError: [PRODUCT_ERROR_CODE.IN_USE],
  });
  if (error?.is(PRODUCT_ERROR_CODE.IN_USE)) isInUseOpen.value = true;
  if (success || error?.is(PRODUCT_ERROR_CODE.NOT_EXIST)) await fetchProductList();
};

const handleReject = async (reason: string) => {
  const { success } = await reject.run(selected.value!.id, reason);
  if (success) await fetchProductList();
  return success;
};

onMounted(fetchProductList);
</script>

<template>
  <PageList>
    <template #actions>
      <BaseButton
        label="Xuất file"
        icon="download"
        variant="secondary"
        :loading="exportFile.loading.value"
        @click="handleExport"
      />
      <BaseButton
        label="Thêm sản phẩm"
        icon="add"
        :permission="PERMISSION.PRODUCT_CREATE"
        @click="router.push({ name: ROUTE_NAME.PRODUCT_CREATE })"
      />
    </template>
    <template #toolbar>
      <div class="product-list-view__tools">
        <BasePopover
          v-model:open="isFilterOpen"
          placement="bottomLeft"
          @open-change="handleFilterOpenChange"
        >
          <BaseButton
            :label="filterLabel"
            icon="filter"
            variant="secondary"
            class="product-list-view__filter-button"
            :class="{ 'product-list-view__filter-button--active': isFilterOpen }"
          />
          <template #content>
            <div class="product-list-view__filter">
              <BaseSelect
                name="stockStatus"
                layout="horizontal"
                label="Tồn kho"
                placeholder="Tất cả"
                allow-clear
                :options="stockOptions"
              />
              <BaseSelect
                name="category"
                layout="horizontal"
                label="Danh mục"
                placeholder="Tất cả"
                allow-clear
                :options="categoryOptions"
              />
              <BaseSelect
                name="saleType"
                layout="horizontal"
                label="Hình thức bán"
                placeholder="Tất cả"
                allow-clear
                :options="SALE_TYPE_OPTIONS"
              />
              <div class="product-list-view__filter-actions">
                <BaseButton
                  label="Đặt lại"
                  variant="secondary"
                  @click="handleResetFilter"
                />
                <BaseButton
                  label="Áp dụng"
                  @click="handleApplyFilter"
                />
              </div>
            </div>
          </template>
        </BasePopover>
        <BaseSearchInput
          v-model="keyword"
          placeholder="Tìm theo tên sản phẩm"
          @search="handleSearch"
        />
      </div>
    </template>
    <BaseTable
      v-model:selected="selectedProducts"
      :columns="columns"
      :rows="productPage?.items"
      :loading="isLoading"
      :error="listError"
      :pagination="pagination"
      show-checkbox
      :sortable="['category', 'brand', 'price', 'createdAt']"
      @change="handleTableChange"
      @retry="fetchProductList"
    >
      <template #cell="{ column, record }">
        <div
          v-if="column.key === 'name'"
          class="product-list-view__product"
        >
          <BaseAvatar
            shape="square"
            :size="40"
            :src="record.imageUrl"
            class="product-list-view__image"
          >
            <template #icon><BaseIcon name="product" /></template>
          </BaseAvatar>
          <span class="product-list-view__name">{{ record.name }}</span>
        </div>
        <span
          v-else-if="column.key === 'price'"
          class="product-list-view__price"
        >
          {{ formatCurrency(record.price) }}
        </span>
        <BaseTag
          v-else-if="column.key === 'stock'"
          :color="stockTag(record).color"
        >
          {{ stockTag(record).label }}
        </BaseTag>
        <template v-else-if="column.key === 'createdAt'">{{
          formatDate(record.createdAt)
        }}</template>
        <BaseDropdown
          v-else-if="column.key === 'action'"
          :items="rowActions"
          @select="handleRowAction($event, record)"
        >
          <BaseButton
            label="Thao tác"
            icon="more"
            icon-only
            variant="secondary"
            class="product-list-view__more"
          />
        </BaseDropdown>
        <template v-else>{{ record[column.dataIndex as keyof Product] }}</template>
      </template>
    </BaseTable>
    <ModalDelete
      v-model:open="isDeleteOpen"
      :action="handleDelete"
    />
    <ModalReason
      v-model:open="isRejectOpen"
      :action="handleReject"
    />
    <BaseModal
      v-model:open="isInUseOpen"
      title="Sản phẩm đang được dùng"
      :action="async () => {}"
    />
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.product-list-view__tools {
  @apply flex w-full items-center gap-2 md:w-auto;
}

.product-list-view__tools :deep(.product-list-view__filter-button--active) {
  @apply border-primary text-primary;
}

.product-list-view__filter {
  @apply w-96 max-w-[calc(100vw-2rem)];
}

.product-list-view__filter :deep(.ant-form-item) {
  @apply mb-3;
}

.product-list-view__filter :deep(.ant-form-item-label) {
  @apply w-28 shrink-0 grow-0;
}

.product-list-view__filter :deep(.ant-select-placeholder) {
  @apply text-primary-text;
}

.product-list-view__filter-actions {
  @apply flex justify-end gap-2;
}

.product-list-view__product {
  @apply flex items-center gap-3;
}

.product-list-view__image {
  @apply shrink-0 max-md:hidden bg-body text-secondary-text;
}

.product-list-view__name {
  @apply font-medium text-heading-text;
}

.product-list-view__price {
  @apply font-semibold text-heading-text;
}

:deep(.product-list-view__more) {
  @apply border-transparent shadow-none;
}
</style>
