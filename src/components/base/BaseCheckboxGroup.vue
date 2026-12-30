<script setup lang="ts">
import { FormItem, CheckboxGroup } from 'antdv-next';
import { useField } from 'vee-validate';

defineOptions({ inheritAttrs: false });

interface Props {
  name: string;
  label?: string;
  modelValue?: (string | number | boolean)[];
}

const props = withDefaults(defineProps<Props>(), { label: '', modelValue: undefined });
defineEmits<{ 'update:modelValue': [value: (string | number | boolean)[]] }>();

const { value, errorMessage } = useField<(string | number | boolean)[]>(
  () => props.name,
  undefined,
  { syncVModel: true },
);
</script>

<template>
  <FormItem
    :label="label"
    :validate-status="errorMessage ? 'error' : undefined"
    :help="errorMessage"
    layout="vertical"
  >
    <!-- @vue-expect-error id là thuộc tính HTML, kiểu của CheckboxGroup chưa khai báo nhưng vẫn truyền xuống thẻ bọc nhóm -->
    <CheckboxGroup
      v-bind="$attrs"
      :id="name"
      v-model:value="value"
    />
  </FormItem>
</template>
