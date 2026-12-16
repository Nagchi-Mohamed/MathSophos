import { loadEnvConfig } from "@next/env";
import {
  EducationalLevel,
  LessonStatus,
  PrismaClient,
  Stream,
} from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { MPSI_FOUNDATIONS_MODULE } from "../prisma/data/superieur/mpsi-foundations";
import { MPSI_EXTENDED_MODULES } from "../prisma/data/superieur/mpsi-extended";

loadEnvConfig(process.cwd());

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed CPGE Math Sup resources.");
}

const needsSsl =
  /sslmode=require|ssl=true|sslmode=verify-full/i.test(connectionString);
const pool = new Pool({
  connectionString,
  ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
});
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  const syncExistingContent = process.argv.includes("--sync-content");
  let lessonsCreated = 0;
  let lessonsSkipped = 0;
  let lessonsUpdated = 0;
  let exercisesCreated = 0;
  let exercisesSkipped = 0;
  let exercisesUpdated = 0;
  const modules = [
    {
      ...MPSI_FOUNDATIONS_MODULE,
      order: 1,
    },
    ...MPSI_EXTENDED_MODULES.map((resource, index) => ({
      ...resource,
      order: index + 2,
    })),
  ];

  let stream = await prisma.educationalStream.findUnique({
    where: { slug: MPSI_FOUNDATIONS_MODULE.stream.slug },
  });

  if (!stream) {
    stream = await prisma.educationalStream.create({
      data: {
        ...MPSI_FOUNDATIONS_MODULE.stream,
        level: EducationalLevel.UNIVERSITY,
        semesterCount: 0,
      },
    });
  }

  for (const curriculumModule of modules) {
    let module = await prisma.module.findUnique({
      where: { slug: curriculumModule.module.slug },
    });

    if (!module) {
      module = await prisma.module.create({
        data: {
          ...curriculumModule.module,
          educationalStreamId: stream.id,
          order: curriculumModule.order,
        },
      });
    } else if (module.educationalStreamId !== stream.id) {
      throw new Error(
        `Module slug "${module.slug}" already belongs to a different stream.`
      );
    }

    for (const lesson of curriculumModule.lessons) {
      let savedLesson = await prisma.lesson.findUnique({
        where: { slug: lesson.slug },
      });

      if (!savedLesson) {
        savedLesson = await prisma.lesson.create({
          data: {
            titleFr: lesson.title,
            slug: lesson.slug,
            contentFr: lesson.content,
            level: EducationalLevel.UNIVERSITY,
            stream: Stream.NONE,
            semester: 1,
            order: lesson.order,
            category: lesson.category,
            status: LessonStatus.DRAFT,
            educationalStreamId: stream.id,
            moduleId: module.id,
          },
        });
        lessonsCreated++;
      } else if (
        savedLesson.level !== EducationalLevel.UNIVERSITY ||
        savedLesson.educationalStreamId !== stream.id ||
        savedLesson.moduleId !== module.id
      ) {
        throw new Error(
          `Lesson slug "${lesson.slug}" already exists outside its target CPGE module.`
        );
      } else {
        lessonsSkipped++;
        if (syncExistingContent) {
          await prisma.lesson.update({
            where: { id: savedLesson.id },
            data: {
              titleFr: lesson.title,
              contentFr: lesson.content,
              order: lesson.order,
              category: lesson.category,
            },
          });
          lessonsUpdated++;
        }
      }

      for (const [exerciseIndex, exercise] of lesson.exercises.entries()) {
        const existingExercise = await prisma.exercise.findUnique({
          where: { slug: exercise.slug },
          select: { id: true, lessonId: true },
        });
        if (existingExercise) {
          if (existingExercise.lessonId !== savedLesson.id) {
            throw new Error(
              `Exercise slug "${exercise.slug}" already belongs to a different lesson.`
            );
          }
          if (syncExistingContent) {
            await prisma.exercise.update({
              where: { id: existingExercise.id },
              data: {
                problemTextFr: `## ${exercise.title}\n\n${exercise.problem}`,
                solutionFr: exercise.solution,
                order: exerciseIndex + 1,
              },
            });
            exercisesUpdated++;
          }
          exercisesSkipped++;
          continue;
        }

        await prisma.exercise.create({
          data: {
            slug: exercise.slug,
            problemTextFr: `## ${exercise.title}\n\n${exercise.problem}`,
            solutionFr: exercise.solution,
            hints: [],
            order: exerciseIndex + 1,
            lessonId: savedLesson.id,
            exerciseType: "FREE_RESPONSE",
          },
        });
        exercisesCreated++;
      }
    }
  }

  console.log(
    `CPGE Math Sup seed complete. Added lessons: ${lessonsCreated}; existing lessons kept: ${lessonsSkipped}; updated lessons: ${lessonsUpdated}; added exercises: ${exercisesCreated}; existing exercises kept: ${exercisesSkipped}; updated exercises: ${exercisesUpdated}.`
  );
}

main()
  .catch((error) => {
    console.error("Could not seed CPGE Math Sup resources:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
