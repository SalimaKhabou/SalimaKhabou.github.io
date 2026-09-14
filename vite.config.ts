import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// This repo is a GitHub Pages *user* site (SalimaKhabou.github.io),
// so it's served from the domain root — base stays "/".
export default defineConfig({
  plugins: [react()],
  base: "/",
});
// GitHub Pages deployment