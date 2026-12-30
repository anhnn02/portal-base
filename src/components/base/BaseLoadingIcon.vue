<template>
  <span class="base-loading-icon" />
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.base-loading-icon {
  @apply inline-block size-[1em] animate-[base-loading-icon-rotate_0.8s_linear_infinite] rounded-full border-[0.12em] border-current/25 border-t-current;
}

@keyframes base-loading-icon-rotate {
  to {
    transform: rotate(360deg);
  }
}
</style>
