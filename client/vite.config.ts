import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(async () => {
  const { default: tailwind } = await import("@tailwindcss/vite");
  return {
    plugins: [react(), tailwind()],
  };
});
