/** Đọc thông tin trong JWT. Phải giải mã UTF-8, không thì tên tiếng Việt bị lỗi chữ. */
export const decodeToken = <T>(token: string): T => {
  const payload = token.split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/');
  const bytes = Uint8Array.from(atob(payload), (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
};
