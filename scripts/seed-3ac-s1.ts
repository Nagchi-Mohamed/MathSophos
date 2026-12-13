import fs from "fs";
import path from "path";
import { Client } from "pg";
import { FICHES_3AC_S1 } from "../prisma/data/fiches-3ac-s1";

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

  const adminRes = await client.query(
    `SELECT id, name FROM "User" WHERE role = 'ADMIN' ORDER BY "createdAt" ASC LIMIT 1`
  );
  if (adminRes.rows.length === 0) {
    throw new Error("No ADMIN user found in database");
  }
  const adminId = adminRes.rows[0].id;
  const teacherName = "Mohamed Nagchi";
  const schoolName = "Plateforme MathSophos — Référentiel National";

  await client.query("BEGIN");
  try {
    // Delete invalid UNIVERSITY fiches if any
    const delUni = await client.query(
      `DELETE FROM "PedagogicalSheet" WHERE "gradeLevel" = 'UNIVERSITY'`
    );
    console.log(`Removed ${delUni.rowCount} UNIVERSITY sheets.`);

    // Replace all COLLEGE_3AC Semester 1 sheets with the exact 10 PDF fiches
    const del3ac = await client.query(
      `DELETE FROM "PedagogicalSheet" WHERE "gradeLevel" = 'COLLEGE_3AC' AND semester = 1`
    );
    console.log(`Replaced ${del3ac.rowCount} old COLLEGE_3AC S1 sheets.`);

    for (let i = 0; i < FICHES_3AC_S1.length; i++) {
      const f = FICHES_3AC_S1[i];
      const id = `fiche_3ac_s1_${String(i + 1).padStart(2, "0")}`;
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
          f.gradeLevel,
          f.stream,
          f.lessonTitle,
          "Mathématiques",
          "2025 – 2026",
          f.textbook,
          f.duration,
          f.capacities,
          f.programContents,
          f.pedagogicalGuidelines,
          f.prerequisites,
          f.extensions,
          f.didacticTools,
          JSON.stringify(f.content),
          f.bilanSequence || "",
          f.difficultiesObserved || "",
          f.remediationProposed || "",
          f.observations || "",
          f.semester,
        ]
      );
      console.log(`  ✅ Inserted [${id}] ${f.lessonTitle}`);
    }

    await client.query("COMMIT");
    console.log("🎉 3AC Semestre 1 fiches successfully saved to PostgreSQL!");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
