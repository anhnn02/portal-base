<script setup lang="ts">
import { FormItem, Select } from 'antdv-next';
import type { SelectProps } from 'antdv-next';
import { useField } from 'vee-validate';
import { computed } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    name: string;
    label?: string;
    required?: boolean;
    options: { label: string; value: number | string }[];
    loading?: boolean;
    error?: Error | null;
    layout?: 'vertical' | 'horizontal';
  }>(),
  { label: undefined, error: null, layout: 'vertical' },
);
defineEmits<{ retry: [] }>();

const { value, errorMessage } = useField<SelectProps['value']>(() => props.name);

const helpText = computed(
  () => errorMessage.value || (props.error ? 'Không tải được danh sách' : undefined),
);

const getSelectedText = (selected: unknown) => {
  const option = props.options.find((item) => item.value === selected);
  if (option) return option.label;
  if (props.loading) return 'Đang tải...';
  return props.error ? 'Không tải được tên' : String(selected);
};
</script>

<template>
  <FormItem
    :label="label"
    :required="required"
    :validate-status="helpText ? 'error' : undefined"
    :help="helpText"
    :layout="layout"
    :colon="false"
    label-align="start"
  >
    <Select
      v-bind="$attrs"
      :id="name"
      v-model:value="value"
      :options="options"
      :loading="loading"
    >
      <template #labelRender="{ value: selected }">{{ getSelectedText(selected) }}</template>
      <template #notFoundContent>
        <div class="base-select__empty">
          {{ error ? 'Không tải được danh sách' : 'Không có dữ liệu' }}
          <BaseButton
            v-if="error"
            label="Thử lại"
            variant="secondary"
            @click="$emit('retry')"
          />
        </div>
      </template>
    </Select>
  </FormItem>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-select__empty {
  @apply flex items-center justify-between gap-2 py-1;
}
</style>
