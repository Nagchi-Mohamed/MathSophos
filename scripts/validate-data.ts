import "dotenv/config";
import { validateFicheRecord } from "./validate-fiches-utils";
import type { FicheSeedRecord } from "../prisma/data/fiches-3ac-s1";

const target = process.argv[3] || process.argv[2];
if (!target) {
  console.error("Usage: node scripts/run-ts.cjs scripts/validate-data.ts <module-path>");
  process.exit(1);
}

const mod = require(require("path").resolve(process.cwd(), target));
const lists: [string, FicheSeedRecord[]][] = Object.entries(mod).filter(
  ([, v]) => Array.isArray(v)
) as [string, FicheSeedRecord[]][];

if (lists.length === 0) {
  console.error(`No exported FicheSeedRecord[] arrays found in ${target}`);
  process.exit(1);
}

let totalIssues = 0;
let totalFiches = 0;

for (const [exportName, fiches] of lists) {
  console.log(`\n=== Validating ${exportName} (${fiches.length} fiches) ===`);
  for (const fiche of fiches) {
    totalFiches++;
    const issues = validateFicheRecord(fiche);
    if (issues.length > 0) {
      console.error(`❌ [${fiche.gradeLevel}/${fiche.stream}/S${fiche.semester}] ${fiche.lessonTitle} (${issues.length} issue(s)):`);
      for (const iss of issues) {
        console.error(`   [${iss.kind}] ${iss.location}: ${iss.message}`);
      }
      totalIssues += issues.length;
    } else {
      console.log(`✅ ${fiche.lessonTitle} (${fiche.content.length} séances) — 0 errors`);
    }
  }
}

if (totalIssues > 0) {
  console.error(`\nTotal issues across ${totalFiches} fiches: ${totalIssues}`);
  process.exit(1);
} else {
  console.log(`\n🎉 All ${totalFiches} fiches validated with ZERO errors!`);
}
