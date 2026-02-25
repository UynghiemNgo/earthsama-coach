import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Earth Sama Coach",
        short_name: "EarthCoach",
        theme_color: "#66BB6A",
        background_color: "#F1F8E9",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/mascot.png",
            sizes: "192x192",
            type: "image/png"
          }
        ]
      }
    })
  ]
});