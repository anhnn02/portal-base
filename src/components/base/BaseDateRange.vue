<script setup lang="ts">
import { DatePicker, FormItem } from 'antdv-next';
import { useField } from 'vee-validate';
import { DATE_FORMAT } from '@/constants/app';
import type { Dayjs } from '@/utils/dayjs';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{ fromName: string; toName: string; from?: Dayjs | null; to?: Dayjs | null }>(),
  { from: undefined, to: undefined },
);
defineEmits<{ 'update:from': [value: Dayjs | null]; 'update:to': [value: Dayjs | null] }>();

const { value: fromValue, errorMessage: fromError } = useField<Dayjs | null>(
  () => props.fromName,
  undefined,
  { syncVModel: 'from' },
);
const { value: toValue, errorMessage: toError } = useField<Dayjs | null>(
  () => props.toName,
  undefined,
  { syncVModel: 'to' },
);

const handleFromChange = (selected: unknown) => {
  fromValue.value = selected as Dayjs | null;
};
const handleToChange = (selected: unknown) => {
  toValue.value = selected as Dayjs | null;
};

const isAfterTo = (date: Dayjs) => Boolean(toValue.value && date.isAfter(toValue.value, 'day'));
const isBeforeFrom = (date: Dayjs) =>
  Boolean(fromValue.value && date.isBefore(fromValue.value, 'day'));
</script>

<template>
  <div class="base-date-range">
    <FormItem
      label="Từ ngày"
      :validate-status="fromError ? 'error' : undefined"
      :help="fromError"
      layout="vertical"
    >
      <DatePicker
        v-bind="$attrs"
        :id="fromName"
        :value="fromValue ?? null"
        :format="DATE_FORMAT"
        :disabled-date="isAfterTo"
        @update:value="handleFromChange"
      />
    </FormItem>
  </div>
  <div class="base-date-range">
    <FormItem
      label="Đến ngày"
      :validate-status="toError ? 'error' : undefined"
      :help="toError"
      layout="vertical"
    >
      <DatePicker
        v-bind="$attrs"
        :id="toName"
        :value="toValue ?? null"
        :format="DATE_FORMAT"
        :disabled-date="isBeforeFrom"
        @update:value="handleToChange"
      />
    </FormItem>
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-date-range :deep(.ant-picker) {
  @apply w-full;
}
</style>
