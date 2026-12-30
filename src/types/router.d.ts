import 'vue-router';
import type { Permission } from '@/constants/permission';
import type { RouteName } from '@/constants/router';

declare module 'vue-router' {
  interface RouteMeta {
    title?: string;
    permission?: Permission | Permission[];
    parent?: RouteName;
  }
}
