export const API_ERROR_CODE = {
  UNKNOWN: -1,
  NETWORK: -2,
  TIMEOUT: -3,
  SUCCESS: 0,
} as const;

/** Phần lớn API trả 0, nhóm API ứng dụng tích hợp có thể trả 200 */
export const API_SUCCESS_CODES: number[] = [API_ERROR_CODE.SUCCESS, 200];

export const PRODUCT_ERROR_CODE = {
  IN_USE: 100001,
  NOT_EXIST: 100002,
  NAME_EXISTED: 100003,
} as const;
