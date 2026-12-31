import { HTTP_STATUS } from '@/constants/httpStatus';
import { SALE_TYPE } from '@/constants/product';
import { HTTP_ERROR_TEXT } from '@/constants/text';
import type { PageParams, PageResult } from '@/types/common';
import type { productApi } from '@/services/productService';
import { ApiError } from '@/types/apiError';
import type { Product, ProductFilter, ProductSort } from '@/types/product';
import { mockRequest } from './mockRequest';

const SAMPLES = [
  { name: 'Áo thun cotton basic', category: 'Thời trang', brand: 'Coolmate' },
  { name: 'Quần jean slim fit', category: 'Thời trang', brand: 'Levi’s' },
  { name: 'Giày sneaker trắng', category: 'Giày dép', brand: 'Biti’s' },
  { name: 'Túi xách da mini', category: 'Phụ kiện', brand: 'Charles & Keith' },
  { name: 'Đồng hồ dây kim loại', category: 'Phụ kiện', brand: 'Casio' },
  { name: 'Tai nghe không dây', category: 'Điện tử', brand: 'Sony' },
  { name: 'Bình giữ nhiệt 500ml', category: 'Gia dụng', brand: 'Lock&Lock' },
  { name: 'Balo laptop 15 inch', category: 'Phụ kiện', brand: 'Mikkor' },
  { name: 'Kính mát chống tia UV', category: 'Phụ kiện', brand: 'Rayban' },
  { name: 'Mũ lưỡi trai thêu chữ', category: 'Thời trang', brand: 'MLB' },
  { name: 'Áo khoác gió hai lớp', category: 'Thời trang', brand: 'Uniqlo' },
  { name: 'Sạc dự phòng 20.000mAh', category: 'Điện tử', brand: 'Anker' },
];

const mockProducts: Product[] = Array.from({ length: 36 }, (_, index) => {
  const sample = SAMPLES[index % SAMPLES.length]!;
  return {
    id: index + 1,
    code: String(100_001 + index),
    ...sample,
    saleType: index % 9 === 8 ? SALE_TYPE.PREORDER : SALE_TYPE.AVAILABLE,
    openSaleAt:
      index % 9 === 8 ? new Date(Date.UTC(2027, index % 12, 15)).toISOString() : undefined,
    description: '',
    name: `${sample.name} ${Math.floor(index / SAMPLES.length) + 1}`,
    price: 99_000 + ((index * 37_000) % 1_900_000),
    stock: index % 5 === 3 || index % 9 === 8 ? 0 : (index * 7) % 120,
    createdAt: new Date(Date.UTC(2026, index % 12, (index % 27) + 1)).toISOString(),
  };
});

const getMockProductPage = ({
  page,
  pageSize,
  keyword,
  stockStatus,
  category,
  saleType,
  sortBy,
  sortOrder,
}: PageParams & ProductFilter & ProductSort): PageResult<Product> => {
  const matched = mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(keyword.trim().toLowerCase()) &&
      (!stockStatus || (stockStatus === 'inStock') === product.stock > 0) &&
      (!category || product.category === category) &&
      (!saleType || product.saleType === saleType),
  );
  if (sortBy) {
    const direction = sortOrder === 'desc' ? -1 : 1;
    matched.sort(
      (a, b) =>
        String(a[sortBy]).localeCompare(String(b[sortBy]), 'vi', { numeric: true }) * direction,
    );
  }
  return { items: matched.slice((page - 1) * pageSize, page * pageSize), total: matched.length };
};

const getMockProduct = (id: Product['id'] | string) => {
  const product = mockProducts.find((item) => String(item.id) === String(id));
  if (product) return product;
  const status = HTTP_STATUS.NOT_FOUND;
  throw new ApiError(status, HTTP_ERROR_TEXT[status] ?? '', undefined, status);
};

export const productMockService: typeof productApi = {
  getProductList: (params) => mockRequest(() => getMockProductPage(params)),
  getProductDetail: (id) => mockRequest(() => getMockProduct(id)),
  createProduct: () => mockRequest(() => ({ id: mockProducts.length + 1 }), { showSuccess: true }),
  updateProduct: () => mockRequest(() => undefined, { showSuccess: true }),
  deleteProduct: () => mockRequest(() => undefined, { showSuccess: true }),
  exportProducts: () =>
    mockRequest(() => ({ blob: new Blob([''], { type: 'text/csv' }), fileName: 'san-pham.csv' })),
  rejectProduct: () => mockRequest(() => undefined, { showSuccess: true }),
};
