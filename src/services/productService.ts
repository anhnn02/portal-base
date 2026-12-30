import type { AxiosRequestConfig } from 'axios';
import { useApi } from '@/composables/useApi';
import { API_URL } from '@/constants/apiUrl';
import type { PageParams, PageResult, PagingResponse, ReportPagingResponse } from '@/types/common';
import type { Product, ProductFilter, ProductPayload, ProductSort } from '@/types/product';
import { toDownload } from '@/utils/download';

type ProductId = Product['id'] | string;

export const productService = {
  getProductList: async ({
    page,
    pageSize,
    ...filter
  }: PageParams & ProductFilter & ProductSort): Promise<PageResult<Product>> => {
    const { data } = await useApi().get<PagingResponse<Product>>(API_URL.PRODUCTS, {
      params: { page_index: page, page_size: pageSize, ...filter },
    });
    return { items: data.items, total: data.paging.total_records };
  },
  getProductReport: async ({ page, pageSize }: PageParams): Promise<PageResult<Product>> => {
    const { data } = await useApi().get<ReportPagingResponse<Product>>(
      `${API_URL.PRODUCTS}/report`,
      {
        params: { page, size: pageSize },
      },
    );
    return { items: data.content, total: data.totalElements };
  },
  getProductDetail: async (id: ProductId) =>
    (await useApi().get<Product>(`${API_URL.PRODUCTS}/${id}`)).data,
  createProduct: async (payload: ProductPayload, config?: AxiosRequestConfig) =>
    (
      await useApi().post<Pick<Product, 'id'>>(API_URL.PRODUCTS, payload, {
        showSuccess: true,
        ...config,
      })
    ).data,
  updateProduct: async (id: ProductId, payload: ProductPayload) => {
    await useApi().put(`${API_URL.PRODUCTS}/${id}`, payload, { showSuccess: true });
  },
  deleteProduct: async (id: ProductId, config?: AxiosRequestConfig) => {
    await useApi().delete(`${API_URL.PRODUCTS}/${id}`, { showSuccess: true, ...config });
  },
  deleteProducts: async (ids: ProductId[]) => {
    await useApi().delete(API_URL.PRODUCTS, { data: { ids }, showSuccess: true });
  },
  exportProducts: async (filter: ProductFilter & ProductSort) =>
    toDownload(
      await useApi().get<Blob>(`${API_URL.PRODUCTS}/export`, {
        params: filter,
        responseType: 'blob',
      }),
      'san-pham.xlsx',
    ),
  rejectProduct: async (id: ProductId, reason: string) => {
    await useApi().put(`${API_URL.PRODUCTS}/${id}/reject`, { reason }, { showSuccess: true });
  },
};
