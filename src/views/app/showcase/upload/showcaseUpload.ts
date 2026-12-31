import type { UploadRule } from './showcaseUpload.constant';

export const toAccept = ({ extensions }: UploadRule) =>
  extensions.map((extension) => `.${extension}`).join(',');

export const describeRule = ({ extensions, maxSizeMb, maxCount }: UploadRule) =>
  `Định dạng ${extensions.join(', ').toUpperCase()}, tối đa ${maxSizeMb}MB mỗi file, ${maxCount} file.`;

export const getUploadError = (file: File, { extensions, maxSizeMb }: UploadRule) => {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!extensions.includes(extension)) {
    return `${file.name}: chỉ nhận định dạng ${extensions.join(', ').toUpperCase()}`;
  }
  if (file.size > maxSizeMb * 1024 * 1024) {
    return `${file.name}: dung lượng vượt quá ${maxSizeMb}MB`;
  }
  return '';
};

export const readAsDataUrl = (file: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
