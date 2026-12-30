<script setup lang="ts">
import { FormItem, TreeSelect } from 'antdv-next';
import type { TreeSelectProps } from 'antdv-next';
import { useField } from 'vee-validate';
import { computed } from 'vue';
import BaseButton from '@/components/base/BaseButton.vue';

defineOptions({ inheritAttrs: false });

interface Props {
  name: string;
  label?: string;
  modelValue?: TreeSelectProps['value'];
  error?: Error | null;
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  modelValue: undefined,
  error: null,
});
defineEmits<{ 'update:modelValue': [value: TreeSelectProps['value']]; retry: [] }>();

const { value, errorMessage } = useField<TreeSelectProps['value']>(() => props.name, undefined, {
  syncVModel: true,
});

const helpText = computed(
  () => errorMessage.value || (props.error ? 'Không tải được danh sách' : undefined),
);
</script>

<template>
  <FormItem
    :label="label"
    :validate-status="helpText ? 'error' : undefined"
    :help="helpText"
    layout="vertical"
  >
    <TreeSelect
      v-bind="$attrs"
      :id="name"
      v-model:value="value"
    >
      <template #notFoundContent>
        <div class="base-tree-select__empty">
          {{ error ? 'Không tải được danh sách' : 'Không có dữ liệu' }}
          <BaseButton
            v-if="error"
            label="Thử lại"
            variant="secondary"
            @click="$emit('retry')"
          />
        </div>
      </template>
    </TreeSelect>
  </FormItem>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-tree-select__empty {
  @apply flex items-center justify-between gap-2 py-1;
}
</style>
