<script setup lang="ts">
import { Empty } from 'antdv-next';
import BaseButton from '@/components/base/BaseButton.vue';

withDefaults(defineProps<{ message?: string }>(), { message: 'Không tải được dữ liệu' });
defineEmits<{ retry: [] }>();
</script>

<template>
  <Empty :description="message">
    <BaseButton
      label="Thử lại"
      variant="secondary"
      @click="$emit('retry')"
    />
  </Empty>
</template>
