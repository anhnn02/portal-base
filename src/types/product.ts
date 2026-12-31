import type { SALE_TYPE } from '@/constants/product';

export type SaleType = (typeof SALE_TYPE)[keyof typeof SALE_TYPE];

export interface Product {
  id: number;
  code: string;
  name: string;
  imageUrl?: string;
  category: string;
  brand: string;
  price: number;
  saleType: SaleType;
  stock: number;
  openSaleAt?: string;
  description?: string;
  createdAt: string;
}

export type ProductPayload = Omit<Product, 'id' | 'imageUrl' | 'createdAt'>;

export type StockStatus = 'inStock' | 'outOfStock';

export interface ProductFilter {
  keyword: string;
  stockStatus?: StockStatus;
  category?: string;
  saleType?: SaleType;
}

export interface ProductSort {
  sortBy?: keyof Product;
  sortOrder?: 'asc' | 'desc';
}
