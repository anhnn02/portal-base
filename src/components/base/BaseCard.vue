<script setup lang="ts" generic="T">
import { Card, Empty } from 'antdv-next';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseSkeleton from '@/components/base/BaseSkeleton.vue';
import BaseSpin from '@/components/base/BaseSpin.vue';

defineProps<{ data?: T | null; loading?: boolean; error?: Error | null; height: number }>();
defineEmits<{ retry: [] }>();
defineSlots<{ default: (props: { data: T }) => unknown }>();
</script>

<template>
  <Card>
    <div :style="{ height: `${height}px` }">
      <div
        v-if="error"
        class="base-card__error"
      >
        <Empty description="Không tải được dữ liệu"
          ><BaseButton
            label="Thử lại"
            variant="secondary"
            @click="$emit('retry')"
        /></Empty>
      </div>
      <BaseSkeleton
        v-else-if="loading && data === null"
        variant="block"
      />
      <BaseSpin
        v-else-if="data !== null"
        :spinning="Boolean(loading)"
        ><slot :data="data as T"
      /></BaseSpin>
    </div>
  </Card>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-card__error {
  @apply flex h-full items-center justify-center;
}
</style>
