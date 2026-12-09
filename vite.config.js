// vite.config.js
import { defineConfig } from "vite";
import { resolve } from "path";

// Configure multi-entry HTML inputs for production builds when needed
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        trainer: resolve(__dirname, "trainer.html"),
      },
    },
  },
});
