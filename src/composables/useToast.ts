import { markRaw } from 'vue';
import { toast } from 'vue-sonner';
import BaseToast from '@/components/base/BaseToast.vue';
import { TOAST_DURATION } from '@/constants/app';
import type { ToastCustomOptions, ToastType } from '@/types/toast';

/** Các thông báo sẽ đóng khi chuyển trang */
const routeToastIds = new Set<string | number>();

/** Cửa duy nhất để hiện thông báo. Giao diện là BaseToast, vue-sonner lo vị trí, hiệu ứng, vuốt để đóng */
export const useToast = () => {
  const show = (type: ToastType, content = '', options: ToastCustomOptions = {}) => {
    const { keepOnRouteChange, key, duration = TOAST_DURATION } = options;
    // Cùng một câu thì thay toast cũ, không hiện chồng nhiều cái giống nhau
    const id = key ?? `${type}:${content}`;
    if (keepOnRouteChange) routeToastIds.delete(id);
    else routeToastIds.add(id);
    toast.custom(markRaw(BaseToast), {
      id,
      duration: duration * 1000,
      componentProps: { type, message: content },
    });
  };

  const closeAll = () => {
    routeToastIds.forEach((id) => toast.dismiss(id));
    routeToastIds.clear();
  };

  return {
    show,
    success: (content?: string, options?: ToastCustomOptions) => show('success', content, options),
    error: (content?: string, options?: ToastCustomOptions) => show('error', content, options),
    warning: (content?: string, options?: ToastCustomOptions) => show('warning', content, options),
    info: (content?: string, options?: ToastCustomOptions) => show('info', content, options),
    closeAll,
  };
};
