import { defineConfig } from "vite";

export default defineConfig({
  clearScreen: false,
  server: false,
  build: {
    outDir: "dist",
    emptyOutDir: false
  }
});
