// vite.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

// Vite entry configuration matching active HTML pages
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
      },
    },
  },
});
