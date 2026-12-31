<script setup lang="ts">
import type { TableColumnType } from 'antdv-next';
import type { ApexOptions } from 'apexcharts';
import { computed, ref } from 'vue';
import BaseCard from '@/components/base/BaseCard.vue';
import BaseChart from '@/components/base/BaseChart.vue';
import BaseDateRange from '@/components/base/BaseDateRange.vue';
import BaseStatistic from '@/components/base/BaseStatistic.vue';
import BaseTable from '@/components/base/BaseTable.vue';
import BaseTag from '@/components/base/BaseTag.vue';
import PageList from '@/components/common/PageList.vue';
import dayjs, { type Dayjs } from '@/utils/dayjs';
import { formatCurrency, formatDate } from '@/utils/format';
import { getDashboardMock, type DashboardStat, type RecentOrder } from './dashboardMock';
import { ORDER_STATUS } from './showcaseDashboard.constant';

const from = ref<Dayjs | null>(dayjs().subtract(6, 'day'));
const to = ref<Dayjs | null>(dayjs());

const dashboard = computed(() =>
  from.value && to.value ? getDashboardMock(from.value, to.value) : null,
);

const numberFormat = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });

const formatStat = ({ value, unit }: DashboardStat) => {
  if (unit === 'currency') return formatCurrency(value);
  if (unit === 'percent') return `${numberFormat.format(value)}%`;
  return numberFormat.format(value);
};

const formatChange = (change: number) =>
  `${change > 0 ? '+' : ''}${numberFormat.format(change)}% so với kỳ trước`;

const isGoodChange = ({ change, lowerIsBetter }: DashboardStat) =>
  lowerIsBetter ? change < 0 : change > 0;

const revenueSeries = computed(() => [
  { name: 'Doanh thu', data: dashboard.value?.revenueByDay.map(({ value }) => value) ?? [] },
]);

const revenueOptions = computed<ApexOptions>(() => ({
  chart: { toolbar: { show: false }, zoom: { enabled: false } },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 3 },
  xaxis: { categories: dashboard.value?.revenueByDay.map(({ date }) => date) ?? [] },
  yaxis: { labels: { formatter: formatCurrency } },
  tooltip: { y: { formatter: formatCurrency } },
}));

const categorySeries = computed(
  () => dashboard.value?.revenueByCategory.map(({ value }) => value) ?? [],
);

const categoryOptions = computed<ApexOptions>(() => ({
  labels: dashboard.value?.revenueByCategory.map(({ category }) => category) ?? [],
  legend: { position: 'bottom' },
  tooltip: { y: { formatter: formatCurrency } },
}));

const orderColumns: TableColumnType<RecentOrder>[] = [
  { title: 'Mã đơn', dataIndex: 'code', key: 'code' },
  { title: 'Khách hàng', dataIndex: 'customer', key: 'customer', responsive: ['sm'] },
  { title: 'Ngày đặt', dataIndex: 'createdAt', key: 'createdAt', responsive: ['md'] },
  { title: 'Tổng tiền', dataIndex: 'total', key: 'total', align: 'right' },
  { title: 'Trạng thái', dataIndex: 'status', key: 'status', responsive: ['sm'] },
];
</script>

<template>
  <PageList>
    <template #toolbar>
      <div class="showcase-dashboard-view__range">
        <BaseDateRange
          v-model:from="from"
          v-model:to="to"
          from-name="from"
          to-name="to"
          :allow-clear="false"
        />
      </div>
    </template>
    <div
      v-if="dashboard"
      class="showcase-dashboard-view"
    >
      <div class="showcase-dashboard-view__stats">
        <BaseCard
          v-for="stat in dashboard.stats"
          :key="stat.key"
          :data="stat"
          :height="88"
        >
          <BaseStatistic
            :title="stat.title"
            :value="stat.value"
          >
            <template #formatter>{{ formatStat(stat) }}</template>
          </BaseStatistic>
          <span
            class="showcase-dashboard-view__change"
            :class="{
              'showcase-dashboard-view__change--good': isGoodChange(stat),
              'showcase-dashboard-view__change--bad': !isGoodChange(stat),
            }"
          >
            {{ formatChange(stat.change) }}
          </span>
        </BaseCard>
      </div>
      <div class="showcase-dashboard-view__charts">
        <BaseCard
          title="Doanh thu theo ngày"
          :data="dashboard.revenueByDay"
          :height="320"
          class="showcase-dashboard-view__revenue"
        >
          <BaseChart
            type="line"
            :series="revenueSeries"
            :options="revenueOptions"
            :height="320"
          />
        </BaseCard>
        <BaseCard
          title="Doanh thu theo danh mục"
          :data="dashboard.revenueByCategory"
          :height="320"
        >
          <BaseChart
            type="donut"
            :series="categorySeries"
            :options="categoryOptions"
            :height="320"
          />
        </BaseCard>
      </div>
      <section class="showcase-dashboard-view__orders">
        <h2 class="showcase-dashboard-view__heading">Đơn hàng gần đây</h2>
        <BaseTable
          :columns="orderColumns"
          :rows="dashboard.recentOrders"
          :pagination="false"
          :show-index="false"
          row-key="code"
        >
          <template #cell="{ column, record }">
            <template v-if="column.key === 'createdAt'">{{
              formatDate(record.createdAt)
            }}</template>
            <template v-else-if="column.key === 'total'">{{
              formatCurrency(record.total)
            }}</template>
            <BaseTag
              v-else-if="column.key === 'status'"
              :color="ORDER_STATUS[record.status].color"
            >
              {{ ORDER_STATUS[record.status].label }}
            </BaseTag>
            <template v-else>{{ record[column.dataIndex as keyof RecentOrder] }}</template>
          </template>
        </BaseTable>
      </section>
    </div>
  </PageList>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.showcase-dashboard-view {
  @apply flex flex-col gap-4 p-4 md:p-5;
}

.showcase-dashboard-view__range {
  @apply grid w-full grid-cols-1 gap-x-3 sm:max-w-md sm:grid-cols-2;
}

.showcase-dashboard-view__range :deep(.ant-form-item) {
  @apply mb-0;
}

.showcase-dashboard-view__stats {
  @apply grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4;
}

.showcase-dashboard-view__change {
  @apply mt-1 block text-sm;
}

.showcase-dashboard-view__change--good {
  @apply text-success;
}

.showcase-dashboard-view__change--bad {
  @apply text-error;
}

.showcase-dashboard-view__charts {
  @apply grid grid-cols-1 gap-4 xl:grid-cols-3;
}

.showcase-dashboard-view__revenue {
  @apply xl:col-span-2;
}

.showcase-dashboard-view__orders {
  @apply overflow-hidden rounded-lg border border-border;
}

.showcase-dashboard-view__heading {
  @apply border-b border-border px-4 py-3 font-semibold text-heading-text;
}
</style>
