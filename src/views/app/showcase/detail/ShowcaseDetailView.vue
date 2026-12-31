<script setup lang="ts">
import type { DescriptionsProps, TabsProps, TimelineProps } from 'antdv-next';
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import BaseAvatar from '@/components/base/BaseAvatar.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseDescriptions from '@/components/base/BaseDescriptions.vue';
import BaseError from '@/components/base/BaseError.vue';
import BaseIcon from '@/components/base/BaseIcon.vue';
import BaseSkeleton from '@/components/base/BaseSkeleton.vue';
import BaseTabs from '@/components/base/BaseTabs.vue';
import BaseTag from '@/components/base/BaseTag.vue';
import BaseTimeline from '@/components/base/BaseTimeline.vue';
import ModalDelete from '@/components/common/ModalDelete.vue';
import PageList from '@/components/common/PageList.vue';
import { useProduct } from '@/composables/useProduct';
import { PERMISSION } from '@/constants/permission';
import { SALE_TYPE, SALE_TYPE_OPTIONS } from '@/constants/product';
import { ROUTE_NAME } from '@/constants/router';
import { formatCurrency, formatDate } from '@/utils/format';
import { PRODUCT_HISTORY, SHOWCASE_PRODUCT_ID } from './showcaseDetail.constant';

const router = useRouter();
const { detail, remove } = useProduct();
const { data: product, error: detailError } = detail;

const isDeleteOpen = ref(false);

const tabs: TabsProps['items'] = [
  { key: 'info', label: 'Thông tin' },
  { key: 'history', label: 'Lịch sử' },
];

const historyItems: TimelineProps['items'] = PRODUCT_HISTORY.map(({ id, color }) => ({
  key: id,
  color,
}));

const statusTag = computed(() => {
  if (product.value?.saleType === SALE_TYPE.PREORDER) {
    return { label: 'Đặt trước', color: 'processing' };
  }
  return (product.value?.stock ?? 0) > 0
    ? { label: 'Còn hàng', color: 'success' }
    : { label: 'Hết hàng', color: 'error' };
});

const infoItems = computed<DescriptionsProps['items']>(() => {
  if (!product.value) return [];
  const { code, category, brand, price, saleType, stock, createdAt, description } = product.value;
  return [
    { key: 'code', label: 'Mã sản phẩm', content: code },
    { key: 'category', label: 'Danh mục', content: category },
    { key: 'brand', label: 'Thương hiệu', content: brand },
    { key: 'price', label: 'Giá', content: formatCurrency(price) },
    {
      key: 'saleType',
      label: 'Hình thức bán',
      content: SALE_TYPE_OPTIONS.find((option) => option.value === saleType)?.label,
    },
    { key: 'stock', label: 'Tồn kho', content: stock },
    { key: 'createdAt', label: 'Ngày tạo', content: formatDate(createdAt) },
    { key: 'description', label: 'Mô tả', content: description || '—', span: 'filled' },
  ];
});

const backToList = () => router.push({ name: ROUTE_NAME.PRODUCT_LIST });

const handleEdit = () =>
  router.push({ name: ROUTE_NAME.PRODUCT_EDIT, params: { id: SHOWCASE_PRODUCT_ID } });

const handleDelete = async () => {
  const { success } = await remove.run(SHOWCASE_PRODUCT_ID);
  if (success) await backToList();
};

const fetchProduct = async () => {
  await detail.run(SHOWCASE_PRODUCT_ID);
};

onMounted(fetchProduct);
</script>

<template>
  <PageList>
    <template
      v-if="product"
      #actions
    >
      <BaseButton
        label="Sửa"
        icon="edit"
        variant="secondary"
        :permission="PERMISSION.PRODUCT_EDIT"
        @click="handleEdit"
      />
      <BaseButton
        label="Xóa"
        icon="delete"
        variant="secondary"
        danger
        :permission="PERMISSION.PRODUCT_DELETE"
        @click="isDeleteOpen = true"
      />
    </template>
    <BaseError
      v-if="detailError"
      class="showcase-detail-view__error"
      @retry="fetchProduct"
    />
    <div
      v-else-if="product"
      class="showcase-detail-view__body"
    >
      <div class="showcase-detail-view__summary">
        <BaseAvatar
          shape="square"
          :size="72"
          :src="product.imageUrl"
          class="showcase-detail-view__image"
        >
          <template #icon><BaseIcon name="product" /></template>
        </BaseAvatar>
        <div class="showcase-detail-view__heading">
          <h2 class="showcase-detail-view__name">{{ product.name }}</h2>
          <div class="showcase-detail-view__meta">
            <span class="showcase-detail-view__code">Mã: {{ product.code }}</span>
            <BaseTag :color="statusTag.color">{{ statusTag.label }}</BaseTag>
          </div>
        </div>
      </div>
      <BaseTabs :items="tabs">
        <template #contentRender="{ item }">
          <BaseDescriptions
            v-if="item.key === 'info'"
            :items="infoItems"
          />
          <BaseTimeline
            v-else
            :items="historyItems"
            class="showcase-detail-view__timeline"
          >
            <template #contentRender="{ index }">
              <p class="showcase-detail-view__action">{{ PRODUCT_HISTORY[index]!.action }}</p>
              <p class="showcase-detail-view__actor">
                {{ PRODUCT_HISTORY[index]!.actor }} ·
                {{ formatDate(PRODUCT_HISTORY[index]!.createdAt) }}
              </p>
            </template>
          </BaseTimeline>
        </template>
      </BaseTabs>
    </div>
    <div
      v-else
      class="showcase-detail-view__body"
    >
      <BaseSkeleton />
    </div>
    <ModalDelete
      v-model:open="isDeleteOpen"
      :action="handleDelete"
    />
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-detail-view__error {
  @apply py-10;
}

.showcase-detail-view__body {
  @apply flex flex-col gap-4 px-4 py-5 md:px-5;
}

.showcase-detail-view__summary {
  @apply flex items-center gap-4 max-sm:flex-col max-sm:items-start;
}

.showcase-detail-view__image {
  @apply shrink-0 bg-body text-secondary-text;
}

.showcase-detail-view__heading {
  @apply flex min-w-0 flex-col gap-1;
}

.showcase-detail-view__name {
  @apply text-lg font-semibold text-heading-text;
}

.showcase-detail-view__meta {
  @apply flex flex-wrap items-center gap-2;
}

.showcase-detail-view__code {
  @apply text-sm text-secondary-text;
}

.showcase-detail-view__timeline {
  @apply pt-2;
}

.showcase-detail-view__action {
  @apply font-medium text-heading-text;
}

.showcase-detail-view__actor {
  @apply text-sm text-secondary-text;
}
</style>
