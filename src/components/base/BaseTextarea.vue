<script setup lang="ts">
import { FormItem, TextArea } from 'antdv-next';
import { useField } from 'vee-validate';

defineOptions({ inheritAttrs: false });

interface Props {
  name: string;
  label?: string;
  modelValue?: string;
}

const props = withDefaults(defineProps<Props>(), { label: '', modelValue: undefined });
defineEmits<{ 'update:modelValue': [value: string] }>();

const { value, errorMessage } = useField<string>(() => props.name, undefined, { syncVModel: true });
</script>

<template>
  <FormItem
    :label="label"
    :validate-status="errorMessage ? 'error' : undefined"
    :help="errorMessage"
    layout="vertical"
  >
    <!-- @vue-expect-error id là thuộc tính HTML, kiểu của TextArea chưa khai báo nhưng vẫn truyền xuống thẻ textarea -->
    <TextArea
      v-bind="$attrs"
      :id="name"
      :value="value"
      @update:value="value = String($event ?? '')"
    />
  </FormItem>
</template>
