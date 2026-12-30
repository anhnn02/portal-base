import { useAsync } from '@/composables/useAsync';
import { productService } from '@/services/productService';

export const useProduct = () => ({
  list: useAsync(productService.getProductList),
  detail: useAsync(productService.getProductDetail),
  create: useAsync(productService.createProduct),
  update: useAsync(productService.updateProduct),
  remove: useAsync(productService.deleteProduct),
  removeMany: useAsync(productService.deleteProducts),
  exportFile: useAsync(productService.exportProducts),
  reject: useAsync(productService.rejectProduct),
});
