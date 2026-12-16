import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
  // Old Android 8 phones: Chrome/WebView 84+ (anything older is asked to update WebView)
  build: {
    target: "chrome84",
    cssTarget: "chrome84",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
