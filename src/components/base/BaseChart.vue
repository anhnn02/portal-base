<script setup lang="ts">
import { theme } from 'antdv-next';
import type { ApexOptions } from 'apexcharts';
import { computed } from 'vue';
import VueApexCharts from 'vue3-apexcharts';

const props = defineProps<{
  type: NonNullable<ApexOptions['chart']>['type'];
  series: NonNullable<ApexOptions['series']>;
  height: number;
  options?: ApexOptions;
}>();

const { token } = theme.useToken();

const chartOptions = computed<ApexOptions>(() => ({
  colors: [
    token.value.colorPrimary,
    token.value.colorSuccess,
    token.value.colorWarning,
    token.value.colorError,
    token.value.colorTextSecondary,
  ],
  ...props.options,
  chart: {
    fontFamily: 'inherit',
    foreColor: token.value.colorTextSecondary,
    ...props.options?.chart,
  },
  grid: { borderColor: token.value.colorBorderSecondary, ...props.options?.grid },
}));
</script>

<template>
  <VueApexCharts
    :type="type"
    :series="series"
    :height="height"
    :options="chartOptions"
  />
</template>
