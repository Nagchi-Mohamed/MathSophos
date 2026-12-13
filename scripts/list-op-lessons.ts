import { OFFICIAL_CURRICULUM_OP } from "../src/lib/moroccan-curriculum-op";
import { EducationalLevel } from "@prisma/client";

const nonUni = OFFICIAL_CURRICULUM_OP.filter(l => l.level !== EducationalLevel.UNIVERSITY);
console.log("Total unique OP lessons:", nonUni.length);
for (const l of nonUni) {
  console.log(`${l.code} | ${l.level} | S${l.semester} | [${l.streams.join(",")}] | ${l.officialHours} | ${l.titleFr}`);
}
