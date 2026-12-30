<script setup lang="ts">
import type { TableColumnType, TableEmits, TableRowSelection } from 'antdv-next';
import { useForm } from 'vee-validate';
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseAvatar from '@/components/base/BaseAvatar.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseDropdown, { type DropdownOption } from '@/components/base/BaseDropdown.vue';
import BaseFilter from '@/components/base/BaseFilter.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';
import BaseModal from '@/components/base/BaseModal.vue';
import BaseSearchInput from '@/components/base/BaseSearchInput.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import BaseTable from '@/components/base/BaseTable.vue';
import BaseTag from '@/components/base/BaseTag.vue';
import ModalDelete from '@/components/common/ModalDelete.vue';
import ModalReason from '@/components/common/ModalReason.vue';
import PageList from '@/components/common/PageList.vue';
import { PRODUCT_ERROR_CODE } from '@/constants/apiErrorCode';
import { DEFAULT_PAGE_SIZE, IS_AUTH_DISABLED } from '@/constants/app';
import { useProduct } from '@/composables/useProduct';
import { PERMISSION } from '@/constants/permission';
import { SALE_TYPE } from '@/constants/product';
import { ROUTE_NAME } from '@/constants/router';
import type { Product, ProductFilter, ProductSort, StockStatus } from '@/types/product';
import { downloadFile } from '@/utils/download';
import { formatCurrency, formatDate } from '@/utils/format';
import { getMockProductPage } from './productMock';

const router = useRouter();
const { list, remove, removeMany, exportFile, reject } = useProduct();
const { data: productPage, loading: isLoading, error: listError } = list;

const columns: TableColumnType<Product>[] = [
  { title: 'Sản phẩm', dataIndex: 'name', key: 'name' },
  { title: 'Danh mục', dataIndex: 'category', key: 'category', sorter: true, responsive: ['lg'] },
  { title: 'Thương hiệu', dataIndex: 'brand', key: 'brand', sorter: true, responsive: ['xl'] },
  { title: 'Giá', dataIndex: 'price', key: 'price', sorter: true, responsive: ['sm'] },
  { title: 'Tồn kho', dataIndex: 'stock', key: 'stock', responsive: ['md'] },
  { title: 'Ngày tạo', dataIndex: 'createdAt', key: 'createdAt', sorter: true, responsive: ['lg'] },
  { title: '', key: 'action', width: 56, align: 'center' },
];

const stockOptions: { label: string; value: StockStatus }[] = [
  { label: 'Còn hàng', value: 'inStock' },
  { label: 'Hết hàng', value: 'outOfStock' },
];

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
const { values: filterValues, resetForm } = useForm<Pick<ProductFilter, 'stockStatus'>>();

const query = reactive<{ page: number; pageSize: number } & ProductFilter & ProductSort>({
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  keyword: '',
});

const selectedIds = ref<Product['id'][]>([]);
const rowSelection = computed<TableRowSelection<Product>>(() => ({
  selectedRowKeys: selectedIds.value,
  onChange: (keys) => (selectedIds.value = keys as Product['id'][]),
}));

const fetchProductList = async () => {
  selectedIds.value = [];
  if (IS_AUTH_DISABLED) {
    productPage.value = getMockProductPage(query);
    return;
  }
  await list.run({ ...query });
};

const handleSearch = () => {
  Object.assign(query, { keyword: keyword.value, ...filterValues, page: 1 });
  return fetchProductList();
};

const handleResetFilter = () => {
  resetForm();
  return handleSearch();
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
  const { keyword: exportKeyword, stockStatus, sortBy, sortOrder } = query;
  const { data } = await exportFile.run({ keyword: exportKeyword, stockStatus, sortBy, sortOrder });
  if (data) downloadFile(data);
};

const selected = ref<Product | null>(null);
const isDeleteOpen = ref(false);
const isDeleteManyOpen = ref(false);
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

const handleDeleteMany = async () => {
  const { success } = await removeMany.run(selectedIds.value);
  if (success) await fetchProductList();
};

const handleReject = async (reason: string) => {
  const { success } = await reject.run(selected.value!.id, reason);
  if (success) await fetchProductList();
  return success;
};

onMounted(fetchProductList);
</script>

<template>
  <PageList title="Danh sách sản phẩm">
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
      <BaseSearchInput
        v-model="keyword"
        placeholder="Tìm theo tên sản phẩm"
        @search="handleSearch"
      />
      <div class="product-list-view__tools">
        <BaseButton
          v-if="selectedIds.length"
          :label="`Xóa ${selectedIds.length} mục`"
          icon="delete"
          variant="secondary"
          danger
          :permission="PERMISSION.PRODUCT_DELETE"
          @click="isDeleteManyOpen = true"
        />
        <BaseButton
          label="Lọc"
          icon="filter"
          variant="secondary"
          @click="isFilterOpen = !isFilterOpen"
        />
      </div>
    </template>
    <template
      v-if="isFilterOpen"
      #filter
    >
      <BaseFilter
        @search="handleSearch"
        @reset="handleResetFilter"
      >
        <BaseSelect
          name="stockStatus"
          label="Tồn kho"
          placeholder="Tất cả"
          allow-clear
          :options="stockOptions"
        />
      </BaseFilter>
    </template>
    <BaseTable
      :columns="columns"
      :rows="productPage?.items"
      :loading="isLoading"
      :error="listError"
      :pagination="pagination"
      :row-selection="rowSelection"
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
    <ModalDelete
      v-model:open="isDeleteManyOpen"
      :action="handleDeleteMany"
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
  @apply flex gap-2;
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
