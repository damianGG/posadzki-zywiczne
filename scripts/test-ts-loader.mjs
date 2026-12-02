// Small, zero-network TS loader for regression tests; injectable I/O boundaries.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const require = createRequire(import.meta.url);
const Module = require("node:module");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export function createTsLoader(stubs = {}) {
  const modules = new Map();
  function load(relativePath) {
    const filename = path.resolve(root, relativePath);
    if (modules.has(filename)) return modules.get(filename).exports;
    const mod = new Module(filename);
    mod.filename = filename;
    mod.paths = Module._nodeModulePaths(path.dirname(filename));
    const nativeRequire = mod.require.bind(mod);
    mod.require = id => {
      if (Object.hasOwn(stubs, id)) return stubs[id];
      if (id.startsWith(".") || id.startsWith("@/")) {
        const resolved = id.startsWith("@/") ? path.join(root, id.slice(2)) : path.resolve(path.dirname(filename), id);
        return resolved.endsWith(".json") ? nativeRequire(resolved) : load(resolved + ".ts");
      }
      return nativeRequire(id);
    };
    modules.set(filename, mod);
    mod._compile(ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    }).outputText, filename);
    return mod.exports;
  }
  return load;
}
