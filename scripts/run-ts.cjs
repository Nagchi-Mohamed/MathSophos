const path = require("path");
const Module = require("module");

const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request.startsWith("@/")) {
    request = path.join(srcDir, request.slice(2));
  }
  return origResolve.call(this, request, parent, isMain, options);
};

require("ts-node").register({
  transpileOnly: true,
  compilerOptions: {
    module: "CommonJS",
    moduleResolution: "node",
    esModuleInterop: true,
  },
});

const target = process.argv[2];
if (!target) {
  console.error("Usage: node scripts/run-ts.cjs <script.ts>");
  process.exit(1);
}
require(path.resolve(process.cwd(), target));
