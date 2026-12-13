import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  blue,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid / Dimamaths en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2A: FicheSeedRecord[] = [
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
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Rappeler $\\vec{u}\\cdot\\vec{v} = xx'+yy'$ pour deux vecteurs unitaires $(\\cos a; \\sin a)$ et $(\\cos b; \\sin b)$",
          tissageEnseignant:
            "- Démontrer $\\cos(a-b)$ par le produit scalaire et en déduire $\\cos(a+b), \\sin(a\\pm b), \\tan(a\\pm b)$\n- Établir les formules de duplication, de linéarisation et en $t = \\tan\\frac{a}{2}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Formules d'addition :")}\n${red("II. Duplication, linéarisation et paramètre $t = \\tan\\frac{a}{2}$ :")}`,
          evalEnseignant:
            "- Proposer des calculs exacts ($\\cos\\frac{\\pi}{12}$, $\\tan\\frac{5\\pi}{12}$) et des linéarisations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, soient $A(\\cos a; \\sin a)$ et $B(\\cos b; \\sin b)$.\n` +
            "1) Calculer $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$ géométriquement puis analytiquement pour démontrer $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$.\n" +
            "2) En remplaçant $b$ par $-b$ puis $a$ par $\\frac{\\pi}{2} - a$, établir $\\cos(a+b)$, $\\sin(a\\pm b)$ et $\\cos 2a, \\sin 2a$.",
          `${red("Application :")} 1) En écrivant $\\frac{\\pi}{12} = \\frac{\\pi}{3} - \\frac{\\pi}{4}$, calculer $\\cos\\frac{\\pi}{12}$, $\\sin\\frac{\\pi}{12}$ et $\\tan\\frac{\\pi}{12}$.\n` +
            "2) Calculer $\\cos\\frac{\\pi}{8}$ et $\\sin\\frac{\\pi}{8}$ à l'aide des formules de duplication.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Formules d'addition :")}`,
          "• $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$ $\\quad$ • $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$.\n" +
            "• $\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$ $\\quad$ • $\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b$.\n" +
            "• $\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b}$.",
          `${red("II. Duplication, linéarisation et $t = \\tan\\frac{x}{2}$ :")}`,
          "• $\\sin 2a = 2\\sin a\\cos a$ ; $\\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.\n" +
            "• **Linéarisation :** $\\cos^2 a = \\frac{1 + \\cos 2a}{2}$ ; $\\sin^2 a = \\frac{1 - \\cos 2a}{2}$.\n" +
            "• **Avec $t = \\tan\\frac{x}{2}$ :** $\\cos x = \\frac{1 - t^2}{1 + t^2}$, $\\sin x = \\frac{2t}{1 + t^2}$, $\\tan x = \\frac{2t}{1 - t^2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Transformer $\\cos x + \\sqrt{3}\\sin x$ en faisant apparaître $2 = \\sqrt{1^2 + (\\sqrt{3})^2}$",
          tissageEnseignant:
            "- Établir les formules somme $\\leftrightarrow$ produit ($\\cos p + \\cos q$, etc.)\n- Généraliser la réduction de $a\\cos x + b\\sin x$ en $r\\cos(x - \\varphi)$ et résoudre équations/inéquations sur un intervalle",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Sommes $\\leftrightarrow$ produits :")}\n${red("IV. Équations $a\\cos x + b\\sin x = c$ :")}`,
          evalEnseignant:
            "- Proposer des équations factorisables via $\\cos p + \\cos q = 0$ et des équations $a\\cos x + b\\sin x = c$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\sqrt{3}\\cos x - \\sin x$.\n` +
            "1) Calculer $r = \\sqrt{(\\sqrt{3})^2 + (-1)^2}$ et factoriser $f(x)$ par $r$.\n" +
            "2) Identifier $\\varphi$ tel que $f(x) = 2\\cos\\left(x + \\frac{\\pi}{6}\\right)$, puis résoudre $f(x) = \\sqrt{2}$ et $f(x) \\ge \\sqrt{2}$ sur $[-\\pi; \\pi]$.",
          `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ : $\\cos x + \\cos 3x = 0$ et $\\sin x + \\sin 2x + \\sin 3x = 0$.\n` +
            "2) Résoudre dans $[0; 2\\pi]$ : $\\cos x + \\sin x = 1$ puis $\\sqrt{3}\\sin x - \\cos x \\le 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Sommes et produits :")}`,
          "• $\\cos p + \\cos q = 2\\cos\\frac{p+q}{2}\\cos\\frac{p-q}{2}$ ; $\\cos p - \\cos q = -2\\sin\\frac{p+q}{2}\\sin\\frac{p-q}{2}$.\n" +
            "• $\\sin p + \\sin q = 2\\sin\\frac{p+q}{2}\\cos\\frac{p-q}{2}$ ; $\\sin p - \\sin q = 2\\sin\\frac{p-q}{2}\\cos\\frac{p+q}{2}$.",
          `${red("IV. Réduction de $a\\cos x + b\\sin x$ :")}`,
          "Pour $(a; b) \\neq (0; 0)$, soit $r = \\sqrt{a^2 + b^2}$. Il existe $\\varphi \\in \\mathbb{R}$ tel que $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$, d'où :\n" +
            "$$a\\cos x + b\\sin x = r\\cos(x - \\varphi)$$\n" +
            "L'équation $a\\cos x + b\\sin x = c$ équivaut à $\\cos(x - \\varphi) = \\frac{c}{r}$ *(solutions ssi $|c| \\le \\sqrt{a^2+b^2}$)*. ",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Simplifier $\\frac{\\sin 2x}{1 + \\cos 2x}$ et $\\frac{1 - \\cos 2x}{\\sin 2x}$ ; calculer $\\cos\\frac{\\pi}{12}$ et $\\tan\\frac{\\pi}{8}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre dans $[-\\pi; \\pi]$ : $\\cos 3x + \\cos x + \\cos 2x = 0$ et $\\sqrt{3}\\cos x + \\sin x \\ge \\sqrt{3}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un triangle $ABC$ non rectangle, montrer que $\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C$ *(utiliser $C = \\pi - (A+B)$)*. ",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Placer $M'$ tel que $\\Omega M' = \\Omega M$ et $(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M'}) \\equiv \\frac{\\pi}{3} [2\\pi]$",
          tissageEnseignant:
            "- Définir la rotation $R(\\Omega; \\theta)$ ($\\theta \\not\\equiv 0[2\\pi]$, puis cas $\\theta=\\pi$)\n- Démontrer la conservation des distances ($M'N' = MN$) par Al-Kashi et l'angle orienté $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta [2\\pi]$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition et propriété caractéristique de la rotation :")}\n${green("- Définition ($\\Omega M' = \\Omega M$ et angle $\\theta$) :")}\n${green("- Isométrie et angle des vecteurs images :")}`,
          evalEnseignant:
            "- Proposer des constructions d'images et des démonstrations classiques (deux triangles équilatéraux ou deux carrés directs)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $OAB$ et $OCD$ deux triangles équilatéraux directs partageant le sommet $O$. On considère la rotation $R = R\\left(O; \\frac{\\pi}{3}\\right)$.` +
            ggbBlock({
              type: "geometry",
              caption: "Rotation de centre O et d'angle π/3 transformant A→B et C→D",
              xRange: [-2.5, 4.2],
              yRange: [-1.5, 3.8],
              ggbCommands: [
                "O=(0,0)",
                "A=(2.2, 0)",
                "B=(1.1, 1.91)",
                "C=(-0.6, 2.5)",
                "D=(-2.46, 0.73)",
                "t1 = Polygon(O,A,B)",
                "t2 = Polygon(O,C,D)",
                "s1 = Segment(A,C)",
                "s2 = Segment(B,D)",
                "SetColor(s1,\"#2563eb\")",
                "SetColor(s2,\"#dc2626\")",
              ],
            }) +
            "1) Déterminer $R(A)$ et $R(C)$.\n" +
            "2) Comparer les longueurs $AC$ et $BD$, puis donner une mesure de l'angle orienté $(\\overrightarrow{AC}; \\overrightarrow{BD})$.",
          `${red("Application :")} Soit $ABCD$ et $AEFG$ deux carrés directs de sommet commun $A$. En utilisant la rotation $R\\left(A; \\frac{\\pi}{2}\\right)$, montrer que $BE = DG$ et que $(BE) \\perp (DG)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Rotation dans le plan :")}`,
          `${green("Définition :")} La **rotation** $R(\\Omega; \\theta)$ de centre $\\Omega$ et d'angle $\\theta$ associe à tout point $M$ le point $M'$ défini par :\n` +
            "• si $M = \\Omega$, alors $M' = \\Omega$ ($\\Omega$ est le seul point invariant si $\\theta \\not\\equiv 0[2\\pi]$) ;\n" +
            "• si $M \\neq \\Omega$, alors **$\\Omega M' = \\Omega M$** et **$\\left(\\overrightarrow{\\Omega M}; \\overrightarrow{\\Omega M'}\\right) \\equiv \\theta \\;[2\\pi]$**.\n" +
            "*(Cas particuliers : $R(\\Omega; 0) = \\text{id}$, $R(\\Omega; \\pi) = S_\\Omega$, $R^{-1}(\\Omega; \\theta) = R(\\Omega; -\\theta)$.)*",
          `${green("Théorème fondamental :")} Si $M' = R(M)$ et $N' = R(N)$ par $R(\\Omega; \\theta)$, alors :\n` +
            "$$M'N' = MN \\qquad \\text{et} \\qquad \\left(\\overrightarrow{MN}; \\overrightarrow{M'N'}\\right) \\equiv \\theta \\;[2\\pi]$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est l'image d'une droite $(D)$ par une rotation d'angle $\\frac{\\pi}{2}$ ?",
          tissageEnseignant:
            "- Lister les propriétés de conservation (milieu, barycentre, alignement, produit scalaire, angles, aires)\n- Déterminer les images d'un segment, d'une droite $(D)$ et d'un cercle $\\mathcal{C}(I; r)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Conservation et images des figures usuelles :")}\n${green("- Images d'une droite, d'un segment et d'un cercle :")}\n${green("- Conservation du barycentre :")}`,
          evalEnseignant:
            "- Proposer des exercices d'images de droites/cercles et de recherche de lieux géométriques par rotation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un carré de centre $O$ et sens direct, et $R = R\\left(O; \\frac{\\pi}{2}\\right)$.\n` +
            "1) Déterminer les images par $R$ des droites $(AB)$ et $(AC)$, ainsi que celle du cercle circonscrit au carré.\n" +
            "2) Un point $M$ décrit le segment $[AB]$ et on place $N \\in [BC]$ tel que $BN = AM$. Montrer que $N = R(M)$ et en déduire la nature du triangle $OMN$.",
          `${red("Application :")} Soit $A$ un point fixe et $\\mathcal{C}(O; r)$ un cercle ne contenant pas $A$. Pour tout $M \\in \\mathcal{C}$, on construit le triangle équilatéral direct $AMN$. Montrer que $N = R\\left(A; \\frac{\\pi}{3}\\right)(M)$ et déterminer le lieu géométrique de $N$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Conservation et images de figures :")}`,
          "Toute rotation $R(\\Omega; \\theta)$ **conserve** les distances, l'alignement, les mesures d'angles orientés, les milieux, les barycentres, le produit scalaire et les aires.\n" +
            "• **Image d'une droite $(D)$ :** C'est une droite $(D')$ faisant avec $(D)$ l'angle orienté $\\theta$ (si $\\theta = \\pm\\frac{\\pi}{2}$, $(D') \\perp (D)$).\n" +
            "• **Image d'un cercle $\\mathcal{C}(I; r)$ :** C'est le cercle $\\mathcal{C}'(I'; r)$ de même rayon et de centre $I' = R(I)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle équilatéral direct. Déterminer le centre et l'angle de la rotation qui transforme $A$ en $B$ et $B$ en $C$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un carré direct, $I \\in [AB]$ et $J \\in [BC]$ tels que $AI = BJ$. En utilisant la rotation $R$ de centre le centre $O$ du carré et d'angle $\\frac{\\pi}{2}$, montrer que $DI = AJ$ et $(DI) \\perp (AJ)$ *(ou via $R(D;...)$ / $R(O; \\pi/2)$)*. ",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 (Point de Fermat / Torricelli) :** À l'extérieur d'un triangle $ABC$ direct, on construit trois triangles équilatéraux $ABD$, $BCE$ et $CAF$. En considérant $R\\left(A; \\frac{\\pi}{3}\\right)$, comparer $CD$ et $BF$ puis montrer que l'angle $(\\overrightarrow{CD}, \\overrightarrow{BF}) \\equiv \\frac{\\pi}{3}[2\\pi]$.",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Que vaut $\\frac{1}{x}$ lorsque $x$ devient très grand ? Et lorsque $x \\to 0^+$ ?",
          tissageEnseignant:
            "- Introduire les définitions formelles ($\\varepsilon, \\alpha$, $A, B$) en $x_0$ et à l'infini\n- Donner les limites de référence et la règle d'existence en $x_0$ via limites à droite et à gauche",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définitions et limites de référence :")}\n${green("- Définitions formelles et unicité :")}\n${green("- Limite à droite / à gauche et limites usuelles :")}`,
          evalEnseignant:
            "- Proposer des calculs directs et études à droite/gauche de fonctions rationnelles en un pôle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x + 1}{x - 2}$.\n` +
            "1) Étudier le signe de $x - 2$ et calculer $\\lim_{x \\to 2^+} f(x)$ et $\\lim_{x \\to 2^-} f(x)$.\n" +
            "2) Traduire par des quantificateurs : $\\lim_{x \\to +\\infty} \\frac{1}{x} = 0$ et $\\lim_{x \\to 1} (3x - 1) = 2$.",
          `${red("Application :")} Calculer :\n` +
            "1) $\\lim_{x \\to -\\infty} (-2x^3 + 5x - 1)$ ; 2) $\\lim_{x \\to 3^+} \\frac{x - 1}{x - 3}$ et $\\lim_{x \\to 3^-} \\frac{x - 1}{x - 3}$ ; 3) $\\lim_{x \\to +\\infty} \\sqrt{x}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définitions et limites usuelles :")}`,
          `${green("Définitions formelles :")} • $\\lim_{x\\to x_0} f(x) = \\ell \\iff (\\forall \\varepsilon > 0)(\\exists \\alpha > 0)(\\forall x \\in D_f) : 0 < |x - x_0| < \\alpha \\implies |f(x) - \\ell| < \\varepsilon$.\n` +
            "• $\\lim_{x\\to +\\infty} f(x) = \\ell \\iff (\\forall \\varepsilon > 0)(\\exists A > 0)(\\forall x \\in D_f) : x > A \\implies |f(x) - \\ell| < \\varepsilon$.\n" +
            "• **Théorème :** $\\lim_{x\\to x_0} f(x) = \\ell \\iff \\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = \\ell$.",
          `${green("Limites de référence ($n \\in \\mathbb{N}^*$) :")} $\\lim_{x\\to +\\infty} x^n = +\\infty$ ; $\\lim_{x\\to \\pm\\infty} \\frac{1}{x^n} = 0$ ; $\\lim_{x\\to 0^+} \\frac{1}{x^n} = +\\infty$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Citer les 4 formes indéterminées (FI) : $+\\infty - \\infty$, $0 \\times \\infty$, $\\frac{\\infty}{\\infty}$, $\\frac{0}{0}$",
          tissageEnseignant:
            "- Traiter systématiquement chaque technique de levée d'indétermination : factorisation du terme dominant, factorisation par $(x - x_0)$, expression conjuguée\n- Insister sur $\\sqrt{x^2} = |x| = -x$ lorsque $x \\to -\\infty$ !",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Opérations et levée des formes indéterminées :")}\n${green("- Règles des polynômes/rationnelles en $\\pm\\infty$ :")}\n${green("- Technique de l'expression conjuguée et piège $|x|$ :")}`,
          evalEnseignant:
            "- Proposer un éventail de limites avec $\\sqrt{x^2+1} + x$ en $-\\infty$ et $\\frac{\\sqrt{x+3}-2}{x-1}$ en $1$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Lever les indéterminations suivantes :\n` +
            "1) $\\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - 3x + 2}$ ; $\\quad$ 2) $\\lim_{x \\to 1} \\frac{\\sqrt{x + 3} - 2}{x - 1}$ ;\n" +
            "3) $\\lim_{x \\to -\\infty} \\left(\\sqrt{x^2 + 3x} + x\\right)$ *(attention à $\\sqrt{x^2} = -x$ !)*.",
          `${red("Application :")} Calculer :\n` +
            "1) $\\lim_{x \\to +\\infty} \\frac{3x^3 - x + 1}{2x^3 + 5}$ ; 2) $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 2x} - x\\right)$ ; 3) $\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 1} + 2x}{x - 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Opérations et levée d'indétermination :")}`,
          "• **En $\\pm\\infty$ :** Un polynôme a la même limite que son **monôme de plus haut degré** ; une fraction rationnelle a la même limite que le **quotient de ses monômes de plus haut degré**.\n" +
            "• **Forme $\\frac{0}{0}$ (rationnelle) :** On factorise numérateur et dénominateur par $(x - x_0)$ et on simplifie.\n" +
            "• **Forme $\\frac{0}{0}$ ou $+\\infty - \\infty$ avec radicaux :** On multiplie par l'**expression conjuguée** ($\\sqrt{A} - \\sqrt{B} \\leftrightarrow \\sqrt{A} + \\sqrt{B}$).\n" +
            "• **Piège en $-\\infty$ :** Pour $x < 0$, $\\sqrt{x^2} = |x| = -x$.",
          `${green("Exemple résolu (3) :")} $\\sqrt{x^2 + 3x} + x = \\frac{(x^2 + 3x) - x^2}{\\sqrt{x^2+3x} - x} = \\frac{3x}{|x|\\sqrt{1+\\frac{3}{x}} - x} = \\frac{3x}{-x\\sqrt{1+\\frac{3}{x}} - x} = \\frac{-3}{\\sqrt{1+\\frac{3}{x}} + 1} \\xrightarrow[x\\to -\\infty]{} -\\frac{3}{2}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Encadrer $\\frac{\\sin x}{x}$ pour $x \\to +\\infty$ à l'aide de $-1 \\le \\sin x \\le 1$",
          tissageEnseignant:
            "- Énoncer et démontrer les théorèmes de comparaison et d'encadrement (gendarmes)\n- Établir les limites trigonométriques usuelles en $0$ et les utiliser par changement de variable / identités",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Théorèmes d'ordre et limites trigonométriques :")}\n${green("- Comparaison et théorème des gendarmes :")}\n${green("- Limites trigonométriques usuelles en $0$ :")}`,
          evalEnseignant:
            "- Proposer des limites trigonométriques ($\\frac{1 - \\cos 3x}{x^2}$, $\\frac{\\sin ax}{\\sin bx}$) et d'encadrement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Sachant que $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$, calculer $\\lim_{x \\to 0} \\frac{\\tan x}{x}$ puis, en utilisant $1 - \\cos x = 2\\sin^2\\frac{x}{2}$, démontrer que $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$.\n` +
            "2) En utilisant $-1 \\le \\cos x \\le 1$, déterminer $\\lim_{x \\to +\\infty} \\frac{2x + \\cos x}{x + 1}$.",
          `${red("Application :")} Calculer :\n` +
            "1) $\\lim_{x \\to 0} \\frac{\\sin(5x)}{3x}$ ; 2) $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x \\sin x}$ ; 3) $\\lim_{x \\to \\frac{\\pi}{2}} \\frac{\\cos x}{x - \\frac{\\pi}{2}}$ (poser $h = x - \\frac{\\pi}{2}$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. Théorèmes d'ordre et limites trigonométriques :")}`,
          `${green("Théorèmes de comparaison (au voisinage de $+\\infty$, $-\\infty$ ou $x_0$) :")}\n` +
            "• **Gendarmes :** Si $u(x) \\le f(x) \\le v(x)$ et $\\lim u = \\lim v = \\ell$, alors **$\\lim f = \\ell$**.\n" +
            "• Si $f(x) \\ge u(x)$ et $\\lim u = +\\infty$, alors $\\lim f = +\\infty$ *(et symétriquement pour $-\\infty$)*. ",
          `${green("Limites trigonométriques usuelles en $0$ :")}\n` +
            "$$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1 \\qquad ; \\qquad \\lim_{x\\to 0} \\frac{\\tan x}{x} = 1 \\qquad ; \\qquad \\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer : $\\lim_{x\\to 1} \\frac{x^3 - 1}{x^2 - 1}$ ; $\\lim_{x\\to +\\infty} \\frac{\\sqrt{x^2+1}-x}{1/x}$ ; $\\lim_{x\\to 0} \\frac{\\sin 2x}{\\tan 3x}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer $\\lim_{x\\to 0} \\frac{\\sqrt{1+x} - \\sqrt{1-x}}{x}$ et $\\lim_{x\\to +\\infty} (2x - \\sqrt{4x^2 + 3x + 1})$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $f(x) = \\frac{x^2 + E(x)}{x^2 + 1}$. En utilisant $x - 1 < E(x) \\le x$, encadrer $f(x)$ pour $x \\neq 0$ et déterminer $\\lim_{x\\to +\\infty} f(x)$ et $\\lim_{x\\to -\\infty} f(x)$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-10 : Dérivabilité (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivabilité",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé $f'(x_0) = \\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}$, étudier la dérivabilité à droite/à gauche et déterminer l'équation de la tangente ou demi-tangente.\n- Déterminer la fonction dérivée des fonctions usuelles (polynômes, rationnelles, $\\sqrt{u}$, $u^n$, $\\sin u, \\cos u, \\tan u$) et composées $(g \\circ f)'$.\n- Relier le signe de $f'$ au sens de variation de $f$ et caractériser les extrema locaux.",
    programContents:
      "- Nombre dérivé en $x_0$, dérivabilité à droite/gauche, tangente et demi-tangentes (horizontale, oblique, verticale).\n- Dérivabilité sur un intervalle et dérivées usuelles ; opérations (+, ×, /, puissance, $\\sqrt{u}$, composée).\n- Applications de la dérivation : monotonie, extrema locaux, approximation affine.",
    pedagogicalGuidelines:
      "Démontrer la dérivation de $x^n$, $\\sqrt{x}$, $\\sin x$ et $\\cos x$ par retour à la définition du taux d'accroissement. Insister sur l'interprétation géométrique lorsque $\\lim_{x\\to x_0^+} \\frac{f(x)-f(x_0)}{x-x_0} = \\pm\\infty$ (demi-tangente verticale). Les théorèmes de Rolle, TAF, IAF et la dérivée de $f^{-1}$ relèvent de la 2ème Bac SM.",
    prerequisites:
      "- Limites d'une fonction et trigonométrie (1BAC SM).",
    extensions:
      "- Étude des fonctions et dérivée seconde (1BAC SM S2).\n- Dérivation avancée, Rolle/TAF et primitives (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Calculer $\\lim_{x\\to 2} \\frac{x^2 - 4}{x - 2}$",
          tissageEnseignant:
            "- Définir $f'(x_0)$, la dérivabilité à droite/gauche ($f'_d(x_0), f'_g(x_0)$) et l'approximation affine\n- Traduire géométriquement par l'équation de la tangente, le point anguleux et la demi-tangente verticale",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nombre dérivé et interprétation géométrique :")}\n${green("- Dérivabilité en $x_0$, à droite / à gauche :")}\n${green("- Tangente, point anguleux et demi-tangente verticale :")}`,
          evalEnseignant:
            "- Proposer des études de dérivabilité en $x_0$ avec valeur absolue ou racine carrée ($\\sqrt{x^2-1}$ en $1^+$)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $f(x) = x^2 - 3x$. Calculer $\\lim_{x\\to 2} \\frac{f(x) - f(2)}{x - 2}$ et en déduire l'équation de la tangente à $\\mathcal{C}_f$ au point d'abscisse $2$.\n` +
            "2) Étudier la dérivabilité de $g(x) = |x - 1|$ en $x_0 = 1$, puis celle de $h(x) = \\sqrt{x}$ à droite en $x_0 = 0$.",
          `${red("Application :")} Étudier la dérivabilité et interpréter géométriquement :\n` +
            "1) $f(x) = x\\sqrt{x - 1}$ à droite en $x_0 = 1$ ;\n" +
            "2) $g(x) = |x^2 - 4|$ en $x_0 = 2$ (à droite et à gauche).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Nombre dérivé et tangente :")}`,
          `${green("Définition :")} $f$ est **dérivable en $x_0$** ssi $\\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\ell \\in \\mathbb{R}$. Ce réel $\\ell$ est noté **$f'(x_0)$**.\n` +
            "• **Tangente :** $y = f'(x_0)(x - x_0) + f(x_0)$ ; **approximation affine :** $f(x_0 + h) \\approx f(x_0) + h f'(x_0)$.\n" +
            "• **À droite / à gauche :** $f$ dérivable en $x_0 \\iff f'_d(x_0) = f'_g(x_0) \\in \\mathbb{R}$. Si $f'_d(x_0) \\neq f'_g(x_0)$, point anguleux.\n" +
            "• Si $\\lim_{x\\to x_0^+} \\frac{f(x)-f(x_0)}{x-x_0} = +\\infty$, $\\mathcal{C}_f$ admet en $x_0$ une **demi-tangente verticale** dirigée vers le haut.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Rappeler les formules de dérivée de $x^n$, $\\frac{1}{x}$ et $\\sqrt{x}$",
          tissageEnseignant:
            "- Démontrer $(\\sin x)' = \\cos x$ et $(\\cos x)' = -\\sin x$ puis établir les formules d'opérations et de composition $(v \\circ u)' = u' \\cdot (v' \\circ u)$\n- Relier signe de $f'$, variations de $f$ et extrema locaux",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Fonctions dérivées et opérations :")}\n${red("III. Dérivée, variations et extrema :")}`,
          evalEnseignant:
            "- Proposer des calculs de $f'(x)$ (produits, quotients, $\\sqrt{u}$, $u^n$, trigonométrie) et tableaux de variations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) En utilisant $\\sin(x+h) - \\sin x = 2\\sin\\frac{h}{2}\\cos\\left(x + \\frac{h}{2}\\right)$, démontrer que $(\\sin x)' = \\cos x$.\n` +
            "2) Calculer la dérivée de $f(x) = \\frac{x^2 - 1}{x^2 + 1}$ et dresser son tableau de variations sur $\\mathbb{R}$.",
          `${red("Application :")} Calculer $f'(x)$ puis étudier les variations de :\n` +
            "1) $f(x) = (2x - 1)^3$ ; 2) $g(x) = \\sqrt{x^2 + 2x + 5}$ ; 3) $h(x) = x - 2\\sin x$ sur $[0; \\pi]$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Opérations sur les fonctions dérivées :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Fonction</th><th>Dérivée</th><th>Opérations</th><th>Formule</th></tr>' +
            "<tr><td>$x^n$ ($n \\in \\mathbb{Z}^*$)</td><td>$n x^{n-1}$</td><td>$(u \\cdot v)'$</td><td>$u'v + uv'$</td></tr>" +
            "<tr><td>$\\sqrt{x}$ ($x>0$)</td><td>$\\frac{1}{2\\sqrt{x}}$</td><td>$(u / v)'$</td><td>$\\frac{u'v - uv'}{v^2}$</td></tr>" +
            "<tr><td>$\\sin x$ / $\\cos x$</td><td>$\\cos x$ / $-\\sin x$</td><td>$(u^n)'$ / $(\\sqrt{u})'$</td><td>$n u' u^{n-1}$ / $\\frac{u'}{2\\sqrt{u}}$</td></tr>" +
            "<tr><td>$\\tan x$</td><td>$1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$</td><td>$(g \\circ u)'$</td><td>$u' \\times (g' \\circ u)$</td></tr>" +
            "</table>",
          `${red("III. Théorème des variations :")}`,
          "Soit $f$ dérivable sur un intervalle $I$ : $f' \\ge 0$ sur $I \\iff f$ croissante sur $I$ ; $f' \\le 0 \\iff f$ décroissante. Si $f'(x_0) = 0$ en **changeant de signe**, $f(x_0)$ est un **extremum local**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer $f'(x)$ pour : $f(x) = (3x^2-1)\\sqrt{x}$ ; $g(x) = \\sin(2x - \\frac{\\pi}{3})$ ; $h(x) = \\left(\\frac{x+1}{x-1}\\right)^2$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Calculer la limite suivante à l'aide du nombre dérivé : $\\lim_{x\\to \\frac{\\pi}{3}} \\frac{2\\cos x - 1}{x - \\frac{\\pi}{3}}$ et $\\lim_{x\\to 0} \\frac{\\sqrt{1+3x} - 1}{x}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Déterminer les réels $a, b$ pour que la fonction définie par $f(x) = x^2 + ax + b$ si $x \\le 1$ et $f(x) = \\frac{2}{x}$ si $x > 1$ soit dérivable en $x_0 = 1$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-11 : Étude des fonctions (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Étude des fonctions",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les branches infinies d'une courbe : asymptotes verticale, horizontale, oblique ($y = ax+b$), et directions / branches paraboliques.\n- Calculer la dérivée seconde $f''(x)$, étudier la concavité, la convexité et déterminer les points d'inflexion.\n- Conduire le plan complet d'étude d'une fonction (polynôme, rationnelle, irrationnelle, trigonométrique) et tracer avec précision sa courbe représentative $\\mathcal{C}_f$.",
    programContents:
      "- Branches infinies : asymptotes verticale, horizontale, oblique ; branches paraboliques (directions $(Ox)$, $(Oy)$, $y = ax$).\n- Dérivée seconde $f''$, concavité, convexité et points d'inflexion.\n- Plan complet d'étude et représentation graphique (y compris fonctions irrationnelles et trigonométriques).",
    pedagogicalGuidelines:
      "Structurer rigoureusement l'organigramme de recherche des branches infinies lorsque $\\lim_{x\\to \\pm\\infty} f(x) = \\pm\\infty$ (calcul de $\\frac{f(x)}{x}$, puis $f(x) - ax$). Entraîner au tracé précis en plaçant asymptotes, tangentes horizontales/obliques et points d'inflexion. Les fonctions $\\ln$ et $\\exp$ relèvent de la 2ème Bac.",
    prerequisites:
      "- Limites, dérivabilité, parité, périodicité et éléments de symétrie (1BAC SM).",
    extensions:
      "- Étude complète des fonctions avec TVI, $f^{-1}$, $\\ln$, $\\exp$ (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Calculer $\\lim_{x\\to +\\infty} [f(x) - (2x + 1)]$ pour $f(x) = 2x + 1 + \\frac{3}{x - 1}$",
          tissageEnseignant:
            "- Construire le schéma complet des branches infinies en $\\pm\\infty$ et en $x_0$\n- Montrer comment trouver $a$ et $b$ pour une asymptote oblique $y = ax + b$ et étudier la position relative $\\mathcal{C}_f / (D)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Branches infinies et asymptotes :")}\n${green("- Asymptotes verticale, horizontale et oblique :")}\n${green("- Branches paraboliques (directions $(Ox)$, $(Oy)$, $y=ax$) :")}`,
          evalEnseignant:
            "- Proposer des recherches de branches infinies sur fonctions rationnelles et irrationnelles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer les branches infinies au voisinage de $+\\infty$ pour :\n` +
            "1) $f(x) = \\frac{x^2 + 3}{x - 1}$ *(diviser pour écrire $ax + b + \\frac{c}{x-1}$)* ;\n" +
            "2) $g(x) = x + \\sqrt{x^2 + 1}$ *(en $+\\infty$ et en $-\\infty$)* ;\n" +
            "3) $h(x) = x - 2\\sqrt{x}$ *(calculer $\\frac{h(x)}{x}$ puis $h(x) - x$)*. ",
          `${red("Application :")} Déterminer toutes les asymptotes et branches infinies des courbes de :\n` +
            "1) $f(x) = \\frac{x^2 - 2x + 5}{x - 2}$ ; 2) $g(x) = \\sqrt{x^2 - 4x}$ en $+\\infty$ et $-\\infty$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Organigramme des branches infinies :")}`,
          "• Si $\\lim_{x\\to x_0^\\pm} f(x) = \\pm\\infty$ : droite **$x = x_0$ asymptote verticale**.\n" +
            "• Si $\\lim_{x\\to \\pm\\infty} f(x) = \\ell$ : droite **$y = \\ell$ asymptote horizontale**.\n" +
            "• **Si $\\lim_{x\\to \\pm\\infty} f(x) = \\pm\\infty$**, on calcule $\\lim_{x\\to \\pm\\infty} \\frac{f(x)}{x}$ :\n" +
            "  – Si $= 0$ : **branche parabolique** de direction l'axe des abscisses $(Ox)$.\n" +
            "  – Si $= \\pm\\infty$ : **branche parabolique** de direction l'axe des ordonnées $(Oy)$.\n" +
            "  – Si $= a \\in \\mathbb{R}^*$, on calcule $\\lim [f(x) - ax]$ : si $= b \\in \\mathbb{R}$, **$y = ax + b$ asymptote oblique** ; si $= \\pm\\infty$, **branche parabolique** de direction $y = ax$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Calculer $f''(x)$ pour $f(x) = x^3 - 3x^2 + 2$",
          tissageEnseignant:
            "- Définir concavité, convexité et point d'inflexion par le signe de $f''$\n- Dérouler un plan complet d'étude de fonction (domaine, parité/périodicité, limites/asymptotes, dérivées $f', f''$, tableau, tracé)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Concavité, convexité et points d'inflexion :")}\n${red("III. Plan d'étude et tracé d'une courbe :")}`,
          evalEnseignant:
            "- Conduire l'étude complète et le tracé d'une fonction rationnelle + d'une fonction trigonométrique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^3}{x^2 - 1}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe f(x) = x^3/(x^2-1) : asymptote oblique y=x et asymptotes x=±1",
              xMin: -4.5,
              xMax: 4.5,
              yMin: -6,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "x^3 / (x^2 - 1)", label: "Cf", color: "#2563eb" },
                { expr: "x", label: "y=x", color: "#dc2626", dashed: true },
              ],
            }) +
            "1) Étudier la parité, les limites aux bornes de $D_f$, et montrer que $y = x$ est asymptote oblique.\n" +
            "2) Calculer $f'(x) = \\frac{x^2(x^2-3)}{(x^2-1)^2}$, dresser le tableau de variations et étudier le signe de $f''(x)$ en $0$.",
          `${red("Application :")} Étudier et tracer sur $[0; \\pi]$ la courbe de $g(x) = \\cos(2x) - 2\\cos x$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Concavité et points d'inflexion :")}`,
          "Soit $f$ deux fois dérivable sur $I$ :\n" +
            "• $f'' \\ge 0$ sur $I \\implies \\mathcal{C}_f$ est **convexe** (orientée vers les $y$ croissants, au-dessus de ses tangentes).\n" +
            "• $f'' \\le 0$ sur $I \\implies \\mathcal{C}_f$ est **concave** (au-dessous de ses tangentes).\n" +
            "• Si $f''$ s'annule et **change de signe** en $x_0$, le point $I(x_0; f(x_0))$ est un **point d'inflexion** (la courbe traverse sa tangente).",
          `${red("III. Plan d'étude complet :")}`,
          "1) $D_f$, parité/périodicité (réduction d'étude). 2) Limites et branches infinies. 3) $f'$ et variations. 4) $f''$ et concavité. 5) Points particuliers et tracé soigné.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Étudier la concavité et trouver les points d'inflexion de $f(x) = x^4 - 6x^2 + 4x - 1$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Étude complète et tracé de $f(x) = \\frac{x^2 - 3x + 6}{x - 2}$ (centre de symétrie $(2; 1)$, asymptote oblique $y = x - 1$, extrema en $0$ et $4$).",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Étude complète et tracé de $g(x) = x + \\sqrt{|x^2 - 1|}$ (dérivabilité en $\\pm 1$, branches infinies en $+\\infty$ et $-\\infty$, variations et demi-tangentes).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-12 : Dénombrement (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le cardinal d'un ensemble fini et utiliser la formule d'inclusion-exclusion ($\\text{card}(A\\cup B)$, $\\text{card}(A\\times B)$, complémentaire) et le principe multiplicatif.\n- Modéliser et dénombrer les $p$-listes avec répétition ($n^p$), les arrangements sans répétition ($A_n^p$), les permutations ($n!$) et les combinaisons ($C_n^p$).\n- Relier $A_n^p$ aux injections, $n^p$ aux applications et $C_n^p$ aux parties à $p$ éléments.\n- Appliquer la relation de Pascal ($C_n^p + C_n^{p+1} = C_{n+1}^{p+1}$) et la formule du binôme de Newton $(a+b)^n$.",
    programContents:
      "- Ensembles finis, cardinal de $A \\cup B$, $A \\times B$, $\\mathcal{P}(E)$.\n- Principe fondamental du dénombrement (principe multiplicatif).\n- $p$-listes ($n^p$), arrangements ($A_n^p$), permutations ($n!$) et combinaisons ($C_n^p$).\n- Propriétés des $C_n^p$, triangle de Pascal et formule du binôme de Newton.",
    pedagogicalGuidelines:
      "Relier systématiquement les outils de dénombrement au chapitre « Ensembles et applications » ($n^p$ applications, $A_n^p$ injections, $C_n^p$ parties à $p$ éléments) et aux trois modèles de tirages (successifs avec remise, successifs sans remise, simultanés). Les probabilités relèvent exclusivement de la 2ème Bac.",
    prerequisites:
      "- Ensembles et applications, raisonnement par récurrence (1BAC SM S1).",
    extensions:
      "- Calcul des probabilités, probabilités conditionnelles et loi binomiale (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Combien de codes à 3 chiffres peut-on former avec $\\{1; 2; 3; 4\\}$ ?",
          tissageEnseignant:
            "- Formaliser $\\text{card}(A \\cup B)$, $\\text{card}(A \\times B)$ et le principe multiplicatif\n- Dénombrer les $p$-listes ($n^p$), arrangements ($A_n^p$) et permutations ($n!$) en lien avec les applications et injections",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Cardinal d'ensembles finis et principe multiplicatif :")}\n${red("II. $p$-listes, arrangements et permutations :")}`,
          evalEnseignant:
            "- Proposer des dénombrements de tirages successifs (avec et sans remise) et d'anagrammes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $6$ boules numérotées de $1$ à $6$. On tire successivement $3$ boules :\n` +
            "1) **Avec remise :** combien y a-t-il de tirages possibles ? *(Comparer au nombre d'applications d'un ensemble à 3 éléments vers un ensemble à 6 éléments.)*\n" +
            "2) **Sans remise :** combien y a-t-il de tirages possibles ? *(Comparer au nombre d'injections.)*",
          `${red("Application :")} 1) Combien d'entiers pairs de $3$ chiffres distincts peut-on écrire avec les chiffres $1, 2, 3, 4, 5, 6$ ?\n` +
            "2) Dans une classe de $30$ élèves, $18$ pratiquent le football, $14$ le basket-ball et $6$ les deux sports. Combien ne pratiquent aucun des deux sports ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ensembles finis et principe multiplicatif :")}`,
          "• $\\text{card}(A \\cup B) = \\text{card}(A) + \\text{card}(B) - \\text{card}(A \\cap B)$ ; $\\text{card}(\\bar{A}) = \\text{card}(E) - \\text{card}(A)$.\n" +
            "• $\\text{card}(E \\times F) = \\text{card}(E) \\times \\text{card}(F)$ ; $\\text{card}(F^E) = (\\text{card } F)^{\\text{card } E}$.",
          `${red("II. Modèles ordonnés :")}`,
          "• **Tirage successif avec remise ($p$-liste) :** ordre compte, répétition permise $\\implies n^p$.\n" +
            "• **Tirage successif sans remise (arrangement, $p \\le n$) :** ordre compte, pas de répétition :\n" +
            "$$A_n^p = n(n-1)\\dots(n-p+1) = \\frac{n!}{(n-p)!}$$\n" +
            "• **Permutation ($p = n$) :** $n! = n(n-1)\\dots \\times 2 \\times 1$ (avec $0! = 1$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre tirer 3 cartes ensemble (simultanément) et une par une ?",
          tissageEnseignant:
            "- Définir les combinaisons $C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$ (tirages simultanés / parties à $p$ éléments)\n- Démontrer la relation de Pascal et la formule du binôme de Newton par récurrence",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Combinaisons $C_n^p$ et tirages simultanés :")}\n${red("IV. Triangle de Pascal et binôme de Newton :")}`,
          evalEnseignant:
            "- Proposer des dénombrements de comités/tirages simultanés avec contraintes (« au moins un », « exactement ») et développements binomiaux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $E$ un ensemble à $n$ éléments. Combien de parties à $p$ éléments contient $E$ (en remarquant que chaque partie à $p$ éléments donne $p!$ arrangements sans remise) ?\n` +
            "2) Vérifier que $C_n^p + C_n^{p+1} = C_{n+1}^{p+1}$, puis développer $(a+b)^4$.",
          `${red("Application :")} Une urne contient $5$ boules rouges et $4$ boules blanches. On tire **simultanément** $3$ boules. Combien y a-t-il de tirages :\n` +
            "1) au total ? 2) unicolores ? 3) contenant **au moins** une boule rouge ? *(Passer par le complémentaire.)*",
        ].join("<br><br>"),
        cours: [
          `${red("III. Combinaisons ($C_n^p$ ou $\\binom{n}{p}$) :")}`,
          "• **Tirage simultané (sans ordre, sans répétition) :** $C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$ ($0 \\le p \\le n$).\n" +
            "• **Propriétés :** $C_n^0 = C_n^n = 1$ ; **symétrie :** $C_n^p = C_n^{n-p}$ ; **formule de Pascal :** $C_n^p + C_n^{p+1} = C_{n+1}^{p+1}$.",
          `${red("IV. Formule du binôme de Newton :")}`,
          "Pour tous réels $a, b$ et tout entier $n \\in \\mathbb{N}$ :\n" +
            "$$(a + b)^n = \\sum_{k=0}^n C_n^k a^{n-k} b^k$$\n" +
            "*Conséquence ($a=b=1$) :* $\\sum_{k=0}^n C_n^k = 2^n$ (nombre total de parties d'un ensemble à $n$ éléments).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{N}$ : $A_n^2 = 56$ et $C_n^2 + C_n^3 = 20$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Un sac contient $4$ boules vertes, $3$ rouges et $2$ jaunes. On tire **successivement sans remise** $3$ boules. Dénombrer les tirages : a) contenant $3$ boules de même couleur ; b) contenant exactement $2$ rouges ; c) contenant au moins $1$ verte.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** En développant $(1+x)^n$ par le binôme de Newton, calculer $\\sum_{k=0}^n C_n^k 2^k$ et $\\sum_{k=0}^n (-1)^k C_n^k$. Montrer aussi que $\\sum_{k=1}^n k C_n^k = n 2^{n-1}$.",
        ].join("<br><br>")
      ),
    ],
  },
];
