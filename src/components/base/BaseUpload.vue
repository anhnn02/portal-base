<script setup lang="ts">
import { FormItem, Upload } from 'antdv-next';
import type { UploadFile } from 'antdv-next';
import { useField } from 'vee-validate';
import BaseButton from '@/components/base/BaseButton.vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{ name: string; label?: string; modelValue?: UploadFile[]; disabled?: boolean }>(),
  { label: '', modelValue: undefined, disabled: undefined },
);
defineEmits<{ 'update:modelValue': [value: UploadFile[]] }>();

const { value, errorMessage } = useField<UploadFile[] | undefined>(() => props.name, undefined, {
  syncVModel: true,
});

const keepLocal = () => false;
</script>

<template>
  <FormItem
    :label="label"
    :validate-status="errorMessage ? 'error' : undefined"
    :help="errorMessage"
    layout="vertical"
  >
    <Upload
      :id="name"
      :before-upload="keepLocal"
      v-bind="$attrs"
      :file-list="value ?? []"
      :disabled="disabled"
      @update:file-list="value = $event"
    >
      <BaseButton
        label="Chọn file"
        icon="upload"
        variant="secondary"
        :disabled="disabled"
      />
    </Upload>
  </FormItem>
</template>
