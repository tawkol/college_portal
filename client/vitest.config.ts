/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
    css: false,
    include: ["src/**/*.{test,spec}.{js,jsx,ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
    },
    pool: "threads", // Use threads for better performance and fewer file handles
    poolOptions: {
      threads: {
        singleThread: true, // Use a single thread to reduce file handles
      },
    },
    isolate: false,
    maxConcurrency: 1, // Run one test at a time
  },
});
