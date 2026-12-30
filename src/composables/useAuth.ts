/**
 * useAuth - domain composable cho auth.
 * Wrap useAsync + authService, dong bo ket qua vao userStore.
 * Loi API da duoc useApi bao, man hinh khong bao lai.
 */

import type { AxiosRequestConfig } from 'axios';
import { useAsync } from '@/composables/useAsync';
import { authService } from '@/services/authService';
import { API_URL } from '@/constants/apiUrl';
import { useUserStore } from '@/store/userStore';
import type { AuthData, LoginPayload, UserData } from '@/types/user';

export const useAuth = () => {
  const userStore = useUserStore();

  const loginState = useAsync<AuthData, [LoginPayload]>(async (payload) => {
    const res = await authService.login(payload);
    userStore.setAuthData(res);
    return res;
  });

  const meState = useAsync<Pick<UserData, 'permissions'>, []>(async () => {
    const user = await authService.me();
    userStore.setUserData(user);
    return user;
  });

  const logoutState = useAsync<void, []>(async () => {
    userStore.$reset();
  });

  return {
    login: loginState,
    me: meState,
    logout: logoutState,
    userStore,
  };
};

/** API trả 403 thì quyền có thể vừa đổi: lấy lại quyền, chạy ngầm. 403 của chính me() thì bỏ qua. */
export const refreshPermissions = async (failedRequest: AxiosRequestConfig) => {
  if (failedRequest.url === API_URL.ME) return;
  try {
    useUserStore().setUserData(await authService.me({ skipError: true }));
  } catch {
    // Giữ quyền đang có
  }
};
