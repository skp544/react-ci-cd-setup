import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { configDefaults } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js", // add this line if u have a setup file
    exclude: [...configDefaults.exclude, "e2e/*"], // example of excluding certain files from tests
  },
});
