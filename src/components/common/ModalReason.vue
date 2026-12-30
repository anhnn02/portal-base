<script setup lang="ts">
import { useForm } from 'vee-validate';
import { watch } from 'vue';
import * as yup from 'yup';
import BaseModal from '@/components/base/BaseModal.vue';
import BaseTextarea from '@/components/base/BaseTextarea.vue';

const props = defineProps<{ action: (reason: string) => Promise<unknown> }>();
const open = defineModel<boolean>('open', { required: true });

const { validate, resetForm, values } = useForm<{ reason: string }>({
  validationSchema: yup.object({ reason: yup.string().trim().required('Vui lòng nhập lý do') }),
  initialValues: { reason: '' },
});

const handleOk = async () => {
  const { valid } = await validate();
  return valid ? props.action(values.reason!.trim()) : false;
};

watch(open, (isOpen) => {
  if (isOpen) resetForm();
});
</script>

<template>
  <BaseModal
    v-model:open="open"
    title="Nhập lý do"
    :action="handleOk"
  >
    <BaseTextarea
      name="reason"
      label="Lý do"
    />
  </BaseModal>
</template>
