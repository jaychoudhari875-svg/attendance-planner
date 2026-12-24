import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Requests starting with /api are passed on to our Express backend.
    proxy: { "/api": "http://localhost:5001" },
  },
});
