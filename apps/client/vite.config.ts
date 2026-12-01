import { defineConfig } from "vite";

export default defineConfig({
  // Chemins relatifs : le jeu fonctionne aussi publié dans un sous-dossier (GitHub Pages…).
  base: "./",
  server: { port: 5173, strictPort: true },
  build: { target: "es2022", sourcemap: true },
});
