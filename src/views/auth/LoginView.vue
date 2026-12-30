<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useForm } from 'vee-validate';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import { useAuth } from '@/composables/useAuth';
import { ROUTE_NAME } from '@/constants/router';
import { loginSchema } from '@/schemas/authSchema';

const router = useRouter();
const { login } = useAuth();

const { handleSubmit } = useForm({
  validationSchema: loginSchema,
});

const onSubmit = handleSubmit(async (values) => {
  const { success } = await login.run(values);
  if (!success) return;
  router.push({ name: ROUTE_NAME.DASHBOARD });
});
</script>

<template>
  <form
    class="login-view"
    @submit.prevent="onSubmit"
  >
    <h1 class="login-view__title">Đăng nhập</h1>
    <BaseInput
      name="username"
      label="Tài khoản"
      placeholder="Nhập tài khoản"
      autocomplete="username"
    />
    <BaseInput
      name="password"
      label="Mật khẩu"
      type="password"
      placeholder="Nhập mật khẩu"
      autocomplete="current-password"
    />
    <BaseButton
      type="submit"
      label="Đăng nhập"
      block
      :loading="login.loading.value"
    />
  </form>
</template>

<style scoped>
@reference '@/assets/styles/main.css';

.login-view {
  @apply w-full max-w-sm rounded-lg border border-border bg-surface p-8 shadow-sm;
}

.login-view__title {
  @apply mb-6 text-2xl font-bold text-primary-text;
}
</style>
