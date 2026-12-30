<script setup lang="ts">
import { FormItem, InputNumber } from 'antdv-next';
import { useField } from 'vee-validate';

defineOptions({ inheritAttrs: false });

interface Props {
  name: string;
  label?: string;
  required?: boolean;
  modelValue?: number | null;
}

const props = withDefaults(defineProps<Props>(), { label: '', modelValue: undefined });
defineEmits<{ 'update:modelValue': [value: number | null] }>();

const { value, errorMessage } = useField<number | null>(() => props.name, undefined, {
  syncVModel: true,
});
</script>

<template>
  <FormItem
    :label="label"
    :required="required"
    :validate-status="errorMessage ? 'error' : undefined"
    :help="errorMessage"
    layout="vertical"
  >
    <!-- @vue-expect-error id là thuộc tính HTML, kiểu của InputNumber chưa khai báo nhưng vẫn truyền xuống thẻ input -->
    <InputNumber
      v-bind="$attrs"
      :id="name"
      v-model:value="value"
    />
  </FormItem>
</template>
