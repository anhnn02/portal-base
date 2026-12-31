export const SHOWCASE_PRODUCT_ID = '1';

export interface ProductHistory {
  id: number;
  action: string;
  actor: string;
  color: 'green' | 'blue' | 'gray' | 'red';
  createdAt: string;
}

export const PRODUCT_HISTORY: ProductHistory[] = [
  {
    id: 4,
    action: 'Cập nhật giá bán',
    actor: 'Nguyễn Văn An',
    color: 'blue',
    createdAt: '2026-12-20T09:15:00.000Z',
  },
  {
    id: 3,
    action: 'Nhập thêm 50 sản phẩm vào kho',
    actor: 'Trần Thị Bình',
    color: 'green',
    createdAt: '2026-11-02T03:40:00.000Z',
  },
  {
    id: 2,
    action: 'Từ chối duyệt: thiếu ảnh sản phẩm',
    actor: 'Lê Minh Châu',
    color: 'red',
    createdAt: '2026-10-11T07:05:00.000Z',
  },
  {
    id: 1,
    action: 'Tạo sản phẩm',
    actor: 'Nguyễn Văn An',
    color: 'gray',
    createdAt: '2026-10-01T02:00:00.000Z',
  },
];
