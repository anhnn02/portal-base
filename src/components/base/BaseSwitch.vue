<script setup lang="ts">
import { FormItem, Switch } from 'antdv-next';
import { useField } from 'vee-validate';

defineOptions({ inheritAttrs: false });

interface Props {
  name: string;
  label?: string;
  checked?: boolean;
}

const props = withDefaults(defineProps<Props>(), { label: '', checked: undefined });
defineEmits<{ 'update:checked': [checked: boolean] }>();

const { value, errorMessage } = useField<boolean>(() => props.name, undefined, {
  syncVModel: 'checked',
});
</script>

<template>
  <FormItem
    :label="label"
    :validate-status="errorMessage ? 'error' : undefined"
    :help="errorMessage"
    layout="vertical"
  >
    <Switch
      v-bind="$attrs"
      :id="name"
      :checked="value"
      @update:checked="value = Boolean($event)"
    />
  </FormItem>
</template>
