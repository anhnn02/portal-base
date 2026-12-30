<script setup lang="ts">
import BaseModal from '@/components/base/BaseModal.vue';

defineProps<{ question: string; action: () => Promise<unknown> }>();
const open = defineModel<boolean>('open', { required: true });
</script>

<template>
  <BaseModal
    v-model:open="open"
    title="Xác nhận"
    :action="action"
  >
    {{ question }}
  </BaseModal>
</template>
