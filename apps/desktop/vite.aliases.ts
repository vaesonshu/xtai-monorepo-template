import path from "node:path"
import { fileURLToPath } from "node:url"

const desktopRoot = path.dirname(fileURLToPath(import.meta.url))
const srcRoot = path.join(desktopRoot, "src")

export const srcAliases = {
  "@main": path.join(srcRoot, "main"),
  "@preload": path.join(srcRoot, "preload"),
  "@renderer": path.join(srcRoot, "renderer"),
  "@shared": path.join(srcRoot, "shared"),
}
