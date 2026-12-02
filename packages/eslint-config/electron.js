import { globalIgnores } from "eslint/config"
import globals from "globals"

import { config as reactConfig } from "./react-internal.js"

/**
 * ESLint config for Electron + Vite renderer/main/preload in one app package.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const electronAppConfig = [
  ...reactConfig,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  globalIgnores([".vite/**", ".vite-temp/**", "out/**"]),
]
