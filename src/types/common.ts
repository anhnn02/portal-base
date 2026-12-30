export interface PageParams {
  page: number;
  pageSize: number;
}

/** Kiểu phân trang backend trả về, service đổi sang PageResult */
export interface PagingResponse<T> {
  items: T[];
  paging: { current: number; size: number; total_pages: number; total_records: number };
}

/** Kiểu phân trang của API báo cáo (page, size), trang truyền thẳng như màn hình */
export interface ReportPagingResponse<T> {
  content: T[];
  totalElements: number;
}

export interface PageResult<T> {
  items: T[];
  total: number;
}
