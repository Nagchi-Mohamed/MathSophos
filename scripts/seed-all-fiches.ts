import fs from "fs";
import path from "path";
import { Client } from "pg";
import { Stream } from "../src/lib/enums";
import { getOfficialLessonSpec, OFFICIAL_CURRICULUM_OP } from "../src/lib/moroccan-curriculum-op";
import { validateFicheRecord } from "./validate-fiches-utils";
import type { FicheSeedRecord } from "../prisma/data/fiche-helpers";

import { FICHES_1AC } from "../prisma/data/fiches-1ac";
import { FICHES_2AC } from "../prisma/data/fiches-2ac";
import { FICHES_3AC_S1 } from "../prisma/data/fiches-3ac-s1";
import { FICHES_3AC_S2 } from "../prisma/data/fiches-3ac-s2";
import { FICHES_TC } from "../prisma/data/fiches-tc";
import { FICHES_1BAC_SM } from "../prisma/data/fiches-1bac-sm";
import { FICHES_1BAC_OTHER } from "../prisma/data/fiches-1bac-other";
import { FICHES_2BAC_SM } from "../prisma/data/fiches-2bac-sm";
import { FICHES_2BAC_EXP } from "../prisma/data/fiches-2bac-exp";
import { FICHES_2BAC_OTHER } from "../prisma/data/fiches-2bac-other";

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

function normalizeStream(raw: string): Stream | null {
  const upper = raw.toUpperCase();
  if (upper in Stream) return upper as Stream;
  return null;
}

const GROUPS: Array<{ prefix: string; items: FicheSeedRecord[] }> = [
  { prefix: "1ac", items: FICHES_1AC },
  { prefix: "2ac", items: FICHES_2AC },
  { prefix: "3ac_s1", items: FICHES_3AC_S1 },
  { prefix: "3ac_s2", items: FICHES_3AC_S2 },
  { prefix: "tc", items: FICHES_TC },
  { prefix: "1bac_sm", items: FICHES_1BAC_SM },
  { prefix: "1bac_other", items: FICHES_1BAC_OTHER },
  { prefix: "2bac_sm", items: FICHES_2BAC_SM },
  { prefix: "2bac_exp", items: FICHES_2BAC_EXP },
  { prefix: "2bac_other", items: FICHES_2BAC_OTHER },
];

async function main() {
  const allFiches: Array<{ id: string; fiche: FicheSeedRecord }> = [];
  let validationErrors = 0;
  let unmappedOP = 0;

  for (const grp of GROUPS) {
    grp.items.forEach((fiche, idx) => {
      const id =
        grp.prefix === "3ac_s1"
          ? `fiche_3ac_s1_${String(idx + 1).padStart(2, "0")}`
          : `fiche_${grp.prefix}_${String(idx + 1).padStart(2, "0")}`;

      const issues = validateFicheRecord(fiche);
      if (issues.length > 0) {
        validationErrors += issues.length;
        console.error(`❌ Validation failed [${id}] ${fiche.lessonTitle}:`);
        for (const iss of issues) {
          console.error(`   [${iss.kind}] ${iss.location}: ${iss.message}`);
        }
      }

      const spec = getOfficialLessonSpec(
        fiche.gradeLevel,
        normalizeStream(fiche.stream),
        fiche.lessonTitle
      );
      if (!spec) {
        unmappedOP++;
        console.warn(
          `⚠️ Unmapped OP spec for [${id}] ${fiche.gradeLevel} / ${fiche.stream} / S${fiche.semester}: "${fiche.lessonTitle}"`
        );
      }

      allFiches.push({ id, fiche });
    });
  }

  console.log(`\nTotal validated fiches: ${allFiches.length} (expected 151)`);
  console.log(`Validation errors: ${validationErrors}, Unmapped OP specs: ${unmappedOP}`);
  if (validationErrors > 0) {
    process.exit(1);
  }

  const expectedOPCount = OFFICIAL_CURRICULUM_OP.filter(
    (l) => l.level !== "UNIVERSITY"
  ).length;
  console.log(`Official non-university OP count: ${expectedOPCount}`);

  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  const adminRes = await client.query(
    `SELECT id FROM "User" WHERE role = 'ADMIN' ORDER BY "createdAt" ASC LIMIT 1`
  );
  if (adminRes.rows.length === 0) {
    throw new Error("No ADMIN user found in database");
  }
  const adminId = adminRes.rows[0].id;
  const teacherName = "Mohamed Nagchi";
  const schoolName = "Plateforme MathSophos — Référentiel National";

  await client.query("BEGIN");
  try {
    const delAll = await client.query(`DELETE FROM "PedagogicalSheet"`);
    console.log(`Cleared ${delAll.rowCount} existing PedagogicalSheet rows.`);

    for (const { id, fiche } of allFiches) {
      await client.query(
        `INSERT INTO "PedagogicalSheet" (
          id, "userId", "teacherName", "schoolName", "gradeLevel", stream,
          "lessonTitle", subject, "schoolYear", textbook, duration,
          capacities, "programContents", "pedagogicalGuidelines", prerequisites, extensions, "didacticTools",
          content, "bilanSequence", "difficultiesObserved", "remediationProposed", observations,
          semester, status, "isPublic", "createdAt", "updatedAt"
        ) VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11,
          $12, $13, $14, $15, $16, $17,
          $18::jsonb, $19, $20, $21, $22,
          $23, 'PUBLISHED', true, NOW(), NOW()
        )`,
        [
          id,
          adminId,
          teacherName,
          schoolName,
          fiche.gradeLevel,
          fiche.stream,
          fiche.lessonTitle,
          "Mathématiques",
          "2025 – 2026",
          fiche.textbook,
          fiche.duration,
          fiche.capacities,
          fiche.programContents,
          fiche.pedagogicalGuidelines,
          fiche.prerequisites,
          fiche.extensions,
          fiche.didacticTools,
          JSON.stringify(fiche.content),
          fiche.bilanSequence || "",
          fiche.difficultiesObserved || "",
          fiche.remediationProposed || "",
          fiche.observations || "",
          fiche.semester,
        ]
      );
    }

    await client.query("COMMIT");

    const stats = await client.query(
      `SELECT "gradeLevel", stream, semester, COUNT(*)::int AS cnt
       FROM "PedagogicalSheet"
       GROUP BY "gradeLevel", stream, semester
       ORDER BY "gradeLevel", stream, semester`
    );
    console.log("\n📊 Database verification summary:");
    let sum = 0;
    for (const r of stats.rows) {
      sum += r.cnt;
      console.log(`  ${r.gradeLevel} | ${r.stream} | S${r.semester} => ${r.cnt}`);
    }
    console.log(`\n🎉 Successfully seeded ${sum} PUBLISHED PedagogicalSheet rows into PostgreSQL!`);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
