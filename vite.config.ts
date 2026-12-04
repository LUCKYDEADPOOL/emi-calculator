import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    lib: {
      entry: "src/web-component.tsx",
      name: "CsEmiCalculator",
      fileName: () => "emi-calculator.js",
      formats: ["iife"],
    },
    rollupOptions: {
      // Bundle React inside the Web Component so host sites don't need React installed
      external: [],
    },
  },
});