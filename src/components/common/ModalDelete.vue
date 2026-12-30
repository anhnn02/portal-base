<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue';

defineProps<{ action: () => Promise<unknown> }>();
const open = defineModel<boolean>('open', { required: true });
</script>

<template>
  <BaseModal
    v-model:open="open"
    title="Xác nhận xóa"
    ok-text="Xóa"
    :ok-button-props="{ danger: true }"
    :action="action"
  >
    Bạn có chắc muốn xóa?
  </BaseModal>
</template>
