import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  /* three.js is a little over the default limit. It loads separately from the page. */
  build: { chunkSizeWarningLimit: 600 },
});
