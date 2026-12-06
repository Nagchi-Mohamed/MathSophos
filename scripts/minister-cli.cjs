const fs = require("fs");
const path = require("path");
const Module = require("module");

// Load .env
const envPath = path.join(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
  }
}

const jiti = require("jiti")(__filename, {
  interopDefault: true,
  alias: {
    "@": path.join(process.cwd(), "src"),
  },
});

const worker = jiti("./minister-worker.ts");
worker
  .runCli(process.argv.slice(2))
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  });
