import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import UniKuRoot from "@uni-ku/root";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
		UniKuRoot(),
		uni(),
		
	],
});
