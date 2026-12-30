import type { AxiosResponse } from 'axios';

/** Lấy tên file backend đặt trong header content-disposition */
const getFileName = (disposition = '') => {
  const [, encoded, simple] =
    /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i.exec(disposition) ?? [];
  return encoded ? decodeURIComponent(encoded) : simple;
};

export const toDownload = (response: AxiosResponse<Blob>, defaultName: string) => ({
  blob: response.data,
  fileName: getFileName(response.headers['content-disposition']) || defaultName,
});

export const downloadFile = ({ blob, fileName }: ReturnType<typeof toDownload>) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};
