export interface UserData {
  id: number;
  username: string;
  fullname: string;
  type: number;
  permissions: string[];
}

export interface LoginPayload {
  username: string;
  password: string;
}

/** Backend trả về khi đăng nhập. Thông tin người dùng nằm trong jwt_token, quyền lấy bằng API riêng. */
export interface LoginResponse {
  jwt_token: string;
  account_type: number;
}

export interface TokenPayload {
  sub: string;
  userId: number;
  fullName: string;
}

export interface AuthData {
  accessToken: string;
  user: UserData;
}
