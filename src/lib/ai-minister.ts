import JSON5 from "json5";
import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";
import { EducationalLevel, LessonStatus, Stream } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  getAdminKeyCount,
  getRotatedAdminClient,
  parseGoogleAIError,
} from "@/lib/google-ai";
import {
  repairCorruptedLatex,
  repairLatexJsonBeforeParse,
} from "@/lib/latex-repair";
import {
  renderMathFigureSvg,
  tryParseMathFigureSpec,
  validateMathFigureSpec,
} from "@/lib/math-figure-svg";
import {
  healInvalidFiguresInTextWithAI,
  resolveFigureTriggersInText,
} from "@/lib/ai-figure-architect";
import {
  buildSuperieurPromptContext,
  getSuperieurLessonSpec,
  SUPERIEUR_CURRICULUM_CATALOG,
  SUPERIEUR_EXAM_BLUEPRINTS,
  SuperieurExamBlueprint,
} from "@/lib/moroccan-superieur-op";
import {
  AGGRESSIVE_MATH_CONTENT_PROTOCOL,
  STRICT_EXAM_EXERCISE_PROMPT,
  STRICT_MATH_LESSON_PROMPT,
} from "@/lib/ai-prompts";
import { ContentValidator } from "@/lib/content-validator";
import { convertLessonJsonToMarkdown } from "@/lib/markdown-converter";
import { latexPreprocessor } from "@/lib/latex-preprocessor";
import {
  OFFICIAL_CURRICULUM_OP,
  OfficialExamBlueprint,
  STREAM_DIRECTIVES,
  buildMinisterialPromptContext,
  getOfficialExamBlueprints,
  getOfficialLessonSpec,
  getStreamDirective,
} from "@/lib/moroccan-curriculum-op";

const MINISTER_GEMINI_MODELS = ["gemini-2.5-flash", "gemini-2.5-pro"];
let ministerKeyCursor = 0;

const MATH_FIGURE_PROMPT_GUIDE = `FIGURES & GRAPHIQUES GÉOGÉBRA HAUTE PRÉCISION (OBLIGATOIRE — INTERDICTION D'ÉVITER LES FIGURES) :
Pour TOUTE leçon, série d'exercices, contrôle/examen ou fiche pédagogique portant sur la géométrie, l'analyse (fonctions, limites, continuité, dérivabilité, courbes, tangentes, intégrales, suites u_{n+1}=f(u_n)), les intervalles/ordre, les complexes, les probabilités ou les statistiques :
- TU DOIS OBLIGATOIREMENT INCLURE AU MOINS 2 À 4 FIGURES (dans les leçons et séries) ET 1 À 2 FIGURES (dans les contrôles et fiches) ! Ne contourne JAMAIS le besoin visuel par de simples mots.
- MÉTHODE RECOMMANDÉE (DÉLÉGATION À L'ARCHITECTE GEOGEBRA DÉDIÉ) :
  Écris un marqueur déclencheur caché (il sera remplacé automatiquement par une construction GeoGebra vérifiée et ne sera JAMAIS affiché brut aux visiteurs) :
  [[FIGURE_TRIGGER:{"type":"geometry","title":"Triangle rectangle et hauteur","caption":"Triangle ABC rectangle en A avec hauteur AH","description":"Triangle ABC rectangle en A avec AB=3, AC=4, BC=5. Placer H le pied de la hauteur issue de A sur l'hypoténuse [BC]. Coder l'angle droit en A et en H."}]]
  Note : Décris TOUS les sommets exacts, angle droit (en quel sommet ?), longueurs données, projetés orthogonaux, milieux, parallèles, bornes ouvertes/fermées d'intervalles ou expressions f(x) en syntaxe mathjs (en x uniquement) dans "description" sans jamais deviner de coordonnées approximatives !
- SI TU FOURNIS UN BLOC \`\`\`mathfigure ... \`\`\` DIRECT : utilise exclusivement l'un des 5 types valides ("plot" 2D en x uniquement, "geometry" avec "ggbCommands" ou "constructions", "numberline", "tree", "chart") en JSON ASCII pur (pas de $ ni \\\\ dans le JSON) et en vérifiant que chaque étiquette et chaque angle droit correspond exactement à l'énoncé.`;

function sanitizeMathFigureBlocks(text: string, contextText = ""): string {
  if (!text) return text;
  return text.replace(
    /```(?:mathfigure|figure)\s*\r?\n([\s\S]*?)```/gi,
    (_match, body, offset) => {
      const spec = tryParseMathFigureSpec(body);
      if (!spec) return "";
      const idx = typeof offset === "number" ? offset : 0;
      const localCtx =
        `${contextText}\n${text.slice(Math.max(0, idx - 700), idx)}`.trim();
      const check = validateMathFigureSpec(spec, localCtx);
      if (!check.valid) return "";
      const svg = renderMathFigureSvg(spec);
      if (!svg) return "";
      return `\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\``;
    },
  );
}

function findInvalidFiguresInText(text: string, docContext = ""): string[] {
  if (!text) return [];
  const errors: string[] = [];
  const re = /```(?:mathfigure|figure)\s*\r?\n([\s\S]*?)```/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const start = m.index ?? 0;
    const localCtx =
      `${docContext}\n${text.slice(Math.max(0, start - 700), start)}`.trim();
    const res = validateMathFigureSpec(m[1], localCtx);
    if (!res.valid) {
      errors.push(...res.issues);
    }
  }
  return errors;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripJsonCodeFences(raw: string): string {
  let clean = raw.trim();
  if (clean.startsWith("```json")) {
    clean = clean.replace(/^```json\s*\n?/i, "").replace(/\n?```\s*$/i, "");
  } else if (clean.startsWith("```")) {
    clean = clean.replace(/^```\s*\n?/i, "").replace(/\n?```\s*$/i, "");
  }
  return clean.trim();
}

export function parseMinisterJson<T = any>(rawText: string): T {
  const candidates: string[] = [];
  const stripped = stripJsonCodeFences(rawText);
  // Always repair LaTeX backslashes BEFORE JSON/JSON5 parsing so \neq, \frac, \sqrt, \le
  // are never swallowed as control chars or stripped escapes by JSON5.
  candidates.push(repairLatexJsonBeforeParse(stripped));

  const objMatch = stripped.match(/\{[\s\S]*\}/);
  if (objMatch) {
    candidates.push(repairLatexJsonBeforeParse(objMatch[0]));
  }

  const arrMatch = stripped.match(/\[[\s\S]*\]/);
  if (arrMatch) {
    candidates.push(repairLatexJsonBeforeParse(arrMatch[0]));
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate) as T;
    } catch {
      // try JSON5 below
    }
  }

  for (const candidate of candidates) {
    try {
      return JSON5.parse(candidate) as T;
    } catch {
      // try next
    }
  }

  throw new Error("Impossible de parser la réponse JSON générée par l'IA.");
}

/**
 * Unified resilient AI caller with key rotation across all configured Gemini keys
 * and automatic fallback to DeepSeek / OpenAI when available.
 */
export async function callMinisterAI(params: {
  systemPrompt: string;
  userPrompt: string;
  expectJson?: boolean;
  temperature?: number;
  maxOutputTokens?: number;
}): Promise<{ text: string; providerUsed: string }> {
  const {
    systemPrompt,
    userPrompt,
    expectJson = true,
    temperature = 0.55,
    maxOutputTokens = 32768,
  } = params;

  const keyCount = Math.max(1, getAdminKeyCount());
  const startOffset = ministerKeyCursor++;
  let lastError: any = null;

  for (const modelName of MINISTER_GEMINI_MODELS) {
    for (let attempt = 0; attempt < keyCount; attempt++) {
      const k = (startOffset + attempt) % keyCount;
      try {
        const client = getRotatedAdminClient(k);
        const model = client.getGenerativeModel({
          model: modelName,
          systemInstruction: systemPrompt,
          generationConfig: {
            temperature,
            maxOutputTokens,
            ...(expectJson ? { responseMimeType: "application/json" } : {}),
          },
        });

        const result = await model.generateContent(userPrompt);
        const text = result.response.text();
        if (text && text.trim().length > 0) {
          return { text, providerUsed: `google:${modelName}#${k}` };
        }
      } catch (err: any) {
        lastError = err;
        const msg = String(err?.message || err);
        const isQuotaOrTransient =
          err?.status === 429 ||
          err?.status === 503 ||
          msg.includes("429") ||
          msg.includes("503") ||
          msg.toLowerCase().includes("quota") ||
          msg.toLowerCase().includes("overloaded");
        if (isQuotaOrTransient) {
          await new Promise((r) => setTimeout(r, 800));
          continue;
        }
        // For non-transient errors on flash, still try next key/pro once
      }
    }
  }

  // Fallback to DeepSeek if configured
  if (process.env.DEEPSEEK_API_KEY) {
    try {
      const deepseek = createOpenAI({
        baseURL: "https://api.deepseek.com/v1",
        apiKey: process.env.DEEPSEEK_API_KEY,
      });
      const res = await generateText({
        model: deepseek("deepseek-chat"),
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature,
        maxOutputTokens: Math.min(16384, maxOutputTokens),
      });
      if (res.text) {
        return { text: res.text, providerUsed: "deepseek:deepseek-chat" };
      }
    } catch (err) {
      lastError = err;
    }
  }

  // Fallback to OpenAI if configured
  if (process.env.OPENAI_API_KEY) {
    try {
      const openaiProvider = createOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
      const res = await generateText({
        model: openaiProvider("gpt-4o-mini"),
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature,
        maxOutputTokens: Math.min(16384, maxOutputTokens),
      });
      if (res.text) {
        return { text: res.text, providerUsed: "openai:gpt-4o-mini" };
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(parseGoogleAIError(lastError));
}

async function callMinisterJsonAI<T = any>(params: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  maxAttempts?: number;
}): Promise<{ data: T; providerUsed: string }> {
  const maxAttempts = params.maxAttempts ?? 3;
  let lastError: any = null;
  for (let i = 0; i < maxAttempts; i++) {
    const aiRes = await callMinisterAI({
      systemPrompt: params.systemPrompt,
      userPrompt: params.userPrompt,
      expectJson: true,
      temperature: params.temperature ?? 0.45,
    });
    try {
      const data = parseMinisterJson<T>(aiRes.text);
      return { data, providerUsed: aiRes.providerUsed };
    } catch (err) {
      lastError = err;
    }
  }
  throw (
    lastError ||
    new Error("Impossible de parser la réponse JSON générée par l'IA.")
  );
}

export async function getSystemAdminUserId(): Promise<string> {
  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
    select: { id: true },
  });
  if (admin) return admin.id;
  const anyUser = await prisma.user.findFirst({ select: { id: true } });
  if (!anyUser) {
    throw new Error(
      "Aucun utilisateur administrateur trouvé dans la base de données.",
    );
  }
  return anyUser.id;
}

/**
 * Checks if a DB lesson satisfies Ministerial OP structure & scope limits.
 */
export function evaluateLessonOPCompliance(lesson: {
  contentFr?: string | null;
  level: string;
  stream: string;
}): { compliant: boolean; reasons: string[] } {
  const reasons: string[] = [];
  const content = lesson.contentFr || "";

  if (
    !content ||
    content.trim().length < 800 ||
    content.includes("bientôt disponible")
  ) {
    reasons.push("Contenu absent, placeholder ou trop court.");
    return { compliant: false, reasons };
  }

  if (!/Objectifs\s+d'apprentissage|Capacit[ée]s\s+attendues/i.test(content)) {
    reasons.push("Section 'Objectifs / Capacités attendues' manquante.");
  }
  if (!/Pr[ée]requis/i.test(content)) {
    reasons.push("Section 'Prérequis' manquante.");
  }
  if (
    !/###\s+(?:D[ée]finition|Th[ée]or[eè]me|Propri[ée]t[ée]|Exemple)/i.test(
      content,
    )
  ) {
    reasons.push(
      "Blocs structurés TextbookReader (### Définition / Théorème / Exemple) absents.",
    );
  }
  if (/\\latex\{/.test(content)) {
    reasons.push("Contient des macros obsolètes \\latex{...}.");
  }

  const scope = ContentValidator.validateScope(
    content,
    lesson.level,
    lesson.stream,
  );
  if (!scope.isWithinScope) {
    reasons.push(...scope.violations);
  }

  return { compliant: reasons.length === 0, reasons };
}

/**
 * Synchronizes the PostgreSQL curriculum with the Official Moroccan MENPS Curriculum:
 * - Creates missing lessons (TC_LETTRES, 1BAC SM missing lessons, 1BAC Lettres, 2BAC Lettres, etc.)
 * - Aligns semester & order on existing matched lessons
 * - Seeds official AiContext presets if empty
 */
export async function syncMoroccanCurriculum(options?: {
  publishExisting?: boolean;
}) {
  let lessonsCreated = 0;
  let lessonsAligned = 0;
  let lessonsPublished = 0;
  let contextsCreated = 0;

  // 1. Seed official AiContext presets if missing
  const ministerialContexts = [
    {
      name: "Ministre IA — Inspecteur Collège (OP Août 2009)",
      description:
        "Inspecteur pédagogique officiel pour la 1AC, 2AC et 3AC (APIC) au Maroc.",
      systemPrompt:
        "Tu es Inspecteur Pédagogique Principal des Mathématiques au Cycle Collégial (MENPS Maroc, OP Août 2009). Respecte l'approche par situations-problèmes, la progressivité géométrique/numérique et les limites strictes du programme du collège.",
    },
    {
      name: "Ministre IA — Inspecteur Lycée (OP Nov 2007)",
      description:
        "Inspecteur pédagogique officiel pour TC, 1BAC et 2BAC toutes filières au Maroc.",
      systemPrompt:
        "Tu es Inspecteur Pédagogique Principal des Mathématiques au Cycle Secondaire Qualifiant (MENPS Maroc, OP Nov 2007). Respecte scrupuleusement les capacités attendues, la rigueur démonstrative adaptée à la filière et les interdictions hors-programme.",
    },
    {
      name: "Ministre IA — Professeur Supérieur & CPGE (BibMath / CNC)",
      description:
        "Référentiel académique Supérieur (CPGE MPSI/MP, FST MIP, Licence SMA).",
      systemPrompt:
        "Tu es Professeur Agrégé de Chaire Supérieure (CPGE Maroc MPSI/MP & Licence SMA). Rédige des cours d'une rigueur mathématique irréprochable avec démonstrations complètes, contre-exemples et figures géométriques/analytiques précises.",
    },
    {
      name: "Générateur Examens — Cadre de Référence CNEEA",
      description:
        "Concepteur officiel de contrôles continus et examens normalisés (20 pts).",
      systemPrompt:
        "Tu es membre de la commission nationale d'élaboration des sujets de mathématiques (CNEEA Maroc). Respecte le Cadre de Référence officiel, la pondération des domaines, le barème exact sur 20 points et les verbes d'action officiels.",
    },
    {
      name: "Tuteur Mathématiques Bienveillant",
      description:
        "Assistant pédagogique socratique pour guider les élèves marocains.",
      systemPrompt:
        "Tu es un professeur de mathématiques marocain bienveillant. Guide l'élève étape par étape avec des méthodes conformes au programme marocain et des formules KaTeX claires ($...$, $$...$$).",
    },
  ];

  for (const ctx of ministerialContexts) {
    const existingCtx = await prisma.aiContext.findUnique({
      where: { name: ctx.name },
    });
    if (!existingCtx) {
      await prisma.aiContext.create({ data: ctx });
      contextsCreated++;
    }
  }

  // 2. Sync all official lessons (project only contentLen over SQL so Supabase pooler stays <50ms)
  const existingLessons = await prisma.$queryRaw<
    Array<{
      id: string;
      titleFr: string;
      slug: string;
      level: string;
      stream: string;
      semester: number;
      order: number;
      category: string | null;
      status: string;
      contentLen: number;
    }>
  >`
    SELECT
      id,
      "titleFr",
      slug,
      level::text AS level,
      stream::text AS stream,
      semester,
      "order",
      category,
      status::text AS status,
      COALESCE(length("contentFr"), 0)::int AS "contentLen"
    FROM "Lesson"
  `;

  for (const spec of OFFICIAL_CURRICULUM_OP) {
    for (const targetStream of spec.streams) {
      const sameTrack = existingLessons.filter(
        (l) => l.level === spec.level && l.stream === targetStream,
      );

      // Find matching existing lesson
      const match = sameTrack.find((l) => {
        const matchedSpec = getOfficialLessonSpec(l.level, l.stream, l.titleFr);
        return matchedSpec?.code === spec.code;
      });

      if (match) {
        const needsAlign =
          match.semester !== spec.semester ||
          match.order !== spec.order ||
          match.category !== spec.category;

        const shouldPublish =
          options?.publishExisting &&
          match.status !== LessonStatus.PUBLISHED &&
          match.contentLen > 500;

        if (needsAlign || shouldPublish) {
          await prisma.lesson.update({
            where: { id: match.id },
            data: {
              semester: spec.semester,
              order: spec.order,
              category: spec.category,
              ...(shouldPublish ? { status: LessonStatus.PUBLISHED } : {}),
            },
          });
          if (needsAlign) lessonsAligned++;
          if (shouldPublish) lessonsPublished++;
        }
      } else {
        const baseSlug = slugify(
          `${spec.level}-${targetStream}-${spec.titleFr}`,
        );
        let uniqueSlug = baseSlug;
        let counter = 1;
        while (
          await prisma.lesson.findUnique({ where: { slug: uniqueSlug } })
        ) {
          uniqueSlug = `${baseSlug}-${counter++}`;
        }

        const created = await prisma.lesson.create({
          data: {
            titleFr: spec.titleFr,
            slug: uniqueSlug,
            contentFr: "",
            level: spec.level as EducationalLevel,
            stream: targetStream as Stream,
            semester: spec.semester,
            order: spec.order,
            category: spec.category,
            status: LessonStatus.DRAFT,
          },
        });
        existingLessons.push({
          ...created,
          contentLen: 0,
        });
        lessonsCreated++;
      }
    }
  }

  // 3. Sync Supérieur (UNIVERSITY: CPGE MPSI, CPGE MP, MIP, Licence SMA)
  let supStreamsCreated = 0;
  let supModulesCreated = 0;
  let supLessonsCreated = 0;

  for (const stSpec of SUPERIEUR_CURRICULUM_CATALOG) {
    let streamRow = await prisma.educationalStream.findFirst({
      where: {
        OR: [{ slug: stSpec.slug }, { name: stSpec.name }],
      },
    });
    if (!streamRow) {
      streamRow = await prisma.educationalStream.create({
        data: {
          name: stSpec.name,
          slug: stSpec.slug,
          description: stSpec.description,
          level: EducationalLevel.UNIVERSITY,
          semesterCount: 0,
        },
      });
      supStreamsCreated++;
    }

    for (const modSpec of stSpec.modules) {
      let modRow = await prisma.module.findFirst({
        where: {
          educationalStreamId: streamRow.id,
          OR: [{ slug: modSpec.slug }, { name: modSpec.name }],
        },
      });
      if (!modRow) {
        let uniqueModSlug = modSpec.slug;
        let mc = 1;
        while (
          await prisma.module.findUnique({ where: { slug: uniqueModSlug } })
        ) {
          uniqueModSlug = `${modSpec.slug}-${mc++}`;
        }
        modRow = await prisma.module.create({
          data: {
            name: modSpec.name,
            slug: uniqueModSlug,
            description: modSpec.description,
            educationalStreamId: streamRow.id,
            order: modSpec.order,
          },
        });
        supModulesCreated++;
      }

      for (const lSpec of modSpec.lessons) {
        const existingUni = await prisma.lesson.findFirst({
          where: {
            level: EducationalLevel.UNIVERSITY,
            educationalStreamId: streamRow.id,
            moduleId: modRow.id,
            titleFr: lSpec.titleFr,
          },
        });
        if (!existingUni) {
          const baseSlug = slugify(
            `sup-${stSpec.slug}-${modSpec.slug}-${lSpec.titleFr}`,
          );
          let uniqueSlug = baseSlug;
          let lc = 1;
          while (
            await prisma.lesson.findUnique({ where: { slug: uniqueSlug } })
          ) {
            uniqueSlug = `${baseSlug}-${lc++}`;
          }
          await prisma.lesson.create({
            data: {
              titleFr: lSpec.titleFr,
              slug: uniqueSlug,
              contentFr: "",
              level: EducationalLevel.UNIVERSITY,
              stream: Stream.NONE,
              semester: lSpec.semester,
              order: lSpec.order,
              category: lSpec.category,
              status: LessonStatus.DRAFT,
              educationalStreamId: streamRow.id,
              moduleId: modRow.id,
            },
          });
          supLessonsCreated++;
        } else if (
          options?.publishExisting &&
          (existingUni.contentFr?.length || 0) > 500 &&
          existingUni.status !== LessonStatus.PUBLISHED
        ) {
          await prisma.lesson.update({
            where: { id: existingUni.id },
            data: { status: LessonStatus.PUBLISHED },
          });
        }
      }
    }
  }

  return {
    lessonsCreated,
    lessonsAligned,
    lessonsPublished,
    contextsCreated,
    supStreamsCreated,
    supModulesCreated,
    supLessonsCreated,
  };
}

/**
 * Generates or rewrites a complete lesson strictly respecting the Moroccan Orientations Pédagogiques.
 */
export async function ministerGenerateLesson(
  lessonId: string,
  options?: { force?: boolean; publish?: boolean },
) {
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson) throw new Error("Leçon introuvable");

  if (!options?.force) {
    const check = evaluateLessonOPCompliance(lesson);
    if (check.compliant) {
      if (
        options?.publish !== false &&
        lesson.status !== LessonStatus.PUBLISHED
      ) {
        await prisma.lesson.update({
          where: { id: lesson.id },
          data: { status: LessonStatus.PUBLISHED },
        });
      }
      return {
        skipped: true,
        reason: "Déjà conforme aux Orientations Pédagogiques.",
      };
    }
  }

  const isUniversity = lesson.level === EducationalLevel.UNIVERSITY;
  const ministerialContext = isUniversity
    ? buildSuperieurPromptContext(lesson.titleFr)
    : buildMinisterialPromptContext(
        lesson.level,
        lesson.stream,
        lesson.titleFr,
      );
  const spec = isUniversity
    ? getSuperieurLessonSpec(lesson.titleFr)
    : getOfficialLessonSpec(lesson.level, lesson.stream, lesson.titleFr);

  // Pull any matching PedagogicalReference snippets from DB
  let refSnippets = "";
  try {
    const refs = await prisma.pedagogicalReference.findMany({
      where: { isActive: true, levels: { has: lesson.level } },
      select: { title: true, textContent: true },
      take: 2,
    });
    if (refs.length > 0) {
      refSnippets = refs
        .map(
          (r) =>
            `### Référence : ${r.title}\n${(r.textContent || "").slice(0, 2500)}`,
        )
        .join("\n\n");
    }
  } catch {
    // ignore if references query fails
  }

  const systemPrompt = `${STRICT_MATH_LESSON_PROMPT}

${MATH_FIGURE_PROMPT_GUIDE}

TU DOIS RÉPONDRE UNIQUEMENT AVEC UN OBJET JSON VALIDE (sans \`\`\`json autour) respectant ce schéma exact :
{
  "title": "Titre officiel de la leçon",
  "objectives": ["Capacité attendue 1 (avec LaTeX $...$ si besoin)", "Capacité attendue 2", "..."],
  "prerequisites": ["Prérequis 1", "Prérequis 2"],
  "introduction": "Introduction engageante situant le chapitre dans le programme.",
  "preparatoryActivity": {
    "title": "Activité d'approche / Situation-problème",
    "problem": "Énoncé concret ou inductif permettant à l'élève de découvrir la notion.",
    "figure": { "type": "plot", "title": "...", "xMin": -4, "xMax": 4, "yMin": -3, "yMax": 5, "functions": [{"expr": "x^2", "label": "f(x)"}] },
    "solution": "Réponse guidée et institutionnalisation menant au cours."
  },
  "definitions": [
    {
      "term": "Nom précis de la notion",
      "definition": "Définition mathématique rigoureuse adaptée au niveau.",
      "figure": null,
      "example": "Exemple immédiat illustrant la définition."
    }
  ],
  "theorems": [
    {
      "name": "Nom du théorème ou de la propriété",
      "statement": "Énoncé complet et rigoureux avec hypothèses et conclusion.",
      "figure": null,
      "proof": "Démonstration rigoureuse complète.",
      "application": "Exemple court d'application directe."
    }
  ],
  "formulas": [
    {
      "formula": "Formule clé sans délimiteurs $ (sera affichée en $$...$$)",
      "explanation": "Explication de la formule et conditions d'utilisation",
      "variables": "Signification des symboles"
    }
  ],
  "methods": [
    {
      "title": "Méthode type : comment ...",
      "steps": ["Étape 1 : ...", "Étape 2 : ...", "Étape 3 : ..."]
    }
  ],
  "examples": [
    {
      "title": "Titre de l'exemple résolu",
      "problem": "Énoncé complet et progressif",
      "figure": null,
      "solution": "Rédaction modèle étape par étape",
      "explanation": "Astuce ou point de vigilance"
    }
  ],
  "exercises": [
    {
      "question": "Exercice d'application directe (avec sous-questions 1., 2.)",
      "hints": ["Indice 1", "Indice 2"],
      "solution": "Correction complète détaillée"
    }
  ],
  "commonMistakes": [
    "Erreur fréquente 1 : Ne pas confondre ... avec ...",
    "Erreur fréquente 2 : ..."
  ],
  "summary": "- Point clé 1 à retenir\\n- Point clé 2 à retenir\\n- Formule essentielle ..."
}
NOTE SUR "figure" : N'OMETS PAS le champ "figure" lorsque le chapitre comporte géométrie, courbes, fonctions, complexes, suites ou intervalles ! Fournis dans ce cas SOIT un objet déclencheur {"type":"geometry","title":"...","caption":"...","description":"Description géométrique complète sans deviner les coordonnées..."} (traité automatiquement par notre Architecte GeoGebra) SOIT un objet GeoGebra validé (avec "ggbCommands" ou "constructions" ou "plot" 2D en x uniquement).`;

  let userPrompt = `${ministerialContext}

${refSnippets ? `EXTRAITS DES DOCUMENTS DE RÉFÉRENCE OFFICIELS :\n${refSnippets}\n\n` : ""}
MISSION DU MINISTRE IA (TRAITÉ COMPLET & EXHAUSTIF — INTERDICTION DE RÉSUMER OU ABRÉGER) :
Rédige intégralement et sans aucune concision la leçon officielle : "${lesson.titleFr}"
Niveau : ${lesson.level} | Filière : ${lesson.stream} | Semestre : ${lesson.semester}
QUOTAS DE PROFONDEUR OBLIGATOIRES :
- Activité d'approche concrète (style AlloSchool / Al Moufid) menant aux définitions ;
- Au moins 5 à 7 définitions rigoureuses + exemple immédiat + contre-exemple explicite ;
- Au moins 5 à 7 théorèmes/propriétés majeurs CHACUN AVEC SA DÉMONSTRATION COMPLÈTE ÉTAPE PAR ÉTAPE (dans le champ "proof", jamais 2 phrases vagues ou "on vérifie aisément"), puis application directe ;
- Au moins 3 à 5 méthodes types ("Comment montrer que...") en étapes numérotées ;
- Au moins 5 à 6 exemples résolus étape par étape (chaque ligne de calcul explicitée) et 5 à 6 exercices d'application progressifs avec solutions modèles complètes ;
- Au moins 2 à 4 figures GeoGebra/courbes/droites réelles via "figure" ou [[FIGURE_TRIGGER:{...}]].
${
  isUniversity
    ? `
EXIGENCE SPÉCIALE SUPÉRIEUR (STANDARD BIBMATH CPGE MPSI/MP / LICENCE SMA-MIP) :
- Rigueur axiomatique et quantificateurs ($\\forall, \\exists, \\varepsilon$) irréprochables ;
- Chaque théorème fondamental DOIT comporter sa **DÉMONSTRATION INTÉGRALE RIGOUREUSE** (équivalente à un cours complet BibMath.net) ;
- Contre-exemples célèbres explicites et méthodes types de concours (CNC, Centrale, X, Mines-Ponts).`
    : ""
}
${spec ? `Utilise TOUTES les capacités attendues officielles (${spec.capacities.length} capacités) et couvre TOUS les contenus du programme (${spec.programContents.length} points).` : ""}

RAPPELS CRITIQUES :
1. Développe un cours de référence exhaustif (JAMAIS abrégé pour économiser des tokens) : 5-7 définitions, 5-7 théorèmes avec démonstrations complètes, 3-5 méthodes, 5-6 exemples résolus détaillés, 5-6 exercices progressifs, 4-6 erreurs fréquentes et un formulaire récapitulatif complet.
2. N'utilise JAMAIS \\latex{...}. Utilise UNIQUEMENT $...$ et $$...$$. Tableaux de variations uniquement en \\begin{array} (JAMAIS tabular).
3. Respecte à 100% les INTERDICTIONS HORS-PROGRAMME ci-dessus.`;

  let finalMarkdown = "";
  let providerUsed = "";

  for (let attempt = 1; attempt <= 3; attempt++) {
    const aiRes = await callMinisterAI({
      systemPrompt,
      userPrompt,
      expectJson: true,
      temperature: 0.45,
    });
    providerUsed = aiRes.providerUsed;

    let parsed: any;
    try {
      parsed = parseMinisterJson(aiRes.text);
    } catch (parseErr) {
      if (attempt < 3) continue;
      throw parseErr;
    }
    let markdown = convertLessonJsonToMarkdown(parsed);
    markdown = latexPreprocessor.normalizeDelimiters(markdown);

    const sanitized = ContentValidator.sanitizeContent(markdown);
    const trigRes = await resolveFigureTriggersInText(
      sanitized.sanitized,
      lesson.titleFr,
    );
    const healedRes = await healInvalidFiguresInTextWithAI(
      trigRes.text,
      lesson.titleFr,
    );
    markdown = sanitizeMathFigureBlocks(healedRes.text, lesson.titleFr);

    const scopeCheck = ContentValidator.validateScope(
      markdown,
      lesson.level,
      lesson.stream,
    );
    if (scopeCheck.isWithinScope || attempt === 3) {
      finalMarkdown = markdown;
      if (!scopeCheck.isWithinScope) {
        console.warn(
          `[AI Minister] Scope warning on ${lesson.titleFr}:`,
          scopeCheck.violations,
        );
      }
      break;
    }

    userPrompt += `\n\n⚠️ CORRECTION OBLIGATOIRE (Tentative précédente rejetée pour hors-programme) :\nSupprime IMPÉRATIVEMENT ces notions interdites : ${scopeCheck.violations.join(" | ")}`;
  }

  await prisma.lesson.update({
    where: { id: lesson.id },
    data: {
      contentFr: finalMarkdown,
      status:
        options?.publish !== false
          ? LessonStatus.PUBLISHED
          : LessonStatus.AI_GENERATED,
      updatedAt: new Date(),
    },
  });

  return {
    skipped: false,
    providerUsed,
    length: finalMarkdown.length,
  };
}

/**
 * Generates a complete, published Exercise Series (8 progressive exercises) for a lesson.
 */
export async function ministerGenerateSeries(
  lessonId: string,
  options?: { exerciseCount?: number; force?: boolean },
) {
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { series: { select: { id: true } } },
  });
  if (!lesson) throw new Error("Leçon introuvable");

  if (!options?.force && lesson.series.length > 0) {
    return { skipped: true, reason: "Une série existe déjà pour cette leçon." };
  }

  const count = options?.exerciseCount || 8;
  const cycle = lesson.level.startsWith("COLLEGE_")
    ? "COLLEGE"
    : lesson.level === "UNIVERSITY"
      ? "SUPERIEUR"
      : "LYCEE";

  const isUniversity = lesson.level === "UNIVERSITY";
  const ministerialContext = isUniversity
    ? buildSuperieurPromptContext(lesson.titleFr)
    : buildMinisterialPromptContext(
        lesson.level,
        lesson.stream,
        lesson.titleFr,
      );

  const systemPrompt = `${STRICT_EXAM_EXERCISE_PROMPT}

${MATH_FIGURE_PROMPT_GUIDE}

TU DOIS RÉPONDRE UNIQUEMENT AVEC UN OBJET JSON VALIDE :
{
  "title": "Série d'Exercices Corrigés : [Titre court]",
  "description": "Série progressive (Applications directes, Entraînement, Synthèse).",
  "exercises": [
    {
      "problemTextFr": "Énoncé complet avec questions numérotées (1., 2., a), b)...). Inclure un bloc \\n\`\`\`mathfigure\\n{...}\\n\`\`\` si l'exercice nécessite une figure/courbe/arbre.",
      "solutionFr": "Correction détaillée étape par étape question par question avec justifications.",
      "hints": ["Indice 1", "Indice 2"]
    }
  ]
}`;

  const userPrompt = `${ministerialContext}

Génère une série complète de EXACTEMENT ${count} exercices progressifs pour la leçon : "${lesson.titleFr}"
Niveau : ${lesson.level} | Filière : ${lesson.stream} | Semestre : ${lesson.semester}

PROGRESSION OBLIGATOIRE :
- Exercices 1 et 2 : Applications directes du cours (fixation des définitions et formules).
- Exercices 3, 4 et 5 : Entraînement et méthodes classiques (${isUniversity ? "niveau TD BibMath / Partiel" : "niveau Devoir Surveillé"}).
- Exercices 6 et 7 : Approfondissement et démonstrations (${isUniversity ? "niveau Oral / Écrit CPGE / CNC" : "type Contrôle Continu / Examen"}).
- Exercice ${count} : Problème de synthèse enchaîné (5 à 7 questions progressives).

CONFORMITÉ STRICTE ET PROFONDEUR EXHAUSTIVE :
- Verbes d'action : Calculer, Vérifier que, Montrer que, En déduire, Déterminer, Résoudre.
- NE RÉSUME JAMAIS LES SOLUTIONS : rédige chaque étape de calcul, démonstration et justification complète (interdiction d'écrire "de même", "calcul évident", "on vérifie facilement"). Chaque solution d'exercice de niveau moyen/synthèse doit être aussi détaillée qu'une fiche BibMath/AlloSchool.
- UNIQUEMENT $...$ et $$...$$ pour les formules KaTeX (jamais \\latex{...}).
- Tableaux de variations uniquement avec \\begin{array} (JAMAIS tabular).
- FIGURES OBLIGATOIRES : inclus au moins 2 à 3 exercices avec un déclencheur [[FIGURE_TRIGGER:{...}]] (ou bloc \`\`\`mathfigure\`\`\`) dès que le chapitre comporte géométrie, courbes, suites u_{n+1}=f(u_n), complexes, probabilités, statistiques ou intervalles !
- AUCUNE notion hors-programme !`;

  const { data: parsed, providerUsed } = await callMinisterJsonAI<{
    title?: string;
    description?: string;
    exercises: Array<{
      problemTextFr: string;
      solutionFr: string;
      hints?: string[];
    }>;
  }>({
    systemPrompt,
    userPrompt,
    temperature: 0.5,
  });

  if (!Array.isArray(parsed.exercises) || parsed.exercises.length === 0) {
    throw new Error("La série générée ne contient aucun exercice.");
  }

  const normalizedExercises = await Promise.all(
    parsed.exercises.map(async (ex, idx) => {
      const probSan = ContentValidator.sanitizeContent(
        latexPreprocessor.normalizeDelimiters(ex.problemTextFr || ""),
      ).sanitized;
      const probTrig = await resolveFigureTriggersInText(
        probSan,
        lesson.titleFr,
      );
      const probHeal = await healInvalidFiguresInTextWithAI(
        probTrig.text,
        lesson.titleFr,
      );
      const cleanProb = sanitizeMathFigureBlocks(probHeal.text, probHeal.text);

      const solSan = ContentValidator.sanitizeContent(
        latexPreprocessor.normalizeDelimiters(ex.solutionFr || ""),
      ).sanitized;
      const solTrig = await resolveFigureTriggersInText(solSan, cleanProb);
      const solHeal = await healInvalidFiguresInTextWithAI(
        solTrig.text,
        cleanProb,
      );
      const cleanSol = sanitizeMathFigureBlocks(solHeal.text, cleanProb);

      return {
        slugSuffix: `ex-${idx + 1}-${Date.now().toString(36)}`,
        problemTextFr: cleanProb,
        solutionFr: cleanSol,
        hints: Array.isArray(ex.hints)
          ? ex.hints.map((h) => repairCorruptedLatex(String(h || "")))
          : [],
        order: idx + 1,
        lessonId: lesson.id,
      };
    }),
  );

  let seriesId = "";
  const existingSeriesId = lesson.series[0]?.id;

  if (options?.force && existingSeriesId) {
    // Rewrite existing series in-place without duplicating series rows
    await prisma.exercise.deleteMany({ where: { seriesId: existingSeriesId } });
    const updated = await prisma.series.update({
      where: { id: existingSeriesId },
      data: {
        title: repairCorruptedLatex(
          parsed.title || `Série d'exercices : ${lesson.titleFr}`,
        ),
        description: repairCorruptedLatex(
          parsed.description ||
            `Série progressive conforme aux exigences officielles — ${lesson.titleFr}`,
        ),
        educationalStreamId: lesson.educationalStreamId || undefined,
        public: true,
        exercises: {
          create: normalizedExercises.map((ex) => ({
            slug: `${existingSeriesId}-${ex.slugSuffix}`,
            problemTextFr: ex.problemTextFr,
            solutionFr: ex.solutionFr,
            hints: ex.hints,
            order: ex.order,
            lessonId: ex.lessonId,
          })),
        },
      },
    });
    seriesId = updated.id;
  } else {
    const baseSlug = slugify(`serie-${lesson.slug}`);
    let uniqueSeriesSlug = baseSlug;
    let counter = 1;
    while (
      await prisma.series.findUnique({ where: { slug: uniqueSeriesSlug } })
    ) {
      uniqueSeriesSlug = `${baseSlug}-${counter++}`;
    }

    const series = await prisma.series.create({
      data: {
        title: repairCorruptedLatex(
          parsed.title || `Série d'exercices : ${lesson.titleFr}`,
        ),
        description: repairCorruptedLatex(
          parsed.description ||
            `Série progressive conforme aux exigences officielles — ${lesson.titleFr}`,
        ),
        slug: uniqueSeriesSlug,
        cycle,
        level: lesson.level,
        stream: lesson.stream,
        semester: lesson.semester,
        educationalStreamId: lesson.educationalStreamId || undefined,
        public: true,
        lessonId: lesson.id,
        exercises: {
          create: normalizedExercises.map((ex) => ({
            slug: `${uniqueSeriesSlug}-${ex.slugSuffix}`,
            problemTextFr: ex.problemTextFr,
            solutionFr: ex.solutionFr,
            hints: ex.hints,
            order: ex.order,
            lessonId: ex.lessonId,
          })),
        },
      },
    });
    seriesId = series.id;
  }

  return {
    skipped: false,
    seriesId,
    exerciseCount: parsed.exercises.length,
    providerUsed,
  };
}

/**
 * Generates an official Moroccan Exam or Supérieur Partiel/Concours matching a blueprint.
 */
export async function ministerGenerateExam(
  blueprint: OfficialExamBlueprint | SuperieurExamBlueprint,
  adminUserId: string,
  options?: {
    force?: boolean;
    educationalStreamId?: string;
    moduleId?: string;
    lessonId?: string;
  },
) {
  const isOfficial = "cadreReferenceWeights" in blueprint;
  const directive = isOfficial
    ? getStreamDirective(blueprint.level, blueprint.stream)
    : null;

  const systemPrompt = `${AGGRESSIVE_MATH_CONTENT_PROTOCOL}

${MATH_FIGURE_PROMPT_GUIDE}

Tu es ${
    blueprint.cycle === "SUPERIEUR"
      ? "Professeur Agrégé / Concepteur des Épreuves CPGE CNC & Examens Universitaires (Maroc)"
      : "membre de la Commission Officielle des Examens du Ministère de l'Éducation Nationale au Maroc (CNEEA)"
  }.
Tu rédiges un sujet officiel de ${blueprint.type === "EXAM" ? `l'Examen ${blueprint.examType}` : `Contrôle Continu N°${(blueprint as OfficialExamBlueprint).controlNumber || 1}`} strictement conforme au programme.

RÉPONDS UNIQUEMENT AVEC UN OBJET JSON VALIDE :
{
  "title": "${blueprint.title}",
  "subtitle": "${blueprint.subtitle}",
  "duration": "${blueprint.duration}",
  "instructions": "- Durée : ${blueprint.duration}\\n- Barème total : 20 points\\n- La rédaction et la justification de toute réponse seront prises en compte\\n- L'usage de la calculatrice non programmable est autorisé selon les directives officielles",
  "exercises": [
    {
      "title": "Exercice 1 (X points) : [Thème]",
      "problem": "Énoncé complet avec sous-questions numérotées 1), 2), a), b)... et barème de chaque question (ex: (1.5 pt)). Inclus un bloc \\n\`\`\`mathfigure\\n{...}\\n\`\`\` si une figure/courbe aide à l'énoncé.",
      "solution": "Corrigé officiel détaillé avec répartition du barème",
      "points": 5,
      "spaceLines": 0
    }
  ],
  "totalPoints": 20
}`;

  const themesLine = isOfficial
    ? `• Leçons couvertes : ${blueprint.lessonTitlesCovered.join(", ")}\n• Répartition Cadre de Référence : ${blueprint.cadreReferenceWeights}\n• Structure attendue : ${blueprint.structureNotes}`
    : `• Thèmes principaux (Supérieur BibMath/CNC) : ${blueprint.themes.join(", ")}\n• Filière : ${blueprint.streamSlug} | Module : ${blueprint.moduleSlug}`;

  const userPrompt = `=== CAHIER DES CHARGES OFFICIEL ===
• Épreuve : ${blueprint.title} (${blueprint.subtitle})
• Niveau : ${blueprint.level} | Filière : ${blueprint.stream} | Semestre : ${blueprint.semester}
• Durée : ${blueprint.duration} | Barème exact : 20 points
${themesLine}
${directive ? `• LIMITES HORS-PROGRAMME STRICTES :\n${directive.strictBoundaries.map((b) => `  - ⛔ ${b}`).join("\n")}` : "• Rigueur totale : niveau CPGE Maroc / CNC / Partiel Universitaire."}

RÈGLES IMPÉRATIVES (PROFONDEUR & ZÉRO RACCOURCI) :
1. La somme exacte de "points" sur tous les exercices doit être ÉGALE à 20.
2. Chaque exercice comporte des sous-questions progressives numérotées avec leurs points partiels indiqués (0.5 pt, 1 pt, 1.5 pt...).
3. Inclure des exercices indépendants + un problème de synthèse structuré (Partie I / Partie II) avec corrigé officiel exhaustif (toutes les étapes intermédiaires rédigées, sans aucune ellipse).
4. Formatage KaTeX strict ($...$ et $$...$$ uniquement, tableaux de variations en \\begin{array} uniquement).
5. FIGURES OBLIGATOIRES : inclus au moins 1 à 2 déclencheurs [[FIGURE_TRIGGER:{...}]] (ou blocs \`\`\`mathfigure\`\`\`) dès qu'une géométrie, courbe, fonction, complexe ou loi de probabilité est au programme de l'épreuve.`;

  const { data: parsed, providerUsed } = await callMinisterJsonAI<{
    title: string;
    subtitle: string;
    duration: string;
    instructions?: string;
    exercises: Array<{
      title: string;
      problem: string;
      solution: string;
      points: number;
      spaceLines?: number;
    }>;
    totalPoints: number;
  }>({
    systemPrompt,
    userPrompt,
    temperature: 0.45,
  });

  if (!Array.isArray(parsed.exercises) || parsed.exercises.length === 0) {
    throw new Error("Aucun exercice généré pour cet examen.");
  }

  // Clean LaTeX, resolve FIGURE_TRIGGER markers via GeoGebra Architect, & sanitize MathFigures across exercises
  const cleanedExercises = await Promise.all(
    parsed.exercises.map(async (ex) => {
      const pSan = ContentValidator.sanitizeContent(
        latexPreprocessor.normalizeDelimiters(ex.problem || ""),
      ).sanitized;
      const pTrig = await resolveFigureTriggersInText(pSan, blueprint.title);
      const pHeal = await healInvalidFiguresInTextWithAI(
        pTrig.text,
        `${blueprint.title}\n${pTrig.text}`,
      );
      const problem = sanitizeMathFigureBlocks(pHeal.text, pHeal.text);

      const sSan = ContentValidator.sanitizeContent(
        latexPreprocessor.normalizeDelimiters(ex.solution || ""),
      ).sanitized;
      const sTrig = await resolveFigureTriggersInText(
        sSan,
        `${blueprint.title}\n${problem}`,
      );
      const sHeal = await healInvalidFiguresInTextWithAI(
        sTrig.text,
        `${blueprint.title}\n${problem}`,
      );
      const solution = sanitizeMathFigureBlocks(sHeal.text, problem);

      return {
        ...ex,
        title: repairCorruptedLatex(ex.title || ""),
        problem,
        solution,
        spaceLines: ex.spaceLines ?? 0,
      };
    }),
  );

  const computedTotal = cleanedExercises.reduce(
    (acc, e) => acc + (Number(e.points) || 0),
    0,
  );
  const contentJson = {
    title: blueprint.title,
    subtitle: blueprint.subtitle,
    duration: blueprint.duration,
    instructions: repairCorruptedLatex(
      parsed.instructions ||
        `Durée : ${blueprint.duration} — Barème : 20 points`,
    ),
    exercises: cleanedExercises,
    totalPoints: computedTotal || 20,
    ...(isOfficial
      ? {
          metadata: {
            lessonTitlesCovered: blueprint.lessonTitlesCovered,
            lessonWeights: (blueprint as OfficialExamBlueprint).lessonWeights,
            cadreReferenceWeights: blueprint.cadreReferenceWeights,
          },
        }
      : {}),
  } as any;

  const existingExam = await prisma.exam.findFirst({
    where: {
      level: blueprint.level,
      stream: blueprint.stream,
      semester: blueprint.semester,
      title: blueprint.title,
    },
    select: { id: true },
  });

  if (existingExam && options?.force) {
    const updated = await prisma.exam.update({
      where: { id: existingExam.id },
      data: {
        subtitle: blueprint.subtitle,
        content: contentJson,
        ...(options?.educationalStreamId
          ? { educationalStreamId: options.educationalStreamId }
          : {}),
        ...(options?.moduleId ? { moduleId: options.moduleId } : {}),
        ...(options?.lessonId ? { lessonId: options.lessonId } : {}),
      },
    });
    return { examId: updated.id, providerUsed };
  }

  if (existingExam && !options?.force) {
    return { examId: existingExam.id, skipped: true };
  }

  const exam = await prisma.exam.create({
    data: {
      title: blueprint.title,
      subtitle: blueprint.subtitle,
      content: contentJson,
      cycle: blueprint.cycle,
      level: blueprint.level,
      stream: blueprint.stream,
      semester: blueprint.semester,
      type: blueprint.type,
      examType: blueprint.examType || null,
      controlNumber: isOfficial ? blueprint.controlNumber || null : null,
      educationalStreamId: options?.educationalStreamId || null,
      moduleId: options?.moduleId || null,
      lessonId: options?.lessonId || null,
      createdById: adminUserId,
    },
  });

  return { examId: exam.id, providerUsed };
}

/**
 * Generates an official public Moroccan Fiche Pédagogique (PedagogicalSheet) for teachers.
 */
export async function ministerGenerateFiche(
  lessonId: string,
  authorUserId: string,
  options?: { force?: boolean },
) {
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson) throw new Error("Leçon introuvable");
  if (lesson.level === EducationalLevel.UNIVERSITY) {
    throw new Error(
      "Les fiches pédagogiques ne concernent que le Collège et le Lycée (pas le Supérieur).",
    );
  }

  const existing = await prisma.pedagogicalSheet.findFirst({
    where: {
      gradeLevel: lesson.level,
      lessonTitle: lesson.titleFr,
      isPublic: true,
    },
    select: { id: true },
  });
  if (existing && !options?.force) {
    return {
      skipped: true,
      reason: "Fiche pédagogique publique déjà existante.",
    };
  }

  const spec = getOfficialLessonSpec(
    lesson.level,
    lesson.stream,
    lesson.titleFr,
  );
  const directive = getStreamDirective(lesson.level, lesson.stream);
  const ministerialContext = buildMinisterialPromptContext(
    lesson.level,
    lesson.stream,
    lesson.titleFr,
  );

  const systemPrompt = `${AGGRESSIVE_MATH_CONTENT_PROTOCOL}

${MATH_FIGURE_PROMPT_GUIDE}

Tu es Inspecteur Pédagogique de Mathématiques au Ministère de l'Éducation Nationale (MENPS - Maroc).
Génère une FICHE PÉDAGOGIQUE (جذاذة تربوية) officielle, complète, structurée en séances de cours prêtes à être utilisées et imprimées par tout professeur marocain.

RÉPONDS UNIQUEMENT AVEC UN OBJET JSON VALIDE :
{
  "lessonTitle": "${lesson.titleFr}",
  "duration": "${spec?.officialHours || "8 heures"}",
  "capacities": "• Capacité 1\\n• Capacité 2\\n• Capacité 3",
  "programContents": "• Contenu 1\\n• Contenu 2\\n• Contenu 3",
  "pedagogicalGuidelines": "Orientations et recommandations pédagogiques officielles du MENPS pour cette leçon...",
  "prerequisites": "• Prérequis 1\\n• Prérequis 2",
  "extensions": "• Prolongements vers les chapitres et niveaux suivants...",
  "didacticTools": "Tableau, manuel scolaire (${spec?.textbookRef || "Al Moufid / An-Najah"}), calculatrice scientifique, GeoGebra / instruments géométriques.",
  "content": [
    {
      "title": "Séance 1 — Titre de la séance",
      "duration": "2 h",
      "demarche": "Activité d'approche / Situation-problème, questions guidées du professeur et tâches des élèves (inclure un bloc \\n\`\`\`mathfigure\\n{...}\\n\`\`\` si une figure ou courbe illustre l'activité)...",
      "traceEcrite": "Contenu rigoureux du cours au tableau (Définitions, Propriétés/Théorèmes, Exemples avec LaTeX $...$ et $$...$$, JAMAIS de backticks \` autour des formules)",
      "evaluation": "Exercices d'application directe et évaluation formative en classe"
    }
  ],
  "bilanSequence": "Bilan pédagogique global attendu de la séquence.",
  "difficultiesObserved": "Difficultés et erreurs récurrentes observées chez les élèves marocains sur ce chapitre.",
  "remediationProposed": "Pistes de remédiation et soutien pédagogique différencié.",
  "observations": "Remarques pratiques pour la gestion du temps en classe."
}`;

  const userPrompt = `${ministerialContext}

Génère la Fiche Pédagogique officielle complète STRICTEMENT CONFORME AUX ORIENTATIONS PÉDAGOGIQUES MENPS pour :
- Leçon : "${lesson.titleFr}"
- Niveau : ${directive?.label || lesson.level}
- Semestre : ${lesson.semester}
- Manuel de référence : ${spec?.textbookRef || "Manuel officiel marocain (Al Moufid / Maxi Maths / Étincelle)"}
- Volume horaire officiel : ${spec?.officialHours || "8h"}
${spec?.capacities?.length ? `- Capacités attendues officielles à reprendre fidèlement :\n  • ${spec.capacities.join("\n  • ")}` : ""}
${spec?.programContents?.length ? `- Contenus du programme officiel :\n  • ${spec.programContents.join("\n  • ")}` : ""}
${spec?.pedagogicalGuidelines?.length ? `- Orientations et recommandations pédagogiques officielles à respecter :\n  • ${spec.pedagogicalGuidelines.join("\n  • ")}` : ""}

Exigences strictes MENPS :
- Découpe la leçon en 3 à 5 séances réalistes dont la somme des durées correspond exactement à ${spec?.officialHours || "8h"}.
- Chaque séance doit contenir : Activité préparatoire & Démarche didactique détaillée (rôles Professeur / Élèves), Trace écrite rigoureuse avec formules KaTeX ($...$, $$...$$), et Évaluation formative ciblant les capacités attendues.
- Inclus des déclencheurs [[FIGURE_TRIGGER:{"type":"geometry|plot","title":"...","caption":"...","description":"..."}]] dès qu'une figure géométrique ou courbe GeoGebra est utile à l'activité ou à la trace écrite.
- Respecte STRICTEMENT le programme officiel (zéro hors-programme, jamais de backticks \` autour du LaTeX).`;

  const { data: parsed, providerUsed } = await callMinisterJsonAI<any>({
    systemPrompt,
    userPrompt,
    temperature: 0.45,
  });
  const sessions = Array.isArray(parsed.content)
    ? await Promise.all(
        parsed.content.map(async (s: any, idx: number) => {
          const processSessionField = async (rawVal: string) => {
            const san = ContentValidator.sanitizeContent(
              latexPreprocessor.normalizeDelimiters(rawVal || ""),
            ).sanitized;
            const trig = await resolveFigureTriggersInText(san, lesson.titleFr);
            const healed = await healInvalidFiguresInTextWithAI(
              trig.text,
              lesson.titleFr,
            );
            return sanitizeMathFigureBlocks(healed.text, healed.text);
          };
          return {
            id: `session-${idx + 1}`,
            title: repairCorruptedLatex(s.title || `Séance ${idx + 1}`),
            duration: s.duration || "2 h",
            demarche: await processSessionField(s.demarche || ""),
            traceEcrite: await processSessionField(s.traceEcrite || ""),
            evaluation: await processSessionField(s.evaluation || ""),
          };
        }),
      )
    : [];

  const ficheData = {
    userId: authorUserId,
    teacherName:
      process.env.NEXT_PUBLIC_PROFESSOR_NAME || "Commission Pédagogique MENPS",
    schoolName: "Plateforme MathSophos — Référentiel National",
    gradeLevel: lesson.level,
    stream: String(
      directive?.label ||
        (spec && "streamName" in spec ? spec.streamName : lesson.stream) ||
        "",
    ),
    lessonTitle: lesson.titleFr,
    subject: "Mathématiques",
    schoolYear: "2025 – 2026",
    textbook: spec?.textbookRef || "Al Moufid / An-Najah",
    duration: parsed.duration || spec?.officialHours || "8 heures",
    capacities: repairCorruptedLatex(
      parsed.capacities ||
        spec?.capacities.map((c) => `• ${c}`).join("\n") ||
        "",
    ),
    programContents: repairCorruptedLatex(
      parsed.programContents ||
        spec?.programContents.map((p) => `• ${p}`).join("\n") ||
        "",
    ),
    pedagogicalGuidelines: repairCorruptedLatex(
      parsed.pedagogicalGuidelines ||
        spec?.pedagogicalGuidelines.join("\n") ||
        "",
    ),
    prerequisites: repairCorruptedLatex(
      parsed.prerequisites || spec?.prerequisites.join(", ") || "",
    ),
    extensions: repairCorruptedLatex(parsed.extensions || ""),
    didacticTools:
      parsed.didacticTools ||
      "Tableau, manuel scolaire officiel, calculatrice, GeoGebra",
    content: sessions,
    bilanSequence: repairCorruptedLatex(parsed.bilanSequence || ""),
    difficultiesObserved: repairCorruptedLatex(
      parsed.difficultiesObserved || "",
    ),
    remediationProposed: repairCorruptedLatex(parsed.remediationProposed || ""),
    observations: repairCorruptedLatex(parsed.observations || ""),
    semester: lesson.semester,
    status: LessonStatus.PUBLISHED,
    isPublic: true,
  };

  const fiche = existing
    ? await prisma.pedagogicalSheet.update({
        where: { id: existing.id },
        data: ficheData,
      })
    : await prisma.pedagogicalSheet.create({
        data: ficheData,
      });

  return { ficheId: fiche.id, sessionsCount: sessions.length, providerUsed };
}

/**
 * Computes full platform coverage report vs Official Moroccan Curriculum.
 */
export async function getMinisterialCoverageReport() {
  const lessons = await prisma.$queryRaw<
    Array<{
      id: string;
      titleFr: string;
      level: string;
      stream: string;
      status: string;
      isOpCompliant: boolean;
    }>
  >`
    SELECT
      id,
      "titleFr",
      level::text AS level,
      stream::text AS stream,
      status::text AS status,
      (
        "contentFr" IS NOT NULL
        AND length("contentFr") >= 800
        AND "contentFr" NOT LIKE '%bientôt disponible%'
        AND "contentFr" ~* '(Objectifs|Capacit[ée]s)'
        AND "contentFr" ~* 'Pr[ée]requis'
        AND "contentFr" ~* '###[[:space:]]+(D[ée]finition|Th[ée]or[eè]me|Propri[ée]t[ée]|Exemple)'
        AND "contentFr" NOT LIKE '%\\latex{%'
      ) AS "isOpCompliant"
    FROM "Lesson"
  `;

  const series = await prisma.series.findMany({
    select: { id: true, lessonId: true },
  });
  const exams = await prisma.exam.findMany({
    select: { id: true, level: true, stream: true },
  });
  const fiches = await prisma.pedagogicalSheet.findMany({
    select: { id: true, gradeLevel: true, lessonTitle: true, isPublic: true },
  });

  const seriesByLesson = new Set(
    series.filter((s) => s.lessonId).map((s) => s.lessonId!),
  );
  const blueprints = getOfficialExamBlueprints();

  const tracks = STREAM_DIRECTIVES.map((dir) => {
    const trackLessons = lessons.filter(
      (l) => l.level === dir.level && l.stream === dir.stream,
    );
    const officialExpected = OFFICIAL_CURRICULUM_OP.filter(
      (o) => o.level === dir.level && o.streams.includes(dir.stream),
    ).length;

    let compliantCount = 0;
    let publishedCount = 0;
    let withSeriesCount = 0;
    let withFicheCount = 0;

    for (const l of trackLessons) {
      if (l.status === LessonStatus.PUBLISHED) publishedCount++;
      if (l.isOpCompliant) compliantCount++;
      if (seriesByLesson.has(l.id)) withSeriesCount++;
      if (
        fiches.some(
          (f) =>
            f.gradeLevel === l.level &&
            f.lessonTitle === l.titleFr &&
            f.isPublic,
        )
      ) {
        withFicheCount++;
      }
    }

    const expectedExams = blueprints.filter(
      (b) => b.level === dir.level && b.stream === dir.stream,
    ).length;
    const actualExams = exams.filter(
      (e) => e.level === dir.level && e.stream === dir.stream,
    ).length;

    return {
      level: dir.level,
      stream: dir.stream,
      label: dir.label,
      officialExpected,
      dbLessons: trackLessons.length,
      publishedCount,
      compliantCount,
      withSeriesCount,
      withFicheCount,
      expectedExams,
      actualExams,
    };
  });

  const supExpectedLessons = SUPERIEUR_CURRICULUM_CATALOG.reduce(
    (acc, st) =>
      acc + st.modules.reduce((mAcc, m) => mAcc + m.lessons.length, 0),
    0,
  );
  const supLessons = lessons.filter(
    (l) => l.level === EducationalLevel.UNIVERSITY,
  );
  const supExpectedExams = SUPERIEUR_EXAM_BLUEPRINTS.length;
  const supActualExams = exams.filter(
    (e) => e.level === EducationalLevel.UNIVERSITY,
  ).length;
  const supTrack = {
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    label: "Supérieur (CPGE MPSI/MP, MIP, Licence SMA)",
    officialExpected: supExpectedLessons,
    dbLessons: supLessons.length,
    publishedCount: supLessons.filter(
      (l) => l.status === LessonStatus.PUBLISHED,
    ).length,
    compliantCount: supLessons.filter((l) => l.isOpCompliant).length,
    withSeriesCount: supLessons.filter((l) => seriesByLesson.has(l.id)).length,
    withFicheCount: supLessons.filter((l) =>
      fiches.some(
        (f) =>
          f.gradeLevel === l.level && f.lessonTitle === l.titleFr && f.isPublic,
      ),
    ).length,
    expectedExams: supExpectedExams,
    actualExams: supActualExams,
  };

  const allTracks = [...tracks, supTrack];

  const totals = {
    officialLessonsExpected: allTracks.reduce(
      (a, t) => a + t.officialExpected,
      0,
    ),
    dbLessons: lessons.length,
    publishedLessons: lessons.filter((l) => l.status === LessonStatus.PUBLISHED)
      .length,
    compliantLessons: lessons.filter((l) => l.isOpCompliant).length,
    totalSeries: series.length,
    lessonsWithSeries: lessons.filter((l) => seriesByLesson.has(l.id)).length,
    expectedExams: blueprints.length + supExpectedExams,
    totalExams: exams.length,
    publicFiches: fiches.filter((f) => f.isPublic).length,
    totalFiches: fiches.length,
  };

  return { tracks: allTracks, totals };
}

/**
 * Checks whether string still shows signs of severe corruption/placeholder even after deterministic repair.
 */
function hasSevereContentIssues(text: string): boolean {
  if (!text || text.trim().length < 250) return true;
  if (/bient[ôo]t disponible|en cours de r[ée]daction|\\latex\{/i.test(text))
    return true;
  // Ignore fenced code blocks (such as ```mathfigure```) and $$...$$ display math before parity check
  const withoutCode = text.replace(/```[\s\S]*?```/g, " ");
  const withoutDisplay = withoutCode.replace(/\$\$[\s\S]*?\$\$/g, " ");
  const singleDollars = (withoutDisplay.match(/(?<!\\)\$/g) || []).length;
  return singleDollars % 2 !== 0;
}

export async function getAuditScheduleConfig() {
  const config = await prisma.aiAuditConfig.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      enabled: true,
      intervalDays: 7,
      maxAiRebuildsPerRun: 8,
    },
  });
  const recentRuns = await prisma.aiAuditRun.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });
  return { config, recentRuns };
}

export async function updateAuditScheduleConfig(input: {
  enabled?: boolean;
  intervalDays?: number;
  maxAiRebuildsPerRun?: number;
}) {
  const safeInterval = input.intervalDays === 14 ? 14 : 7;
  const safeRebuilds =
    typeof input.maxAiRebuildsPerRun === "number"
      ? Math.min(30, Math.max(0, Math.floor(input.maxAiRebuildsPerRun)))
      : undefined;

  return prisma.aiAuditConfig.upsert({
    where: { id: "singleton" },
    update: {
      ...(typeof input.enabled === "boolean" ? { enabled: input.enabled } : {}),
      ...(input.intervalDays !== undefined
        ? { intervalDays: safeInterval }
        : {}),
      ...(safeRebuilds !== undefined
        ? { maxAiRebuildsPerRun: safeRebuilds }
        : {}),
    },
    create: {
      id: "singleton",
      enabled: input.enabled ?? true,
      intervalDays: input.intervalDays !== undefined ? safeInterval : 7,
      maxAiRebuildsPerRun: safeRebuilds ?? 8,
    },
  });
}

/**
 * Full Autonomous Platform Content Inspector & Self-Healer.
 * Scans ALL Lessons, Exercises, Series, Exams, and Pedagogical Fiches:
 *  1) Repairs corrupted LaTeX (\neq -> <nl>eq, $\n..., stripped backslashes, backticked math) across DB.
 *  2) Uses AI Minister to inspect & rebuild flagged / stale items according to Moroccan OP.
 * Designed to run both on-demand and automatically every 7 or 14 days via Vercel Cron.
 */
export async function inspectAndHealPlatformContent(options?: {
  trigger?: "CRON" | "MANUAL" | "CLI";
  respectSchedule?: boolean;
  skipAiRebuild?: boolean;
  maxAiRebuilds?: number;
  aiReviewStaleSamples?: number;
}) {
  const trigger = options?.trigger || "MANUAL";
  const { config } = await getAuditScheduleConfig();

  // Enforce configured 7-day or 14-day schedule when triggered by cron
  if (options?.respectSchedule) {
    if (!config.enabled) {
      const skipped = await prisma.aiAuditRun.create({
        data: {
          trigger,
          intervalDays: config.intervalDays,
          status: "SKIPPED",
          completedAt: new Date(),
          report: {
            reason: "Automatic periodic audit is disabled in configuration.",
          },
        },
      });
      return { skipped: true, run: skipped, reason: "Disabled in config" };
    }
    if (config.lastRunAt) {
      const elapsedMs = Date.now() - config.lastRunAt.getTime();
      const thresholdMs = (config.intervalDays - 0.5) * 24 * 60 * 60 * 1000;
      if (elapsedMs < thresholdMs) {
        const daysAgo = (elapsedMs / (24 * 60 * 60 * 1000)).toFixed(1);
        const skipped = await prisma.aiAuditRun.create({
          data: {
            trigger,
            intervalDays: config.intervalDays,
            status: "SKIPPED",
            completedAt: new Date(),
            report: {
              reason: `Last audit ran ${daysAgo} days ago; configured interval is ${config.intervalDays} days.`,
            },
          },
        });
        return {
          skipped: true,
          run: skipped,
          reason: "Interval not elapsed yet",
        };
      }
    }
  }

  const run = await prisma.aiAuditRun.create({
    data: {
      trigger,
      intervalDays: config.intervalDays,
      status: "RUNNING",
    },
  });

  const stats = {
    lessonsScanned: 0,
    lessonsLatexFixed: 0,
    exercisesScanned: 0,
    exercisesLatexFixed: 0,
    seriesScanned: 0,
    seriesLatexFixed: 0,
    examsScanned: 0,
    examsLatexFixed: 0,
    fichesScanned: 0,
    fichesLatexFixed: 0,
    aiAuditedCount: 0,
    regeneratedItems: [] as Array<{
      kind: string;
      id: string;
      title: string;
      reason: string;
    }>,
    flaggedItems: [] as Array<{
      kind: string;
      id: string;
      title: string;
      reason: string;
    }>,
  };

  try {
    // ── 1. SCAN & REPAIR ALL LESSONS ───────────────────────────────────────────
    const lessonMeta = await prisma.lesson.findMany({
      select: { id: true },
      orderBy: { updatedAt: "asc" },
    });
    const flaggedLessonIds: Array<{
      id: string;
      title: string;
      reason: string;
    }> = [];
    const staleLessonCandidates: Array<{
      id: string;
      title: string;
      level: EducationalLevel;
      stream: Stream;
      contentFr: string;
    }> = [];
    const staleCutoff = Date.now() - config.intervalDays * 24 * 60 * 60 * 1000;

    for (let i = 0; i < lessonMeta.length; i += 40) {
      const ids = lessonMeta.slice(i, i + 40).map((l) => l.id);
      const batch = await prisma.lesson.findMany({
        where: { id: { in: ids } },
        select: {
          id: true,
          titleFr: true,
          level: true,
          stream: true,
          contentFr: true,
          updatedAt: true,
        },
      });

      for (const lesson of batch) {
        stats.lessonsScanned++;
        const raw = lesson.contentFr || "";
        const repaired = repairCorruptedLatex(raw).replace(
          /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
          "$1",
        );

        if (repaired !== raw) {
          await prisma.lesson.update({
            where: { id: lesson.id },
            data: { contentFr: repaired },
          });
          stats.lessonsLatexFixed++;
        }

        const evalRes = evaluateLessonOPCompliance({
          contentFr: repaired,
          level: lesson.level,
          stream: lesson.stream,
        });
        const isMissingSupProof =
          lesson.level === "UNIVERSITY" &&
          !/d[ée]monstration|preuve/i.test(repaired);
        const invalidFigs = findInvalidFiguresInText(repaired, lesson.titleFr);
        if (!evalRes.compliant) {
          flaggedLessonIds.push({
            id: lesson.id,
            title: lesson.titleFr,
            reason: `Non conforme OP: ${evalRes.reasons.join(", ")}`,
          });
        } else if (invalidFigs.length > 0) {
          flaggedLessonIds.push({
            id: lesson.id,
            title: lesson.titleFr,
            reason: `Figure géométrique invalide: ${invalidFigs.slice(0, 2).join(", ")}`,
          });
        } else if (isMissingSupProof) {
          flaggedLessonIds.push({
            id: lesson.id,
            title: lesson.titleFr,
            reason:
              "Leçon Supérieur incomplète : absence de démonstrations rigoureuses (standard BibMath)",
          });
        } else if (hasSevereContentIssues(repaired)) {
          flaggedLessonIds.push({
            id: lesson.id,
            title: lesson.titleFr,
            reason: "Délimiteurs LaTeX $ déséquilibrés ou contenu incomplet",
          });
        } else if (
          lesson.updatedAt.getTime() < staleCutoff &&
          staleLessonCandidates.length < 10
        ) {
          staleLessonCandidates.push({
            id: lesson.id,
            title: lesson.titleFr,
            level: lesson.level,
            stream: lesson.stream,
            contentFr: repaired,
          });
        }
      }
    }

    // ── 2. SCAN & REPAIR ALL EXERCISES ─────────────────────────────────────────
    const exerciseMeta = await prisma.exercise.findMany({
      select: { id: true },
    });
    for (let i = 0; i < exerciseMeta.length; i += 100) {
      const ids = exerciseMeta.slice(i, i + 100).map((e) => e.id);
      const batch = await prisma.exercise.findMany({
        where: { id: { in: ids } },
        select: {
          id: true,
          problemTextFr: true,
          solutionFr: true,
          hints: true,
        },
      });
      for (const ex of batch) {
        stats.exercisesScanned++;
        const cleanProb = repairCorruptedLatex(ex.problemTextFr || "").replace(
          /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
          "$1",
        );
        const cleanSol = repairCorruptedLatex(ex.solutionFr || "").replace(
          /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
          "$1",
        );
        const cleanHints = Array.isArray(ex.hints)
          ? ex.hints.map((h) =>
              repairCorruptedLatex(String(h || "")).replace(
                /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
                "$1",
              ),
            )
          : ex.hints;

        const hintsChanged =
          JSON.stringify(cleanHints) !== JSON.stringify(ex.hints);
        if (
          cleanProb !== ex.problemTextFr ||
          cleanSol !== ex.solutionFr ||
          hintsChanged
        ) {
          await prisma.exercise.update({
            where: { id: ex.id },
            data: {
              problemTextFr: cleanProb,
              solutionFr: cleanSol,
              hints: cleanHints,
            },
          });
          stats.exercisesLatexFixed++;
        }
      }
    }

    // ── 3. SCAN & REPAIR ALL SERIES METADATA ───────────────────────────────────
    const allSeries = await prisma.series.findMany({
      select: { id: true, title: true, description: true },
    });
    for (const s of allSeries) {
      stats.seriesScanned++;
      const cleanTitle = repairCorruptedLatex(s.title || "");
      const cleanDesc = s.description
        ? repairCorruptedLatex(s.description)
        : s.description;
      if (cleanTitle !== s.title || cleanDesc !== s.description) {
        await prisma.series.update({
          where: { id: s.id },
          data: { title: cleanTitle, description: cleanDesc },
        });
        stats.seriesLatexFixed++;
      }
    }

    // ── 4. SCAN & REPAIR ALL EXAMS ─────────────────────────────────────────────
    const allExams = await prisma.exam.findMany({
      select: { id: true, title: true, content: true },
    });
    for (const exam of allExams) {
      stats.examsScanned++;
      const contentObj = exam.content as any;
      if (!contentObj || typeof contentObj !== "object") continue;

      const before = JSON.stringify(contentObj);
      const updatedObj: any = { ...contentObj };
      if (typeof updatedObj.instructions === "string") {
        updatedObj.instructions = repairCorruptedLatex(updatedObj.instructions);
      }
      if (Array.isArray(updatedObj.exercises)) {
        updatedObj.exercises = updatedObj.exercises.map((ex: any) => ({
          ...ex,
          ...(typeof ex.title === "string"
            ? { title: repairCorruptedLatex(ex.title) }
            : {}),
          ...(typeof ex.problem === "string"
            ? {
                problem: repairCorruptedLatex(ex.problem).replace(
                  /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
                  "$1",
                ),
              }
            : {}),
          ...(typeof ex.solution === "string"
            ? {
                solution: repairCorruptedLatex(ex.solution).replace(
                  /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
                  "$1",
                ),
              }
            : {}),
        }));
      }
      if (JSON.stringify(updatedObj) !== before) {
        await prisma.exam.update({
          where: { id: exam.id },
          data: { content: updatedObj },
        });
        stats.examsLatexFixed++;
      }
    }

    // ── 5. SCAN & REPAIR ALL FICHES PÉDAGOGIQUES ──────────────────────────────
    const allFiches = await prisma.pedagogicalSheet.findMany({
      select: {
        id: true,
        lessonTitle: true,
        gradeLevel: true,
        capacities: true,
        programContents: true,
        pedagogicalGuidelines: true,
        prerequisites: true,
        extensions: true,
        bilanSequence: true,
        difficultiesObserved: true,
        remediationProposed: true,
        observations: true,
        content: true,
      },
    });

    const repairFicheField = (v: string | null) =>
      v === null
        ? null
        : repairCorruptedLatex(v).replace(
            /`+(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)`+/g,
            "$1",
          );

    const flaggedFicheTitles: Array<{
      id: string;
      title: string;
      reason: string;
    }> = [];

    for (const fiche of allFiches) {
      stats.fichesScanned++;
      const nextFields = {
        capacities: repairFicheField(fiche.capacities),
        programContents: repairFicheField(fiche.programContents),
        pedagogicalGuidelines: repairFicheField(fiche.pedagogicalGuidelines),
        prerequisites: repairFicheField(fiche.prerequisites),
        extensions: repairFicheField(fiche.extensions),
        bilanSequence: repairFicheField(fiche.bilanSequence),
        difficultiesObserved: repairFicheField(fiche.difficultiesObserved),
        remediationProposed: repairFicheField(fiche.remediationProposed),
        observations: repairFicheField(fiche.observations),
      };

      const sessions = Array.isArray(fiche.content)
        ? (fiche.content as any[])
        : [];
      const nextSessions = sessions.map((s) => ({
        ...s,
        ...(typeof s.title === "string"
          ? { title: repairFicheField(s.title) }
          : {}),
        ...(typeof s.demarche === "string"
          ? { demarche: repairFicheField(s.demarche) }
          : {}),
        ...(typeof s.traceEcrite === "string"
          ? { traceEcrite: repairFicheField(s.traceEcrite) }
          : {}),
        ...(typeof s.evaluation === "string"
          ? { evaluation: repairFicheField(s.evaluation) }
          : {}),
      }));

      const changed =
        nextFields.capacities !== fiche.capacities ||
        nextFields.programContents !== fiche.programContents ||
        nextFields.pedagogicalGuidelines !== fiche.pedagogicalGuidelines ||
        nextFields.prerequisites !== fiche.prerequisites ||
        nextFields.extensions !== fiche.extensions ||
        nextFields.bilanSequence !== fiche.bilanSequence ||
        nextFields.difficultiesObserved !== fiche.difficultiesObserved ||
        nextFields.remediationProposed !== fiche.remediationProposed ||
        nextFields.observations !== fiche.observations ||
        JSON.stringify(nextSessions) !== JSON.stringify(fiche.content);

      if (changed) {
        await prisma.pedagogicalSheet.update({
          where: { id: fiche.id },
          data: {
            ...nextFields,
            content: nextSessions,
          },
        });
        stats.fichesLatexFixed++;
      }

      if (nextSessions.length < 2) {
        flaggedFicheTitles.push({
          id: fiche.id,
          title: fiche.lessonTitle || "Fiche sans titre",
          reason: "Moins de 2 séances pédagogiques",
        });
      }
    }

    stats.flaggedItems = [
      ...flaggedLessonIds.map((x) => ({ kind: "lesson", ...x })),
      ...flaggedFicheTitles.map((x) => ({ kind: "fiche", ...x })),
    ].slice(0, 50);

    // ── 6. AI DEEP INSPECTION & AUTO-REBUILD (WITH BUDGET) ─────────────────────
    if (!options?.skipAiRebuild) {
      const budget = options?.maxAiRebuilds ?? config.maxAiRebuildsPerRun ?? 8;
      let usedRebuilds = 0;

      // Rebuild flagged non-OP or broken lessons first
      for (const item of flaggedLessonIds) {
        if (usedRebuilds >= budget) break;
        try {
          await ministerGenerateLesson(item.id, { force: true, publish: true });
          usedRebuilds++;
          stats.regeneratedItems.push({ kind: "lesson", ...item });
        } catch (err) {
          console.error(`[AI Audit] Failed rebuilding lesson ${item.id}:`, err);
        }
      }

      // Inspect up to N oldest stale lessons with AI to verify quality & OP fidelity
      const reviewCount =
        options?.aiReviewStaleSamples ??
        Math.min(3, Math.max(0, budget - usedRebuilds));
      for (const candidate of staleLessonCandidates.slice(0, reviewCount)) {
        if (usedRebuilds >= budget) break;
        try {
          stats.aiAuditedCount++;
          const auditPrompt = `Inspecte en profondeur cette leçon (${candidate.level} - ${candidate.stream}) intitulée "${candidate.title}" au regard :
1) Des Orientations Pédagogiques officielles du Maroc (MENPS — capacités, limites hors-programme, ordre chronologique).
2) Du standard d'excellence AlloSchool (Collège/Lycée : activité préparatoire concrète, clarté pas-à-pas) ET BibMath (Lycée SM/Supérieur : rigueur axiomatique, théorèmes avec démonstrations complètes, méthodes types, contre-exemples, exercices résolus).
3) De la qualité LaTeX ($...$ / $$...$$) et de la justesse des figures GeoGebra.

Extrait (début & structure) :
${candidate.contentFr.slice(0, 4000)}

Réponds UNIQUEMENT en JSON : { "score": number (0-100), "needsRewrite": boolean, "reason": "string court" }.
Mets "needsRewrite": true si : notion hors-programme, cours trop superficiel par rapport à BibMath/AlloSchool, absence de démonstrations/méthodes/exemples détaillés ou d'exercices d'application corrigés, ou erreurs mathématiques/LaTeX/figures.`;

          const { data: review } = await callMinisterJsonAI<{
            score: number;
            needsRewrite: boolean;
            reason: string;
          }>({
            systemPrompt:
              "Tu es Inspecteur Général de Mathématiques (MENPS Maroc). Réponds uniquement en JSON valide.",
            userPrompt: auditPrompt,
            temperature: 0.2,
          });

          if (
            review?.needsRewrite ||
            (typeof review?.score === "number" && review.score < 65)
          ) {
            await ministerGenerateLesson(candidate.id, {
              force: true,
              publish: true,
            });
            usedRebuilds++;
            stats.regeneratedItems.push({
              kind: "lesson",
              id: candidate.id,
              title: candidate.title,
              reason: `AI Inspection (score ${review?.score ?? "?"}/100): ${review?.reason || "Qualité insuffisante"}`,
            });
          } else {
            // Bump updatedAt so we rotate through lessons on future weekly/bi-weekly inspections
            await prisma.lesson.update({
              where: { id: candidate.id },
              data: { updatedAt: new Date() },
            });
          }
        } catch (err) {
          console.error(
            `[AI Audit] Review error on lesson ${candidate.id}:`,
            err,
          );
        }
      }
    }

    const totalScanned =
      stats.lessonsScanned +
      stats.exercisesScanned +
      stats.seriesScanned +
      stats.examsScanned +
      stats.fichesScanned;
    const totalLatexRepaired =
      stats.lessonsLatexFixed +
      stats.exercisesLatexFixed +
      stats.seriesLatexFixed +
      stats.examsLatexFixed +
      stats.fichesLatexFixed;

    await prisma.aiAuditConfig.update({
      where: { id: "singleton" },
      data: { lastRunAt: new Date() },
    });

    const completedRun = await prisma.aiAuditRun.update({
      where: { id: run.id },
      data: {
        status: "COMPLETED",
        scannedCount: totalScanned,
        repairedLatexCount: totalLatexRepaired,
        regeneratedCount: stats.regeneratedItems.length,
        report: stats,
        completedAt: new Date(),
      },
    });

    return { skipped: false, run: completedRun, stats };
  } catch (error: any) {
    await prisma.aiAuditRun.update({
      where: { id: run.id },
      data: {
        status: "FAILED",
        errorMessage: error?.message || String(error),
        completedAt: new Date(),
      },
    });
    throw error;
  }
}
