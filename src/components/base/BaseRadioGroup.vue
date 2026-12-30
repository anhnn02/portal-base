<script setup lang="ts">
import { FormItem, RadioGroup } from 'antdv-next';
import { useField } from 'vee-validate';

defineOptions({ inheritAttrs: false });

interface Props {
  name: string;
  label?: string;
  required?: boolean;
  modelValue?: string | number | boolean;
}

const props = withDefaults(defineProps<Props>(), { label: '', modelValue: undefined });
defineEmits<{ 'update:modelValue': [value: string | number | boolean] }>();

const { value, errorMessage } = useField<string | number | boolean>(() => props.name, undefined, {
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
    <RadioGroup
      v-bind="$attrs"
      :id="name"
      v-model:value="value"
    />
  </FormItem>
</template>
