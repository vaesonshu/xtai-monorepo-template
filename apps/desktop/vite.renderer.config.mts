import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

import { srcAliases } from "./vite.aliases"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: srcAliases,
  },
})
