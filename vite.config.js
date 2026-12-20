import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/ITS450_Final_Flash_Project/",
  server: {
    allowedHosts: [".onrender.com"],
  },
});
