/**
 * Dedicated GeoGebra Figure Architect Agent & Trigger Pipeline.
 *
 * Separates figure design cleanly from lesson/exercise prose generation:
 * 1) Content writers emit hidden trigger markers:
 *    `[[FIGURE_TRIGGER:{"type":"geometry|plot|...","title":"...","caption":"...","description":"..."}]]`
 * 2) This dedicated AI Figure Architect inspects both the trigger description
 *    AND the surrounding mathematical context, writes exact symbolic GeoGebra
 *    commands (`ggbCommands`), compiles & validates them with zero geometric error
 *    (retrying with exact diagnostic feedback if any discrepancy exists),
 *    and compiles the result into a verified ```` ```mathfigure ... ``` ```` block.
 * 3) Any unresolved hidden triggers are stripped before visitor display.
 */

import JSON5 from "json5";
import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";
import { getAdminKeyCount, getRotatedAdminClient } from "@/lib/google-ai";
import {
  MathFigureSpec,
  renderMathFigureSvg,
  tryParseMathFigureSpec,
  validateMathFigureSpec,
} from "@/lib/math-figure-svg";

export interface FigureTriggerSpec {
  type?: "geometry" | "plot" | "numberline" | "tree" | "chart";
  title?: string;
  caption?: string;
  description: string;
}

const TRIGGER_REGEX =
  /(?:<!--\s*)?\[\[(?:FIGURE_TRIGGER|FIGURE_REQUEST)\s*:\s*([\s\S]*?)\]\](?:\s*-->)?/gi;

const FIGURE_ARCHITECT_SYSTEM_PROMPT = `Tu es l'Architecte Géométrique & GeoGebra Dédié de NAGCHI MATH ACADEMY.
Ta SEULE mission est de transformer une description textuelle + son contexte mathématique en une construction GeoGebra STRICTEMENT EXACTE, sans aucune approximation numérique ni incohérence entre le texte et la figure.

RÈGLES ABSOLUES :
1. Pour "geometry" :
   - Utilise TOUJOURS un tableau "ggbCommands" (commandes GeoGebra Classic standard) pour construire tous les points dérivés par relation géométrique exacte !
   - Exemples de commandes GeoGebra supportées :
     * Points de base libres : "A = (0, 0)", "B = (0, 3)", "C = (4, 0)"
     * Hauteur / Projeté orthogonal H de A sur (BC) :
       "lBC = Line(B, C)", "perpA = PerpendicularLine(A, lBC)", "H = Intersect(perpA, lBC)"
     * Milieu : "I = Midpoint(B, C)"
     * Point sur segment [AB] à ratio t (ex: AM/AB = 0.6) : "M = A + 0.6*(B - A)" ou "M = Point(Segment(A, B), 0.6)"
     * Parallèle passant par M coupant (AC) en N (Thalès) : "N = Intersect(ParallelLine(M, Line(B, C)), Line(A, C))"
     * Homothétie (Thalès Papillon) : "M = Dilate(B, -0.6, A)", "N = Dilate(C, -0.6, A)"
     * Cercle circonscrit : "O = Circle(A, B, C)" (ou Circle(I, A))
     * Angle droit : "Angle(B, A, C)"
     * Polygones & segments : "Polygon(A, B, C)", "Segment(A, H)"
   - RÈGLE CRITIQUE DES ÉTIQUETTES & SOMMETS :
     * Si l'énoncé dit "triangle ABC rectangle en A avec AB = 3, AC = 4, BC = 5", PLACE IMPÉRATIVEMENT A à l'angle droit (ex. A=(0,0), B=(0,3), C=(4,0)), mets le marqueur rightAngles sur {"a":"B","vertex":"A","c":"C"}, et vérifie que les étiquettes ("3", "4", "5") correspondent AUX BONS CÔTÉS !
     * Si H est le pied de la hauteur issue de A sur [BC], H DOIT être calculé via Intersect(PerpendicularLine(A, Line(B, C)), Line(B, C)) (JAMAIS deviné à la main !) et le marqueur d'angle droit doit être {"a":"A","vertex":"H","c":"C"}.
     * Pour les figures 2D, N'UTILISE JAMAIS de coordonnées flottantes approximatives pour un point dérivé.

2. Pour "plot" (courbes 2D y = f(x) uniquement) :
   - Syntaxe mathjs pure dans "functions": [{"expr":"...","label":"...","color":"#2563eb"}]. JAMAIS de variable y ni de LaTeX dans "expr".
   - Fournis aussi "ggbCommands": ["f_1(x) = ..."] correspondant aux fonctions.

3. VÉRIFICATION LATEX & ÉTIQUETTES DANS LES FIGURES :
   - Dans "title" et tous les "label" / "prob" / "xLabel" / "yLabel", évite le LaTeX brut complexe : préfère une écriture mathématique lisible (ex: "y = x^2", "π/2", "5/8", "u⃗", "AB").
   - Dans "caption", utilise UNIQUEMENT \`$...$\` pour les mathématiques (ex: "Courbe de $f(x) = x^2$ et tangente en $x_0 = 1$"). Interdiction de \`\\(...\\)\`, \`\\[...\\]\`, \`\\begin{tabular}\`, d'échappements cassés (\`\\t\`+imes/ext, \`\\r\`+ight, \`\\n\` littéral), de LaTeX nu hors \`$...$\`, et de signes \`\\leq\`/\`\\geq\`/\`\\neq\` tronqués. Vérifie avant envoi que les \`$\`, \`{\`/\`}\`, parenthèses et guillemets sont strictement équilibrés.
   - Vérifie que chaque commande GeoGebra est syntaxiquement valide (parenthèses et guillemets équilibrés, noms de points cohérents).

4. ANIMATIONS GEOGEBRA CRÉATIVES (lorsque le contexte est dynamique) :
   - Si la notion bénéficie d'un paramètre variable (Thalès avec point mobile, cercle trigonométrique, nombre dérivé/sécante → tangente, parabole y = ax^2 + bx + c, homothétie de rapport k, rotation d'angle θ, symétrie, droite affine y = ax + b), ajoute :
     "animation": { "slider": "k", "min": 0.2, "max": 2, "step": 0.05, "defaultValue": 1, "autoPlay": true, "speed": 1, "description": "Faire varier k pour observer ..." }
     et référence ce curseur dans "ggbCommands" !

5. Retourne UNIQUEMENT un objet JSON strictement valide conforme à l'un des 5 types ("geometry" | "plot" | "numberline" | "tree" | "chart") contenant "title" et "caption".`;

let architectKeyCursor = 0;

async function callFigureArchitectAI(userPrompt: string): Promise<string | null> {
  const keyCount = Math.max(1, getAdminKeyCount());
  const start = architectKeyCursor++;
  const models = ["gemini-2.5-flash", "gemini-2.5-pro"];

  for (const modelName of models) {
    for (let i = 0; i < keyCount; i++) {
      const k = (start + i) % keyCount;
      try {
        const client = getRotatedAdminClient(k);
        const model = client.getGenerativeModel({
          model: modelName,
          systemInstruction: FIGURE_ARCHITECT_SYSTEM_PROMPT,
          generationConfig: {
            temperature: 0.15,
            maxOutputTokens: 4096,
            responseMimeType: "application/json",
          },
        });
        const res = await model.generateContent(userPrompt);
        const txt = res.response.text();
        if (txt && txt.trim()) return txt;
      } catch (err: any) {
        const msg = String(err?.message || err);
        if (msg.includes("429") || msg.includes("quota") || msg.includes("503")) {
          await new Promise((r) => setTimeout(r, 400));
          continue;
        }
      }
    }
  }

  // Fallback to DeepSeek if Gemini keys hit quota
  if (process.env.DEEPSEEK_API_KEY) {
    try {
      const deepseek = createOpenAI({
        baseURL: "https://api.deepseek.com/v1",
        apiKey: process.env.DEEPSEEK_API_KEY,
      });
      const res = await generateText({
        model: deepseek("deepseek-chat"),
        messages: [
          { role: "system", content: FIGURE_ARCHITECT_SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.15,
      });
      if (res.text && res.text.trim()) return res.text;
    } catch {
      // try OpenAI below
    }
  }

  // Fallback to OpenAI if configured
  if (process.env.OPENAI_API_KEY) {
    try {
      const openaiProvider = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const res = await generateText({
        model: openaiProvider("gpt-4o-mini"),
        messages: [
          { role: "system", content: FIGURE_ARCHITECT_SYSTEM_PROMPT },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.15,
      });
      if (res.text && res.text.trim()) return res.text;
    } catch {
      // return null to allow deterministic pattern fallback
    }
  }

  return null;
}

/**
 * Offline deterministic GeoGebra synthesizer used as safety net when LLM quotas are exhausted.
 */
function buildDeterministicGeoGebraFallback(trigger: FigureTriggerSpec, context: string): MathFigureSpec | null {
  const combined = `${trigger.title || ""} ${trigger.caption || ""} ${trigger.description} ${context}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  // Pattern 1: Triangle ABC rectangle en X (+ optional hauteur H)
  const rectMatch = combined.match(/\btriangle\s+([a-z])([a-z])([a-z])\s+rectangle\s+en\s+([a-z])\b/i);
  if (rectMatch) {
    const letters = [rectMatch[1].toUpperCase(), rectMatch[2].toUpperCase(), rectMatch[3].toUpperCase()];
    const v = rectMatch[4].toUpperCase();
    const others = letters.filter((l) => l !== v);
    if (others.length === 2) {
      const [p1, p2] = others;
      const cmds = [
        `${v} = (0, 0)`,
        `${p1} = (0, 3)`,
        `${p2} = (4, 0)`,
        `Polygon(${v}, ${p1}, ${p2})`,
        `Angle(${p1}, ${v}, ${p2})`,
      ];
      const rightAngles = [{ a: p1, vertex: v, c: p2 }];
      const segments: Array<{ from: string; to: string; dashed?: boolean; color?: string; label?: string }> = [];
      if (combined.includes("hauteur") || combined.includes("projete orthogonal")) {
        const footMatch = combined.match(/\b(?:hauteur\s+\[?[a-z]([a-z])\]?|pied\s+([a-z]))\b/i);
        const hName = (footMatch?.[1] || footMatch?.[2] || "H").toUpperCase();
        cmds.push(
          `lOpp = Line(${p1}, ${p2})`,
          `${hName} = Intersect(PerpendicularLine(${v}, lOpp), lOpp)`,
          `Segment(${v}, ${hName})`,
          `Angle(${v}, ${hName}, ${p2})`
        );
        segments.push({ from: v, to: hName, dashed: true, color: "#dc2626" });
        rightAngles.push({ a: v, vertex: hName, c: p2 });
      }
      const spec: MathFigureSpec = {
        type: "geometry",
        title: trigger.title || `Triangle ${letters.join("")} rectangle en ${v}`,
        caption: trigger.caption || `Triangle ${letters.join("")} rectangle en ${v}`,
        ggbCommands: cmds,
        segments,
        rightAngles,
      };
      if (validateMathFigureSpec(spec, combined).valid) return spec;
    }
  }

  // Pattern 2: Configuration de Thales
  if (combined.includes("thales")) {
    const isButterfly = combined.includes("papillon");
    const cmds = isButterfly
      ? [
          "A = (0, 1)",
          "B = (-2.5, -2.5)",
          "C = (2.5, -2.5)",
          "M = Dilate(B, -0.65, A)",
          "N = Dilate(C, -0.65, A)",
          "Polygon(A, B, C)",
          "Polygon(A, M, N)",
          "Segment(M, N)",
        ]
      : [
          "A = (0, 4)",
          "B = (-3, 0)",
          "C = (3, 0)",
          "M = A + 0.6*(B - A)",
          "N = Intersect(ParallelLine(M, Line(B, C)), Line(A, C))",
          "Polygon(A, B, C)",
          "Segment(M, N)",
        ];
    const spec: MathFigureSpec = {
      type: "geometry",
      title: trigger.title || (isButterfly ? "Configuration Papillon" : "Configuration de Thalès"),
      caption: trigger.caption || "Configuration exacte du théorème de Thalès",
      ggbCommands: cmds,
      segments: [{ from: "M", to: "N", color: "#2563eb" }],
    };
    if (validateMathFigureSpec(spec, combined).valid) return spec;
  }

  return null;
}

/**
 * Strips any unresolved hidden figure trigger tags before visitor rendering.
 */
export function stripHiddenFigureTriggers(text: string): string {
  if (!text) return text;
  return text.replace(TRIGGER_REGEX, "").replace(/\n{3,}/g, "\n\n");
}

function parseTriggerPayload(rawBody: string): FigureTriggerSpec {
  const trimmed = rawBody.trim();
  if (trimmed.startsWith("{")) {
    try {
      const obj = JSON5.parse(trimmed);
      if (obj && typeof obj === "object") {
        return {
          type: obj.type,
          title: obj.title,
          caption: obj.caption,
          description: String(obj.description || obj.caption || obj.title || trimmed),
        };
      }
    } catch {
      // Fallback to plain description string
    }
  }
  return { description: trimmed };
}

/**
 * Dedicated AI Architect loop: designs the construction in GeoGebra commands,
 * compiles & validates it against both Euclidean geometry and surrounding text,
 * and self-corrects on any diagnostic issue (up to 3 attempts).
 */
export async function generateVerifiedGeoGebraFigure(params: {
  trigger: FigureTriggerSpec;
  context: string;
}): Promise<MathFigureSpec | null> {
  const { trigger, context } = params;
  let feedbackPrompt = "";

  for (let attempt = 1; attempt <= 3; attempt++) {
    const prompt = [
      trigger.type ? `TYPE SOUHAITÉ : ${trigger.type}` : "",
      trigger.title ? `TITRE : ${trigger.title}` : "",
      trigger.caption ? `LÉGENDE : ${trigger.caption}` : "",
      `DESCRIPTION DÉTAILLÉE DE LA FIGURE :\n${trigger.description}`,
      context ? `CONTEXTE MATHÉMATIQUE COMPLET (ÉNONCÉ / COURS) :\n${context.slice(0, 1600)}` : "",
      feedbackPrompt
        ? `\nCORRECTION OBLIGATOIRE SUITE À L'ERREUR GÉOMÉTRIQUE DÉTECTÉE :\n${feedbackPrompt}`
        : "",
      `\nConstruis d'abord la figure en commandes GeoGebra ("ggbCommands") puis retourne le JSON MathFigure complet.`,
    ]
      .filter(Boolean)
      .join("\n\n");

    const raw = await callFigureArchitectAI(prompt);
    if (!raw) break;

    const spec = tryParseMathFigureSpec(raw);
    if (!spec) {
      feedbackPrompt = "La réponse JSON précédente était invalide ou mal structurée.";
      continue;
    }

    // Preserve requested title/caption if omitted by architect
    if (trigger.title && !spec.title) spec.title = trigger.title;
    if (trigger.caption && !(spec as any).caption) (spec as any).caption = trigger.caption;

    const check = validateMathFigureSpec(spec, `${trigger.description}\n${context}`);
    if (check.valid && renderMathFigureSvg(spec)) {
      return spec;
    }

    feedbackPrompt = check.issues.join(" ; ") || "La figure n'a pas produit de rendu SVG valide.";
  }

  return buildDeterministicGeoGebraFallback(trigger, context);
}

/**
 * Scans content for hidden `[[FIGURE_TRIGGER:...]]` / `[[FIGURE_REQUEST:...]]` tags,
 * calls the Dedicated GeoGebra Figure Architect with surrounding context for each one,
 * and replaces them with verified ```` ```mathfigure ... ``` ```` blocks.
 */
export async function resolveFigureTriggersInText(
  text: string,
  docContext = ""
): Promise<{ text: string; resolvedCount: number; failedCount: number }> {
  if (!text || !/\[\[(?:FIGURE_TRIGGER|FIGURE_REQUEST)\s*:/i.test(text)) {
    return { text, resolvedCount: 0, failedCount: 0 };
  }

  const matches = Array.from(text.matchAll(TRIGGER_REGEX));
  let out = "";
  let cursor = 0;
  let resolvedCount = 0;
  let failedCount = 0;

  for (const m of matches) {
    const start = m.index ?? 0;
    const end = start + m[0].length;
    out += text.slice(cursor, start);
    cursor = end;

    const beforeCtx = text.slice(Math.max(0, start - 750), start);
    const afterCtx = text.slice(end, Math.min(text.length, end + 450));
    const localContext = [docContext, beforeCtx, afterCtx].filter(Boolean).join("\n").trim();

    const trigger = parseTriggerPayload(m[1]);
    const built = await generateVerifiedGeoGebraFigure({
      trigger,
      context: localContext,
    });

    if (built) {
      resolvedCount++;
      out += `\n\`\`\`mathfigure\n${JSON.stringify(built)}\n\`\`\`\n`;
    } else {
      failedCount++;
    }
  }

  out += text.slice(cursor);
  return {
    text: stripHiddenFigureTriggers(out),
    resolvedCount,
    failedCount,
  };
}

/**
 * Audits existing ```` ```mathfigure``` ```` blocks in a text against surrounding context;
 * if any block has geometric or contextual errors, invokes the Dedicated Figure AI Architect
 * to rebuild it with exact GeoGebra commands.
 */
export async function healInvalidFiguresInTextWithAI(
  text: string,
  docContext = ""
): Promise<{ text: string; fixedCount: number; removedCount: number }> {
  if (!text || !text.includes("```mathfigure")) {
    return { text, fixedCount: 0, removedCount: 0 };
  }

  const figRegex = /```(?:mathfigure|figure)\s*\r?\n([\s\S]*?)```/gi;
  const matches = Array.from(text.matchAll(figRegex));
  let out = "";
  let cursor = 0;
  let fixedCount = 0;
  let removedCount = 0;

  for (const m of matches) {
    const start = m.index ?? 0;
    const end = start + m[0].length;
    out += text.slice(cursor, start);
    cursor = end;

    const beforeCtx = text.slice(Math.max(0, start - 750), start);
    const afterCtx = text.slice(end, Math.min(text.length, end + 450));
    const localContext = [docContext, beforeCtx, afterCtx].filter(Boolean).join("\n").trim();

    const parsed = tryParseMathFigureSpec(m[1]);
    const check = validateMathFigureSpec(parsed || m[1], localContext);

    if (check.valid && parsed && renderMathFigureSvg(parsed)) {
      out += m[0];
      continue;
    }

    const repaired = await generateVerifiedGeoGebraFigure({
      trigger: {
        type: parsed?.type as FigureTriggerSpec["type"],
        title: parsed?.title,
        caption: (parsed as any)?.caption,
        description: `Corriger cette figure qui présentait les erreurs suivantes (${check.issues.join(", ")}) en la reconstruisant exactement selon l'énoncé.`,
      },
      context: localContext,
    });

    if (repaired) {
      fixedCount++;
      out += `\`\`\`mathfigure\n${JSON.stringify(repaired)}\n\`\`\``;
    } else {
      removedCount++;
    }
  }

  out += text.slice(cursor);
  return { text: out, fixedCount, removedCount };
}
