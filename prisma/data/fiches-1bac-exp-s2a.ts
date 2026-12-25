import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_EXPERIMENTAL";
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC Sc. Exp";

export const FICHES_1BAC_EXP_S2A: FicheSeedRecord[] = [
  // =========================================================================
  // 1EXP-S2-07 : La rotation dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La rotation dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire l'image d'un point, d'un segment, d'une droite ou d'un cercle par une rotation $r(\\Omega, \\theta)$.\n- Exploiter les propriétés de conservation (distances, angles orientés, milieux, alignement) pour résoudre des problèmes géométriques.",
    programContents:
      "- Définition d'une rotation $r(\\Omega; \\theta)$ dans le plan orienté et réciproque.\n- Propriété caractéristique : $M' = r(M)$ et $N' = r(N) \\implies MN = M'N'$ et $(\\overrightarrow{MN}, \\overrightarrow{M'N'}) \\equiv \\theta\\;[2\\pi]$.\n- Conservation (distances, alignement, milieu, angles orientés, orthogonalité) et images des figures usuelles (droite, segment, cercle).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la rotation est présentée de manière géométrique (sans nombres complexes, vus en 2BAC). On utilisera abondamment le triangle équilatéral et le carré pour entraîner les élèves à reconnaître le centre et l'angle d'une rotation.",
    prerequisites: "- Transformations du plan (TC), mesures d'angles orientés et trigonométrie (1BAC S1).",
    extensions: "- Écriture complexe d'une rotation et géométrie plane (2BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est l'image de $B$ dans le carré direct $ABCD$ de centre $O$ par $r(O; \\frac{\\pi}{2})$ ?",
          tissageEnseignant:
            "- Définir la rotation $r(\\Omega; \\theta)$, ses cas particuliers et sa réciproque $r(\\Omega; -\\theta)$\n- Démontrer la propriété fondamentale : $M'N' = MN$ et $(\\overrightarrow{MN}, \\overrightarrow{M'N'}) \\equiv \\theta\\;[2\\pi]$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition et propriété caractéristique de la rotation :")}\n${green("- Définition et cas particuliers :")}\n${green("- Conservation des distances et angle des vecteurs :")}`,
          evalEnseignant:
            "- Faire utiliser une rotation liée à un triangle équilatéral ou un carré pour prouver $MN = M'N'$ et $(MN)\\perp(M'N')$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un carré direct de centre $O$, $E \\in [AB]$ et $F \\in [BC]$ tels que $AE = BF$.` +
            ggbBlock({
              type: "geometry",
              caption: "Carré direct ABCD : le quart de tour r(O; pi/2) envoie A sur B et E sur F",
              xRange: [-0.6, 4.6],
              yRange: [-0.6, 4.6],
              animation: {
                slider: "theta",
                min: 0,
                max: 1.57,
                step: 0.05,
                defaultValue: 1.57,
                autoPlay: true,
                description: "Faire tourner le segment [OE] vers [OF] autour de O",
              },
              points: {
                A: { x: 0, y: 0, offset: [-10, -10] },
                B: { x: 4, y: 0, offset: [6, -10] },
                C: { x: 4, y: 4, offset: [6, 6] },
                D: { x: 0, y: 4, offset: [-10, 6] },
                O: { x: 2, y: 2, color: "#dc2626", offset: [6, 6] },
                E: { x: 1.4, y: 0, color: "#2563eb", offset: [0, -12] },
                F: { x: 4, y: 1.4, color: "#2563eb", offset: [8, 0] },
              },
              polygons: [{ points: ["A", "B", "C", "D"], stroke: "#1e293b", fill: "#eff6ff", fillOpacity: 0.25 }],
              segments: [
                { from: "O", to: "E", dashed: true, color: "#dc2626" },
                { from: "O", to: "F", dashed: true, color: "#dc2626" },
                { from: "D", to: "E", color: "#15803d" },
                { from: "A", to: "F", color: "#15803d" },
              ],
            }) +
            "1) Quelle est l'image de $[AB]$ par la rotation $r(O; \\frac{\\pi}{2})$ ? En déduire $r(E)$.\n" +
            "2) Justifier que $OE = OF$ et $(OE) \\perp (OF)$.",
          `${red("Application 1 :")} Soit $ABC$ un triangle quelconque et à l'extérieur deux triangles équilatéraux directs $ABD$ et $ACE$. Utiliser $r(A; \\frac{\\pi}{3})$ pour montrer que $DC = BE$ et $(\\overrightarrow{DC}, \\overrightarrow{BE}) \\equiv \\frac{\\pi}{3}\\;[2\\pi]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition et propriété caractéristique :")}`,
          `${green("Définition :")} La **rotation** $r(\\Omega; \\theta)$ associe à $M = \\Omega$ le point $\\Omega$, et à tout $M \\neq \\Omega$ le point $M'$ tel que **$\\Omega M' = \\Omega M$** et **$\\left(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M'}\\right) \\equiv \\theta\\;[2\\pi]$**.\n` +
            "• Si $\\theta \\equiv 0\\,[2\\pi]$ : identité. Si $\\theta \\equiv \\pi\\,[2\\pi]$ : symétrie centrale $S_\\Omega$. Transformation réciproque : $r^{-1} = r(\\Omega; -\\theta)$.",
          `${green("Propriété caractéristique :")} $r$ est une rotation d'angle $\\theta$ ssi pour tous $M, N$ d'images $M', N'$ :\n` +
            "$$M'N' = MN \\qquad \\text{et} \\qquad (\\overrightarrow{MN}, \\overrightarrow{M'N'}) \\equiv \\theta\\;[2\\pi]$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est l'image du cercle $(\\mathcal{C}(O; R))$ par $r(\\Omega; \\theta)$ ?",
          tissageEnseignant:
            "- Établir la conservation (milieu, alignement, parallélisme, orthogonalité, angles orientés)\n- Déterminer les images d'un segment, d'une droite et d'un cercle et résoudre des problèmes de lieux géométriques",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Conservations et images des figures usuelles :")}\n${green("- Propriétés de conservation :")}\n${green("- Images d'une droite, d'un segment et d'un cercle :")}`,
          evalEnseignant:
            "- Faire déterminer des centres de rotation et l'image d'un cercle ou d'une droite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $r(\\Omega; \\theta)$ une rotation, $I$ le milieu de $[AB]$, $A' = r(A)$ et $B' = r(B)$.\n` +
            "Montrer à l'aide de la conservation des longueurs et des angles que $r(I)$ est le milieu de $[A'B']$ *(ou $I' \\in [A'B']$ et $A'I'=I'B'$)*.",
          `${red("Application 2 :")} Soit $(\\mathcal{C})$ un cercle de centre $O$ et de rayon $3\\text{ cm}$, et $\\Omega$ un point extérieur tel que $\\Omega O = 5\\text{ cm}$. Construire l'image $(\\mathcal{C}')$ de $(\\mathcal{C})$ par $r(\\Omega; \\frac{\\pi}{2})$ et une tangente à $(\\mathcal{C}')$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Conservations et images des figures :")}`,
          `${green("Conservations :")} Toute rotation conserve : les **distances**, les **aires**, les **angles orientés**, le **milieu** (et le barycentre), l'**alignement**, le **parallélisme** et l'**orthogonalité**.\n` +
            "• **Droite $(D)$ :** son image est une droite $(D')$ faisant un angle $\\theta$ avec $(D)$.\n" +
            "• **Segment $[AB]$ :** son image est $[A'B']$ avec $A'B' = AB$.\n" +
            "• **Cercle $(\\mathcal{C}(O; R))$ :** son image est $(\\mathcal{C}'(O'; R))$ de centre $O' = r(O)$ et de **même rayon $R$**.",
          `${green("Remarque (Trouver le centre) :")} Si $A \\mapsto A'$ et $B \\mapsto B'$ avec $AB = A'B'$ et $(\\overrightarrow{AB}, \\overrightarrow{A'B'}) \\equiv \\theta \\not\\equiv 0\\,[2\\pi]$, alors le centre $\\Omega$ est l'intersection des **médiatrices** de $[AA']$ et $[BB']$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 7 : « La rotation dans le plan »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 7 : « La rotation dans le plan » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle rectangle isocèle direct en $A$. Quelle est l'image du cercle de diamètre $[AB]$ par $r(A; \\frac{\\pi}{2})$ ?",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un carré direct, $M \\in [BC]$ et $N \\in [CD]$ tels que $BM = CN$. Utiliser la rotation de centre $A$ et d'angle $\\frac{\\pi}{2}$ (ou de centre $O$) pour montrer que $(AM) \\perp (BN)$ et $AM = BN$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Deux points fixes $A, B$ et un point variable $M$ sur un cercle $(\\mathcal{C})$ de centre $O$. On construit le triangle équilatéral direct $AMN$.\n" +
            "  1) Par quelle rotation fixe $N$ est-il l'image de $M$ ?\n" +
            "  2) En déduire le lieu géométrique de $N$ lorsque $M$ décrit $(\\mathcal{C})$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-08 : Limites d'une fonction (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites d'une fonction",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites finies et infinies de fonctions polynômes, rationnelles, irrationnelles et trigonométriques en un point $x_0$ (à droite/à gauche) et en $\\pm\\infty$.\n- Lever les formes indéterminées usuelles (factorisation, expression conjuguée) et utiliser les théorèmes de comparaison et d'encadrement.",
    programContents:
      "- Limites de référence en $0$ et en $\\pm\\infty$ ($x^n$, $\\frac{1}{x^n}$, $\\sqrt{x}$).\n- Opérations sur les limites et formes indéterminées ($\\frac{0}{0}, \\frac{\\infty}{\\infty}, +\\infty-\\infty, 0\\times\\infty$).\n- Limites à droite et à gauche ; limites trigonométriques ($\\frac{\\sin x}{x}, \\frac{\\tan x}{x}, \\frac{1-\\cos x}{x^2}$) et théorèmes de comparaison / gendarmes.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la notion de limite est introduite de manière intuitive et illustrée graphiquement (SANS la définition formelle avec $(\\varepsilon, \\alpha)$ réservée à 1BAC SM). Mettre l'accent sur la maîtrise technique du calcul et la levée des formes indéterminées.",
    prerequisites: "- Généralités sur les fonctions, factorisation de polynômes et trigonométrie (1BAC S1).",
    extensions: "- Dérivation, représentation graphique (1BAC S2) et continuité (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Factoriser $x^2 - 9$ et $x^3 - 8$ pour simplifier $\\frac{x^2-9}{x-3}$",
          tissageEnseignant:
            "- Introduire intuitivement les limites en $x_0$ (droite/gauche) et en $\\pm\\infty$ avec les fonctions de référence ($x^n$, $\\frac{1}{x^n}$, $\\sqrt{x}$)\n- Énoncer les règles algébriques sur les polynômes et fractions rationnelles en $\\pm\\infty$ et identifier les 4 formes indéterminées",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites usuelles et limites latérales :")}\n${red("II. Opérations et formes indéterminées (Factorisation) :")}`,
          evalEnseignant:
            "- Faire calculer des limites à droite/gauche de $x_0$ (étude du signe du dénominateur) et en $\\pm\\infty$",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Compléter numériquement pour $f(x) = \\frac{1}{x-2}$ quand $x \\to 2^+$ et $x \\to 2^-$.` +
            ggbBlock({
              type: "plot",
              title: "Limite trigonométrique fondamentale sin(x)/x en 0",
              caption: "Bien que $0$ soit exclu du domaine, $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$",
              xMin: -9,
              xMax: 9,
              yMin: -0.4,
              yMax: 1.25,
              grid: true,
              functions: [{ expr: "sin(x)/x", label: "sin(x)/x", color: "#2563eb" }],
              points: [{ x: 0, y: 1, label: "lim = 1", color: "#dc2626", hollow: true }],
            }) +
            "2) Simplifier $\\frac{x^2 + x - 6}{x - 2}$ pour $x \\neq 2$, puis calculer sa limite quand $x \\to 2$."].join("<br><br>"),
        cours: [`${red("I. Limites de référence et limites latérales :")}`,
          `${green("Limites usuelles ($n \\in \\mathbb{N}^*$) :")}\n` +
            "• $\\lim_{x\\to +\\infty} x^n = +\\infty$ ; $\\lim_{x\\to +\\infty} \\sqrt{x} = +\\infty$ ; $\\lim_{x\\to \\pm\\infty} \\frac{1}{x^n} = 0$.\n" +
            "• $\\lim_{x\\to 0^+} \\frac{1}{x^n} = +\\infty$ ; $\\lim_{x\\to 0^-} \\frac{1}{x^n} = +\\infty$ *(si $n$ pair)* et $-\\infty$ *(si $n$ impair)*.\n" +
            "• Une fonction admet une limite $\\ell$ en $x_0$ ssi $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = \\ell$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 1 :")} Calculer :\n` +
            "1) $\\lim_{x\\to +\\infty} (-3x^3 + 5x^2 - 1)$ ; $\\lim_{x\\to -\\infty} \\frac{4x^2 - x + 3}{2x^2 + 5}$ ; $\\lim_{x\\to +\\infty} \\frac{x + 1}{x^2 - 4}$ ;\n" +
            "2) $\\lim_{x\\to 1^+} \\frac{2x + 1}{x^2 - 1}$ et $\\lim_{x\\to 1^-} \\frac{2x + 1}{x^2 - 1}$ ; $\\lim_{x\\to 3} \\frac{x^2 - 9}{x^2 - 2x - 3}$."].join("<br><br>"),
        cours: [`${red("II. Opérations, polynômes, rationnelles et F.I. :")}`,
          `${green("Règles en $\\pm\\infty$ :")} En $\\pm\\infty$, la limite d'un polynôme est celle de son terme de **plus haut degré** ; celle d'une fraction rationnelle est celle du **quotient de ses termes de plus haut degré**.\n` +
            `• **Les 4 formes indéterminées :** **$\\frac{0}{0}$**, **$\\frac{\\infty}{\\infty}$**, **$+\\infty - \\infty$**, **$0 \\times \\infty$**.\n` +
            "• **Astuce $\\frac{0}{0}$ (polynômes) :** Factoriser $(x - x_0)$ (division euclidienne ou identité remarquable) et simplifier avant de substituer."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Simplifier $\\sqrt{x^2}$ lorsque $x > 0$, puis lorsque $x < 0$",
          tissageEnseignant:
            "- Entraîner à la levée d'indétermination avec radicaux (quantité conjuguée et factorisation de $\\sqrt{x^2} = |x|$ en $-\\infty$)\n- Introduire les limites trigonométriques usuelles et les théorèmes de comparaison / d'encadrement",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Formes indéterminées irrationnelles et limites trigonométriques :")}\n${red("IV. Théorèmes de comparaison et des gendarmes :")}`,
          evalEnseignant:
            "- Faire calculer des limites avec $\\sqrt{x^2+ax+b} \\pm cx$, $\\frac{\\sin(kx)}{x}$, $\\frac{1-\\cos x}{x^2}$ et gendarmes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Pour $x < 0$, comparer $\\sqrt{x^2 + 3x} + x$ après multiplication par $\\frac{\\sqrt{x^2+3x} - x}{\\sqrt{x^2+3x} - x}$.\n` +
            "2) Sachant que $\\forall x \\in \\mathbb{R},\\; -1 \\le \\sin x \\le 1$, encadrer $\\frac{2x + \\sin x}{x}$ pour $x > 0$ et en déduire sa limite en $+\\infty$.",
          `${red("Application 2 :")} Calculer :\n` +
            "1) $\\lim_{x\\to 2} \\frac{\\sqrt{x+2} - 2}{x - 2}$ ; 2) $\\lim_{x\\to -\\infty} (\\sqrt{x^2 + 4x} + x)$ ; 3) $\\lim_{x\\to +\\infty} (\\sqrt{4x^2 + 1} - x)$ ;\n" +
            "4) $\\lim_{x\\to 0} \\frac{\\sin(3x)}{2x}$ ; 5) $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x\\sin x}$ ; 6) $\\lim_{x\\to +\\infty} \\frac{\\cos x}{x^2 + 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Limites irrationnelles et trigonométriques :")}`,
          `${green("Méthode avec radicaux :")} • Utiliser l'**expression conjuguée** : $(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B$.\n` +
            "• En $\\pm\\infty$, factoriser par $x^2$ sous la racine : **$\\sqrt{x^2} = |x| = x$** en $+\\infty$, et **$= -x$** en $-\\infty$ !\n" +
            `${green("Limites trigonométriques ($x$ en rad) :")} $\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$, $\\lim_{x\\to 0} \\frac{\\tan x}{x} = 1$, **$\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$**.`,
          `${red("IV. Comparaison et encadrement :")}`,
          "• **Comparaison :** Si $f(x) \\ge u(x)$ et $\\lim u(x) = +\\infty$, alors $\\lim f(x) = +\\infty$.\n" +
            "• **Théorème des gendarmes :** Si $u(x) \\le f(x) \\le v(x)$ et $\\lim u(x) = \\lim v(x) = \\ell$, alors $\\lim f(x) = \\ell$.\n" +
            `${green("Démonstration (App. 2-6) :")} $-\\frac{1}{x^2+1} \\le \\frac{\\cos x}{x^2+1} \\le \\frac{1}{x^2+1}$. Comme $\\lim_{x\\to +\\infty} \\pm\\frac{1}{x^2+1} = 0$, par encadrement $\\lim_{x\\to +\\infty} \\frac{\\cos x}{x^2+1} = 0$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 8 : « Limites d'une fonction »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Limites d'une fonction »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Limites d'une fonction »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to -2} \\frac{x^2 - 4}{x^2 + x - 2}$ ; $\\lim_{x\\to 0} \\frac{\\sin(4x)}{\\tan(2x)}$ ; $\\lim_{x\\to +\\infty} \\frac{3x - \\cos x}{x + 2}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Calculer $\\lim_{x\\to 1} \\frac{\\sqrt{x+3} - 2}{\\sqrt{x} - 1}$ et $\\lim_{x\\to -\\infty} (\\sqrt{9x^2 - 2x} + 3x)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $f(x) = \\frac{x^2 + ax - 2}{x - 1}$ si $x \\neq 1$. Déterminer la valeur de $a$ pour que $f$ admette une limite finie en $1$, puis calculer cette limite et $\\lim_{x\\to +\\infty} f(x)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-09 : Dérivation (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé $f'(a)$ (à droite/gauche) et écrire l'équation de la tangente ou des demi-tangentes.\n- Calculer la fonction dérivée des fonctions usuelles et composées ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$, $f(ax+b)$).\n- Relier le signe de $f'$ aux variations et extrema de $f$.",
    programContents:
      "- Dérivabilité en un point, nombre dérivé $f'(a)$, interprétation géométrique (tangente) ; dérivabilité à droite/à gauche (demi-tangentes, tangente verticale).\n- Dérivée des fonctions usuelles et opérations ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$, $x\\mapsto u(ax+b)$).\n- Application aux variations, extrema et approximation affine.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la dérivation de la composée générale $g\\circ f$ et des fonctions réciproques relève de la 2BAC : se limiter en 1BAC à $u^n$, $\\sqrt{u}$ ($u>0$) et $x\\mapsto f(ax+b)$. Le théorème des valeurs intermédiaires, Rolle et TAF sont hors programme.",
    prerequisites: "- Limites d'une fonction (1BAC Sc. Exp S2).",
    extensions: "- Représentation graphique (1BAC S2) et étude approfondie des fonctions (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Calculer $\\lim_{x\\to 1} \\frac{x^2 - 1}{x - 1}$",
          tissageEnseignant:
            "- Définir le nombre dérivé $f'(a)$ et l'équation de la tangente $y = f'(a)(x-a) + f(a)$ + approximation affine\n- Traiter la dérivabilité à droite/gauche, les points anguleux et les demi-tangentes verticales",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nombre dérivé en $a$, tangente et demi-tangentes :")}\n${green("- Définition ($f'(a)$, $f'_d(a)$, $f'_g(a)$) :")}\n${green("- Interprétation géométrique et approximation affine :")}`,
          evalEnseignant:
            "- Faire étudier la dérivabilité en un point ($|x - a|$, $\\sqrt{x-a}$) et déterminer l'équation de tangentes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\sqrt{x - 1}$ sur $[1; +\\infty[$ et $g(x) = |x^2 - 4|$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              title: "Nombre dérivé et tangente à p(x) = x^3 - 3x + 2",
              caption: "La tangente au point d'abscisse $x_0 = 2$ a pour pente $p'(2) = 9$ : $y = 9x - 14$",
              xMin: -2.2,
              xMax: 2.7,
              yMin: -2,
              yMax: 7,
              grid: true,
              animation: {
                slider: "a",
                min: -1.8,
                max: 2.2,
                step: 0.1,
                defaultValue: 2,
                autoPlay: true,
                description: "Déplacer le point a pour voir la pente de la tangente",
              },
              functions: [{ expr: "x^3 - 3*x + 2", label: "p(x)", color: "#2563eb" }],
              tangents: [{ at: 2, expr: "x^3 - 3*x + 2", label: "T en x=2", color: "#dc2626" }],
              points: [{ x: 2, y: 4, label: "(2;4)", color: "#059669" }],
            }) +
            "1) Calculer $\\lim_{x\\to 1^+} \\frac{f(x) - f(1)}{x - 1}$. Que conclure sur la demi-tangente en $(1; 0)$ ?\n" +
            "2) Étudier $g'_d(2)$ et $g'_g(2)$. La fonction $g$ est-elle dérivable en $2$ ?",
          `${red("Application 1 :")} 1) Étudier la dérivabilité en $x_0 = 0$ de $h(x) = x\\sqrt{x}$ et $u(x) = (x+1)|x|$.\n` +
            "2) Déterminer l'équation de la tangente à $\\mathcal{C}_p$ ($p(x) = x^3 - 3x + 2$) au point d'abscisse $2$, puis calculer $\\lim_{x\\to 0} \\frac{\\sin(3x)}{x}$ comme nombre dérivé.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivabilité en $a$ et interprétation géométrique :")}`,
          `${green("Définition :")} $f$ est **dérivable en $a$** si $\\lim_{x\\to a} \\frac{f(x) - f(a)}{x - a} = \\ell \\in \\mathbb{R}$, notée **$f'(a)$**.\n` +
            "• **Tangente en $A(a; f(a))$ :** $y = f'(a)(x - a) + f(a)$.\n" +
            "• **Approximation affine :** près de $a$, $f(a + h) \\approx f(a) + h\\,f'(a)$.",
          `${green("Dérivabilité à droite / gauche :")} • $f$ est dérivable en $a$ ssi $f'_d(a)$ et $f'_g(a)$ existent dans $\\mathbb{R}$ **et sont égaux**.\n` +
            "• Si $\\lim_{x\\to a^+} \\frac{f(x) - f(a)}{x - a} = \\pm\\infty$, $f$ n'est pas dérivable en $a^+$ et $\\mathcal{C}_f$ admet une **demi-tangente verticale** en $A(a; f(a))$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Dériver $3x^4 - 5x^2 + 2$ et $\\frac{1}{x}$",
          tissageEnseignant:
            "- Donner le tableau des dérivées usuelles et les règles d'opérations ($u+v, uv, u/v, u^n, \\sqrt{u}, u(ax+b)$)\n- Relier le signe de $f'$ au sens de variation et aux extrema locaux sur un intervalle",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Fonctions dérivées et opérations :")}\n${red("III. Monotonie et extrema d'une fonction :")}`,
          evalEnseignant:
            "- Faire calculer des dérivées de produits, quotients, $\\sqrt{u}$ et $u^n$, et dresser des tableaux de variations",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Montrer que pour $u(x) = x^2 + 1$, la dérivée de $(u(x))^2$ égale $2u'(x)u(x)$.\n` +
            "2) Étudier le signe de la dérivée de $f(x) = x^3 - 3x^2 - 9x + 5$ sur $\\mathbb{R}$ et en déduire ses extrema locaux."].join("<br><br>"),
        cours: [`${red("II. Calcul des dérivées :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Fonction</th><th>Dérivée</th><th>Opération ($u$ dérivable)</th><th>Dérivée</th></tr>' +
            "<tr><td>$k$ ; $x$ ; $x^n$</td><td>$0$ ; $1$ ; $nx^{n-1}$</td><td>$(u \\pm v)'$ ; $(ku)'$</td><td>$u' \\pm v'$ ; $ku'$</td></tr>" +
            "<tr><td>$\\sqrt{x}$ ($x>0$)</td><td>$\\frac{1}{2\\sqrt{x}}$</td><td>$(uv)'$ ; $\\left(\\frac{u}{v}\\right)'$</td><td>$u'v + uv'$ ; $\\frac{u'v - uv'}{v^2}$</td></tr>" +
            "<tr><td>$\\sin x$ ; $\\cos x$</td><td>$\\cos x$ ; $-\\sin x$</td><td>$(u^n)'$ ; $(\\sqrt{u})'$ ($u>0$)</td><td>$nu'u^{n-1}$ ; $\\frac{u'}{2\\sqrt{u}}$</td></tr>" +
            "<tr><td>$\\tan x$</td><td>$1+\\tan^2 x = \\frac{1}{\\cos^2 x}$</td><td>$(u(ax+b))'$</td><td>$a\\,u'(ax+b)$</td></tr>" +
            "</table>"].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 2 :")} 1) Calculer $f'(x)$ pour : $a)\\; \\frac{2x-1}{x^2+1}$ ; $b)\\; \\sqrt{3x^2+2}$ ; $c)\\; (2x-5)^4$ ; $d)\\; \\cos(3x - \\frac{\\pi}{4})$.\n` +
            "2) Étudier les variations et extrema de $g(x) = x + \\frac{9}{x}$ sur $]0; +\\infty[$."].join("<br><br>"),
        cours: [`${red("III. Monotonie et extrema :")}`,
          `${green("Théorèmes ($f$ dérivable sur $I$) :")} • $f$ est croissante (resp. décroissante) sur $I \\iff \\forall x \\in I, f'(x) \\ge 0$ (resp. $\\le 0$).\n` +
            "• Si $f'$ s'annule en $x_0 \\in I$ (sans être une borne de $I$) **en changeant de signe**, alors $f(x_0)$ est un **extremum local** (maximum ou minimum)."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 9 : « Dérivation »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Dérivation »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Dérivation »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer les équations des tangentes à $\\mathcal{C}_f$ ($f(x) = x^2 - 4x + 5$) parallèles à la droite $y = 2x + 1$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = x - 2\\sqrt{x}$ sur $[0; +\\infty[$. Étudier la dérivabilité à droite en $0$ (demi-tangente verticale), calculer $f'(x)$ sur $]0; +\\infty[$ et dresser le tableau de variations.\n" +
            "• **Exercice 3 :** Dresser le tableau de variations complet de $g(x) = \\frac{x^2 + 2x - 3}{x + 1}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** On découpe dans une feuille carrée de côté $12\\text{ cm}$ quatre carrés de côté $x$ aux coins pour former une boîte sans couvercle de volume $V(x) = x(12 - 2x)^2$ ($x \\in [0; 6]$). Déterminer $x$ pour que le volume $V(x)$ soit maximal.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
