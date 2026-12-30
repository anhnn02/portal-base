<script setup lang="ts">
import { TimePicker, FormItem } from 'antdv-next';
import { useField } from 'vee-validate';
import { TIME_FORMAT } from '@/constants/app';
import type { Dayjs } from '@/utils/dayjs';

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

const handleChange = (selected: unknown) => {
  value.value = selected as Dayjs | null;
};
</script>

<template>
  <div class="base-time-picker">
    <FormItem
      :label="label"
      :validate-status="errorMessage ? 'error' : undefined"
      :help="errorMessage"
      layout="vertical"
    >
      <TimePicker
        v-bind="$attrs"
        :id="name"
        :value="value ?? null"
        :format="TIME_FORMAT"
        @update:value="handleChange"
      />
    </FormItem>
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-time-picker :deep(.ant-picker) {
  @apply w-full;
}
</style>
