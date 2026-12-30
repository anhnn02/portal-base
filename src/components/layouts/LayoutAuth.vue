<template>
  <div class="layout-auth">
    <RouterView />
  </div>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.layout-auth {
  @apply flex min-h-screen items-center justify-center bg-body;
}
</style>
