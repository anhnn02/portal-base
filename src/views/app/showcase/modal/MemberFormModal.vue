<script setup lang="ts">
import { useForm } from 'vee-validate';
import { watch } from 'vue';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseModal from '@/components/base/BaseModal.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import { memberSchema } from './memberSchema';
import { MEMBER_ROLE_OPTIONS, type Member } from './showcaseModal.constant';

const props = defineProps<{ action: (member: Member) => Promise<unknown> }>();
const open = defineModel<boolean>('open', { required: true });

const { handleSubmit, resetForm } = useForm({ validationSchema: memberSchema });

const submitForm = handleSubmit(async (member) => {
  await props.action(member);
  return true;
});

const handleOk = async () => (await submitForm()) ?? false;

watch(open, (isOpen) => {
  if (!isOpen) resetForm();
});
</script>

<template>
  <BaseModal
    v-model:open="open"
    title="Thêm thành viên"
    ok-text="Lưu"
    :action="handleOk"
  >
    <BaseInput
      name="name"
      label="Họ tên"
      required
      placeholder="Nhập họ tên"
    />
    <BaseInput
      name="email"
      label="Email"
      required
      placeholder="Nhập email"
    />
    <BaseSelect
      name="role"
      label="Vai trò"
      required
      placeholder="Chọn vai trò"
      :options="MEMBER_ROLE_OPTIONS"
    />
  </BaseModal>
</template>
