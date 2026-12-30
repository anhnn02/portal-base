<script setup lang="ts">
import { StyleProvider } from '@antdv-next/cssinjs';
import { App as AApp, ConfigProvider as AConfigProvider } from 'antdv-next';
import viVN from 'antdv-next/locale/vi_VN';
import { antdTheme } from '@/assets/styles/antdTheme';
import ErrorToast from '@/components/common/ErrorToast.vue';
</script>

<template>
  <StyleProvider layer>
    <AConfigProvider
      :locale="viVN"
      :theme="antdTheme"
    >
      <AApp>
        <ErrorToast />
        <RouterView />
      </AApp>
    </AConfigProvider>
  </StyleProvider>
</template>
