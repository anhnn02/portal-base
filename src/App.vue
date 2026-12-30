<script setup lang="ts">
import { StyleProvider } from '@antdv-next/cssinjs';
import { App, ConfigProvider } from 'antdv-next';
import type { ThemeConfig } from 'antdv-next';
import viVN from 'antdv-next/locale/vi_VN';
import { computed, h } from 'vue';
import { antdTheme } from '@/assets/styles/antdTheme';
import BaseLoadingIcon from '@/components/base/BaseLoadingIcon.vue';
import AppToast from '@/components/layouts/AppToast.vue';
import { useScreen } from '@/composables/useScreen';

const { isMobile } = useScreen();

/** Điện thoại: ô nhập và nút cao 44px, chữ 16px */
const mobileToken = { controlHeightLG: 44, fontSizeLG: 16 };
const theme = computed<ThemeConfig>(() => ({
  ...antdTheme,
  token: { ...antdTheme.token, ...(isMobile.value && mobileToken) },
}));
const renderLoading = () => h(BaseLoadingIcon);
</script>

<template>
  <StyleProvider layer>
    <ConfigProvider
      :locale="viVN"
      :theme="theme"
      :component-size="isMobile ? 'large' : 'middle'"
      :spin="{ indicator: renderLoading }"
      :button="{ loadingIcon: renderLoading }"
    >
      <App>
        <AppToast />
        <RouterView />
      </App>
    </ConfigProvider>
  </StyleProvider>
</template>
