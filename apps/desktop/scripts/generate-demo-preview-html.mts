import { writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import type { PencilNode } from "@workspace/xtai-pencil-dsl"

import { DEMO_PENCIL_DESIGN } from "../src/demo-design.ts"

const __dirname = dirname(fileURLToPath(import.meta.url))
const outPath = join(__dirname, "..", "demo-design-preview.html")

const FALLBACK_FILL: Record<PencilNode["type"], string> = {
  frame: "#fafafa",
  rectangle: "#e2e8f0",
  ellipse: "#bfdbfe",
  text: "transparent",
  icon: "#f1f5f9",
}

const FALLBACK_STROKE: Record<PencilNode["type"], string> = {
  frame: "#64748b",
  rectangle: "#94a3b8",
  ellipse: "#3b82f6",
  text: "transparent",
  icon: "#94a3b8",
}

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")

const boxStyleCss = (node: PencilNode): string => {
  const strokeWidth = node.strokeWidth ?? (node.type === "frame" ? 2 : 1)
  const strokeColor = node.stroke ?? FALLBACK_STROKE[node.type]
  const fill =
    node.type === "text"
      ? "transparent"
      : (node.fill ?? FALLBACK_FILL[node.type])

  const hideChrome =
    node.type === "frame" &&
    (node.fill === "transparent" || node.stroke === "transparent")

  const parts: string[] = []
  if (node.type !== "text") {
    parts.push(`background:${fill}`)
    if (hideChrome) {
      parts.push("border:none")
    } else {
      parts.push(
        `border:${strokeWidth}px ${node.type === "frame" ? "dashed" : "solid"} ${strokeColor}`
      )
    }
    parts.push(
      `border-radius:${node.type === "ellipse" ? "9999px" : "4px"}`
    )
    if (node.type === "rectangle" || node.type === "frame") {
      parts.push("box-shadow:0 1px 2px rgb(15 23 42 / 0.08)")
    }
  }
  if (node.opacity !== undefined) {
    parts.push(`opacity:${node.opacity}`)
  }
  return parts.join(";")
}

const renderNode = (node: PencilNode): string => {
  const x = node.x ?? 0
  const y = node.y ?? 0
  const w = node.width ?? 0
  const h = node.height ?? 0
  const idAttr = ` data-id="${escapeHtml(node.id)}"`
  const nameAttr = node.name ? ` title="${escapeHtml(node.name)}"` : ""

  if (node.type === "text") {
    const color = node.fill ?? "#0f172a"
    return `<div class="node text-node"${idAttr}${nameAttr} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><span style="color:${color}">${escapeHtml(node.content ?? "")}</span></div>`
  }

  if (node.type === "frame") {
    const inner = (node.children ?? []).map(renderNode).join("\n")
    const style = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;${boxStyleCss(node)}`
    return `<div class="node frame"${idAttr}${nameAttr} style="${style}"><div class="frame-inner" style="min-width:${w}px;min-height:${h}px">${inner}</div></div>`
  }

  const style = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;${boxStyleCss(node)}`
  return `<div class="node shape ${node.type}"${idAttr}${nameAttr} style="${style}"></div>`
}

const artboard = DEMO_PENCIL_DESIGN.children[0]
if (!artboard || artboard.type !== "frame") {
  throw new Error("DEMO_PENCIL_DESIGN 根节点应为 frame")
}

const body = (artboard.children ?? []).map(renderNode).join("\n")

const html = `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>DEMO_PENCIL_DESIGN 预览 — ${escapeHtml(artboard.name ?? artboard.id)}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        background: #cbd5e1;
        font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 24px;
        gap: 12px;
      }
      h1 { margin: 0; font-size: 14px; font-weight: 600; color: #334155; }
      .hint { margin: 0; font-size: 12px; color: #64748b; max-width: 960px; text-align: center; }
      .artboard {
        position: relative;
        overflow: hidden;
        flex-shrink: 0;
      }
      .node { position: absolute; pointer-events: none; }
      .frame-inner { position: relative; width: 100%; height: 100%; }
      .text-node {
        display: flex;
        align-items: center;
        padding: 0 4px;
        font-size: 14px;
        line-height: 1.25;
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        overflow: hidden;
      }
      .text-node span {
        width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    </style>
  </head>
  <body>
    <h1>demo-design.ts → ${escapeHtml(artboard.name ?? "playground-artboard")}（${artboard.width}×${artboard.height}）</h1>
    <p class="hint">由 scripts/generate-demo-preview-html.mts 从 DEMO_PENCIL_DESIGN 生成；嵌套 Frame 与 xtai-pencil-viewport 坐标规则一致。</p>
    <div
      class="artboard"
      id="${escapeHtml(artboard.id)}"
      style="width:${artboard.width}px;height:${artboard.height}px;${boxStyleCss(artboard)}"
    >
${body}
    </div>
  </body>
</html>
`

writeFileSync(outPath, html, "utf8")
console.log(`Wrote ${outPath}`)
