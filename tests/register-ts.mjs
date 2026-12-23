// Lightweight Node 24 synchronous resolution hook so `node --test` can import
// project `.ts` modules, `@/*` path aliases, and `next/server` with zero third-party packages.

import fs from "node:fs"
import module from "node:module"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, "..")
const CANDIDATE_EXTENSIONS = ["", ".ts", ".tsx", ".js", ".mjs", "/index.ts", "/index.js"]

function resolveCandidateFile(basePath) {
  for (const ext of CANDIDATE_EXTENSIONS) {
    const full = basePath + ext
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      return pathToFileURL(full).href
    }
  }
  return null
}

module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "next/server") {
      return nextResolve("next/server.js", context)
    }

    if (specifier.startsWith("@/")) {
      const target = path.join(ROOT_DIR, specifier.slice(2))
      const resolved = resolveCandidateFile(target)
      if (resolved) {
        return { url: resolved, shortCircuit: true }
      }
    }

    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL))
      const target = path.resolve(parentDir, specifier)
      const resolved = resolveCandidateFile(target)
      if (resolved) {
        return { url: resolved, shortCircuit: true }
      }
    }

    return nextResolve(specifier, context)
  },
  load(url, context, nextLoad) {
    if (url.endsWith(".ts") || url.endsWith(".tsx")) {
      return nextLoad(url, { ...context, format: "module-typescript" })
    }
    return nextLoad(url, context)
  },
})
