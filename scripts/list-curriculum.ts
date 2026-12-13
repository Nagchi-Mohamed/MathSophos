import { OFFICIAL_CURRICULUM_OP, getStreamDirective } from "../src/lib/moroccan-curriculum-op";
import { EducationalLevel, Stream } from "@prisma/client";

const nonUni = OFFICIAL_CURRICULUM_OP.filter(l => l.level !== EducationalLevel.UNIVERSITY);
console.log("Total OFFICIAL_CURRICULUM_OP lessons (Collège + Lycée):", nonUni.length);

// Expand by stream!
const pairs: Array<{ key: string; level: EducationalLevel; stream: Stream; streamLabel: string; semester: number; order: number; title: string; hours: string; textbook: string }> = [];
for (const l of nonUni) {
  for (const s of l.streams) {
    const dir = getStreamDirective(l.level, s);
    pairs.push({
      key: `${l.level}__${s}__S${l.semester}__${l.titleFr}`,
      level: l.level,
      stream: s,
      streamLabel: dir?.label || s,
      semester: l.semester,
      order: l.order,
      title: l.titleFr,
      hours: l.officialHours,
      textbook: l.textbookRef,
    });
  }
}

console.log("Total (level, stream, lesson) pairs:", pairs.length);
const byGroup: Record<string, number> = {};
for (const p of pairs) {
  const gk = `${p.level} | ${p.stream} (${p.streamLabel}) | S${p.semester}`;
  byGroup[gk] = (byGroup[gk] || 0) + 1;
}
for (const [k, v] of Object.entries(byGroup)) {
  console.log(`  ${k}: ${v} lessons`);
}
