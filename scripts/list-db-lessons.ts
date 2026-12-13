import fs from "fs";
import path from "path";
import { Client } from "pg";

for (const envFile of [".env.local", ".env"]) {
  const full = path.join(process.cwd(), envFile);
  if (fs.existsSync(full)) {
    for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m && !process.env[m[1]]) {
        process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
      }
    }
  }
}

async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const res = await client.query(`
    SELECT level, stream, semester, "titleFr", slug
    FROM "Lesson"
    WHERE level != 'UNIVERSITY'
    ORDER BY level, stream, semester, "order", "titleFr"
  `);
  console.log("Total non-uni DB Lessons:", res.rows.length);
  const byTitle: Record<string, any[]> = {};
  for (const r of res.rows) {
    const k = `${r.level}|${r.stream}|S${r.semester}`;
    if (!byTitle[k]) byTitle[k] = [];
    byTitle[k].push(r.titleFr);
  }
  for (const [k, titles] of Object.entries(byTitle)) {
    console.log(`\n[${k}] (${titles.length}):`);
    titles.forEach((t, i) => console.log(`  ${i + 1}. ${t}`));
  }
  await client.end();
}
main().catch(e => { console.error(e); process.exit(1); });
