import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', component: () => import('@/views/app/DashboardView.vue') }],
});

export default router;
