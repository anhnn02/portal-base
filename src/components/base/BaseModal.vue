<script setup lang="ts">
import { Modal } from 'antdv-next';
import { ref } from 'vue';

const props = defineProps<{ title: string; okText?: string; action: () => Promise<unknown> }>();
const open = defineModel<boolean>('open', { required: true });
const isRunning = ref(false);

const handleOk = async () => {
  isRunning.value = true;
  try {
    const result = await props.action();
    if (result !== false) open.value = false;
  } finally {
    isRunning.value = false;
  }
};
</script>

<template>
  <Modal
    v-model:open="open"
    :title="title"
    :ok-text="okText ?? 'Đồng ý'"
    cancel-text="Hủy"
    :confirm-loading="isRunning"
    centered
    :styles="{ body: { maxHeight: 'calc(100dvh - 180px)', overflowY: 'auto' } }"
    @ok="handleOk"
  >
    <slot />
  </Modal>
</template>
