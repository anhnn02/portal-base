<script setup lang="ts">
import { App as AApp } from 'antdv-next';
import { setErrorNotifier } from '@/utils/reportError';

/** Hiện toast khi app có lỗi không lường trước. Gộp vào useToast ở giai đoạn 1 */
const { message } = AApp.useApp();

setErrorNotifier((errorCode) => {
  message.error({
    content: `Có lỗi xảy ra, vui lòng thử lại. Mã lỗi: ${errorCode}`,
    duration: 8,
  });
});
</script>

<template>
  <span hidden />
</template>
