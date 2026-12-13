import "dotenv/config";
import { FICHES_3AC_S1 } from "../prisma/data/fiches-3ac-s1";
import { validateFicheRecord } from "./validate-fiches-utils";

let totalIssues = 0;
for (const fiche of FICHES_3AC_S1) {
  const issues = validateFicheRecord(fiche);
  if (issues.length > 0) {
    console.error(`\n❌ ${fiche.lessonTitle} (${issues.length} issue(s)):`);
    for (const iss of issues) {
      console.error(`   [${iss.kind}] ${iss.location}: ${iss.message}`);
    }
    totalIssues += issues.length;
  } else {
    console.log(`✅ ${fiche.lessonTitle} (${fiche.content.length} séances) — 0 errors`);
  }
}

if (totalIssues > 0) {
  console.error(`\nTotal issues: ${totalIssues}`);
  process.exit(1);
} else {
  console.log(`\n🎉 All ${FICHES_3AC_S1.length} 3AC Semestre 1 fiches validated with ZERO errors!`);
}
