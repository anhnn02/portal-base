import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { IS_AUTH_DISABLED } from '@/constants/app';
import { STORAGE_KEYS } from '@/constants/storage';
import type { Permission } from '@/constants/permission';
import type { AuthData, UserData } from '@/types/user';

export const useUserStore = defineStore(
  'user',
  () => {
    const user = ref<UserData | null>(null);
    const accessToken = ref<string>('');

    const isLoggedIn = computed(() => Boolean(accessToken.value && user.value));
    const permissions = computed<string[]>(() => user.value?.permissions ?? []);
    const displayName = computed(() => user.value?.fullname ?? user.value?.username ?? '');

    /** Chỉ ghi đè phần có trong payload: API lấy quyền không trả tên người dùng */
    const setUserData = (payload: Partial<UserData>) => {
      if (user.value) user.value = { ...user.value, ...payload };
    };

    const setAuthData = (payload: AuthData) => {
      user.value = payload.user;
      accessToken.value = payload.accessToken;
    };

    const hasPermission = (keys: Permission | Permission[], acceptAll = false): boolean => {
      const list = Array.isArray(keys) ? keys : [keys];
      if (IS_AUTH_DISABLED || !list.length) return true;
      const owned = permissions.value;
      return acceptAll
        ? list.every((key) => owned.includes(key))
        : list.some((key) => owned.includes(key));
    };

    function $reset() {
      user.value = null;
      accessToken.value = '';
    }

    return {
      user,
      accessToken,
      isLoggedIn,
      permissions,
      displayName,
      hasPermission,
      setAuthData,
      setUserData,
      $reset,
    };
  },
  {
    persist: {
      key: STORAGE_KEYS.USER_INFO,
      storage: localStorage,
      pick: ['user', 'accessToken'],
    },
  },
);
