import { EducationalLevel, LessonStatus } from "@prisma/client";
import type { FichePlanificationStep, FicheSession } from "@/actions/fiches";

export interface FicheSeedRecord {
  gradeLevel: EducationalLevel;
  stream: string;
  semester: number;
  lessonTitle: string;
  duration: string;
  textbook: string;
  capacities: string;
  programContents: string;
  pedagogicalGuidelines: string;
  prerequisites: string;
  extensions: string;
  didacticTools: string;
  bilanSequence?: string;
  difficultiesObserved?: string;
  remediationProposed?: string;
  observations?: string;
  content: FicheSession[];
}

export const R_TISSAGE_APPRENANT =
  "- Répondre aux questions\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Élaborer la propriété (règle) obtenue";

export const R_TRACES_APPRENANT =
  "- Relecture de la règle ou propriété (les propriétés)\n- Participation oralement ou par écrit à l'élaboration d'exemples";

export const R_EVAL_APPRENANT =
  "- Répondre aux questions de l'exercice\n- Présenter les difficultés\n- Présenter la production de chaque groupe\n- Corriger sur tableau l'exercice";

export const R_WARMUP_APPRENANT =
  "- Échange et comparaison des réponses avec les apprenants";

export function makePlanif(opts: {
  warmup?: string;
  tissageEnseignant: string;
  tracesEnseignant: string;
  evalEnseignant: string;
}): FichePlanificationStep[] {
  const rows: FichePlanificationStep[] = [];
  if (opts.warmup) {
    rows.push({
      etape: "évaluation",
      apprenant: R_WARMUP_APPRENANT,
      methodologie: "Collectif",
      enseignant: opts.warmup,
    });
  }
  rows.push(
    {
      etape: "Tissage",
      apprenant: R_TISSAGE_APPRENANT,
      methodologie: "Collectif",
      enseignant: opts.tissageEnseignant,
    },
    {
      etape: "Traces écrites",
      apprenant: R_TRACES_APPRENANT,
      methodologie: "Individuelle",
      enseignant: opts.tracesEnseignant,
    },
    {
      etape: "évaluation",
      apprenant: R_EVAL_APPRENANT,
      methodologie: "Collectif",
      enseignant: opts.evalEnseignant,
    }
  );
  return rows;
}

export function makeExercicesSession(
  enseignant: string,
  duration = "1 h",
  title = "Séance d’exercices",
  rows?: FichePlanificationStep[]
): FicheSession {
  return {
    id: "session-exercices",
    kind: "exercices",
    title,
    duration,
    exercicesRows:
      rows && rows.length > 0
        ? rows
        : [
            {
              etape: "évaluation",
              apprenant:
                "- Échange et comparaison des réponses avec les apprenants\n- Présenter les difficultés\n- Corriger sur tableau les exercices",
              methodologie: "Collectif",
              enseignant,
            },
          ],
  };
}

const ggbBlock = (spec: Record<string, any>) =>
  `\n\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\`\n`;

const red = (txt: string) => `<span class="fiche-red">${txt}</span>`;
const green = (txt: string) => `<span class="fiche-green">${txt}</span>`;
const blue = (txt: string) => `<span class="fiche-blue">${txt}</span>`;

export const FICHES_3AC_S1_PART1: FicheSeedRecord[] = [
  // =========================================================================
  // 1. Développement, factorisation et identités remarquables (Pages 1–5)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Développement, factorisation et identités remarquables",
    duration: "8h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Maîtriser les techniques de calcul.\n- Utiliser les identités remarquables.\n- Utiliser les identités remarquables dans les différentes situations numériques et géométriques.",
    programContents:
      "- Développement.\n- Factorisation.\n- Identités remarquables.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de la 3AC, consolider les règles de développement et de factorisation vues au cycle collégial et exploiter les situations géométriques (aires de rectangles et de carrés) pour justifier la distributivité et les identités remarquables.",
    prerequisites:
      "- Priorité des opérations.\n- Développement, factorisation et simplification.\n- Les nombres rationnels.",
    extensions: "- Puissances.\n- Équations.\n- Les fonctions.",
    didacticTools:
      "Livre scolaire – tableau – craie – règle – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer des activités aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger les activités et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Développement :")}\n${green("- Propriété 1 :")}\n${green("- Exemples :")}\n${green("- Propriété 2 :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Donner un exercice d'application directe de la série d'exercices N° 1",
        }),
        tissageEvaluation: [
          "$a$ et $b$ et $m$ et $n$ des nombres réels",
          `${red("Activité 1 :")}` +
            ggbBlock({
              type: "geometry",
              caption: "Rectangle de hauteur m et de longueurs a et b",
              xRange: [-0.8, 6.2],
              yRange: [-0.6, 2.8],
              ggbCommands: [
                "A=(0,0)",
                "B=(2.2,0)",
                "C=(5.5,0)",
                "D=(5.5,1.8)",
                "E=(2.2,1.8)",
                "F=(0,1.8)",
                "Polygon(A,C,D,F)",
                "Segment(B,E)",
              ],
              points: {
                A: { x: 0, y: 0, hidden: true, label: "" },
                B: { x: 2.2, y: 0, hidden: true, label: "" },
                C: { x: 5.5, y: 0, hidden: true, label: "" },
                D: { x: 5.5, y: 1.8, hidden: true, label: "" },
                E: { x: 2.2, y: 1.8, hidden: true, label: "" },
                F: { x: 0, y: 1.8, hidden: true, label: "" },
              },
              segments: [
                { from: [0, 2.15], to: [2.2, 2.15], arrowBoth: true, label: "a" },
                { from: [2.2, 2.15], to: [5.5, 2.15], arrowBoth: true, label: "b" },
                { from: [-0.35, 0], to: [-0.35, 1.8], arrowBoth: true, label: "m" },
              ],
            }) +
            "Depuis la figure montrer que :\n$$m(a + b) = ma + mb$$",
          `${red("Activité 2 :")}` +
            ggbBlock({
              type: "geometry",
              caption: "Rectangle découpé de dimensions (m + n) par (a + b)",
              xRange: [-0.6, 6.5],
              yRange: [-0.9, 3.6],
              ggbCommands: [
                "A=(0,0)",
                "B=(3.5,0)",
                "C=(5.4,0)",
                "D=(5.4,1.1)",
                "E=(5.4,3.1)",
                "F=(3.5,3.1)",
                "G=(0,3.1)",
                "H=(0,1.1)",
                "Polygon(A,C,E,G)",
                "Segment(B,F)",
                "Segment(H,D)",
              ],
              points: {
                A: { x: 0, y: 0, hidden: true, label: "" },
                B: { x: 3.5, y: 0, hidden: true, label: "" },
                C: { x: 5.4, y: 0, hidden: true, label: "" },
                D: { x: 5.4, y: 1.1, hidden: true, label: "" },
                E: { x: 5.4, y: 3.1, hidden: true, label: "" },
                F: { x: 3.5, y: 3.1, hidden: true, label: "" },
                G: { x: 0, y: 3.1, hidden: true, label: "" },
                H: { x: 0, y: 1.1, hidden: true, label: "" },
              },
              segments: [
                { from: [0, -0.38], to: [3.5, -0.38], arrowBoth: true, label: "a" },
                { from: [3.5, -0.38], to: [5.4, -0.38], arrowBoth: true, label: "b" },
                { from: [5.85, 1.1], to: [5.85, 3.1], arrowBoth: true, label: "m" },
                { from: [5.85, 0], to: [5.85, 1.1], arrowBoth: true, label: "n" },
              ],
            }) +
            "1) Depuis la figure montrer que :\n$$(m+n)(a+b) = ma + mb + na + nb$$\n2) Montrer la même relation d'une manière algébrique",
        ].join("<br><br>"),
        cours: [
          `${red("1) Développement :")}`,
          `${green("Définition :")} Développer un produit signifie le transformer en une somme algébrique.`,
          `${green("Propriété 1 :")} ${blue("distributivité simple")}\n$a$ et $b$ et $c$ des nombres réels\n$$a \\times (b + c) = a \\times b + a \\times c$$\n$$a \\times (b - c) = a \\times b - a \\times c$$`,
          `${green("Exemples :")}\n* $5 \\times (4 - x) = 5 \\times 4 - 5 \\times x = 20 - 5x$\n* $(-4) \\times (x + 3 - y) = -4x - 12 + 4y$`,
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 1)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 1 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application :")} Développer et réduire les expressions suivantes :\n` +
              "$A = 3x(2x+1) + (3x+2)(x+7)$\n" +
              "$B = (5+x)(x-1) - 4(2-x)$\n" +
              "$C = -2a(5-4a+b)$\n" +
              "$D = 3(1-x) - 7\\left(3 + 2x - \\frac{3}{7}\\right)$\n" +
              "$E = (5-3x)(-1-x)$\n" +
              "$F = \\left(9x^2 - 6x + \\frac{1}{7}\\right)(-2x+7)$\n" +
              "$G = (2x-5)(4-x+x^2)$",
          ].join("<br><br>"),
        cours: [
            `${green("Propriété 2 :")} ${blue("distributivité double")}\n$a$ et $b$ et $c$ et $d$ des nombres réels\n$$(a + b)(c + d) = ac + ad + bc + bd$$`,
            `${green("Exemples :")}\n* $(5 + x)(x + 3) = 5 \\times x + 5 \\times 3 + x \\times x + x \\times 3$\n$\\quad = 5x + 15 + x^2 + 3x = x^2 + 8x + 15$\n* $(2 - x)(-7 - x) = (2 + (-x))((-7) + (-x))$\n$\\quad = -14 + (-2x) + 7x + x^2 = x^2 + 5x - 14$`,
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'exercice d'application de la séance précédente (Série N° 1)",
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${green("- Propriété 3 :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")}` +
            ggbBlock({
              type: "geometry",
              caption: "Carré MNOP de côté (a + b)",
              xRange: [-0.8, 5.2],
              yRange: [-0.6, 5.0],
              ggbCommands: [
                "M=(0,4)",
                "Q=(2.5,4)",
                "N=(4,4)",
                "R=(4,1.5)",
                "O=(4,0)",
                "S=(2.5,0)",
                "P=(0,0)",
                "T=(0,1.5)",
                "U=(2.5,1.5)",
                "Polygon(M,N,O,P)",
                "Segment(Q,S)",
                "Segment(T,R)",
              ],
              points: {
                M: { x: 0, y: 4, offset: [-14, 4] },
                Q: { x: 2.5, y: 4, offset: [-4, -12] },
                N: { x: 4, y: 4, offset: [6, 4] },
                R: { x: 4, y: 1.5, offset: [8, 4] },
                O: { x: 4, y: 0, offset: [6, 10] },
                S: { x: 2.5, y: 0, offset: [-4, 12] },
                P: { x: 0, y: 0, offset: [-14, 10] },
                T: { x: 0, y: 1.5, offset: [-14, 4] },
                U: { x: 2.5, y: 1.5, offset: [6, -6] },
              },
              polygons: [
                { points: ["M", "Q", "U", "T"], fill: "#94a3b8", fillOpacity: 0.35, stroke: "#1e293b" },
                { points: ["U", "R", "O", "S"], fill: "#cbd5e1", fillOpacity: 0.35, stroke: "#1e293b" },
              ],
              segments: [
                { from: [0, 4.45], to: [2.5, 4.45], arrowBoth: true, label: "a" },
                { from: [2.5, 4.45], to: [4, 4.45], arrowBoth: true, label: "b" },
                { from: [-0.45, 1.5], to: [-0.45, 4], arrowBoth: true, label: "a" },
                { from: [-0.45, 0], to: [-0.45, 1.5], arrowBoth: true, label: "b" },
              ],
            }) +
            "1) Calculer l'aire du carré $MNOP$ de deux façons différentes et déduire que :\n$$(a+b)^2 = a^2 + 2ab + b^2$$\n2) Déduire que :\n$$(a-b)^2 = a^2 - 2ab + b^2$$\n(on remarque que $a - b = a + (-b)$)",
          `${red("Application :")} Développer et réduire les expressions suivantes :\n` +
            "$A = (2x+1)^2 - (3x+5)(3x-5)$\n" +
            "$B = (7-2x)^2 + 4x(1-x)$\n" +
            "$C = (2x+1)(2x-1) - 8x^2$",
        ].join("<br><br>"),
        cours: [
          `${green("Propriété 3 :")} ${blue("le développement à l'aide d'une identité remarquable")}\n$a$ et $b$ deux nombres réels\n` +
            "• $(a + b)^2 = a^2 + 2ab + b^2$\n" +
            "• $(a - b)^2 = a^2 - 2ab + b^2$\n" +
            "• $(a + b)(a - b) = a^2 - b^2$",
          `${green("Exemples :")}\n` +
            "* $(3x + 5)^2 = (3x)^2 + 2 \\times 3x \\times 5 + 5^2 = 9x^2 + 30x + 25$\n" +
            "* $(7x - 1)^2 = (7x)^2 - 2 \\times 7x \\times 1 + 1^2 = 49x^2 - 14x + 1$\n" +
            "* $(5x - 11)(5x + 11) = (5x)^2 - 11^2 = 25x^2 - 121$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Factorisation :")}\n${green("- Définition :")}\n${green("- Propriété 1 :")}\n${green("- Exemples :")}\n${green("- Propriété 2 :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 1 : « Développement, factorisation et identités remarquables »",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "1) Sachant que $m = 5$ et $a + b = 1$\n- Calculer $ma + mb$\n" +
            "2) Sachant que $a + b = 7$ et $a - b = 1$\n- Calculer $a^2 + 2ab + b^2$ et $a^2 - 2ab + b^2$ et $a^2 - b^2$",
          `${red("Application :")} factoriser ce qui suit :\n` +
            "$A = 8xy + 12x^2y - 4xy^2$\n" +
            "$B = (2x+1)(5-x) - (2x+1)(7x+3)$\n" +
            "$C = (x-1)x^2 - (1-x)(x+3)$\n" +
            "$D = 25x^2 - 4 + (5x-2)(5x+6)$\n" +
            "$E = 9x^2 - 6x + 1 + 5x(3x-1)$",
        ].join("<br><br>"),
        cours: [
          `${red("2) Factorisation :")}`,
          `${green("Définition :")} Factoriser une somme algébrique signifie la transformer en produit.`,
          `${green("Propriété 1 :")} ${blue("factoriser à l'aide d'un facteur commun")}\n$a$ et $b$ et $c$ des nombres réels\n$$a \\times b + a \\times c = a(b + c)$$\n$$a \\times b - a \\times c = a(b - c)$$\n$a$ est le facteur commun`,
          `${green("Exemples :")}\n* $7x + 21 = 7 \\times x + 7 \\times 3 = 7(x + 3)$\n* $15 - 20x = 5 \\times 3 - 5 \\times 4x = 5(3 - 4x)$`,
          `${green("Propriété 2 :")} ${blue("factoriser à l'aide d'une identité remarquable")}\n$x$ et $y$ deux nombres réels\n` +
            "• $x^2 + 2xy + y^2 = (x + y)^2$\n" +
            "• $x^2 - 2xy + y^2 = (x - y)^2$\n" +
            "• $x^2 - y^2 = (x + y)(x - y)$",
          `${green("Exemples :")}\n` +
            "$A = x^2 + 6x + 9 = x^2 + 2 \\times x \\times 3 + 3^2 = (x + 3)^2$\n" +
            "$B = 4x^2 - 4x + 1 = (2x)^2 - 2 \\times 2x \\times 1 + 1^2 = (2x - 1)^2$\n" +
            "$C = 36x^2 - 49 = (6x)^2 - 7^2 = (6x + 7)(6x - 7)$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 1 : « Développement, factorisation et identités remarquables »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Développement, factorisation et identités remarquables »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 1 : « Développement, factorisation et identités remarquables »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 1 : « Développement, factorisation et identités remarquables »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Développement, factorisation et identités remarquables »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Exercices types complémentaires de la série N° 1 : « Développement, factorisation et identités remarquables »",
          `• ${red("Exercice 1 :")} Factoriser ce qui suit :\n` +
            "$A = -3x(2x - 5) + 2(2x - 5)$\n" +
            "$B = (x - 3)(x + 1) + x^2 - 6x + 9$\n" +
            "$C = (3x - 9)(x + 1) - (x^2 - 9)$",
          `• ${red("Exercice 2 :")} $x$ nombre réel\n` +
            "$A = (3x - 2)(x + 5) - 9x^2 + 4 + (3x - 2)^2$\n" +
            "1— Développer et réduire $A$\n" +
            "2— Factoriser $A$\n" +
            "3— Calculer $A$ lorsque $x = \\frac{-2}{3}$",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2. Les puissances (Pages 6–10)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Les puissances",
    duration: "6h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Connaître les propriétés des puissances.\n- Utiliser les propriétés des puissances pour simplifier des expressions algébriques et littérales.\n- Utiliser les puissances de 10 dans différentes situations.\n- L'écriture scientifique.",
    programContents:
      "- Puissance d'un nombre réel.\n- Les propriétés des puissances.\n- Les puissances de 10.\n- L'écriture scientifique.",
    pedagogicalGuidelines:
      "Consolider les puissances d'exposant entier relatif vues en 2AC sur les nombres réels, insister sur les cas $a^0=1$, $a^{-n}=\\frac{1}{a^n}$ et relier l'écriture scientifique aux grandeurs physiques.",
    prerequisites:
      "- Les nombres décimaux relatifs et les puissances.\n- Les nombres rationnels et les puissances.",
    extensions: "- Inéquations.\n- Équations.\n- Les fonctions.",
    didacticTools:
      "Livre scolaire – tableau – craie – règle – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Puissance d'un nombre réel :")}\n${green("- Définition :")}\n${green("- Vocabulaire :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Calculer ce qui suit :\n` +
            "$\\left(\\frac{2}{3}\\right)^3$ ; $(-5)^4$ ; $\\left(\\frac{2}{3}\\right)^1$\n" +
            "$(-54{,}7)^0$ ; $1^{12}$ ; $0^{12}$" +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Puissances de 2 : exposants négatifs et positifs",
              caption: "Évolution de 2ⁿ de n = -2 à n = 3",
              labels: ["2⁻²", "2⁻¹", "2⁰", "2¹", "2²", "2³"],
              values: [0.25, 0.5, 1, 2, 4, 8],
              xLabel: "Puissance",
              yLabel: "Valeur",
              color: "#2563eb",
            }) + "\n" +
            "$(-1)^4$ ; $(-1)^7$ ; $-1^4$ ; $-1^7$",
          `${red("Activité 2 :")} Calculer ce qui suit :\n` +
            "$5^{-2}$ ; $1^{-12}$ ; $10^{-3}$\n" +
            "$\\left(\\frac{2}{3}\\right)^{-3}$ ; $(-5)^{-4}$ ; $\\left(\\frac{2}{3}\\right)^{-1}$",
          `${red("Application :")} Calculer ce qui suit :\n` +
            "$\\left(\\frac{3}{2}\\right)^{-3}$ ; $(-1)^4$ ; $\\left(\\frac{5}{3}\\right)^{-1}$\n" +
            "$\\left(\\frac{1}{2000}\\right)^{-1}$ ; $-1^{-12}$ ; $\\left(\\frac{-2}{7}\\right)^3$\n" +
            "$\\left(2^2 + 3^{-2}\\right)^2$ ; $\\left(5^5 - 9^{-2}\\right)^0$",
        ].join("<br><br>"),
        cours: [
          `${red("1) Puissance d'un nombre réel :")}`,
          `${green("Définition :")} $x$ un nombre réel et $n$ un entier relatif et $a$ et $b$ deux nombres réels\n` +
            "* Si $n > 1$ donc :\n$$x^n = \\underbrace{x \\times x \\times x \\times \\dots \\times x}_{n\\text{ facteurs}}$$\n" +
            "* Si $n = 1$ donc : $x^1 = x$\n" +
            "* Si $n = 0$ et $x \\neq 0$ donc : $x^0 = 1$\n" +
            "* Si $n \\neq 0$ et $x = 0$ donc : $0^n = 0$\n" +
            "* Si $n = 0$ et $x = 0$ donc $0^0$ n'a aucun sens\n" +
            "* Si $x \\neq 0$ donc : $x^{-n} = \\frac{1}{x^n}$\n" +
            "* $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$",
          `${green("Vocabulaire :")}\n` +
            "-- $a$ est appelé la base de la puissance $a^n$\n" +
            "-- $n$ est appelé l'exposant de la puissance $a^n$\n" +
            "-- Le nombre $a^2$ se lit aussi « $a$ au carré »\n" +
            "-- Le nombre $a^3$ se lit aussi « $a$ au cube »\n" +
            "-- $a^{-n}$ est l'inverse de $a^n$",
          `${green("Exemples :")}\n` +
            "$2013^1 = 2013$ et $3^4 = 3 \\times 3 \\times 3 \\times 3 = 81$\n" +
            "$$\\left(\\frac{3}{5}\\right)^{-2} = \\left(\\frac{5}{3}\\right)^2 = \\frac{5}{3} \\times \\frac{5}{3} = \\frac{25}{9}$$\n" +
            "$(-2000)^0 = 1$ et $5^{-3} = \\frac{1}{5^3} = \\frac{1}{125}$",
        ].join("<br><br>"),
        notes:
          "Pièges fréquents : $(-a)^n \\neq -a^n$ pour $n$ pair ; $0^0$ n'est pas défini ; $a^{-n} = \\frac{1}{a^n}$ (toujours positif si $a>0$, jamais négatif !).",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${green("- Propriété :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Simplifier ce qui suit :\n` +
            "$(-3)^{-3} \\times (-3)^5$ ; $\\left((-8)^2\\right)^3$\n" +
            "$(-2)^3 \\times (-2)^5 \\times (-2)$ ; $\\frac{(-3)^5}{(-3)^3}$\n" +
            "$(-7)^2 \\times 5^2$ ; $\\frac{(-10)^3}{(-5)^3}$\n" +
            "$(-2)^3 \\times (-3)^3 \\times 5^3$",
          `${red("Application 1 :")} Simplifier ce qui suit :\n` +
            "$a = (-4)^3 \\times (-4)^{12}$\n" +
            "$b = 5^6 \\times (2)^6$\n" +
            "$c = \\frac{(-2)^3}{(-2)^{-8}}$ ; $d = \\left(2^5\\right)^{-2}$\n" +
            "$e = 5^{-3} \\times 3 \\times (5^2)^7 \\times 9^5$\n" +
            "$f = \\frac{(-21)^3 \\times 5}{35^3 \\times 3}$ ; $j = \\frac{a^2b(a^1 \\times b^2)^{-3}}{a(a^2 \\times b)^5(b^2)^{-1}}$",
          `${red("Application 2 :")} Déterminer le nombre naturel $n$ tel que :\n$$9^n \\times 3^{2n+8} = 81^2$$`,
        ].join("<br><br>"),
        cours: [
          `${green("Propriété :")} $a$ et $b$ deux nombres réels non nuls, $m$ et $n$ deux nombres entiers relatifs\n` +
            "-- Produit de deux puissances de mêmes base : $a^{m+n} = a^n \\times a^m$\n" +
            `* ${green("exemple :")} $5^{-3} \\times 5^8 = 5^{-3+8} = 5^5$\n` +
            "-- Produit de deux puissances de mêmes exposant : $a^n \\times b^n = (ab)^n$\n" +
            `* ${green("exemple :")} $2^{15} \\times 3^{15} = (2 \\times 3)^{15} = 6^{15}$\n` +
            "-- Puissance d'une Puissance : $\\left(a^n\\right)^m = a^{n \\times m}$\n" +
            `* ${green("exemple :")} $\\left(11^6\\right)^{-5} = 11^{6 \\times (-5)} = 11^{-30}$\n` +
            "-- Quotient de deux puissances de même base : $\\frac{a^n}{a^m} = a^{n-m}$\n" +
            `* ${green("exemple :")} $\\frac{20^{19}}{20^{-1}} = 20^{19-(-1)} = 20^{19+1} = 20^{20}$\n` +
            "-- Quotient de deux puissances de mêmes exposant : $\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n$\n" +
            `* ${green("exemple :")} $\\frac{21^{-9}}{7^{-9}} = \\left(\\frac{21}{7}\\right)^{-9} = 3^{-9}$`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) les puissances de 10 :")}\n${green("- Propriété :")}\n${green("- Exemples :")}\n${red("3) l'écriture scientifique :")}\n${green("- Définition :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 2 : « Les puissances »",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Calculer ce qui suit :\n` +
            "$10^5$ ; $10^4$ ; $10^{-2}$ ; $10^{-3}$\n" +
            "Généraliser le résultat à ce qui suit : $10^n$ ; $10^{-n}$",
          `${red("Activité 2 :")} Écrire les nombres suivants sous forme de $a \\times 10^n$ tel que $n$ est un entier relatif et $a$ est un nombre décimal tel que $1 \\le a < 10$ :\n` +
            "$200000$ ; $250000000$ ; $0{,}00003$ ; $0{,}00043$",
          `${red("Application 1 :")} Donner l'écriture scientifique des expressions suivantes :\n` +
            "$a = 2360000$ ; $b = 0{,}00023$\n" +
            "$c = -659 \\times 10^5$\n" +
            "$d = 56 \\times 10^{-5} \\times 0{,}3 \\times 10^7$\n" +
            "$e = 2{,}4 \\times 10^5 + 1{,}5 \\times 10^4$",
          `${red("Application 2 :")} Donner l'écriture scientifique de ce qui suit :\n` +
            "■ Distance de la terre au soleil : $150$ millions kilomètre\n" +
            "■ La vitesse de la lumière est : $300\\,000\\,000\\text{ m/s}$",
        ].join("<br><br>"),
        cours: [
          `${red("2) les puissances de 10 :")}\n` +
            `${green("Propriété :")} $n$ est un nombre entier naturel\n` +
            "$$10^n = \\underbrace{1000\\dots0}_{n\\text{ zéros}} \\qquad 10^{-n} = \\underbrace{0{,}0\\dots0}_{n\\text{ zéros}}1$$\n" +
            `${green("Exemples :")} $10^{-5} = 0{,}00001$ et $10^6 = 1000000$`,
          `${red("3) l'écriture scientifique :")}\n` +
            `${green("Définition :")} $x$ un nombre décimal relatif et $a$ un nombre décimal et $n$ un nombre entier relatif.\n` +
            "Toutes écritures sous forme $x = a \\times 10^n$ et $x = -a \\times 10^n$ est appelée écriture scientifique du nombre $x$ tel que : $1 \\le a < 10$.\n" +
            `${green("Exemples :")}\n` +
            "✓ L'écriture scientifique de $2012{,}15$ est $2{,}01215 \\times 10^3$\n" +
            "✓ L'écriture scientifique de $0{,}01994$ est $1{,}994 \\times 10^{-2}$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 2 : « Les puissances »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Les puissances »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 2 : « Les puissances »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Les puissances »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 3. Les Racines Carrées (Pages 11–17)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Les racines carrées",
    duration: "10h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Reconnaître que si $a$ est un nombre réel positif alors $\\sqrt{a}$ est le nombre réel dont le carré est le nombre réel $a$.\n- Utiliser $\\sqrt{a^2}$ et $(\\sqrt{a})^2$ où $a$ est un nombre réel positif.\n- Utiliser les relations : $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$ et $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$.\n- Rendre le dénominateur un nombre rationnel.",
    programContents:
      "- Racine carrée d'un nombre réel positif.\n- Opérations sur les racines carrées.\n- Rendre le dénominateur d'une fraction un nombre rationnel.",
    pedagogicalGuidelines:
      "Mettre en garde dès les activités contre la confusion $\\sqrt{a+b} = \\sqrt{a}+\\sqrt{b}$, travailler les simplifications de la forme $a\\sqrt{b}$ et l'utilisation de l'expression conjuguée.",
    prerequisites:
      "- Racine carrée d'un nombre rationnel positif.\n- Identités remarquables.\n- Puissances.\n- Développement et factorisation.",
    extensions:
      "- Théorème de Pythagore.\n- Équations – inéquations.\n- Activités numériques et géométriques.",
    didacticTools:
      "Livre scolaire – tableau – craie – règle – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Racine carrée d'un nombre réel positif :")}\n${green("- Définition :")}\n${green("- Autrement dit :")}\n${green("- Résultat :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} -- Compléter ce qui suit :\n` +
            "$(\\dots)^2 = 25$ donc $\\sqrt{25} = \\dots$\n" +
            "$(\\dots)^2 = 36$ donc $\\sqrt{36} = \\dots$\n" +
            "$(\\dots)^2 = \\frac{81}{49}$ donc $\\sqrt{\\frac{81}{49}} = \\dots$\n" +
            "$(\\dots)^2 = 9$ donc $\\sqrt{9} = \\dots$\n" +
            "$(\\dots)^2 = 100$ donc $\\sqrt{100} = \\dots$\n" +
            "-- Quel est le nombre réel positif dont le carré est $5$ ?\n" +
            "-- Quel est le nombre réel positif dont le carré est $a$ ($a$ un nombre réel positif) ?\n" +
            "-- Déduire la valeur de $(\\sqrt{a})^2$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Racine carrée d'un nombre réel positif :")}`,
          `${green("Définition :")} La racine carrée d'un nombre positif $a$ est le nombre positif dont le carré est égal à $a$. On le note $\\sqrt{a}$.`,
          `* ${green("Autrement dit :")}\n$a$ et $b$ deux nombres réels positifs :\n$$a = b^2 \\text{ donc on a } b = \\sqrt{a}$$` +
            ggbBlock({
              type: "geometry",
              caption: "Interprétation géométrique : aire d'un carré de côté √a",
              xRange: [-0.8, 7.6],
              yRange: [-0.9, 3.8],
              ggbCommands: [
                "A=(0,0)",
                "B=(2.4,0)",
                "C=(2.4,2.4)",
                "D=(0,2.4)",
                "E=(4.0,0)",
                "F=(6.6,0)",
                "G=(6.6,2.6)",
                "H=(4.0,2.6)",
                "Polygon(A,B,C,D)",
                "Polygon(E,F,G,H)",
              ],
              points: {
                A: { x: 0, y: 0, hidden: true, label: "" },
                B: { x: 2.4, y: 0, hidden: true, label: "" },
                C: { x: 2.4, y: 2.4, hidden: true, label: "" },
                D: { x: 0, y: 2.4, hidden: true, label: "" },
                E: { x: 4.0, y: 0, hidden: true, label: "" },
                F: { x: 6.6, y: 0, hidden: true, label: "" },
                G: { x: 6.6, y: 2.6, hidden: true, label: "" },
                H: { x: 4.0, y: 2.6, hidden: true, label: "" },
              },
              polygons: [
                { points: ["A", "B", "C", "D"], fill: "#bfdbfe", fillOpacity: 0.45, stroke: "#1d4ed8" },
                { points: ["E", "F", "G", "H"], fill: "#bbf7d0", fillOpacity: 0.45, stroke: "#15803d" },
              ],
              segments: [
                { from: [0, -0.35], to: [2.4, -0.35], arrowBoth: true, label: "3 = √9" },
                { from: [4.0, -0.35], to: [6.6, -0.35], arrowBoth: true, label: "√a" },
              ],
              rightAngles: [
                { a: "B", vertex: "A", c: "D", color: "#1d4ed8" },
                { a: "F", vertex: "E", c: "H", color: "#15803d" },
              ],
              labels: [
                { x: 1.2, y: 1.2, text: "Aire = 9", color: "#1e3a8a" },
                { x: 5.3, y: 1.3, text: "Aire = a", color: "#14532d" },
              ],
            }),
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")}\n` +
              "1-- Calculer :\n" +
              "$a = (\\sqrt{2})^2$ ; $b = [\\sqrt{\\sqrt{2}}]^2$\n" +
              "$c = (\\sqrt{\\sqrt{2}+9})^2$\n" +
              "$d = \\sqrt{(-11)^2} + (\\sqrt{11})^2$\n" +
              "$e = \\frac{(2\\sqrt{2})^2}{\\sqrt{3}+1} + \\frac{(\\sqrt{3})^4}{\\sqrt{3}+1}$\n" +
              "$f = \\sqrt{a^2 + 2a + 1}$ (avec $a \\ge 0$)\n" +
              "2-- A— Calculer : $(1 + \\sqrt{2})^2$\n" +
              "B— Déduire la simplification de : $\\sqrt{3 + 2\\sqrt{2}}$",
          ].join("<br><br>"),
          cours: [
            `${green("Résultat :")} $a$ un nombre réel positif :\n$$(\\sqrt{a})^2 = \\sqrt{a^2} = a$$`,
            `${green("Exemples :")}\n` +
              "$\\sqrt{9} = \\sqrt{3^2} = 3$ et $\\sqrt{100} = \\sqrt{10^2} = 10$\n" +
              "et $\\sqrt{\\frac{36}{49}} = \\sqrt{\\left(\\frac{6}{7}\\right)^2} = \\frac{6}{7}$\n" +
              "et $\\sqrt{(-5)^2} = \\sqrt{5^2} = 5$",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Opérations sur les racines carrées :")}\n${red("1) Racine carrée et le produit :")}\n${green("- Propriété :")}\n${green("- Résultat :")}\n${green("- Exemples :")}\n${green("- Remarque :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Donner un exercice de simplification de la série d'exercices N° 3",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "-- Calculer : $\\sqrt{9} \\times \\sqrt{16}$ et $\\sqrt{9 \\times 16}$. Que remarquez-vous ?\n" +
            "$a$ et $b$ deux nombres réels positifs :\n" +
            "-- Montrer que : $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$\n" +
            "-- Calculer : $\\sqrt{9} + \\sqrt{16}$ et $\\sqrt{9 + 16}$. Que remarquez-vous ?",
          `${red("Application :")} Simplifier ce qui suit :\n` +
            "$a = \\sqrt{12} + \\sqrt{75} - \\sqrt{27}$\n" +
            "$b = 2\\sqrt{45} + 3\\sqrt{20} - \\sqrt{80}$\n" +
            "$c = 3\\sqrt{6} + 4\\sqrt{24} - \\frac{1}{2}\\sqrt{54}$\n" +
            "$d = \\sqrt{\\frac{2}{3}} + 2\\sqrt{\\frac{8}{27}} - \\frac{1}{2}\\sqrt{\\frac{50}{12}}$\n" +
            "$e = \\sqrt{(2\\sqrt{7})^2 \\times (3\\sqrt{7})^2}$\n" +
            "$f = \\sqrt{a^2b^4c^6}$",
        ].join("<br><br>"),
        cours: [
          `${red("II. Opérations sur les Racines Carrées :")}`,
          `${red("1) Racine Carrée et le produit :")}\n` +
            `${green("Propriété :")} $a$ et $b$ deux nombres réels positifs\nDonc : $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{a \\times b}$`,
          `${green("Résultat :")} $a$ et $b$ deux nombres réels positifs\n$$\\sqrt{a^2b} = \\sqrt{a^2} \\times \\sqrt{b} = a\\sqrt{b}$$`,
          `${green("Exemples :")}\n` +
            "* $\\sqrt{50} = \\sqrt{25 \\times 2} = \\sqrt{5^2 \\times 2} = 5\\sqrt{2}$\n" +
            "* $\\sqrt{5} \\times \\sqrt{3} = \\sqrt{5 \\times 3} = \\sqrt{15}$\n" +
            "* $\\sqrt{2} \\times \\sqrt{4} \\times \\sqrt{3} = \\sqrt{2 \\times 3 \\times 4} = \\sqrt{24} = \\sqrt{4 \\times 6} = \\sqrt{4} \\times \\sqrt{6} = \\sqrt{2^2} \\times \\sqrt{6} = 2\\sqrt{6}$",
          `${green("Remarque :")} $a$ et $b$ deux nombres réels positifs :\n$$\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$$`,
        ].join("<br><br>"),
        notes:
          "Piège majeur : $\\sqrt{9 + 16} = \\sqrt{25} = 5$, alors que $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$. La racine carrée ne se distribue jamais sur l'addition.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'exercice de simplification de la séance précédente (Série N° 3)",
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Racine carrée et le quotient :")}\n${green("- Propriété :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "-- Calculer : $\\frac{\\sqrt{9}}{\\sqrt{16}}$ et $\\sqrt{\\frac{9}{16}}$. Que remarquez-vous ?\n" +
            "-- $a$ et $b$ deux nombres réels positifs tels que $b$ non nul\n" +
            "Montrer que : $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$",
          `${red("Application :")} Simplifier ce qui suit :\n` +
            "$A = \\frac{\\sqrt{8a}}{\\sqrt{16a}}$\n" +
            "$B = \\frac{\\sqrt{4 \\times 10^3} \\times \\sqrt{2}}{\\sqrt{2 \\times 10}}$\n" +
            "$C = \\frac{\\sqrt{15} \\times \\sqrt{40c} \\times \\sqrt{ab}}{\\sqrt{5a} \\times \\sqrt{10c} \\times \\sqrt{3b}}$",
        ].join("<br><br>"),
        cours: [
          `${green("2) Racine carrée et le quotient :")}`,
          `${green("Propriété :")} $a$ et $b$ deux nombres réels positifs et $b \\neq 0$\nDonc : $$\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$$`,
          `${green("Exemples :")}\n` +
            "$$\\sqrt{\\frac{64}{9}} = \\frac{\\sqrt{64}}{\\sqrt{9}} = \\frac{\\sqrt{8^2}}{\\sqrt{3^2}} = \\frac{8}{3}$$\n" +
            "$$\\frac{\\sqrt{21}}{\\sqrt{7}} = \\sqrt{\\frac{21}{7}} = \\sqrt{3}$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Éliminer la racine carrée au dénominateur :")}\n${green("- Propriété :")}\n${green("- Exemples :")}\n${green("- Définition :")}\n${green("- Exemples :")}\n${green("- Propriété :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Donner un exercice de rationalisation de la série d'exercices N° 3",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $a$ et $b$ deux nombres réels positifs tels que $a \\neq 0$ et $b \\neq a$\n` +
            "1- Montrer que $\\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a}$\n" +
            "2- Montrer que $\\frac{1}{\\sqrt{a}-\\sqrt{b}} = \\frac{\\sqrt{a}+\\sqrt{b}}{a-b}$\n" +
            "3- Montrer que $\\frac{1}{\\sqrt{a}+\\sqrt{b}} = \\frac{\\sqrt{a}-\\sqrt{b}}{a-b}$",
          `${red("Application :")} écrire les nombres suivants sans radical au dénominateur :\n` +
            "$a = \\frac{3}{\\sqrt{11}}$ ; $b = \\frac{11}{2\\sqrt{5}}$ ; $c = \\frac{-2\\sqrt{3}}{5\\sqrt{5}}$\n" +
            "$d = \\frac{1}{\\sqrt{3}+1}$ ; $e = \\frac{2\\sqrt{3}}{\\sqrt{3}-4}$\n" +
            "$f = \\frac{\\sqrt{2}-1}{\\sqrt{2}+1}$ ; $g = \\frac{1}{1+\\sqrt{2}+\\sqrt{3}}$",
        ].join("<br><br>"),
        cours: [
          `${red("III. Éliminer la Racine Carrée au Dénominateur :")}`,
          `${green("Premier cas :")}\n${green("Propriété :")} $a$ et $b$ deux nombres réels positifs et $b \\neq 0$\nDonc : $$\\frac{a}{\\sqrt{b}} = \\frac{a\\sqrt{b}}{b}$$\n` +
            `${green("Exemples :")}\n$$\\frac{-8}{\\sqrt{11}} = \\frac{-8\\sqrt{11}}{11} \\text{ et } \\frac{5}{\\sqrt{7}} = \\frac{5 \\times \\sqrt{7}}{\\sqrt{7} \\times \\sqrt{7}} = \\frac{5\\sqrt{7}}{\\sqrt{7}^2} = \\frac{5\\sqrt{7}}{7}$$`,
          `${green("Le deuxième cas :")} ${blue("L'utilisation du Conjugué")}\n` +
            `${green("Définition :")} $a$ et $b$ deux nombres réels positifs. Le nombre réel $\\sqrt{a} - \\sqrt{b}$ (ou $a - b$) est appelé le conjugué du nombre réel $\\sqrt{a} + \\sqrt{b}$ (ou $a + b$).\n` +
            `${green("Exemples :")}\nLe conjugué du nombre $\\sqrt{2} - \\sqrt{5}$ est $\\sqrt{2} + \\sqrt{5}$\nLe conjugué du nombre $5 + 3\\sqrt{7}$ est $5 - 3\\sqrt{7}$`,
          `${green("Propriété :")} Pour éliminer la Racine Carrée au dénominateur, on multiplie le numérateur et le dénominateur par le conjugué du dénominateur.\n` +
            `${red("Autrement Dit :")} $a$ et $b$ deux nombres réels strictement positifs et quel que soit $c$ un nombre réel\n` +
            "donc : $$\\frac{c}{\\sqrt{a}-\\sqrt{b}} = \\frac{c(\\sqrt{a}+\\sqrt{b})}{a-b}$$\n" +
            `${green("Exemple :")}\n$$*\\; \\frac{-4}{\\sqrt{7}-\\sqrt{3}} = \\frac{-4 \\times (\\sqrt{7}+\\sqrt{3})}{(\\sqrt{7}-\\sqrt{3}) \\times (\\sqrt{7}+\\sqrt{3})} = -\\sqrt{7}-\\sqrt{3}$$`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-5",
        kind: "seance",
        title: "la séance 5",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'exercice de rationalisation de la séance précédente (Série N° 3)",
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("IV. Résoudre l'équation $x^2 = a$ :")}\n${green("- Propriété :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 3 : « Les racines carrées »",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre les équations suivantes :\n` +
            "$x^2 = 9$ ; $x^2 = 6$ ; $x^2 = 0$ ; $x^2 = -1$",
          `${red("Application :")} Résoudre les équations suivantes :\n` +
            "$x^2 = 11$ ; $x^2 + 3 = 0$\n" +
            "$x^2 - 25 = 0$ ; $x^2 = 121$ ; $\\frac{x^2}{4} = 5$\n" +
            "$9x^2 - 8 = 0$ ; $4x^2 = 16$\n" +
            "$3x^2 - 4 = 0$ ; $7x^2 = 5$\n" +
            "$x^2 - (1+\\sqrt{2})^2 = 0$ ; $2x^2 = 6$ ; $\\frac{2x^2}{3} = 4$",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Résoudre l'équation $x^2 = a$ :")}`,
          `${green("Propriété :")}\n` +
            "✓ Si $a > 0$ alors l'équation $x^2 = a$ admet deux solutions : $\\sqrt{a}$ et $-\\sqrt{a}$\n" +
            "✓ Si $a = 0$ alors l'équation $x^2 = a$ admet une solution : $0$\n" +
            "✓ Si $a < 0$ alors l'équation $x^2 = a$ n'a pas de solution",
          `${green("Exemples :")}\n` +
            "➤ Résolvons l'équation $x^2 = 0$\nOn a $x^2 = 0$ or $x = 0$. Donc l'équation admet une solution est $0$.\n" +
            "➤ Résolvons l'équation $x^2 = \\frac{1}{16}$\nOn a $x^2 = \\frac{1}{16}$ or $x = \\sqrt{\\frac{1}{16}} = \\frac{1}{4}$ ou $x = -\\sqrt{\\frac{1}{16}} = -\\frac{1}{4}$. Donc l'équation admet deux solutions sont $\\frac{1}{4}$ et $-\\frac{1}{4}$.\n" +
            "➤ Résolvons l'équation $x^2 + 7 = 0$\nOn a $x^2 = -7$. Donc l'équation n'a pas de solution car $-7$ est négatif.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 5 h aux exercices de la série N° 3 : « Les racines carrées »",
        "5 h",
        "Séances d’exercices (5 × 1 h)",
        [
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Les racines carrées »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 3 : « Les racines carrées »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 3 : « Les racines carrées »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 3 : « Les racines carrées »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Les racines carrées »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 4. Théorème de Thalès (Pages 18–21)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Théorème de Thalès",
    duration: "8h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Connaître le théorème de Thalès direct.\n- Connaître le théorème réciproque de Thalès.\n- Savoir utiliser le théorème de Thalès et sa réciproque pour résoudre des problèmes.",
    programContents:
      "- Théorème direct de Thalès.\n- Réciproque du théorème de Thalès.",
    pedagogicalGuidelines:
      "Aborder les trois configurations du théorème direct (triangle et papillon) et exiger systématiquement la vérification de l'alignement des points dans le même ordre lors de l'application de la réciproque.",
    prerequisites:
      "- Le théorème de Thalès direct.\n- Proportionnalité.\n- Équations.\n- Les droites remarquables dans un triangle.",
    extensions:
      "- Trigonométrie.\n- Triangles semblables.\n- Géométrie dans l'espace.",
    didacticTools:
      "Livre scolaire – tableau – craie – instruments de dessin – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Le Théorème de Thalès direct :")}\n${green("- Théorème :")}\n${green("- Exemple :")}\n${green("- Remarque :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "1. Tracer un triangle $ABC$.\n" +
            "• Placer un point $M$ sur la droite $(AB)$, n'appartenant pas à la demi-droite $[AB)$.\n" +
            "• Construire la parallèle à la droite $(BC)$, passant par $M$. Elle coupe la droite $(AC)$ en $N$.\n" +
            "2. Mesurer les segments $AN$, $AM$, $AB$, $AC$, $MN$, $BC$.\n" +
            "3. Comparer les quotients $\\frac{AM}{AB}$ ; $\\frac{AN}{AC}$ ; $\\frac{MN}{BC}$" +
            ggbBlock({
              type: "geometry",
              caption: "Configuration papillon de l'activité de Thalès",
              ggbCommands: [
                "A=(0,0)",
                "B=(-2.4,-2)",
                "C=(2.8,-2.6)",
                "M=Dilate(B,-0.55,A)",
                "N=Dilate(C,-0.55,A)",
                "Line(A,B)",
                "Line(A,C)",
                "Line(B,C)",
                "Line(M,N)",
              ],
              lines: [
                { from: "B", to: "C", color: "#15803d" },
                { from: "M", to: "N", color: "#15803d" },
                { from: "M", to: "B", color: "#0f172a" },
                { from: "N", to: "C", color: "#0f172a" },
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("1) Le Théorème de Thalès direct :")}`,
          `${green("Théorème :")}\n` +
            "Soient deux droites $(D)$ et $(\\Delta)$ sécantes en $A$.\n" +
            "$B$ et $M$ sont deux points de $(D)$ distincts de $A$.\n" +
            "$C$ et $N$ sont deux points de $(\\Delta)$ distincts de $A$.\n" +
            `Si les droites $(BC)$ et $(MN)$ sont parallèles, ${red("alors :")}\n` +
            "$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$",
          "Il y a trois configurations correspondantes à ce théorème :\n" +
            `<div class="fiche-fig-row">` +
            ggbBlock({
              type: "geometry",
              title: "Cas 1",
              ggbCommands: [
                "A=(0,3)",
                "B=(2.2,-1.2)",
                "C=(-2.2,-1.2)",
                "M=A+0.55*(B-A)",
                "N=Intersect(ParallelLine(M,Line(B,C)),Line(A,C))",
                "Line(A,B)",
                "Line(A,C)",
                "Line(B,C)",
                "Line(M,N)",
              ],
              animation: {
                slider: "k",
                min: 0.25,
                max: 0.85,
                step: 0.05,
                speed: 0.75,
                defaultValue: 0.55,
                autoPlay: true,
                description: "Faites varier k = AM/AB : les rapports AM/AB, AN/AC et MN/BC restent tous égaux à k",
              },
            }) +
            ggbBlock({
              type: "geometry",
              title: "Cas 2",
              ggbCommands: [
                "A=(0,0)",
                "B=(-1.8,2.2)",
                "C=(1.8,2.2)",
                "M=Dilate(B,-0.75,A)",
                "N=Dilate(C,-0.75,A)",
                "Line(B,M)",
                "Line(C,N)",
                "Line(B,C)",
                "Line(M,N)",
              ],
            }) +
            ggbBlock({
              type: "geometry",
              title: "Cas 3",
              ggbCommands: [
                "A=(0,3)",
                "B=(1.2,0.8)",
                "C=(-1.2,0.8)",
                "M=Dilate(B,1.75,A)",
                "N=Dilate(C,1.75,A)",
                "Line(A,M)",
                "Line(A,N)",
                "Line(B,C)",
                "Line(M,N)",
              ],
            }) +
            `</div>` +
            "On aura dans tous les cas :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 1)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 1 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application :")}\n` +
              "Dans la figure ci-dessous on a : $(AB) // (CD)$ et $OB = 6$, $OA = 5$ et $OC = x$ et $OD = x + 2$.\nCalculer $x$ ?" +
              ggbBlock({
                type: "geometry",
                caption: "Application : (AB) // (CD)",
                ggbCommands: [
                  "O=(0,0)",
                  "A=(0.7,2.4)",
                  "B=(-1.8,2.4)",
                  "D=Dilate(B,-1.15,O)",
                  "C=Dilate(A,-1.15,O)",
                  "Segment(A,C)",
                  "Segment(B,D)",
                  "Line(A,B)",
                  "Line(C,D)",
                ],
                segments: [
                  { from: "B", to: "O", label: "6", color: "#dc2626" },
                  { from: "A", to: "O", label: "5", color: "#dc2626" },
                  { from: "O", to: "C", label: "x", color: "#0f172a" },
                  { from: "O", to: "D", label: "x+2", color: "#0f172a" },
                ],
              }),
          ].join("<br><br>"),
        cours: [
            `${green("Exemple :")}\n` +
              "La figure ci-dessous est composée de quatre droites. Les droites $(CD)$ et $(HT)$ sont parallèles.\n" +
              "$DG = 25\\text{ mm}$ ; $GH = 45\\text{ mm}$ ; $CG = 20\\text{ mm}$ et $HT = 27\\text{ mm}$. Calculer $GT$ et $CD$ ?" +
              ggbBlock({
                type: "geometry",
                caption: "Configuration avec (CD) // (HT)",
                ggbCommands: [
                  "G=(0,0)",
                  "C=(-1.6,1.2)",
                  "D=(1.2,1.6)",
                  "H=Dilate(C,-1.6,G)",
                  "T=Dilate(D,-1.6,G)",
                  "Line(C,H)",
                  "Line(D,T)",
                  "Segment(C,D)",
                  "Segment(H,T)",
                ],
                polygons: [
                  { points: ["G", "C", "D"], fill: "#7c3aed", fillOpacity: 0.14 },
                  { points: ["G", "H", "T"], fill: "#7c3aed", fillOpacity: 0.14 },
                ],
              }),
            `${green("Remarque :")} Le théorème de Thalès permet de calculer les longueurs.`,
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Réciproque du Théorème de Thalès :")}\n${green("- Théorème :")}\n${green("- Exemple :")}\n${green("- Remarque :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants\n- Préparer la série d'exercices N° 5 : « Théorème de Thalès »",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "$ABC$ est un triangle tel que $AB = 4$ et $AC = 6$.\n" +
            "Soit $M$ un point de $(AB)$ tel que $AM = 2$.\n" +
            "Et soit $N$ un point de $(AC)$ tel que $AN = 3$.\n" +
            "Les points $A, M, B$ et $A, N, C$ sont dans le même ordre.\n" +
            "1. Construire la figure convenable ?\n" +
            "2. Comparer $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$\n" +
            "3. Montrer que $(BC) // (MN)$",
          `${red("Application :")}\n` +
            "$ABCD$ un quadrilatère convexe et $E$ le milieu de $[AB]$ et $F$ le milieu de $[BC]$.\n" +
            "La parallèle à la droite $(AD)$ passant par $E$ coupe $(BD)$ en $I$.\n" +
            "1. Comparer $\\frac{BI}{BD}$ et $\\frac{BE}{BA}$\n" +
            "2. Déduire que $I$ est le milieu de $[BD]$\n" +
            "3. Démontrer que $(DC) // (IF)$",
        ].join("<br><br>"),
        cours: [
          `${red("2) Réciproque du Théorème de Thalès :")}`,
          `${green("Théorème :")}\n` +
            "Soient deux droites $(D)$ et $(\\Delta)$ sécantes en $A$.\n" +
            "$B$ et $M$ sont deux points de $(D)$ distincts de $A$.\n" +
            "$C$ et $N$ sont deux points de $(\\Delta)$ distincts de $A$.\n" +
            "Si les points $A, B, M$ d'une part et les points $A, C, N$ d'autre part sont alignés dans le même ordre et si $\\frac{AM}{AB} = \\frac{AN}{AC}$, alors les droites " +
            `${red("$(BC)$ et $(MN)$ sont parallèles.")}`,
          `${green("Exemple :")}\n` +
            "On donne la figure ci-dessous telle que : $AE = 6{,}4$ et $AD = 8$ et $AC = 2{,}4$ et $AB = 3$.\n" +
            "Montrer que $(BC) // (DE)$ ?" +
            ggbBlock({
              type: "geometry",
              caption: "Triangle ADE avec B sur [AD] et C sur [AE]",
              ggbCommands: [
                "A=(2.5,4)",
                "D=(-1.5,0)",
                "E=(2.5,-0.8)",
                "B=A+0.375*(D-A)",
                "C=A+0.375*(E-A)",
                "Polygon(A,D,E)",
              ],
            }),
          `${green("Remarque :")} La réciproque du théorème de Thalès permet de démontrer le parallélisme de deux droites.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 5 h aux exercices de la série N° 5 : « Théorème de Thalès »",
        "5 h",
        "Séances d’exercices (5 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Théorème de Thalès »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 5 : « Théorème de Thalès »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 5 : « Théorème de Thalès »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 5 : « Théorème de Thalès »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Théorème de Thalès »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 5. Ordre et Opérations (Pages 22–30)
  // =========================================================================
  {
    gradeLevel: EducationalLevel.COLLEGE_3AC,
    stream: "3ème Année Collège (3APIC)",
    semester: 1,
    lessonTitle: "Ordre et opérations",
    duration: "10h",
    textbook: "Al Moufid en Mathématiques 3AC",
    capacities:
      "- Savoir comparer deux nombres réels.\n- Comparer deux expressions en utilisant les propriétés de l'ordre et des opérations.\n- Déterminer des valeurs approchées.\n- Résoudre des problèmes en utilisant l'ordre et les opérations.\n- Savoir encadrer une expression.",
    programContents:
      "- Comparaison de deux nombres réels.\n- L'ordre et opérations.\n- Encadrement.",
    pedagogicalGuidelines:
      "Consolider l'étude du signe de la différence $a-b$, les propriétés de l'ordre avec l'addition, la multiplication (selon le signe), l'inverse, le carré et la racine carrée, et insister sur le passage par l'opposé et l'inverse pour encadrer une différence et un quotient.",
    prerequisites:
      "- Ordre et opérations sur les nombres rationnels.\n- Racines carrées.\n- Identités remarquables.\n- Puissances.",
    extensions: "- Inéquations.\n- Équations.\n- Les fonctions.",
    didacticTools:
      "Livre scolaire – tableau – craie – règle – ordinateur – projecteur.",
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Comparaison de deux nombres réels :")}\n${green("- Propriété :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application et un exercice de comparaison de la série N° 4 aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer les nombres suivants puis calculer la différence de $a$ et $b$ dans les cas suivants :\n` +
            "$a = \\frac{15}{7}$ et $b = \\frac{12}{7}$\n" +
            "$a = 8{,}5$ et $b = 8{,}6$\n" +
            "$a = \\frac{15}{14}$ et $b = \\frac{-12}{7}$\n" +
            "$a = \\frac{-1}{3}$ et $b = \\frac{-2}{7}$\n" +
            "$a = \\frac{-2}{7}$ et $b = \\frac{-2}{7}$\n" +
            "Que remarquez-vous ?",
          `${red("Application :")} Comparer ce qui suit :\n` +
            "$\\frac{12}{7}$ et $\\frac{15}{14}$\n" +
            "$\\sqrt{3} - 1$ et $5\\sqrt{3} + 4$\n" +
            "$-3\\sqrt{2} - 1$ et $7 + \\sqrt{2}$",
        ].join("<br><br>"),
        cours: [
          `${red("1) Comparaison de deux nombres réels :")}`,
          `${green("Propriété :")} $a$ et $b$ deux nombres réels\n` +
            "Si $a - b \\le 0$ donc $a \\le b$\n" +
            "Si $a - b \\ge 0$ donc $a \\ge b$",
          `${green("Exemples :")}\n` +
            "$a = \\frac{100}{3}$ et $b = 33$\n" +
            "Donc : $a - b = \\frac{100}{3} - 33 = \\frac{100}{3} - \\frac{99}{3} = \\frac{1}{3}$\n" +
            "Puisque $a - b > 0$ donc $a > b$.\n\n" +
            "$x = \\sqrt{7} - 2$ et $y = 2\\sqrt{7} - 1$\n" +
            "donc : $x - y = (\\sqrt{7} - 2) - (2\\sqrt{7} - 1) = \\sqrt{7} - 2 - 2\\sqrt{7} + 1 = -\\sqrt{7} - 1$\n" +
            "Puisque $x - y < 0$ donc $x < y$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Ordre et addition :")}\n${green("- Propriété 1 :")}\n${green("- Exemples :")}\n${green("- Propriété 2 :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")}\n` +
            "-- $a$ et $b$ et $c$ des nombres réels tels que $a > b$\nMontrer que $a + c > b + c$\n" +
            "-- $a$ et $b$ et $c$ des nombres réels tels que $a + c > b + c$\nMontrer que $a > b$",
          `${red("Application 1 :")} $a$ et $b$ deux nombres réels tels que $a > b$\n` +
            "-- Montrer que $5a > 4a + b$\n" +
            "-- Montrer que $a + 2b > 3b$",
          `${red("Application 2 :")} $x$ et $y$ deux nombres réels tels que $x \\ge 0$ et $1 \\le y$\nMontrer que $x + y \\ge 1$`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Ordre et addition :")}`,
          `${green("Propriété 1 :")} $a$ et $b$ et $c$ des nombres réels\n$a \\le b$ signifie que $a + c \\le b + c$`,
          `${green("Exemples :")}\n` +
            "Si $x < 2$ donc $x + 10 < 2 + 10$, or $x + 10 < 12$\n" +
            `${red("Si $x + 17 > -3$ donc $x + 17 + (-10) > -3 + (-10)$, or $x + 7 > -13$")}`,
          `${green("Propriété 2 :")} $a$ et $b$ et $c$ et $d$ des nombres réels\nSi $a \\le b$ et $c \\le d$ donc $a + c \\le b + d$`,
          `${green("Exemple :")} Si $x > 2$ et $y > 5$ donc $x + y > 2 + 5$, or $x + y > 7$`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("3) Ordre et multiplication :")}\n${green("- Propriété 1 :")}\n${green("- Exemples :")}\n${green("- Remarque :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $a$ et $b$ et $c$ des nombres réels tels que $a \\le b$\n` +
            "Cas 1 : ($c$ est positif) Comparer $ac$ et $bc$\n" +
            "Cas 2 : ($c$ est négatif) Comparer $ac$ et $bc$",
          `${red("Application 1 :")} $a$ et $b$ deux nombres réels tels que $a \\le b$\n` +
            "-- Comparer $\\sqrt{3}a$ et $\\sqrt{3}b$\n" +
            "-- Comparer $\\frac{-11}{3}a$ et $\\frac{-11}{3}b$\n" +
            "-- Comparer $(a-b)a$ et $(a-b)b$\n" +
            "-- Comparer $(b-a)a$ et $(b-a)b$",
          `${red("Application 2 :")} $a$ nombre réel tel que $a \\le \\frac{1}{2}$\nMontrer que $2a - \\frac{7}{3} \\le -\\frac{4}{3}$`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Ordre et multiplication :")}`,
          `${green("Propriété 1 :")} $a$ et $b$ et $c$ des nombres réels\n` +
            "Si $a \\le b$ et $c > 0$ donc $a \\times c \\le b \\times c$\n" +
            "Si $a \\le b$ et $c < 0$ donc $a \\times c \\ge b \\times c$",
          `${green("Exemples :")}\n` +
            "Si $x < -2$ donc $3 \\times x < 3 \\times (-2)$, or $3x < -6$\n" +
            "Si $y \\ge -3$ donc $(-5) \\times y \\le (-5) \\times (-3)$, or $-5y \\le 15$",
          `${green("Remarque :")} $a$ et $b$ deux nombres réels\nSi $a \\le b$ donc $-a \\ge -b$`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${green("- Propriété 2 :")}\n${green("- Exemple :")}\n${red("4) Ordre et inverse :")}\n${green("- Propriété :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $a$ et $b$ et $c$ et $d$ des nombres réels positifs tels que $a \\le b$ et $c \\le d$\n` +
            "Comparer $a \\times c$ et $b \\times c$\nComparer $b \\times d$ et $b \\times c$\nDéduire la comparaison de $a \\times c$ et $b \\times d$",
          `${red("Application 1 :")} $x$ et $y$ deux nombres réels tels que $x \\ge 0$ et $1 \\le y$\nMontrer que $xy \\ge 0$`,
          `${red("Application 2 :")} $x$ et $y$ deux nombres réels tels que $x \\ge 1$ et $y \\ge 1$\nMontrer que $(x-1)(y-1) \\ge 0$`,
          `${red("Application 3 :")} $x$ un nombre réel tel que $x \\ge 1$\nMontrer que $\\frac{-5}{x+2\\sqrt{3}} \\ge \\frac{-5}{1+2\\sqrt{3}}$`,
        ].join("<br><br>"),
        cours: [
          `${green("Propriété 2 :")} $a$ et $b$ et $c$ et $d$ des nombres réels positifs\nSi $a \\le b$ et $c \\le d$ donc : $a \\times c \\le b \\times d$`,
          `${green("Exemple :")} Si $x > 7$ et $y > 3$ donc $x \\times y > 7 \\times 3$, or $x \\times y > 21$`,
          `${red("4) Ordre et inverse :")}`,
          `${green("Propriété :")} $a$ et $b$ deux nombres réels strictement positifs\n$a \\ge b$ signifie que : $\\frac{1}{a} \\le \\frac{1}{b}$`,
          `${green("Exemple :")} Si $8 < x$ donc : $\\frac{1}{8} > \\frac{1}{x}$`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-5",
        kind: "seance",
        title: "la séance 5",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("5) Ordre et Carré :")}\n${green("- Propriété 1 :")}\n${green("- Exemple :")}\n${green("- Propriété 2 :")}\n${green("- Exemple :")}\n${red("6) Ordre et Racine carrée :")}\n${green("- Propriété :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $a$ et $b$ deux nombres réels positifs\n` +
            "-- Montrer que le signe de $a^2 - b^2$ est le même signe de $a - b$\n" +
            "-- Montrer que si $a \\le b$ donc $a^2 \\le b^2$\n" +
            "-- Montrer que si $a^2 \\le b^2$ donc $a \\le b$",
          `${red("Application :")} Comparer $a$ et $b$ dans les cas suivants :\n` +
            "1) $a = 7$ et $b = 2\\sqrt{7}$\n" +
            "2) $a = \\sqrt{7}$ et $b = 7\\sqrt{5}$\n" +
            "3) $a = 5 + 2\\sqrt{3}$ et $b = \\sqrt{5 + 2\\sqrt{3}}$\n" +
            "4) $a = -\\sqrt{5}$ et $b = -\\sqrt{7}$\n" +
            "5) $a = \\sqrt{8 + 2\\sqrt{5}}$ et $b = \\sqrt{8 + 2\\sqrt{15}}$",
        ].join("<br><br>"),
        cours: [
          `${red("5) Ordre et carré :")}`,
          `${green("Propriété 1 :")} $a$ et $b$ deux nombres réels positifs\nSi $a \\le b$ donc $a^2 \\le b^2$\n` +
            `${green("Exemple :")} Si $y > 4$ donc : $y^2 > 4^2$, or $y^2 > 16$`,
          `${green("Propriété 2 :")} $a$ et $b$ deux nombres réels négatifs\nSi $a \\le b$ donc $a^2 \\ge b^2$\n` +
            `${green("Exemple :")} On a $-7 \\le -4$, signifie que $(-7)^2 \\ge (-4)^2$, donc : $49 \\ge 16$`,
          `${red("6) Ordre et Racine carrée :")}`,
          `${green("Propriété :")} $a$ et $b$ deux nombres réels positifs\nSi $a \\le b$ donc $\\sqrt{a} \\le \\sqrt{b}$\nSi $\\sqrt{a} \\le \\sqrt{b}$ donc $a \\le b$\n` +
            `${green("Exemple :")} Si $x > 36$ donc $\\sqrt{x} > \\sqrt{36}$, or $\\sqrt{x} > 6$`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-6",
        title: "la séance 6",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité aux apprenants\n- Donner des recommandations aux apprenants\n- Poser quelques questions à titre privatif\n- Corriger l'activité et expliquer certaines difficultés",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("7) Encadrer l'opposé d'un nombre réel :")}\n${green("- Propriété :")}\n${green("- Exemple :")}\n${red("8) Encadrement et addition :")}\n${green("- Propriété :")}\n${green("- Exemple :")}\n${green("- Résultat :")}\n${green("- Exemple :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Donner des recommandations aux apprenants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $a, b, x, y, z$ et $t$ des nombres réels tels que : $x \\le a \\le y$ et $z \\le b \\le t$\n` +
            "1— Montrer que $a + b \\le y + t$ et $x + z \\le a + b$. Déduire l'encadrement de $a + b$.\n" +
            "2— Montrer que $-y \\le -a$ et $-a \\le -x$. Déduire l'encadrement de $-a$.\n" +
            "3— Donner l'encadrement de $-b$. Déduire l'encadrement de $a - b$ (remarquer que $a - b = a + (-b)$).",
          `${red("Application :")} $x, y$ et $z$ des nombres réels tels que : $2 \\le x \\le 7$ et $-7 \\le y \\le -1$ et $-5 \\le z \\le 3$.\n` +
            "Encadrer ce qui suit :\n" +
            "$x + y$ et $x + z$ et $y + z$\n" +
            "$-y$ et $-x$ et $-z$\n" +
            "$x - y$ et $z - y$ et $y - z$\n" +
            "$x + y + z$ et $x + y - z$ et $x - y + z$ et $-x - y - z$",
        ].join("<br><br>"),
        cours: [
          `${red("7) Encadrer l'opposé d'un nombre réel :")}\n` +
            `${green("Propriété :")} $a$ un nombre réel tel que : $x \\le a \\le y$\nDonc : $-y \\le -a \\le -x$\n` +
            `${green("Exemple :")} $x$ et $y$ deux nombres réels tels que $3 \\le x \\le 8$ et $-4 \\le y \\le 2$.\n` +
            "• De $3 \\le x \\le 8$, on déduit : $-8 \\le -x \\le -3$.\n" +
            "• De $-4 \\le y \\le 2$, on déduit : $-2 \\le -y \\le 4$.",
          `${red("8) Encadrement et addition :")}\n` +
            `${green("Propriété :")} $a, b, x, y, z$ et $t$ des nombres réels tels que : $x \\le a \\le y$ et $z \\le b \\le t$\nDonc : $x + z \\le a + b \\le y + t$\n` +
            `${green("Exemple :")} Si on a $-5 \\le x \\le -2$ et $-1 \\le y \\le 3$\nDonc $-5 + (-1) \\le x + y \\le -2 + 3$\nD'où $-6 \\le x + y \\le 1$\n` +
            `${green("Résultat :")} $a$ et $b$ deux nombres réels. Pour encadrer la différence $a - b$ nous encadrons la somme $a + (-b)$.\n` +
            `${green("Exemple :")} Si on a $-4 \\le x \\le 0$ et $1 \\le y \\le 2$\nOr $-2 \\le -y \\le -1$\nDonc $-4 + (-2) \\le x + (-y) \\le 0 + (-1)$\nD'où $-6 \\le x - y \\le -1$` +
            ggbBlock({
              type: "numberline",
              title: "Encadrement de x - y : -6 ≤ x - y ≤ -1",
              min: -7,
              max: 2,
              step: 1,
              intervals: [
                { from: -6, to: -1, leftClosed: true, rightClosed: true, color: "#15803d", label: "-6 ≤ x - y ≤ -1" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Piège absolu : ne jamais soustraire ni diviser deux encadrements membre à membre. Encadrer d'abord $-y$ (ou $\\frac{1}{y}$ avec bornes positives) puis combiner.",
        continuation: {
          tissageEvaluation: [
          `${red("Activité :")} $a, b, x, y, z$ et $t$ des nombres réels positifs non nuls tels que : $x \\le a \\le y$ et $z \\le b \\le t$\n` +
            "1— Montrer que $a \\times b \\le y \\times t$ et $x \\times z \\le a \\times b$. Déduire l'encadrement de $a \\times b$.\n" +
            "2— Montrer que $\\frac{1}{y} \\le \\frac{1}{a}$ et $\\frac{1}{a} \\le \\frac{1}{x}$. Déduire l'encadrement de $\\frac{1}{a}$.\n" +
            "3— Donner l'encadrement de $\\frac{1}{b}$. Déduire l'encadrement de $\\frac{a}{b}$ (remarquer que $\\frac{a}{b} = a \\times \\frac{1}{b}$).",
          `${red("Application :")} $x$ et $y$ deux nombres réels tels que $2 \\le x \\le 3$ et $-1 \\le 2y + 3 \\le 1$\n` +
            "1)— Montrer que $-2 \\le y \\le -1$\n" +
            "2)— Donner l'encadrement de chacun des nombres suivants :\n" +
            "$\\frac{1}{xy}$ ; $xy$ ; $\\frac{y+7}{x}$ ; $\\frac{y}{x}$ ; $\\frac{x}{y}$",
        ].join("<br><br>"),
          cours: [
          `${red("9) Encadrement et multiplication :")}\n` +
            `${green("Propriété :")} $a, b, x, y, z$ et $t$ des nombres réels positifs tels que : $x \\le a \\le y$ et $z \\le b \\le t$\nDonc : $x \\times z \\le a \\times b \\le y \\times t$\n` +
            `${green("Exemple :")} Si on a $1 \\le x \\le 3$ et $2 \\le y \\le 5$\nDonc $1 \\times 2 \\le x \\times y \\le 3 \\times 5$\nD'où $2 \\le x \\times y \\le 15$\n` +
            `${green("Résultat :")} $a$ et $b$ deux nombres réels positifs tels que $b \\neq 0$. Pour encadrer le quotient $\\frac{a}{b}$ nous encadrons le produit $a \\times \\frac{1}{b}$.\n` +
            `${green("Exemple :")} Si on a $7 \\le x \\le 10$ et $2 \\le y \\le 3$\nOr $\\frac{1}{3} \\le \\frac{1}{y} \\le \\frac{1}{2}$\nDonc $7 \\times \\frac{1}{3} \\le x \\times \\frac{1}{y} \\le 10 \\times \\frac{1}{2}$\nD'où $\\frac{7}{3} \\le \\frac{x}{y} \\le 5$`,
        ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Ordre et opérations »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Ordre et opérations »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 4 : « Ordre et opérations »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 4 : « Ordre et opérations »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Ordre et opérations »\n- Préparer les apprenants à l'évaluation sommative",
          }
        ]
      ),
    ],
  },
];
