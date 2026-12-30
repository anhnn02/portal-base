<script setup lang="ts">
import BaseIcon from '@/components/base/BaseIcon.vue';
import type { ToastType } from '@/types/toast';

defineProps<{
  type: ToastType;
  message: string;
  isPaused?: boolean;
}>();
defineEmits<{ closeToast: [] }>();

const iconClass: Record<ToastType, string> = {
  success: 'base-toast__icon--success',
  error: 'base-toast__icon--error',
  warning: 'base-toast__icon--warning',
  info: 'base-toast__icon--info',
};
</script>

<template>
  <div
    :role="type === 'error' ? 'alert' : 'status'"
    class="base-toast"
  >
    <BaseIcon
      :name="type"
      size="lg"
      class="base-toast__icon"
      :class="iconClass[type]"
    />
    <p class="base-toast__message">
      {{ message }}
    </p>
    <button
      type="button"
      aria-label="Đóng thông báo"
      class="base-toast__close"
      @click="$emit('closeToast')"
    >
      <BaseIcon
        name="close"
        size="md"
      />
    </button>
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-toast {
  @apply flex w-89 max-w-[calc(100vw-2rem)] items-start gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-lg;
}

.base-toast__icon {
  @apply shrink-0;
}

.base-toast__icon--success {
  @apply text-success;
}

.base-toast__icon--error {
  @apply text-error;
}

.base-toast__icon--warning {
  @apply text-warning;
}

.base-toast__icon--info {
  @apply text-primary;
}

.base-toast__message {
  @apply flex-1 text-sm leading-5 text-primary-text;
}

.base-toast__close {
  @apply -mr-1 shrink-0 rounded p-0.5 text-secondary-text hover:bg-body hover:text-primary-text;
}
</style>
