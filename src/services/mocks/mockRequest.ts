import { TEXT } from '@/constants/text';
import { useToast } from '@/composables/useToast';
import { ApiError } from '@/types/apiError';

const mockDelay = 300;

export const mockRequest = async <T>(
  getData: () => T,
  { showSuccess = false }: { showSuccess?: boolean } = {},
): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, mockDelay));
  try {
    const data = getData();
    if (showSuccess) useToast().success(TEXT.SUCCESS, { keepOnRouteChange: true });
    return data;
  } catch (error) {
    if (error instanceof ApiError) useToast().error(error.message, { keepOnRouteChange: true });
    throw error;
  }
};
