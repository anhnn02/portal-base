import { useBreakpoint } from 'antdv-next';
import { computed } from 'vue';

/** Chỉ dùng khi phải đổi component hoặc đổi dữ liệu theo cỡ màn. Đổi bố cục thì dùng class Tailwind. */
export const useScreen = () => {
  const screens = useBreakpoint();
  return {
    screens,
    /** Dưới 768px */
    isMobile: computed(() => screens.value?.xs !== undefined && !screens.value?.md),
    /** Từ 992px: menu trái luôn hiện */
    isDesktop: computed(() => Boolean(screens.value?.lg)),
  };
};
