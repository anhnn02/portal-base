export const SHOWCASE_FORM_LIMIT = {
  FULL_NAME: 50,
  EMAIL: 100,
  REFERRER_NAME: 50,
  BIO: 500,
  EXPERIENCE_MIN: 0,
  EXPERIENCE_MAX: 50,
  SKILLS_MAX: 3,
} as const;

export const DEPARTMENT_OPTIONS = [
  { label: 'Kinh doanh', value: 'sales' },
  { label: 'Kỹ thuật', value: 'engineering' },
  { label: 'Nhân sự', value: 'hr' },
  { label: 'Kế toán', value: 'accounting' },
];

export const SKILL_OPTIONS = [
  { label: 'Vue', value: 'vue' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'Node.js', value: 'nodejs' },
  { label: 'SQL', value: 'sql' },
  { label: 'Docker', value: 'docker' },
];

export const GENDER = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other',
} as const;

export const GENDER_OPTIONS = [
  { label: 'Nam', value: GENDER.MALE },
  { label: 'Nữ', value: GENDER.FEMALE },
  { label: 'Khác', value: GENDER.OTHER },
];

export const WORK_DAY_OPTIONS = [
  { label: 'Thứ 2', value: 'mon' },
  { label: 'Thứ 3', value: 'tue' },
  { label: 'Thứ 4', value: 'wed' },
  { label: 'Thứ 5', value: 'thu' },
  { label: 'Thứ 6', value: 'fri' },
  { label: 'Thứ 7', value: 'sat' },
];
