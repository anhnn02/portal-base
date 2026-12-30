import { createPinia } from 'pinia';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import { createApp } from 'vue';
import 'vue-sonner/style.css';
import '@/assets/styles/main.css';
import App from '@/App.vue';
import router from '@/router';
import { setupErrorReporting } from '@/utils/reportError';

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

const app = createApp(App);
setupErrorReporting(app);
app.use(pinia).use(router).mount('#app');
