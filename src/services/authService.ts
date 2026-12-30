import type { AxiosRequestConfig } from 'axios';
import { useApi } from '@/composables/useApi';
import { API_URL } from '@/constants/apiUrl';
import type { AuthData, LoginPayload, LoginResponse, TokenPayload, UserData } from '@/types/user';
import { decodeToken } from '@/utils/token';

export const authService = {
  login: async (payload: LoginPayload): Promise<AuthData> => {
    const { data } = await useApi().post<LoginResponse>(API_URL.LOGIN, payload);
    const { userId, sub, fullName } = decodeToken<TokenPayload>(data.jwt_token);
    return {
      accessToken: data.jwt_token,
      user: {
        id: userId,
        username: sub,
        fullname: fullName,
        type: data.account_type,
        permissions: [],
      },
    };
  },
  me: async (config?: AxiosRequestConfig) =>
    (
      await useApi().get<Pick<UserData, 'permissions'>>(API_URL.ME, {
        keepOnRouteChange: true,
        ...config,
      })
    ).data,
};
