import { createSSRApp } from "vue";
import * as Pinia from 'pinia';
import App from "./App.vue";
import uViewNext from '@/uni_modules/uview-next';

export function createApp() {
  const app = createSSRApp(App);
  const pinia = Pinia.createPinia()
	app.use(pinia)
	app.use(uViewNext)

  return {
    app,
  };
}
