import { defineConfig } from "vite"

import { srcAliases } from "./vite.aliases"

export default defineConfig({
  resolve: {
    alias: srcAliases,
  },
})
