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
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid / Dimamaths en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2A1: FicheSeedRecord[] = [
  // =========================================================================
  // 1SM-S2-07 : Calcul trigonométrique (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul trigonométrique",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Démontrer et utiliser les formules d'addition : $\\cos(a \\pm b)$, $\\sin(a \\pm b)$, $\\tan(a \\pm b)$.\n- Maîtriser les formules de duplication ($\\cos 2a$, $\\sin 2a$, $\\tan 2a$), de linéarisation ($\\cos^2 a, \\sin^2 a$) et l'expression en fonction de $t = \\tan\\frac{a}{2}$.\n- Transformer des sommes en produits ($\\cos p + \\cos q$, $\\sin p \\pm \\sin q$) et des produits en sommes.\n- Transformer $a\\cos x + b\\sin x$ sous la forme $r\\cos(x - \\varphi)$ ($r = \\sqrt{a^2+b^2}$) et résoudre équations et inéquations trigonométriques associées.",
    programContents:
      "- Formules d'addition ($\\cos(a\\pm b), \\sin(a\\pm b), \\tan(a\\pm b)$).\n- Formules de duplication et de linéarisation ; formules en $\\tan\\frac{a}{2}$.\n- Transformation de produits en sommes et de sommes en produits.\n- Équations et inéquations du type $a\\cos x + b\\sin x = c$.",
    pedagogicalGuidelines:
      "Démontrer $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$ à l'aide du produit scalaire sur le cercle trigonométrique, puis en déduire toutes les autres identités. Respecter les limites du programme : les formules d'Euler complexes relèvent exclusivement de la 2ème Bac.",
    prerequisites:
      "- Trigonométrie 1 et 2 (TC) et produit scalaire dans le plan (1BAC SM).",
    extensions:
      "- Limites et dérivation des fonctions trigonométriques (1BAC SM S2).\n- Nombres complexes et linéarisation (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler $\\cos\\left(\\frac{\\pi}{2}-x\\right)$, $\\sin\\left(\\frac{\\pi}{2}-x\\right)$ et $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$",
          tissageEnseignant:
            "- Démontrer $\\cos(a-b) = \\cos a\\cos b + \\sin a\\sin b$ par le produit scalaire sur le cercle trigonométrique\n- En déduire $\\cos(a+b)$, $\\sin(a\\pm b)$ et $\\tan(a\\pm b)$\n- Établir les formules de duplication, de linéarisation et en $t = \\tan\\frac{a}{2}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Formules d'addition :")}\n${red("II. Duplication, linéarisation et formules en $\\tan\\frac{a}{2}$ :")}`,
          evalEnseignant:
            "- Faire calculer des valeurs exactes ($\\frac{\\pi}{12}$, $\\frac{\\pi}{8}$), simplifier des expressions et vérifier des identités",
        }),
        tissageEvaluation: [`${red("Activité :")} Sur le cercle trigonométrique, $A$ et $B$ ont pour abscisses curvilignes $a$ et $b$.\n` +
            "1) Donner les coordonnées de $\\overrightarrow{OA}$ et $\\overrightarrow{OB}$ dans $(O;\\vec{i};\\vec{j})$.\n" +
            "2) Calculer $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$ de deux manières (analytique et géométrique avec l'angle $(\\overrightarrow{OB}, \\overrightarrow{OA}) = a - b$) pour établir $\\cos(a-b)$."].join("<br><br>"),
        cours: [`${red("I. Formules d'addition :")}`,
          `${green("Théorème (Démontré par le produit scalaire) :")} Pour tous $a, b \\in \\mathbb{R}$ :\n` +
            "• $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$ $\\quad$;$\\quad$ $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$.\n" +
            "• $\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$ $\\quad$;$\\quad$ $\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b$.\n" +
            "• *(Sous conditions d'existence)* $\\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a\\tan b}$ $\\quad$;$\\quad$ $\\tan(a - b) = \\frac{\\tan a - \\tan b}{1 + \\tan a\\tan b}$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Calculer les valeurs exactes de $\\cos\\frac{\\pi}{12}$, $\\sin\\frac{\\pi}{12}$, $\\tan\\frac{\\pi}{12}$ et $\\cos\\frac{\\pi}{8}$.\n` +
            "2) Sachant que $\\sin x = \\frac{3}{5}$ avec $x \\in \\left]\\frac{\\pi}{2}; \\pi\\right[$, calculer $\\cos(2x)$, $\\sin(2x)$ et $\\tan(2x)$."].join("<br><br>"),
        cours: [`${red("II. Duplication, linéarisation et paramètre $t = \\tan\\frac{a}{2}$ :")}`,
          `${green("Duplication ($b = a$) & Linéarisation :")}\n` +
            "• $\\sin(2a) = 2\\sin a\\cos a$ $\\quad$;$\\quad$ $\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.\n" +
            "• **Linéarisation :** $\\cos^2 a = \\frac{1 + \\cos(2a)}{2}$ $\\quad$;$\\quad$ $\\sin^2 a = \\frac{1 - \\cos(2a)}{2}$ $\\quad$;$\\quad$ $\\tan(2a) = \\frac{2\\tan a}{1 - \\tan^2 a}$.\n" +
            "• **En fonction de $t = \\tan\\frac{a}{2}$** ($a \\not\\equiv \\pi\\,[2\\pi]$) : $\\cos a = \\frac{1-t^2}{1+t^2}$, $\\sin a = \\frac{2t}{1+t^2}$, $\\tan a = \\frac{2t}{1-t^2}$.",
          `${green("Démonstration ($\\cos(2a)$ et $\\cos a$ en fonction de $t$) :")} $\\cos(2a) = \\cos^2 a - (1 - \\cos^2 a) = 2\\cos^2 a - 1$. De plus, avec $\\theta = \\frac{a}{2}$, $\\cos a = \\cos^2\\theta - \\sin^2\\theta = \\cos^2\\theta(1 - \\tan^2\\theta) = \\frac{1 - t^2}{1 + t^2}$ car $\\frac{1}{\\cos^2\\theta} = 1 + t^2$.`].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Additionner puis soustraire $\\cos(a+b)$ et $\\cos(a-b)$",
          tissageEnseignant:
            "- Déduire les transformations produit $\\to$ somme puis somme $\\to$ produit (via $p = a+b$, $q = a-b$)\n- Démontrer la réduction $a\\cos x + b\\sin x = \\sqrt{a^2+b^2}\\cos(x - \\varphi)$ et résoudre équations/inéquations sur $[0; 2\\pi[$ ou $[-\\pi; \\pi]$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Transformations produits $\\leftrightarrow$ sommes :")}\n${red("IV. Transformation de $a\\cos x + b\\sin x$ et équations :")}`,
          evalEnseignant:
            "- Faire factoriser des sommes trigonométriques et résoudre $a\\cos x + b\\sin x = c$ et $\\ge c$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) En posant $p = a + b$ et $q = a - b$ (soit $a = \\frac{p+q}{2}$, $b = \\frac{p-q}{2}$), déduire $\\cos p + \\cos q$ de $\\cos(a+b)+\\cos(a-b)$.` +
            ggbBlock({
              type: "plot",
              title: "Réduction E(x) = √3 cos(x) + sin(x) = 2 cos(x - π/6)",
              caption: "Amplitude $r = 2$ et déphasage $\\varphi = \\frac{\\pi}{6}$ : intersection avec $y = 1$",
              xMin: -3.2,
              xMax: 6.3,
              yMin: -2.4,
              yMax: 2.4,
              grid: true,
              functions: [
                { expr: "sqrt(3)*cos(x) + sin(x)", label: "2cos(x-pi/6)", color: "#2563eb" },
                { expr: "1", label: "y = 1", color: "#dc2626", dashed: true },
              ],
            }) +
            "2) Soit $E(x) = \\sqrt{3}\\cos x + \\sin x$. Calculer $r = \\sqrt{(\\sqrt{3})^2 + 1^2}$, factoriser $E(x)$ par $r$ et reconnaître $E(x) = 2\\cos\\left(x - \\frac{\\pi}{6}\\right)$.",
          `${red("Application 2 :")} 1) Transformer en produit et résoudre sur $[0; \\pi]$ : $\\sin(3x) + \\sin x = 0$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ puis sur $[-\\pi; \\pi]$ : $\\cos x - \\sqrt{3}\\sin x = \\sqrt{2}$ et $\\cos x + \\sin x \\ge 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Transformations produits $\\leftrightarrow$ sommes :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Produit $\\longrightarrow$ Somme</th><th>Somme $\\longrightarrow$ Produit</th></tr>' +
            "<tr><td>$\\cos a\\cos b = \\frac{1}{2}[\\cos(a+b)+\\cos(a-b)]$</td><td>$\\cos p + \\cos q = 2\\cos\\frac{p+q}{2}\\cos\\frac{p-q}{2}$</td></tr>" +
            "<tr><td>$\\sin a\\sin b = \\frac{1}{2}[\\cos(a-b)-\\cos(a+b)]$</td><td>$\\cos p - \\cos q = -2\\sin\\frac{p+q}{2}\\sin\\frac{p-q}{2}$</td></tr>" +
            "<tr><td>$\\sin a\\cos b = \\frac{1}{2}[\\sin(a+b)+\\sin(a-b)]$</td><td>$\\sin p + \\sin q = 2\\sin\\frac{p+q}{2}\\cos\\frac{p-q}{2}$</td></tr>" +
            "<tr><td>—</td><td>$\\sin p - \\sin q = 2\\sin\\frac{p-q}{2}\\cos\\frac{p+q}{2}$</td></tr>" +
            "</table>",
          `${red("IV. Réduction de $a\\cos x + b\\sin x$ :")}`,
          `${green("Théorème :")} Pour $(a; b) \\neq (0; 0)$, on pose $r = \\sqrt{a^2 + b^2}$. Comme $\\left(\\frac{a}{r}\\right)^2 + \\left(\\frac{b}{r}\\right)^2 = 1$, il existe $\\varphi \\in \\mathbb{R}$ tel que $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$, et :\n` +
            "$$a\\cos x + b\\sin x = r\\cos(x - \\varphi)$$",
          `${green("Application aux équations :")} $a\\cos x + b\\sin x = c \\iff \\cos(x - \\varphi) = \\frac{c}{r}$. L'équation n'a de solutions que si $|c| \\le r = \\sqrt{a^2 + b^2}$.`,
          `${green("Remarque :")} Pour factoriser $1 + \\cos x + \\sin x$ ou résoudre une inéquation trigonométrique sur $[-\\pi; \\pi]$, placer les points solutions sur le cercle trigonométrique et lire les arcs admissibles.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 7 : « Calcul trigonométrique »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Calcul trigonométrique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Calcul trigonométrique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\cos\\frac{5\\pi}{12}$, $\\sin\\frac{7\\pi}{12}$ et simplifier $A = \\cos x\\cos(2x) - \\sin x\\sin(2x)$.\n" +
            "• **Exercice 2 :** Montrer que $\\frac{1 - \\cos(2x)}{\\sin(2x)} = \\tan x$ (pour $x \\neq k\\frac{\\pi}{2}$).",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Transformer en produit : $B = \\sin x + \\sin(3x) + \\sin(5x)$ et $C = 1 + \\cos x + \\cos(2x)$.\n" +
            "• **Exercice 4 :** Résoudre dans $\\mathbb{R}$, puis représenter sur le cercle trigonométrique les solutions dans $[-\\pi; \\pi]$ de :\n" +
            "  1) $\\sqrt{3}\\cos(2x) - \\sin(2x) = 1$ ; 2) $\\cos x + \\sqrt{3}\\sin x \\le 1$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** 1) Montrer que $\\forall x \\in \\mathbb{R},\\; \\cos^4 x + \\sin^4 x = \\frac{3 + \\cos(4x)}{4}$.\n" +
            "  2) Soit $ABC$ un triangle ($A+B+C = \\pi$). Démontrer que $\\sin A + \\sin B + \\sin C = 4\\cos\\frac{A}{2}\\cos\\frac{B}{2}\\cos\\frac{C}{2}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-08 : La rotation dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La rotation dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Définir et construire l'image d'un point par la rotation $R(\\Omega; \\theta)$ dans le plan orienté.\n- Utiliser la propriété caractéristique et la conservation des distances, angles orientés, milieux, alignement, parallélisme et aires.\n- Déterminer les images d'une droite, d'un segment et d'un cercle par une rotation (angle entre droite et droite image).\n- Utiliser la rotation pour démontrer des égalités de longueurs, des orthogonalités et des alignements.",
    programContents:
      "- Définition de la rotation $R(\\Omega; \\theta)$ de centre $\\Omega$ et d'angle $\\theta$.\n- Propriété fondamentale : $M'=R(M)$ et $N'=R(N) \\implies M'N'=MN$ et $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta [2\\pi]$.\n- Conservation (isométrie) et images des figures usuelles (droite, segment, cercle).",
    pedagogicalGuidelines:
      "Insister sur l'utilisation combinée des triangles isocèles ou équilatéraux directs et des carrés orientés pour identifier une rotation et en déduire $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta [2\\pi]$. Respecter la frontière stricte : l'écriture complexe $z' - \\omega = e^{i\\theta}(z - \\omega)$ relève de la 2ème Bac uniquement.",
    prerequisites:
      "- Angles orientés, trigonométrie et transformations du plan (TC).",
    extensions:
      "- Nombres complexes et écriture complexe de la rotation / similitudes (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est l'image de $B$ dans un triangle équilatéral direct $ABC$ par la rotation de centre $A$ et d'angle $\\frac{\\pi}{3}$ ?",
          tissageEnseignant:
            "- Définir la rotation $r(\\Omega; \\alpha)$ et traiter ses cas particuliers ($\\alpha \\equiv 0, \\pi, \\pm\\frac{\\pi}{2}$)\n- Démontrer la propriété caractéristique : $M'N' = MN$ et $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\alpha\\;[2\\pi]$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition de la rotation et propriété caractéristique :")}\n${green("- Définition, réciproque et cas particuliers :")}\n${green("- Propriété fondamentale (isométrie et angle des vecteurs) :")}`,
          evalEnseignant:
            "- Faire identifier le centre et l'angle d'une rotation sur des figures orientées et démontrer égalités de longueurs / orthogonalités",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $r$ la rotation de centre $\\Omega$ et d'angle $\\alpha$, et soient $M, N$ deux points distincts de $\\Omega$ d'images $M' = r(M)$ et $N' = r(N)$.` +
            ggbBlock({
              type: "geometry",
              caption: "Rotation de centre Omega et d'angle alpha : OmegaM'=OmegaM et angle(MN, M'N') = alpha",
              xRange: [-1, 6.2],
              yRange: [-0.6, 4.2],
              animation: {
                slider: "alpha",
                min: 0,
                max: 2.4,
                step: 0.05,
                defaultValue: 1.57,
                autoPlay: true,
                description: "Faire tourner le segment [MN] autour de Omega d'angle alpha",
              },
              points: {
                Omega: { x: 2.2, y: 0.4, color: "#1e293b", offset: [-10, -12] },
                M: { x: 4.5, y: 1.0, color: "#2563eb", offset: [6, -10] },
                N: { x: 5.2, y: 2.4, color: "#2563eb", offset: [6, 6] },
                "M'": { x: 1.2, y: 2.5, color: "#dc2626", offset: [-14, -8] },
                "N'": { x: 0.2, y: 3.4, color: "#dc2626", offset: [-14, 6] },
              },
              segments: [
                { from: "Omega", to: "M", dashed: true, color: "#94a3b8" },
                { from: "Omega", to: "M'", dashed: true, color: "#94a3b8" },
                { from: "M", to: "N", color: "#2563eb" },
                { from: "M'", to: "N'", color: "#dc2626" },
              ],
            }) +
            "1) Quelle transformation associe le triangle $\\Omega MN$ au triangle $\\Omega M'N'$ ?\n" +
            "2) Justifier par Chasles sur les angles orientés et le produit scalaire (ou triangles isométriques) que $M'N' = MN$ et $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\alpha\\;[2\\pi]$.",
          `${red("Application 1 :")} Sur les côtés d'un triangle $ABC$ direct, on construit extérieurement deux carrés $ABDE$ et $ACFG$.\n` +
            "Considérer la rotation $r(A; \\frac{\\pi}{2})$ (ou $-\\frac{\\pi}{2}$ selon l'orientation) et montrer que $BG = CE$ et $(BG) \\perp (CE)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition et propriété fondamentale :")}`,
          `${green("Définition :")} Soit $\\Omega$ un point du plan orienté et $\\alpha \\in \\mathbb{R}$. La **rotation** $r(\\Omega; \\alpha)$ associe à tout point $M$ le point $M'$ tel que :\n` +
            "• Si $M = \\Omega$, alors $M' = \\Omega$ ($\\Omega$ est l'unique point invariant si $\\alpha \\not\\equiv 0\\,[2\\pi]$) ;\n" +
            "• Si $M \\neq \\Omega$, alors **$\\Omega M' = \\Omega M$** et **$\\left(\\overrightarrow{\\Omega M}; \\overrightarrow{\\Omega M'}\\right) \\equiv \\alpha\\;[2\\pi]$**.",
          `${green("Cas particuliers & Réciproque :")} • Si $\\alpha \\equiv 0\\,[2\\pi]$ : identité $\\text{id}_\\mathcal{P}$. • Si $\\alpha \\equiv \\pi\\,[2\\pi]$ : **symétrie centrale** $S_\\Omega$. • Si $\\alpha \\equiv \\frac{\\pi}{2}\\,[2\\pi]$ : **quart de tour direct**.\n` +
            "• $r(\\Omega; \\alpha)$ est une bijection du plan dont la réciproque est **$r^{-1} = r(\\Omega; -\\alpha)$**.",
          `${green("Théorème (Propriété caractéristique) :")} $r$ est une rotation d'angle $\\alpha$ ssi pour tous points $M, N$ d'images $M', N'$ :\n` +
            "$$M'N' = MN \\qquad \\text{et} \\qquad (\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\alpha\\;[2\\pi]$$",
          `${green("Démonstration (Conservation de la distance) :")} Par Al-Kashi dans $\\Omega MN$ et $\\Omega M'N'$ : $M'N'^2 = \\Omega M'^2 + \\Omega N'^2 - 2\\Omega M'\\cdot\\Omega N'\\cos(\\overrightarrow{\\Omega M'}; \\overrightarrow{\\Omega N'})$. Comme $\\Omega M' = \\Omega M$, $\\Omega N' = \\Omega N$ et $(\\overrightarrow{\\Omega M'}; \\overrightarrow{\\Omega N'}) \\equiv (\\overrightarrow{\\Omega M}; \\overrightarrow{\\Omega N})\\,[2\\pi]$, on obtient $M'N' = MN$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est l'image du milieu $I$ de $[AB]$ par une rotation $r$ ?",
          tissageEnseignant:
            "- Établir la conservation (alignement, barycentre/milieu, angles orientés, parallélisme, orthogonalité, aires)\n- Déterminer les images d'un segment, d'une droite et d'un cercle\n- Résoudre des problèmes classiques de concours, d'alignement et de lieux géométriques",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Conservations et images des figures usuelles :")}\n${green("- Propriétés de conservation :")}\n${green("- Image d'une droite et d'un cercle :")}`,
          evalEnseignant:
            "- Faire déterminer des centres de rotation et des lieux géométriques d'images de points mobiles sur un cercle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(\\mathcal{C})$ un cercle de centre $O$ et de rayon $R$, et $r(\\Omega; \\alpha)$ une rotation.\n` +
            "1) Montrer que $M \\in (\\mathcal{C}) \\iff r(M) \\in (\\mathcal{C}')$ où $(\\mathcal{C}')$ est le cercle de centre $O' = r(O)$ et de même rayon $R$.\n" +
            "2) Soit $(D)$ une droite passant par $A$ de vecteur directeur $\\vec{u}$. Montrer que $r(D)$ passe par $A' = r(A)$ et fait un angle $\\alpha$ avec $(D)$.",
          `${red("Application 2 :")} Soit $ABC$ un triangle quelconque. À l'extérieur, on construit les triangles équilatéraux directs $ABD$ et $ACE$ (puis $BCF$).\n` +
            "1) Utiliser la rotation $r(A; \\frac{\\pi}{3})$ pour montrer que $DC = BE$ et trouver la mesure de $(\\overrightarrow{DC}, \\overrightarrow{BE})$.\n" +
            "2) *(Point de Torricelli)* En notant $P$ l'intersection de $(DC)$ et $(BE)$, montrer que $A, D, B, P$ et $A, E, C, P$ sont cocycliques.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Propriétés de conservation et images des figures :")}`,
          `${green("Propriétés de conservation (Isométrie directe) :")} Toute rotation $r(\\Omega; \\alpha)$ conserve :\n` +
            "• les **distances** ($M'N' = MN$), les **aires**, et les **mesures des angles orientés** : $(\\overrightarrow{A'B'}; \\overrightarrow{A'C'}) \\equiv (\\overrightarrow{AB}; \\overrightarrow{AC})\\;[2\\pi]$ ;\n" +
            "• le **barycentre** (et donc le **milieu** : si $I$ milieu de $[AB]$, alors $r(I)$ milieu de $[A'B']$) ;\n" +
            "• l'**alignement**, le **parallélisme**, l'**orthogonalité** et le **contact** (image d'une tangente = tangente).",
          `${green("Images des figures usuelles :")}\n` +
            "• **Segment $[AB]$ :** son image est le segment $[A'B']$ de même longueur.\n" +
            "• **Droite $(D)$ :** son image est une droite $(D')$ telle que $(D'; D) \\equiv \\alpha\\;[\\pi]$ (en particulier si $\\alpha = \\pm\\frac{\\pi}{2}$, $(D') \\perp (D)$).\n" +
            "• **Cercle $(\\mathcal{C}(O; R))$ :** son image est le cercle $(\\mathcal{C}'(O'; R))$ de centre $O' = r(O)$ et de **même rayon $R$**.",
          `${green("Remarque (Reconnaître le centre $\\Omega$) :")} Si $A \\mapsto A'$ et $B \\mapsto B'$ avec $AB = A'B'$ et $(\\overrightarrow{AB}; \\overrightarrow{A'B'}) \\equiv \\alpha \\not\\equiv 0\\,[2\\pi]$, alors $\\Omega$ appartient aux **médiatrices** de $[AA']$ et de $[BB']$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 8 : « La rotation dans le plan »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « La rotation dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « La rotation dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABCD$ un carré direct de centre $O$ et $M$ un point de $[AB]$, $N \\in [BC]$ tel que $AM = BN$. Montrer que le triangle $OMN$ est rectangle isocèle en $O$ (via $r(O; \\frac{\\pi}{2})$).",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $(D)$ une droite, $A \\notin (D)$ et $r(A; \\frac{\\pi}{3})$. Construire l'image $(D')$ de $(D)$ par $r$. Soit $M$ variable sur $(D)$ et $M' = r(M)$. Quel est l'ensemble des milieux $I$ de $[MM']$ ?\n" +
            "• **Exercice 3 :** Sur un cercle $(\\mathcal{C})$, on place un triangle équilatéral direct $ABC$. Soit $M$ un point de l'arc $\\widehat{BC}$ ne contenant pas $A$. Montrer par rotation que $MA = MB + MC$. *(Théorème de Van Schooten)*.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soient deux cercles $(\\mathcal{C}_1)$ et $(\\mathcal{C}_2)$ de même rayon $R$ se coupant en $A$ et $B$. Une droite variable passant par $A$ recoupe $(\\mathcal{C}_1)$ en $M_1$ et $(\\mathcal{C}_2)$ en $M_2$.\n" +
            "  1) Montrer qu'il existe une rotation de centre $B$ transformant $(\\mathcal{C}_1)$ en $(\\mathcal{C}_2)$.\n" +
            "  2) En déduire la nature du triangle $BM_1M_2$ lorsque $M_1, M_2$ varient.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-09 : Limites d'une fonction (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites d'une fonction",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la définition formelle ($\\varepsilon, \\alpha$) et opérationnelle des limites finies et infinies en $x_0$ (à droite/gauche) et en $\\pm\\infty$.\n- Calculer les limites des fonctions polynômes, rationnelles, irrationnelles et lever les formes indéterminées ($\\frac{0}{0}, \\frac{\\infty}{\\infty}, +\\infty - \\infty$) par factorisation ou expression conjuguée.\n- Calculer les limites trigonométriques usuelles à partir de $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$, $\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$ et $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$.\n- Appliquer les théorèmes de comparaison et le théorème des gendarmes pour encadrer et calculer une limite.",
    programContents:
      "- Approche et définition formelle ($\\varepsilon, \\alpha$) de la limite ; unicité de la limite.\n- Limites des fonctions usuelles, limites à droite et à gauche en $x_0$.\n- Opérations algébriques sur les limites et levée des formes indéterminées.\n- Limites trigonométriques et théorèmes de comparaison / d'encadrement.",
    pedagogicalGuidelines:
      "En 1ère Bac SM, introduire les définitions formelles avec quantificateurs sur des cas simples puis entraîner intensivement aux techniques de levée d'indétermination (factorisation du terme de plus haut degré, division par $(x - x_0)$, quantité conjuguée). Strictement hors programme : fonctions $\\ln$ et $\\exp$, règle de L'Hôpital et développements limités.",
    prerequisites:
      "- Généralités sur les fonctions, logique ($\\forall, \\exists$), polynômes et trigonométrie.",
    extensions:
      "- Dérivabilité et étude de fonctions (1BAC SM S2).\n- Continuité, TVI et fonctions réciproques (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Compléter le tableau des valeurs de $f(x) = \\frac{x^2 - 1}{x - 1}$ pour $x = 0{,}9 ; 0{,}99 ; 1{,}001$",
          tissageEnseignant:
            "- Donner la définition formelle ($\\varepsilon, \\alpha$) de $\\lim_{x\\to x_0} f(x) = \\ell$ et de la limite en $\\pm\\infty$ ; démontrer l'unicité de la limite\n- Dresser le tableau des limites de référence (polynômes, $\\frac{1}{x^n}$, $\\sqrt{x}$) et distinguer limite à droite / à gauche",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définitions formelles et limites de référence :")}\n${green("- Définitions ($\\varepsilon, \\alpha$) et unicité :")}\n${green("- Limites à droite, à gauche et fonctions usuelles :")}`,
          evalEnseignant:
            "- Faire vérifier des définitions formelles sur cas affines et calculer des limites usuelles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = 3x - 1$ et $\\varepsilon > 0$. Trouver un réel $\\alpha > 0$ (en fonction de $\\varepsilon$) tel que : $|x - 2| < \\alpha \\implies |f(x) - 5| < \\varepsilon$. Que signifie ce résultat ?`,
          `${red("Application 1 :")} 1) Montrer par la définition que $\\lim_{x\\to 1} (4x + 2) = 6$ et $\\lim_{x\\to +\\infty} \\frac{1}{x^2 + 1} = 0$.\n` +
            "2) Étudier les limites à droite et à gauche en $x_0 = 2$ de $g(x) = \\frac{x + 1}{x - 2}$ et $h(x) = \\frac{|x - 2|}{x^2 - 4}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définitions formelles et limites usuelles :")}`,
          `${green("Définitions ($\\varepsilon, \\alpha$ — Limites en $x_0$ et en $+\\infty$) :")}\n` +
            "• $\\lim_{x\\to x_0} f(x) = \\ell \\iff (\\forall \\varepsilon > 0)(\\exists \\alpha > 0)(\\forall x \\in D_f),\\; 0 < |x - x_0| < \\alpha \\implies |f(x) - \\ell| < \\varepsilon$.\n" +
            "• $\\lim_{x\\to +\\infty} f(x) = \\ell \\iff (\\forall \\varepsilon > 0)(\\exists A > 0)(\\forall x \\in D_f),\\; x > A \\implies |f(x) - \\ell| < \\varepsilon$.\n" +
            "• $\\lim_{x\\to x_0} f(x) = +\\infty \\iff (\\forall A > 0)(\\exists \\alpha > 0)(\\forall x \\in D_f),\\; 0 < |x - x_0| < \\alpha \\implies f(x) > A$.",
          `${green("Théorème (Unicité et limites latérales) :")} Si $f$ admet une limite en $x_0$, elle est **unique**. De plus, si $f$ est définie sur un voisinage pointé de $x_0$, $\\lim_{x\\to x_0} f(x) = \\ell \\iff \\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = \\ell$.`,
          `${green("Limites de référence ($n \\in \\mathbb{N}^*$) :")}\n` +
            "• $\\lim_{x\\to \\pm\\infty} \\frac{1}{x^n} = 0$ ; $\\lim_{x\\to 0^+} \\frac{1}{x^n} = +\\infty$ ; $\\lim_{x\\to 0^-} \\frac{1}{x^n} = +\\infty$ *(si $n$ pair)* ou $-\\infty$ *(si $n$ impair)*.\n" +
            "• $\\lim_{x\\to +\\infty} x^n = +\\infty$ ; $\\lim_{x\\to +\\infty} \\sqrt{x} = +\\infty$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelles sont les 4 formes indéterminées ?",
          tissageEnseignant:
            "- Rappeler les théorèmes algébriques ($+, \\times, /$) et les règles sur les polynômes et fractions rationnelles en $\\pm\\infty$\n- Maîtriser les 3 méthodes de levée d'indétermination : factorisation, division euclidienne / Horner par $(x - x_0)$, et expression conjuguée\n- Démontrer et appliquer les limites trigonométriques usuelles",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Opérations sur les limites et formes indéterminées :")}\n${red("III. Limites trigonométriques et théorèmes d'ordre :")}`,
          evalEnseignant:
            "- Faire lever les 4 types de formes indéterminées ($\\frac{0}{0}$ irrationnelle, $+\\infty-\\infty$, trigonométrique) et utiliser les gendarmes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Factoriser $\\sqrt{x^2 + 3x + 1} - x$ pour $x > 0$ par son conjugué pour trouver sa limite en $+\\infty$ et en $-\\infty$.` +
            ggbBlock({
              type: "plot",
              title: "Encadrement des gendarmes : (2x + sin x)/(x + 1) -> 2",
              caption: "La courbe oscille entre les courbes bornantes $\\frac{2x-1}{x+1}$ et $\\frac{2x+1}{x+1}$ qui tendent vers $2$",
              xMin: 0.5,
              xMax: 16,
              yMin: 0.5,
              yMax: 2.8,
              grid: true,
              functions: [
                { expr: "(2*x + sin(x))/(x + 1)", label: "f(x)", color: "#2563eb", domain: [0.5, 16] },
                { expr: "(2*x + 1)/(x + 1)", label: "majorant", color: "#dc2626", dashed: true, domain: [0.5, 16] },
                { expr: "(2*x - 1)/(x + 1)", label: "minorant", color: "#059669", dashed: true, domain: [0.5, 16] },
              ],
            }) +
            "2) Sur le cercle trigonométrique, comparer les aires $\\mathcal{A}(\\triangle OAM) \\le \\mathcal{A}(\\text{secteur } OAM) \\le \\mathcal{A}(\\triangle OAT)$ pour $0 < x < \\frac{\\pi}{2}$ et montrer $\\cos x \\le \\frac{\\sin x}{x} \\le 1$.",
          `${red("Application 2 :")} Calculer :\n` +
            "1) $\\lim_{x\\to 2} \\frac{x^3 - 8}{x^2 - 4}$ $\\quad$;$\\quad$ 2) $\\lim_{x\\to 1} \\frac{\\sqrt{x+3} - 2}{x - 1}$ $\\quad$;$\\quad$ 3) $\\lim_{x\\to -\\infty} (\\sqrt{4x^2 + x} + 2x)$ ;\n" +
            "4) $\\lim_{x\\to 0} \\frac{\\sin(5x)}{3x}$ $\\quad$;$\\quad$ 5) $\\lim_{x\\to 0} \\frac{1 - \\cos(2x)}{x\\sin x}$ $\\quad$;$\\quad$ 6) $\\lim_{x\\to +\\infty} \\frac{2x + \\sin x}{x + 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Opérations, polynômes, rationnelles et F.I. :")}`,
          `${green("Règles en $\\pm\\infty$ (Polynômes et fractions rationnelles) :")} En $+\\infty$ ou $-\\infty$, la limite d'un polynôme est celle de son **monôme de plus haut degré** ; celle d'une fraction rationnelle est celle du **quotient de ses termes de plus haut degré**.\n` +
            `*Les 4 Formes Indéterminées :* **$+\\infty - \\infty$**, **$0 \\times \\infty$**, **$\\frac{\\infty}{\\infty}$**, **$\\frac{0}{0}$**.\n` +
            `• **Méthodes :** 1) Factoriser $(x - x_0)$ au numérateur et dénominateur ; 2) Multiplier par la **quantité conjuguée** $(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B$ ; 3) En $-\\infty$, ne pas oublier **$\\sqrt{x^2} = |x| = -x$** !`,
          `${red("III. Limites trigonométriques et théorèmes d'ordre :")}`,
          `${green("Limites trigonométriques fondamentales :")} ($x$ en radians !)\n` +
            "$$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1 \\qquad ; \\qquad \\lim_{x\\to 0} \\frac{\\tan x}{x} = 1 \\qquad ; \\qquad \\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$$",
          `${green("Démonstration ($\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2} = \\frac{1}{2}$) :")} $1 - \\cos x = 2\\sin^2\\left(\\frac{x}{2}\\right)$, donc $\\frac{1-\\cos x}{x^2} = \\frac{1}{2}\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2 \\xrightarrow[x\\to 0]{} \\frac{1}{2} \\times 1^2 = \\frac{1}{2}$.`,
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 2)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 2 — suite)",
        }),
        tissageEvaluation: [
              `${red("Application 3 :")} 1) Montrer que $\\lim_{x\\to +\\infty} \\frac{x + E(x)}{x} = 2$ (à l'aide de $x - 1 < E(x) \\le x$).\n` +
                "2) Calculer $\\lim_{x\\to \\frac{\\pi}{4}} \\frac{\\cos x - \\sin x}{x - \\frac{\\pi}{4}}$ et $\\lim_{x\\to +\\infty} x\\sin\\left(\\frac{1}{x}\\right)$.",
            ].join("<br><br>"),
        cours: [
              `${green("Théorèmes de comparaison et d'encadrement (Gendarmes) :")} Au voisinage de $x_0$ (ou $\\pm\\infty$) :\n` +
                "• **Comparaison à $\\pm\\infty$ :** Si $f(x) \\ge u(x)$ et $\\lim u(x) = +\\infty$, alors $\\lim f(x) = +\\infty$ *(et si $f \\le u$ avec $\\lim u = -\\infty$, $\\lim f = -\\infty$)*.\n" +
                "• **Théorème des gendarmes :** Si $u(x) \\le f(x) \\le v(x)$ et $\\lim u(x) = \\lim v(x) = \\ell$, alors **$\\lim f(x) = \\ell$**.\n" +
                "• **Corollaire :** Si $|f(x) - \\ell| \\le u(x)$ et $\\lim u(x) = 0$, alors $\\lim f(x) = \\ell$.",
              `${green("Limites d'une fonction composée :")} Si $\\lim_{x\\to a} f(x) = b$ et $\\lim_{y\\to b} g(y) = \\ell$, alors $\\lim_{x\\to a} (g\\circ f)(x) = \\ell$. *(Ex : $\\lim_{x\\to +\\infty} \\sin\\left(\\frac{\\pi x}{2x+1}\\right) = \\sin\\frac{\\pi}{2} = 1$.)*`,
            ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 9 : « Limites d'une fonction »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Limites d'une fonction »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Limites d'une fonction »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer : $\\lim_{x\\to -1} \\frac{x^3 + 1}{x^2 - 1}$ ; $\\lim_{x\\to 3} \\frac{\\sqrt{x+1} - 2}{x - 3}$ ; $\\lim_{x\\to +\\infty} \\frac{\\sqrt{x^2+1} - x}{x}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Étudier selon $a \\in \\mathbb{R}$ la limite en $-\\infty$ de $f_a(x) = \\sqrt{4x^2 + 3x + 1} + ax$.\n" +
            "• **Exercice 3 (Trigonométrie) :** Calculer $\\lim_{x\\to 0} \\frac{\\tan x - \\sin x}{x^3}$ et $\\lim_{x\\to \\frac{\\pi}{3}} \\frac{2\\cos x - 1}{\\sin(3x)}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $f(x) = \\frac{x^2\\cos\\left(\\frac{1}{x}\\right) + 3x + 1}{x + 2}$ pour $x > 0$.\n" +
            "  1) Montrer que $\\forall x > 0,\\; \\left|f(x) - \\frac{x^2\\cos(1/x)}{x+2}\\right|$ reste borné (ou encadrer $f(x)$ sur $[1; +\\infty[$).\n" +
            "  2) Calculer $\\lim_{x\\to 0^+} x^2\\cos\\left(\\frac{1}{x}\\right)$ par encadrement, puis $\\lim_{x\\to +\\infty} \\frac{f(x)}{x}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
