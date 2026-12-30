<script setup lang="ts">
import { DatePicker, FormItem } from 'antdv-next';
import { useField } from 'vee-validate';
import { DATE_FORMAT } from '@/constants/app';
import type { Dayjs } from '@/utils/dayjs';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{ name: string; label?: string; required?: boolean; modelValue?: Dayjs | null }>(),
  {
    label: '',
    modelValue: undefined,
  },
);
defineEmits<{ 'update:modelValue': [value: Dayjs | null] }>();

const { value, errorMessage } = useField<Dayjs | null>(() => props.name, undefined, {
  syncVModel: true,
});

const handleChange = (selected: unknown) => {
  value.value = selected as Dayjs | null;
};
</script>

<template>
  <div class="base-date-picker">
    <FormItem
      :label="label"
      :required="required"
      :validate-status="errorMessage ? 'error' : undefined"
      :help="errorMessage"
      layout="vertical"
    >
      <DatePicker
        v-bind="$attrs"
        :id="name"
        :value="value ?? null"
        :format="DATE_FORMAT"
        @update:value="handleChange"
      />
    </FormItem>
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-date-picker :deep(.ant-picker) {
  @apply w-full;
}
</style>
