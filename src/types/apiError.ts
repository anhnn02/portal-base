/** Mọi lỗi API đều về kiểu này, dù lỗi nằm ở HTTP status hay ở code trong body. */
export class ApiError extends Error {
  readonly name = 'ApiError';
  /** code trong body. Body không có thì là HTTP status, mất mạng và quá thời gian thì là số âm. */
  readonly code: number;
  readonly data?: unknown;
  /** HTTP status, không có khi backend trả HTTP 200 hoặc không trả lời */
  readonly status?: number;

  constructor(code: number, message: string, data?: unknown, status?: number) {
    super(message);
    this.code = code;
    this.data = data;
    this.status = status;
  }

  /** So với cả code trong body lẫn HTTP status */
  is(code: number): boolean {
    return this.code === code || this.status === code;
  }
}
