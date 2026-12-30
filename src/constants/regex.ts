/** Regex dùng chung. Không viết regex trực tiếp ở nơi khác, thêm vào đây rồi import */
export const REGEX = {
  /** Email chuẩn RFC 5322 simplified. */
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

  /** Số điện thoại Việt Nam — 0 hoặc +84 prefix, 9-10 số. */
  PHONE_VN: /^(0|\+84)(3|5|7|8|9)[0-9]{8}$/,

  /** Số điện thoại quốc tế — flexible, 8-15 số. */
  PHONE_INTL: /^\+?[0-9]{8,15}$/,

  /** URL chuẩn http/https. */
  URL: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/,

  /** Username — chữ cái, số, underscore, dot, 3-30 ký tự. */
  USERNAME: /^[a-zA-Z0-9._]{3,30}$/,

  /** Password — ít nhất 8 ký tự, có chữ hoa, chữ thường, số. */
  PASSWORD_STRONG: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,

  /** Slug — chữ thường, số, dash, 1-100 ký tự. */
  SLUG: /^[a-z0-9-]{1,100}$/,

  /** Hex color (#RGB hoặc #RRGGBB). */
  HEX_COLOR: /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/,

  /** IPv4. */
  IPV4: /^(\d{1,3}\.){3}\d{1,3}$/,

  /** Chỉ chữ cái và khoảng trắng (full name). */
  FULL_NAME: /^[a-zA-ZÀ-ỹ\s]+$/,

  /** Chỉ chữ số. */
  DIGITS: /^\d+$/,

  /** Chữ (có dấu), số và khoảng trắng, không ký tự đặc biệt. */
  NO_SPECIAL_CHARACTER: /^[\p{L}\p{N}\s]+$/u,

  /** Số nguyên dương. */
  POSITIVE_INT: /^[1-9][0-9]*$/,
} as const;
