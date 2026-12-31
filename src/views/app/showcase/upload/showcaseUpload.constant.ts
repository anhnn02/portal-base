export interface UploadRule {
  extensions: string[];
  maxSizeMb: number;
  maxCount: number;
}

export const AVATAR_RULE: UploadRule = {
  extensions: ['jpg', 'jpeg', 'png'],
  maxSizeMb: 2,
  maxCount: 1,
};

export const GALLERY_RULE: UploadRule = {
  extensions: ['jpg', 'jpeg', 'png'],
  maxSizeMb: 5,
  maxCount: 6,
};

export const ATTACHMENT_RULE: UploadRule = {
  extensions: ['pdf', 'xlsx', 'docx'],
  maxSizeMb: 10,
  maxCount: 5,
};

export const IMPORT_RULE: UploadRule = { extensions: ['xlsx'], maxSizeMb: 5, maxCount: 1 };
