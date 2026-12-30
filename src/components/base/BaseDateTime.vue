<script setup lang="ts">
import { DatePicker, FormItem, TimePicker } from 'antdv-next';
import { useField } from 'vee-validate';
import { DATE_FORMAT, TIME_FORMAT } from '@/constants/app';
import dayjs, { type Dayjs } from '@/utils/dayjs';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{ name: string; label?: string; modelValue?: Dayjs | null }>(),
  {
    label: '',
    modelValue: undefined,
  },
);
defineEmits<{ 'update:modelValue': [value: Dayjs | null] }>();

const { value, errorMessage } = useField<Dayjs | null>(() => props.name, undefined, {
  syncVModel: true,
});

const withTime = (date: Dayjs, time: Dayjs) =>
  date.hour(time.hour()).minute(time.minute()).second(time.second());

const handleDateChange = (selected: unknown) => {
  const date = selected as Dayjs | null;
  value.value = date && withTime(date, value.value ?? date.startOf('day'));
};
const handleTimeChange = (selected: unknown) => {
  const time = selected as Dayjs | null;
  const date = value.value ?? dayjs();
  value.value = time ? withTime(date, time) : date.startOf('day');
};
</script>

<template>
  <div class="base-date-time">
    <FormItem
      :label="label"
      :validate-status="errorMessage ? 'error' : undefined"
      :help="errorMessage"
      layout="vertical"
    >
      <div class="base-date-time__inputs">
        <DatePicker
          v-bind="$attrs"
          :id="name"
          :value="value ?? null"
          :format="DATE_FORMAT"
          @update:value="handleDateChange"
        />
        <TimePicker
          v-bind="$attrs"
          :id="`${name}-time`"
          :value="value ?? null"
          :format="TIME_FORMAT"
          @update:value="handleTimeChange"
        />
      </div>
    </FormItem>
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-date-time__inputs {
  @apply grid grid-cols-2 gap-2;
}
</style>
