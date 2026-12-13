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

const LEVEL = EducationalLevel.LYCEE_TC;
const STREAM = "TC_SCIENCES";
const TEXTBOOK = "An-Najah / Al Moufid en Mathématiques TCS";

export const FICHES_TC_S2: FicheSeedRecord[] = [
  // =========================================================================
  // TC-S2-08 : La droite dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La droite dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Exprimer les coordonnées d'un vecteur dans un repère, calculer le déterminant $\\det(\\vec{u}, \\vec{v}) = xy' - x'y$ et caractériser la colinéarité de deux vecteurs par $\\det(\\vec{u}, \\vec{v}) = 0$.\n- Déterminer une équation cartésienne $ax + by + c = 0$ d'une droite et en lire un vecteur directeur $\\vec{u}(-b; a)$.\n- Déterminer une représentation paramétrique d'une droite $\\begin{cases} x = x_A + \\alpha t \\\\ y = y_A + \\beta t \\end{cases}$ ($t \\in \\mathbb{R}$).\n- Étudier la position relative de deux droites (parallèles, confondues, sécantes) et calculer leur point d'intersection.",
    programContents:
      "- Repère $(O; \\vec{i}; \\vec{j})$ et déterminant de deux vecteurs $\\det(\\vec{u}, \\vec{v})$.\n- Vecteur directeur et équation cartésienne d'une droite ($ax + by + c = 0$).\n- Représentation paramétrique d'une droite.\n- Positions relatives de deux droites (parallélisme, intersection).",
    pedagogicalGuidelines:
      "Faire le lien entre la colinéarité géométrique ($\\vec{v}=k\\vec{u}$), le critère analytique $\\det(\\vec{u},\\vec{v})=0$ et l'équation réduite $y=mx+p$ du collège. Respecter les limites du TC : le vecteur normal et l'équation analytique du cercle relèvent de la 1ère Bac.",
    prerequisites:
      "- Calcul vectoriel dans le plan et systèmes linéaires (TC S1).\n- Équation réduite d'une droite (3AC).",
    extensions:
      "- Produit scalaire analytique, vecteur normal et cercle (1BAC).\n- Droite et plan dans l'espace (1BAC / 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler comment vérifier si $\\vec{u}(2;-3)$ et $\\vec{v}(-4;6)$ sont colinéaires",
          tissageEnseignant:
            "- Introduire le déterminant $\\det(\\vec{u}, \\vec{v}) = xy' - x'y$ et démontrer la caractérisation $\\det(\\vec{u}, \\vec{v}) = 0$\n- Utiliser $\\det(\\overrightarrow{AM}, \\vec{u}) = 0$ pour établir l'équation cartésienne $ax + by + c = 0$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Déterminant de deux vecteurs :")}\n${red("II. Vecteur directeur et équation cartésienne d'une droite :")}`,
          evalEnseignant:
            "- Proposer des tests d'alignement par déterminant et recherches d'équations cartésiennes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O;\\vec{i};\\vec{j})$, soient $A(1; 2)$, $\\vec{u}(3; -2)$ et $M(x; y)$.\n` +
            "1) Exprimer les coordonnées du vecteur $\\overrightarrow{AM}$.\n" +
            "2) Traduire la colinéarité de $\\overrightarrow{AM}$ et $\\vec{u}$ par l'annulation du déterminant $\\det(\\overrightarrow{AM}, \\vec{u}) = 0$ pour trouver une relation entre $x$ et $y$.",
          `${red("Application :")} 1) Les points $A(1;3)$, $B(4;-1)$ et $C(-2;7)$ sont-ils alignés ?\n` +
            "2) Donner un vecteur directeur de $(D_1) : 3x - 5y + 2 = 0$, puis déterminer une équation cartésienne de la droite $(D_2)$ passant par $E(-1;4)$ et dirigée par $\\vec{v}(2; -5)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Déterminant de deux vecteurs :")}`,
          `${green("Définition :")} Soient $\\vec{u}(x; y)$ et $\\vec{v}(x'; y')$ dans une base $(\\vec{i}; \\vec{j})$. Le **déterminant** de $(\\vec{u}, \\vec{v})$ est le réel :\n` +
            "$$\\det(\\vec{u}, \\vec{v}) = \\begin{vmatrix} x & x' \\\\ y & y' \\end{vmatrix} = xy' - x'y$$\n" +
            `${green("Théorème :")} $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** si et seulement si **$\\det(\\vec{u}, \\vec{v}) = 0$**.\n` +
            "*Conséquence :* $A, B, C$ alignés $\\iff \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$.",
          `${red("II. Équation cartésienne d'une droite :")}`,
          "• Toute droite $(D)$ admet une **équation cartésienne** de la forme **$ax + by + c = 0$** avec $(a; b) \\neq (0; 0)$, et le vecteur **$\\vec{u}(-b; a)$** est un **vecteur directeur** de $(D)$.\n" +
            "• *(Cas particuliers : si $b \\neq 0$, équation réduite $y = mx + p$ de vecteur directeur $\\vec{u}(1; m)$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Exprimer $M \\in D(A; \\vec{u})$ sous la forme $\\overrightarrow{AM} = t\\vec{u}$ ($t \\in \\mathbb{R}$)",
          tissageEnseignant:
            "- Établir la représentation paramétrique d'une droite et montrer comment passer de la forme paramétrique à l'équation cartésienne (élimination de $t$) et inversement\n- Étudier la position relative de deux droites par le déterminant des vecteurs directeurs",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Représentation paramétrique d'une droite :")}\n${red("IV. Positions relatives de deux droites :")}`,
          evalEnseignant:
            "- Proposer des conversions paramétrique $\\leftrightarrow$ cartésienne et recherches d'intersections",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(D)$ la droite passant par $A(2; -1)$ et de vecteur directeur $\\vec{u}(3; 4)$.\n` +
            "1) Pour $M(x; y) \\in (D)$, traduire $\\overrightarrow{AM} = t\\vec{u}$ ($t \\in \\mathbb{R}$) en coordonnées.\n" +
            "2) En éliminant le paramètre $t$, retrouver l'équation cartésienne de $(D)$.",
          `${red("Application :")} 1) Donner une représentation paramétrique de $(AB)$ avec $A(-2; 3)$ et $B(1; 5)$.\n` +
            "2) Étudier la position relative des droites $(D) : 2x - 3y + 1 = 0$ et $(\\Delta) : \\begin{cases} x = 1 + 3t \\\\ y = 1 + 2t \\end{cases}$, puis celle avec $(\\Delta') : x + y - 4 = 0$ et trouver le point d'intersection.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Représentation paramétrique :")}`,
          `${green("Propriété :")} La droite $(D)$ passant par $A(x_A; y_A)$ et dirigée par $\\vec{u}(\\alpha; \\beta) \\neq \\vec{0}$ admet pour **représentation paramétrique** :\n` +
            "$$\\begin{cases} x = x_A + \\alpha t \\\\ y = y_A + \\beta t \\end{cases} \\quad (t \\in \\mathbb{R})$$",
          `${red("IV. Positions relatives de deux droites :")}`,
          "Soient $(D) : ax + by + c = 0$ (vecteur directeur $\\vec{u}(-b; a)$) et $(D') : a'x + b'y + c' = 0$ (vecteur directeur $\\vec{u}'(-b'; a')$) :\n" +
            "• $(D) // (D') \\iff \\det(\\vec{u}, \\vec{u}') = ab' - a'b = 0$. *(Si de plus $A \\in (D) \\implies A \\in (D')$, elles sont **confondues** ; sinon **strictement parallèles**.)*\n" +
            "• Si $ab' - a'b \\neq 0$, $(D)$ et $(D')$ sont **sécantes** en un unique point obtenu en résolvant le système $2 \\times 2$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner l'équation cartésienne et une représentation paramétrique de la droite passant par $A(3; -2)$ et parallèle à $(D) : 4x + y - 7 = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer $m$ pour que $(D_m) : (m-1)x + 2my + 3 = 0$ soit parallèle à $\\Delta : x - 4y + 1 = 0$, puis pour que $A(1; -1) \\in (D_m)$.\n" +
            "• **Exercice 3 :** Trouver l'intersection de $(D) : \\begin{cases} x = 2 - t \\\\ y = 1 + 3t \\end{cases}$ et $(D') : 2x + y - 11 = 0$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Dans un repère $(O;\\vec{i};\\vec{j})$, $A(1;1)$, $B(5;3)$, $C(3;5)$. Déterminer les équations cartésiennes de deux médianes de $ABC$, trouver leur intersection $G$ et vérifier que $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-09 : Trigonométrie 1 (Calculs) (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Trigonométrie 1 (Calculs)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Convertir les mesures d'angles entre degrés, radians et grades.\n- Représenter les abscisses curvilignes d'un point sur le cercle trigonométrique et déterminer son abscisse curviligne principale dans $]-\\pi ; \\pi]$.\n- Déterminer la mesure principale d'un angle orienté de deux demi-droites ou de deux vecteurs.\n- Calculer $\\cos x$, $\\sin x$ et $\\tan x$ des angles remarquables et appliquer les relations fondamentales ($\\cos^2 x + \\sin^2 x = 1$, $1+\\tan^2 x = \\frac{1}{\\cos^2 x}$) ainsi que les formules des angles associés.",
    programContents:
      "- Cercle trigonométrique orienté ; unités (degré, radian, grade).\n- Abscisses curvilignes d'un point et abscisse curviligne principale dans $]-\\pi; \\pi]$.\n- Angles orientés de deux demi-droites / vecteurs et relation de Chasles.\n- Cosinus, sinus, tangente d'un réel ; tableau des valeurs remarquables et angles associés.",
    pedagogicalGuidelines:
      "Insister sur la recherche rigoureuse de l'abscisse curviligne principale dans $]-\\pi; \\pi]$ et l'utilisation systématique du cercle trigonométrique pour retrouver sans erreur les angles associés ($-x$, $\\pi - x$, $\\pi + x$, $\\frac{\\pi}{2} \\pm x$). Les formules d'addition $\\cos(a+b)$ et de duplication relèvent de la 1ère Bac.",
    prerequisites:
      "- Trigonométrie dans le triangle rectangle (3AC).\n- Ensembles de nombres et fractions avec $\\pi$.",
    extensions:
      "- Trigonométrie 2 : équations et inéquations (TC S2).\n- Formules de transformation trigonométriques (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler la circonférence d'un cercle de rayon $1$ et convertir $180^\\circ$ en radians",
          tissageEnseignant:
            "- Introduire le cercle trigonométrique orienté (sens direct antihoraire), le radian et le grade ($\\frac{d}{180} = \\frac{r}{\\pi} = \\frac{g}{200}$)\n- Enseigner la méthode pour déterminer l'abscisse curviligne principale dans $]-\\pi; \\pi]$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Cercle trigonométrique, radian et abscisse curviligne :")}\n${green("- Conversion degrés / radians / grades :")}\n${green("- Abscisse curviligne principale dans $]-\\pi ; \\pi]$ :")}`,
          evalEnseignant:
            "- Proposer des conversions et des recherches d'abscisses curvilignes principales de $\\frac{25\\pi}{4}$, $-\\frac{37\\pi}{6}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur un cercle trigonométrique $(C)$ de centre $O$ muni du repère $(O; \\vec{i}; \\vec{j})$ :` +
            ggbBlock({
              type: "geometry",
              caption: "Cercle trigonométrique et points remarquables π/6, π/4, π/3, π/2",
              xRange: [-1.5, 1.5],
              yRange: [-1.5, 1.5],
              axes: true,
              ggbCommands: [
                "O=(0,0)",
                "c = Circle(O, 1)",
                "I=(1,0)",
                "J=(0,1)",
                "A=(0.866, 0.5)",
                "B=(0.707, 0.707)",
                "C=(0.5, 0.866)",
                "Segment(O,A)",
                "Segment(O,B)",
                "Segment(O,C)",
              ],
            }) +
            "1) Convertir en radians : $30^\\circ$, $45^\\circ$, $60^\\circ$, $90^\\circ$, $120^\\circ$.\n" +
            "2) Trouver l'entier relatif $k$ tel que $\\frac{23\\pi}{6} + 2k\\pi \\in ]-\\pi; \\pi]$ et placer le point sur $(C)$.",
          `${red("Application :")} 1) Convertir : $135^\\circ$ en rad ; $\\frac{5\\pi}{12}$ en degrés ; $100\\text{ gr}$ en degrés et rad.\n` +
            "2) Déterminer l'abscisse curviligne principale et placer sur le cercle : $M_1\\left(\\frac{17\\pi}{3}\\right)$, $M_2\\left(-\\frac{29\\pi}{4}\\right)$, $M_3\\left(\\frac{2025\\pi}{6}\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Cercle trigonométrique, unités et abscisses curvilignes :")}`,
          `${green("Proportionnalité des unités :")} Si $d$ (degrés), $r$ (radians) et $g$ (grades) mesurent un même angle géométrique :\n` +
            "$$\\frac{d}{180} = \\frac{r}{\\pi} = \\frac{g}{200}$$",
          `${green("Abscisses curvilignes :")} Si $x$ est une abscisse curviligne de $M$ sur $(C)$, toutes les autres sont de la forme $x + 2k\\pi$ ($k \\in \\mathbb{Z}$). L'unique abscisse $\\alpha \\in ]-\\pi ; \\pi]$ est l'**abscisse curviligne principale** de $M$.\n` +
            `${green("Exemple :")} $\\frac{17\\pi}{3} = \\frac{18\\pi - \\pi}{3} = 6\\pi - \\frac{\\pi}{3} = -\\frac{\\pi}{3} + 3(2\\pi)$. L'abscisse principale est **$-\\frac{\\pi}{3}$**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Donner $\\cos\\frac{\\pi}{6}$, $\\sin\\frac{\\pi}{4}$ et $\\tan\\frac{\\pi}{3}$",
          tissageEnseignant:
            "- Définir $\\cos x, \\sin x, \\tan x$ via les coordonnées de $M(x)$ sur le cercle trigonométrique\n- Établir les relations fondamentales et les symétries pour les angles associés ($-x$, $\\pi\\pm x$, $\\frac{\\pi}{2}\\pm x$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Rapports trigonométriques et relations fondamentales :")}\n${red("III. Angles associés (Tableau complet et lecture sur le cercle) :")}`,
          evalEnseignant:
            "- Proposer des simplifications d'expressions trigonométriques avec angles associés et calculs connaissant $\\cos x$ ou $\\sin x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $M(x)$ sur le cercle trigonométrique de coordonnées $(\\cos x ; \\sin x)$.\n` +
            "1) Par symétrie sur le cercle, exprimer $\\cos(-x), \\sin(-x)$, puis $\\cos(\\pi - x), \\sin(\\pi - x)$, puis $\\cos(\\pi + x), \\sin(\\pi + x)$.\n" +
            "2) En déduire les valeurs exactes de $\\cos\\frac{5\\pi}{6}$, $\\sin\\frac{7\\pi}{4}$ et $\\cos\\left(\\frac{\\pi}{2} + x\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Rapports trigonométriques et formules de base :")}`,
          "Pour tout réel $x$ : $-1 \\le \\cos x \\le 1$, $-1 \\le \\sin x \\le 1$, et **$\\cos^2 x + \\sin^2 x = 1$**.\n" +
            "Pour $x \\neq \\frac{\\pi}{2} + k\\pi$ : $\\tan x = \\frac{\\sin x}{\\cos x}$ et **$1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$**.",
          `${red("III. Angles associés :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Angle</th><th>$-x$</th><th>$\\pi - x$</th><th>$\\pi + x$</th><th>$\\frac{\\pi}{2} - x$</th><th>$\\frac{\\pi}{2} + x$</th></tr>' +
            "<tr><td>$\\cos$</td><td>$\\cos x$</td><td>$-\\cos x$</td><td>$-\\cos x$</td><td>$\\sin x$</td><td>$-\\sin x$</td></tr>" +
            "<tr><td>$\\sin$</td><td>$-\\sin x$</td><td>$\\sin x$</td><td>$-\\sin x$</td><td>$\\cos x$</td><td>$\\cos x$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Sachant que $\\sin x = -\\frac{3}{5}$ et $x \\in \\left]\\pi ; \\frac{3\\pi}{2}\\right[$, calculer $\\cos x$ et $\\tan x$.\n` +
              "2) Simplifier : $A(x) = \\cos(\\pi + x) + \\sin\\left(\\frac{\\pi}{2} - x\\right) - \\cos(\\pi - x) + \\sin(-x)$.\n" +
              "3) Calculer $S = \\cos^2\\frac{\\pi}{8} + \\cos^2\\frac{3\\pi}{8} + \\cos^2\\frac{5\\pi}{8} + \\cos^2\\frac{7\\pi}{8}$.",
          ].join("<br><br>"),
          cours: [
            '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
              '<tr style="background:#dbeafe;"><th>$x$</th><th>$0$</th><th>$\\frac{\\pi}{6}$</th><th>$\\frac{\\pi}{4}$</th><th>$\\frac{\\pi}{3}$</th><th>$\\frac{\\pi}{2}$</th><th>$\\pi$</th></tr>' +
              "<tr><td>$\\cos x$</td><td>$1$</td><td>$\\frac{\\sqrt{3}}{2}$</td><td>$\\frac{\\sqrt{2}}{2}$</td><td>$\\frac{1}{2}$</td><td>$0$</td><td>$-1$</td></tr>" +
              "<tr><td>$\\sin x$</td><td>$0$</td><td>$\\frac{1}{2}$</td><td>$\\frac{\\sqrt{2}}{2}$</td><td>$\\frac{\\sqrt{3}}{2}$</td><td>$1$</td><td>$0$</td></tr>" +
              "<tr><td>$\\tan x$</td><td>$0$</td><td>$\\frac{\\sqrt{3}}{3}$</td><td>$1$</td><td>$\\sqrt{3}$</td><td>$-$</td><td>$0$</td></tr>" +
              "</table>",
            `${green("Exemple résolu (3) :")} Comme $\\frac{3\\pi}{8} = \\frac{\\pi}{2} - \\frac{\\pi}{8}$, $\\cos\\frac{3\\pi}{8} = \\sin\\frac{\\pi}{8}$, et de même $\\frac{7\\pi}{8} = \\pi - \\frac{\\pi}{8}$, d'où $S = 2(\\cos^2\\frac{\\pi}{8} + \\sin^2\\frac{\\pi}{8}) = 2$.`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Trouver l'abscisse principale de $\\frac{31\\pi}{6}$, $-\\frac{19\\pi}{3}$ et $\\frac{47\\pi}{4}$, puis calculer leur cosinus, sinus et tangente.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Montrer que pour tout $x \\neq \\frac{\\pi}{2}+k\\pi$ : $(\\cos x + \\sin x)^2 + (\\cos x - \\sin x)^2 = 2$ et $\\frac{1}{1+\\tan^2 x} + \\sin^2 x = 1$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Sur un cercle trigonométrique, placer $A\\left(\\frac{2\\pi}{3}\\right)$, $B\\left(\\frac{5\\pi}{6}\\right)$ et $C\\left(-\\frac{\\pi}{3}\\right)$. Déterminer les mesures principales des angles orientés $(\\overrightarrow{OA}, \\overrightarrow{OB})$ et $(\\overrightarrow{OB}, \\overrightarrow{OC})$ via la relation de Chasles.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-10 : Trigonométrie 2 (Équations) (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Trigonométrie 2 (Équations)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre dans $\\mathbb{R}$ et sur un intervalle donné ($[0; 2\\pi]$, $[-\\pi; \\pi]$) les équations fondamentales : $\\cos x = \\cos \\alpha$, $\\sin x = \\sin \\alpha$ et $\\tan x = \\tan \\alpha$.\n- Résoudre des équations trigonométriques du 2nd degré par changement de variable (ex : $2\\cos^2 x - 3\\cos x + 1 = 0$) ou factorisation.\n- Résoudre graphiquement sur le cercle trigonométrique des inéquations du type $\\cos x \\ge a$, $\\sin x < b$ ou $\\tan x \\le c$.",
    programContents:
      "- Résolution de $\\cos x = a$ et $\\cos x = \\cos \\alpha$ dans $\\mathbb{R}$ et sur un intervalle.\n- Résolution de $\\sin x = a$ et $\\sin x = \\sin \\alpha$.\n- Résolution de $\\tan x = a$ et $\\tan x = \\tan \\alpha$.\n- Résolution d'inéquations trigonométriques sur $[-\\pi; \\pi]$ ou $[0; 2\\pi]$.",
    pedagogicalGuidelines:
      "Accompagner systématiquement toute résolution d'équation ou d'inéquation trigonométrique d'un tracé explicatif sur le cercle trigonométrique. Respecter les limites du TC : les équations linéaires $a\\cos x + b\\sin x = c$ par transformation en $\\cos(x - \\varphi)$ relèvent de la 1ère Bac.",
    prerequisites:
      "- Trigonométrie 1 (TC S2) et équations du 2nd degré (TC S1).",
    extensions:
      "- Équations $a\\cos x + b\\sin x = c$ et inéquations composées (1BAC).\n- Fonctions trigonométriques et dérivées (1BAC / 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Trouver tous les points du cercle ayant pour abscisse $\\frac{1}{2}$, puis ceux d'ordonnée $\\frac{\\sqrt{2}}{2}$",
          tissageEnseignant:
            "- Établir les trois théorèmes de résolution dans $\\mathbb{R}$ ($\\cos x = \\cos\\alpha$, $\\sin x = \\sin\\alpha$, $\\tan x = \\tan\\alpha$)\n- Expliquer la méthode d'encadrement de $k \\in \\mathbb{Z}$ pour extraire les solutions sur un intervalle borné",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations trigonométriques fondamentales :")}\n${green("- $\\cos x = a$, $\\sin x = a$, $\\tan x = a$ :")}\n${green("- Extraction des solutions sur $[0; 2\\pi]$ ou $[-\\pi; \\pi]$ :")}`,
          evalEnseignant:
            "- Proposer des résolutions d'équations de la forme $\\cos(2x - \\frac{\\pi}{3}) = \\frac{1}{2}$ dans $\\mathbb{R}$ et sur $[0; 2\\pi]$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, résoudre visuellement dans $[-\\pi; \\pi]$ puis dans $\\mathbb{R}$ :\n` +
            "1) $\\cos x = \\frac{\\sqrt{3}}{2}$ ; 2) $\\sin x = \\frac{1}{2}$ ; 3) $\\tan x = 1$.",
          `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ puis dans $[0; 2\\pi]$ : $\\cos\\left(2x - \\frac{\\pi}{4}\\right) = \\frac{1}{2}$.\n` +
            "2) Résoudre dans $[-\\pi; \\pi]$ : $2\\sin^2 x + \\sin x - 1 = 0$ (poser $X = \\sin x$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équations trigonométriques fondamentales :")}`,
          `${green("1) Équation $\\cos x = \\cos \\alpha$ :")} $\\cos x = \\cos \\alpha \\iff x = \\alpha + 2k\\pi$ ou $x = -\\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$).\n` +
            "*(Si $\\cos x = a$ avec $|a| > 1$, alors $S = \\emptyset$.)*",
          `${green("2) Équation $\\sin x = \\sin \\alpha$ :")} $\\sin x = \\sin \\alpha \\iff x = \\alpha + 2k\\pi$ ou $x = \\pi - \\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$).`,
          `${green("3) Équation $\\tan x = \\tan \\alpha$ ($x, \\alpha \\neq \\frac{\\pi}{2} + k\\pi$) :")} $\\tan x = \\tan \\alpha \\iff x = \\alpha + k\\pi$ ($k \\in \\mathbb{Z}$).`,
          `${green("Exemple résolu :")} $\\cos(2x) = -\\frac{1}{2} = \\cos\\frac{2\\pi}{3} \\iff 2x = \\pm\\frac{2\\pi}{3} + 2k\\pi \\iff x = \\pm\\frac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Repérer sur le cercle trigonométrique l'arc où $\\cos x \\ge \\frac{1}{2}$",
          tissageEnseignant:
            "- Enseigner la méthode graphique sur le cercle trigonométrique pour résoudre $\\cos x \\le a$, $\\sin x > a$ et les inéquations produits\n- Veiller à respecter l'intervalle imposé ($[-\\pi; \\pi]$ ou $[0; 2\\pi]$) lors de la lecture des arcs solutions",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Inéquations trigonométriques sur un intervalle :")}\n${green("- Méthode graphique sur le cercle :")}\n${green("- Inéquations produits (tableau de signe sur l'intervalle) :")}`,
          evalEnseignant:
            "- Proposer des inéquations sur $[-\\pi; \\pi]$ et $[0; 2\\pi]$, puis des inéquations du type $(2\\cos x - 1)(\\sin x) \\ge 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On veut résoudre sur $[-\\pi; \\pi]$ l'inéquation $\\sin x \\ge \\frac{1}{2}$ puis $\\cos x < \\frac{\\sqrt{2}}{2}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Lecture des arcs solutions sur le cercle trigonométrique",
              xRange: [-1.45, 1.45],
              yRange: [-1.45, 1.45],
              axes: true,
              ggbCommands: [
                "O=(0,0)",
                "c = Circle(O, 1)",
                "A=(0.866, 0.5)",
                "B=(-0.866, 0.5)",
                "Line(A,B)",
                "Segment(O,A)",
                "Segment(O,B)",
              ],
            }) +
            "1) Hachurer sur la droite horizontale $y = \\frac{1}{2}$ la zone $y \\ge \\frac{1}{2}$ puis lire l'arc correspondant dans $[-\\pi; \\pi]$.\n" +
            "2) Lire l'arc solution sur $[0; 2\\pi]$ pour $\\cos x < \\frac{\\sqrt{2}}{2}$.",
          `${red("Application :")} Résoudre :\n` +
            "1) Sur $[-\\pi; \\pi]$ : $\\cos x \\le \\frac{1}{2}$ ; $\\sin x > -\\frac{\\sqrt{3}}{2}$.\n" +
            "2) Sur $[0; 2\\pi]$ : $(2\\cos x - \\sqrt{3})(2\\sin x + 1) \\ge 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Inéquations trigonométriques :")}`,
          `${green("Méthode graphique en 4 étapes :")}\n` +
            "1) Tracer le cercle trigonométrique et repérer la droite verticale $x = a$ (pour $\\cos$) ou horizontale $y = a$ (pour $\\sin$).\n" +
            "2) Surligner l'arc du cercle correspondant à l'inégalité demandée.\n" +
            "3) Lire les bornes dans le sens trigonométrique **en respectant strictement l'intervalle imposé** ($[-\\pi; \\pi]$ ou $[0; 2\\pi]$).\n" +
            "4) Inclure ($[$) ou exclure ($]$) les bornes selon que l'inégalité est large ou stricte.",
          `${green("Exemples résolus :")}\n` +
            "• Sur $[-\\pi; \\pi]$ : $\\sin x \\ge \\frac{1}{2} \\implies S = \\left[\\frac{\\pi}{6} ; \\frac{5\\pi}{6}\\right]$.\n" +
            "• Sur $[0; 2\\pi]$ : $\\cos x < \\frac{\\sqrt{2}}{2} \\implies S = \\left]\\frac{\\pi}{4} ; \\frac{7\\pi}{4}\\right[$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $[-\\pi; \\pi]$ : $\\cos x = -\\frac{\\sqrt{2}}{2}$ ; $\\sin(3x) = 0$ ; $\\tan x = \\sqrt{3}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre dans $[0; 2\\pi]$ : $2\\cos^2 x - \\cos x - 1 = 0$ et $2\\sin^2 x - 3\\sin x + 1 > 0$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un repère, on considère la fonction $f(x) = 2\\cos^2 x + \\sin x - 2$. Factoriser $f(x)$ en fonction de $\\sin x$ (utiliser $\\cos^2 x = 1 - \\sin^2 x$), résoudre $f(x) = 0$ puis $f(x) \\ge 0$ sur $[-\\pi; \\pi]$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-11 : Généralités sur les fonctions (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Généralités sur les fonctions",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer l'ensemble de définition $D_f$ et tester l'égalité de deux fonctions.\n- Étudier la parité d'une fonction et exploiter la symétrie de sa courbe.\n- Étudier les variations d'une fonction à l'aide du taux de variation $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$, dresser le tableau de variations et déterminer les extrema (majoration/minoration).\n- Étudier et représenter graphiquement les fonctions de référence : polynôme du 2nd degré $ax^2+bx+c$ (parabole), fonction homographique $\\frac{ax+b}{cx+d}$ (hyperbole), $\\sqrt{x+a}$, $\\sin x$ et $\\cos x$.\n- Résoudre graphiquement des équations $f(x)=g(x)$ et inéquations $f(x) \\le g(x)$.",
    programContents:
      "- Domaine de définition et égalité de deux fonctions.\n- Parité et interprétation géométrique.\n- Sens de variation, taux de variation et extrema (maximum/minimum).\n- Fonctions de référence : $ax^2+bx+c$, $\\frac{ax+b}{cx+d}$, $\\sqrt{x+a}$, $\\sin x$, $\\cos x$.",
    pedagogicalGuidelines:
      "STRICTEMENT INTERDIT en Tronc Commun : ne jamais utiliser les limites ni la dérivation pour trouver les variations ! Toutes les variations doivent être démontrées exclusivement à l'aide du signe du taux de variation $T = \\frac{f(x_1) - f(x_2)}{x_1 - x_2}$ ou de la forme canonique.",
    prerequisites:
      "- Ordre dans $\\mathbb{R}$, polynômes et équations du 2nd degré (TC S1).\n- Trigonométrie (TC S2).",
    extensions:
      "- Généralités approfondies, limites et dérivation (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Résoudre $x^2 - 4 \\neq 0$ et $2x - 6 \\ge 0$",
          tissageEnseignant:
            "- Déterminer $D_f$ dans tous les cas classiques (quotient, radical, les deux combinés) et définir l'égalité de deux fonctions\n- Étudier la parité et la symétrie des courbes",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Domaine de définition, égalité et parité :")}\n${green("- Détermination de $D_f$ :")}\n${green("- Fonctions paires et impaires :")}`,
          evalEnseignant:
            "- Proposer des recherches de $D_f$, tests d'égalité et études de parité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Comparer $f(x) = x + 1$ et $g(x) = \\frac{x^2 - 1}{x - 1}$. Sont-elles égales ?\n` +
            "2) Étudier la parité de $u(x) = \\frac{x^3}{x^2 - 4}$ et $v(x) = |x| - 3$.",
          `${red("Application :")} Déterminer $D_f$ puis la parité éventuelle de :\n` +
            "$f_1(x) = \\frac{2x}{x^2 - 9}$ ; $f_2(x) = \\sqrt{x^2 - 4}$ ; $f_3(x) = \\frac{\\sqrt{x + 2}}{x - 1}$ ; $f_4(x) = x|x|$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Domaine de définition, égalité et parité :")}`,
          "• **Égalité :** $f = g \\iff D_f = D_g$ **et** $\\forall x \\in D_f, f(x) = g(x)$.\n" +
            "• **Parité ($D_f$ symétrique par rapport à $0$) :**\n" +
            "  – $f$ **paire** ($f(-x) = f(x)$) $\\iff (C_f)$ symétrique par rapport à l'axe $(Oy)$.\n" +
            "  – $f$ **impaire** ($f(-x) = -f(x)$) $\\iff (C_f)$ symétrique par rapport à l'origine $O$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Factoriser $f(x_1) - f(x_2)$ pour $f(x) = x^2 - 4x$",
          tissageEnseignant:
            "- Introduire le taux de variation $T = \\frac{f(x_1) - f(x_2)}{x_1 - x_2}$ ($x_1 \\neq x_2$) et le relier au sens de variation\n- Définir les extrema sur un intervalle et les relier à la parité ($f$ paire renverse le sens de variation sur $-I$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Variations d'une fonction et extrema :")}\n${green("- Taux de variation $T(x_1; x_2)$ :")}\n${green("- Extrema (minimum et maximum) et variations d'une fonction paire/impaire :")}`,
          evalEnseignant:
            "- Proposer des calculs de taux de variation pour $x^2 - 4x + 5$ et $\\frac{2x+1}{x-1}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^2 - 4x + 5$ définie sur $\\mathbb{R}$.\n` +
            "1) Montrer que pour $x_1 \\neq x_2$ : $T = \\frac{f(x_1) - f(x_2)}{x_1 - x_2} = x_1 + x_2 - 4$.\n" +
            "2) Étudier le signe de $T$ sur $[2; +\\infty[$ puis sur $]-\\infty; 2]$. Dresser le tableau de variations et en déduire le minimum de $f$ sur $\\mathbb{R}$.",
          `${red("Application :")} Calculer $T(x_1; x_2)$ pour $g(x) = \\frac{2x + 3}{x - 1}$ ($D_g = \\mathbb{R}\\setminus\\{1\\}$), étudier ses variations sur $]-\\infty; 1[$ et $]1; +\\infty[$ et dresser son tableau.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Taux de variation et extrema :")}`,
          `${green("Théorème (Taux de variation) :")} Soit $T = \\frac{f(x_1) - f(x_2)}{x_1 - x_2}$ ($x_1, x_2 \\in I, x_1 \\neq x_2$) :\n` +
            "• Si $T \\ge 0$ (resp. $T > 0$) sur $I$, alors $f$ est **croissante** (resp. strictement croissante) sur $I$.\n" +
            "• Si $T \\le 0$ (resp. $T < 0$) sur $I$, alors $f$ est **décroissante** (resp. strictement décroissante) sur $I$.",
          `${green("Extrema :")} $M$ est un **maximum** de $f$ sur $I$ si $\\forall x \\in I, f(x) \\le M$ et $\\exists a \\in I, f(a) = M$ (de même $m \\le f(x)$ pour un **minimum**).\n` +
            "• Si $f$ est **paire**, elle change de sens de variation entre $I$ et $-I$ ; si elle est **impaire**, elle conserve le même sens.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Mettre $2x^2 - 8x + 5$ sous forme canonique",
          tissageEnseignant:
            "- Étudier en détail les fonctions de référence : $ax^2+bx+c$ (sommet $\\Omega(-\\frac{b}{2a}; f(-\\frac{b}{2a}))$), $\\frac{ax+b}{cx+d}$ (centre et asymptotes), $\\sqrt{x+a}$, $\\sin x$ et $\\cos x$\n- Résoudre graphiquement $f(x) = g(x)$ et $f(x) \\ge g(x)$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Fonctions de référence :")}\n${green("- Trinôme $ax^2+bx+c$ (parabole) :")}\n${green("- Fonction homographique $\\frac{ax+b}{cx+d}$ (hyperbole) :")}\n${green("- $\\sqrt{x+a}$, $\\sin x$ et $\\cos x$ :")}`,
          evalEnseignant:
            "- Proposer des tracés complets avec éléments caractéristiques (sommet/centre, asymptotes, tableau de valeurs) et résolutions graphiques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $f(x) = x^2 - 4x + 3$ et $g(x) = \\frac{2x + 1}{x - 1}$.` +
            ggbBlock({
              type: "plot",
              caption: "Parabole f(x)=x^2-4x+3 et hyperbole g(x)=(2x+1)/(x-1)",
              xMin: -3,
              xMax: 6,
              yMin: -4,
              yMax: 7,
              grid: true,
              functions: [
                { expr: "x^2 - 4*x + 3", label: "f(x)", color: "#2563eb" },
                { expr: "(2*x + 1)/(x - 1)", label: "g(x)", color: "#dc2626" },
              ],
            }) +
            "1) Écrire $f(x)$ sous forme canonique $(x-2)^2 - 1$ et déterminer le sommet et l'axe de symétrie de la parabole.\n" +
            "2) Vérifier que $g(x) = 2 + \\frac{3}{x - 1}$ et préciser le centre de symétrie $\\Omega(1; 2)$ et les deux asymptotes de l'hyperbole.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonctions de référence :")}`,
          "• **$f(x) = ax^2 + bx + c = a(x - \\alpha)^2 + \\beta$ ($a \\neq 0$) :** La courbe est une **parabole** de sommet $\\Omega\\left(-\\frac{b}{2a} ; f\\left(-\\frac{b}{2a}\\right)\\right)$ et d'axe de symétrie $x = \\alpha$.\n" +
            "• **$g(x) = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad-bc \\neq 0$) :** En l'écrivant $\\frac{a}{c} + \\frac{k}{cx+d}$, la courbe est une **hyperbole** de centre $\\Omega\\left(-\\frac{d}{c} ; \\frac{a}{c}\\right)$ et d'asymptotes $x = -\\frac{d}{c}$ et $y = \\frac{a}{c}$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Étudier et tracer $h(x) = -x^2 + 2x + 3$ puis résoudre graphiquement $h(x) \\ge 0$.\n` +
              "2) Étudier les variations et tracer $u(x) = \\sqrt{x + 2}$ sur $[-2; +\\infty[$, ainsi que $\\cos x$ et $\\sin x$ sur $[-\\pi; \\pi]$.",
          ].join("<br><br>"),
          cours: [
            "• **$u(x) = \\sqrt{x + a}$ :** Définie et croissante sur $[-a; +\\infty[$.\n" +
              "• **$\\cos x$ et $\\sin x$ :** Périodiques de période $2\\pi$ ($f(x+2\\pi)=f(x)$) ; $\\cos$ est **paire**, $\\sin$ est **impaire**, toutes deux comprises entre $-1$ et $1$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner $D_f$, étudier la parité et le sens de variation sur $[0; +\\infty[$ de $f(x) = \\frac{x}{x^2 + 1}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\frac{3x - 1}{x - 2}$. Mettre $f$ sous la forme $A + \\frac{B}{x - 2}$, étudier ses variations par le taux de variation, dresser son tableau de variations et tracer $(C_f)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un même repère, tracer $(C_f): y = x^2 - 2x$ et $(C_g): y = \\frac{3}{x}$. Déterminer graphiquement les solutions de $x^2 - 2x = \\frac{3}{x}$ puis $x^2 - 2x \\ge \\frac{3}{x}$, et vérifier algébriquement $x^3 - 2x^2 - 3 = (x - 3)(x^2 + x + 1)$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-12 : Transformations du plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Transformations du plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et construire l'image d'un point ou d'une figure par symétrie axiale $S_{(D)}$, symétrie centrale $S_O$, translation $t_{\\vec{u}}$ et homothétie $h(\\Omega; k)$.\n- Utiliser la propriété caractéristique fondamentale : $\\overrightarrow{M'N'} = \\overrightarrow{MN}$ (translation), $\\overrightarrow{M'N'} = -\\overrightarrow{MN}$ (symétrie centrale) et $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$ (homothétie).\n- Utiliser la conservation du coefficient de colinéarité, des rapports de longueurs ($M'N' = |k|\\cdot MN$), des mesures d'angles et des aires ($k^2$).\n- Déterminer les images de droites, demi-droites, segments et cercles par chacune de ces transformations.",
    programContents:
      "- Symétrie axiale $S_{(D)}$ et symétrie centrale $S_O$ (propriétés et points invariants).\n- Translation $t_{\\vec{u}}$ et propriété caractéristique $\\overrightarrow{M'N'} = \\overrightarrow{MN}$.\n- Homothétie $h(\\Omega; k)$ : définition $\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$ et propriété caractéristique $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$.\n- Conservation de l'alignement, du parallélisme, du milieu, des angles et rapport des longueurs/aires.",
    pedagogicalGuidelines:
      "Mettre l'accent sur l'usage vectoriel unifié des transformations (en particulier la caractérisation $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$ pour l'homothétie et $\\overrightarrow{M'N'} = \\overrightarrow{MN}$ pour la translation). La rotation approfondie (1BAC) et les similitudes complexes (2BAC SM) relèvent des classes supérieures.",
    prerequisites:
      "- Calcul vectoriel et colinéarité (TC S1).\n- Symétries et translation (Collège).",
    extensions:
      "- La rotation dans le plan (1BAC).\n- Similitudes dans le plan complexe (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Construire $M'$ tel que $\\overrightarrow{\\Omega M'} = -2\\overrightarrow{\\Omega M}$",
          tissageEnseignant:
            "- Unifier les définitions vectorielles de $S_O$, $t_{\\vec{u}}$, $S_{(D)}$ et introduire l'homothétie $h(\\Omega; k)$\n- Démontrer la propriété caractéristique $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Symétries et translation (synthèse vectorielle) :")}\n${red("II. L'homothétie $h(\\Omega; k)$ :")}`,
          evalEnseignant:
            "- Proposer des démonstrations vectorielles mobilisant $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $h$ l'homothétie de centre $\\Omega$ et de rapport $k \\in \\mathbb{R}^*$. On pose $M' = h(M)$ et $N' = h(N)$.\n` +
            "1) Écrire les définitions $\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$ et $\\overrightarrow{\\Omega N'} = k\\overrightarrow{\\Omega N}$.\n" +
            "2) En utilisant $\\overrightarrow{M'N'} = \\overrightarrow{\\Omega N'} - \\overrightarrow{\\Omega M'}$, démontrer que $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$." +
            ggbBlock({
              type: "geometry",
              caption: "Homothétie de centre Ω et rapport k = 2 : M'N' = 2 MN",
              xRange: [-1, 7],
              yRange: [-1, 5],
              ggbCommands: [
                "O=(0.5, 0.5)",
                "A=(2.2, 1.4)",
                "B=(2.8, 0.6)",
                "C=(1.8, 2.3)",
                "Ap=Dilate(A, 2, O)",
                "Bp=Dilate(B, 2, O)",
                "Cp=Dilate(C, 2, O)",
                "p1 = Polygon(A,B,C)",
                "p2 = Polygon(Ap,Bp,Cp)",
                "Ray(O,Ap)",
                "Ray(O,Bp)",
                "Ray(O,Cp)",
                "SetColor(p2,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Soit $ABC$ un triangle et $G$ son centre de gravité. Montrer que l'homothétie de centre $G$ et de rapport $k = -\\frac{1}{2}$ transforme les sommets $A, B, C$ en les milieux respectifs $A', B', C'$ des côtés opposés.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Symétries et translation :")}`,
          "• **Symétrie centrale $S_O$ :** $M' = S_O(M) \\iff \\overrightarrow{OM'} = -\\overrightarrow{OM}$ (propriété : $\\overrightarrow{M'N'} = -\\overrightarrow{MN}$).\n" +
            "• **Translation $t_{\\vec{u}}$ :** $M' = t_{\\vec{u}}(M) \\iff \\overrightarrow{MM'} = \\vec{u}$ (propriété : $\\overrightarrow{M'N'} = \\overrightarrow{MN}$).\n" +
            "• **Symétrie axiale $S_{(D)}$ :** $(D)$ est la médiatrice de $[MM']$ (isométrie conservant distances et angles non orientés).",
          `${red("II. L'homothétie :")}`,
          `${green("Définition :")} Soient $\\Omega$ un point et $k \\in \\mathbb{R}^*$. L'**homothétie $h(\\Omega; k)$** associe à tout $M$ le point $M'$ tel que **$\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$**.\n` +
            `${green("Propriété caractéristique :")} $f$ est une homothétie de rapport $k \\neq 1$ (ou translation si $k=1$) ssi pour tous $M, N$ : **$\\overrightarrow{M'N'} = k\\overrightarrow{MN}$**.\n` +
            "*(En particulier, si $k = -1$, $h(\\Omega; -1) = S_\\Omega$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Si $h(\\Omega; -3)$ transforme $A$ en $A'$ et $B$ en $B'$ avec $AB=4\\text{ cm}$, calculer $A'B'$",
          tissageEnseignant:
            "- Synthétiser les propriétés de conservation (colinéarité, milieu, alignement, parallélisme, angles) et la transformation des longueurs/aires\n- Déterminer les images de droites, segments, cercles et angles",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Propriétés de conservation et images des figures :")}\n${green("- Images d'une droite, d'un cercle et d'un triangle :")}\n${green("- Utilisation dans des problèmes d'alignement et de concours :")}`,
          evalEnseignant:
            "- Proposer des exercices de recherche de lieux géométriques par homothétie ou translation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $\\mathcal{C}(I; r)$ un cercle et $h(\\Omega; k)$ une homothétie. Pour $M \\in \\mathcal{C}$, on note $I'=h(I)$ et $M'=h(M)$.\n` +
            "Exprimer la distance $I'M'$ en fonction de $k$ et $r$, puis en déduire l'image de $\\mathcal{C}$ par $h$.",
          `${red("Application :")} Soit $A$ un point fixe d'un cercle $\\mathcal{C}(O; R)$ et $M$ un point variable de $\\mathcal{C}$. Quel est le lieu géométrique du milieu $I$ du segment $[AM]$ lorsque $M$ parcourt $\\mathcal{C}$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Propriétés de conservation et images des figures :")}`,
          "Toute homothétie $h(\\Omega; k)$ (ainsi que $t_{\\vec{u}}, S_O, S_{(D)}$ pour $|k|=1$) **conserve** :\n" +
            "• le coefficient de colinéarité, l'alignement, les milieux, le parallélisme, l'orthogonalité et les mesures d'angles géométriques.\n" +
            "• **Longueurs et aires :** $M'N' = |k| \\cdot MN$ et $\\mathcal{A}' = k^2 \\cdot \\mathcal{A}$.\n" +
            "• **Images :** L'image d'une droite $(D)$ est une droite parallèle $(D')$ (invariante si $\\Omega \\in (D)$) ; l'image d'un cercle $\\mathcal{C}(I; R)$ est le cercle $\\mathcal{C}'(I'; |k|\\cdot R)$.",
          `${green("Exemple résolu (Lieu géométrique) :")} Comme $\\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AM}$, $I = h_{(A; 1/2)}(M)$ : lorsque $M$ parcourt $\\mathcal{C}(O; R)$, $I$ parcourt le cercle de centre $O'=h(O)$ (milieu de $[AO]$) et de rayon $\\frac{R}{2}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle, $h$ l'homothétie de centre $A$ et de rapport $k = \\frac{3}{2}$. Construire $B'=h(B)$ et $C'=h(C)$, puis calculer $B'C'$ sachant que $BC = 6\\text{ cm}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient deux droites parallèles $(D)$ et $(D')$ et un point $A$ extérieur. Un point $M$ décrit $(D)$ et on construit $M'$ tel que $\\overrightarrow{AM'} = -2\\overrightarrow{AM}$. Quel est l'ensemble des points $M'$ ?",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $ABCD$ un trapèze tel que $(AB)//(DC)$ et $AB = 3 DC$, et $O$ l'intersection des diagonales $[AC]$ et $[BD]$. Déterminer l'homothétie de centre $O$ qui transforme $C$ en $A$, et montrer qu'elle transforme $D$ en $B$ et la droite $(DC)$ en $(AB)$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-13 : Le produit scalaire (plan) (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Le produit scalaire (plan)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire $\\vec{u}\\cdot\\vec{v}$ par la formule trigonométrique $\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\vec{u},\\vec{v})$, par projection orthogonale et par la formule des normes.\n- Utiliser les propriétés algébriques du produit scalaire (symétrie, bilinéarité, identités remarquables scalaires).\n- Caractériser l'orthogonalité de deux vecteurs / droites par $\\vec{u} \\cdot \\vec{v} = 0$.\n- Démontrer et appliquer le théorème d'Al-Kashi, le théorème de la médiane et la formule de l'aire d'un triangle ($S = \\frac{1}{2}bc\\sin\\widehat{A}$).",
    programContents:
      "- Définition géométrique du produit scalaire et projection orthogonale.\n- Propriétés algébriques (bilinéarité, symétrie, carré scalaire $\\vec{u}^2 = \\|\\vec{u}\\|^2$) et orthogonalité.\n- Relations métriques dans le triangle : théorème d'Al-Kashi, théorème de la médiane et aire.",
    pedagogicalGuidelines:
      "Rester centré sur l'approche géométrique et les relations métriques dans le triangle (Al-Kashi, théorème de la médiane). Respecter les limites du TC : l'étude analytique complète du cercle $(x-a)^2+(y-b)^2=R^2$ et les calculs de produit scalaire dans l'espace relèvent de la 1ère Bac.",
    prerequisites:
      "- Calcul vectoriel, projection orthogonale et trigonométrie (TC).\n- Théorème de Pythagore (Collège).",
    extensions:
      "- Produit scalaire analytique et étude du cercle (1BAC).\n- Produit scalaire et vectoriel dans l'espace (1BAC / 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Dans un triangle rectangle $ABH$ en $H$, exprimer $AH$ en fonction de $AB$ et $\\cos(\\widehat{A})$",
          tissageEnseignant:
            "- Définir le produit scalaire par projection orthogonale puis par formule trigonométrique\n- Établir l'expression par les normes $\\vec{u}\\cdot\\vec{v} = \\frac{1}{2}(\\|\\vec{u}+\\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2)$ et le critère d'orthogonalité",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définitions et orthogonalité :")}\n${green("- Formule trigonométrique et projection orthogonale :")}\n${green("- Propriétés algébriques et orthogonalité :")}`,
          evalEnseignant:
            "- Proposer des calculs de produit scalaire dans des figures usuelles (carré, triangle équilatéral, rectangle)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un carré de côté $4$ et $I$ le milieu de $[AB]$.` +
            ggbBlock({
              type: "geometry",
              caption: "Produit scalaire par projection orthogonale dans un carré",
              xRange: [-0.8, 5],
              yRange: [-0.8, 5],
              ggbCommands: [
                "A=(0,0)",
                "B=(4,0)",
                "C=(4,4)",
                "D=(0,4)",
                "I=Midpoint(A,B)",
                "p = Polygon(A,B,C,D)",
                "v1 = Vector(A,C)",
                "v2 = Vector(A,B)",
                "v3 = Vector(D,I)",
                "SetColor(v1,\"#2563eb\")",
                "SetColor(v2,\"#dc2626\")",
              ],
            }) +
            "1) Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ de deux façons (angle $\\frac{\\pi}{4}$ puis projection orthogonale de $C$ sur $(AB)$).\n" +
            "2) Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AD}$ puis $\\overrightarrow{DI} \\cdot \\overrightarrow{DC}$.",
          `${red("Application :")} 1) $EFG$ est un triangle équilatéral de côté $a$. Calculer $\\overrightarrow{EF}\\cdot\\overrightarrow{EG}$ et $\\overrightarrow{FE}\\cdot\\overrightarrow{EG}$.\n` +
            "2) Soit $ABCD$ un rectangle avec $AB = 6$, $AD = 4$. Calculer $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$ en décomposant $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit scalaire et orthogonalité :")}`,
          `${green("Définitions équivalentes :")}\n` +
            "1) **Trigonométrique :** $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\cdot \\|\\vec{v}\\| \\cos(\\vec{u}; \\vec{v})$ (et nul si un vecteur est nul).\n" +
            "2) **Projection orthogonale :** Si $H$ est le projeté orthogonal de $C$ sur $(AB)$ ($A\\neq B$), alors $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH}$ ($= +AB\\cdot AH$ si même sens, $-AB\\cdot AH$ si sens contraires).\n" +
            "3) **Normes :** $\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u}+\\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right)$.",
          `${green("Propriétés :")} Bilinéarité, symétrie ($\\vec{u}\\cdot\\vec{v}=\\vec{v}\\cdot\\vec{u}$), **carré scalaire** $\\vec{u}^2 = \\|\\vec{u}\\|^2$, identités $(\\vec{u}\\pm\\vec{v})^2 = \\|\\vec{u}\\|^2 \\pm 2\\vec{u}\\cdot\\vec{v} + \\|\\vec{v}\\|^2$, et **orthogonalité :** $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Développer $(\\overrightarrow{AB} - \\overrightarrow{AC})^2$",
          tissageEnseignant:
            "- Démontrer le théorème d'Al-Kashi à l'aide de $\\overrightarrow{BC}^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2$\n- Démontrer le théorème de la médiane à l'aide de $\\overrightarrow{MB} = \\overrightarrow{MI} + \\overrightarrow{IB}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Relations métriques dans le triangle :")}\n${green("- Théorème d'Al-Kashi (Pythagore généralisé) :")}\n${green("- Théorème de la médiane et aire du triangle :")}`,
          evalEnseignant:
            "- Proposer des calculs de longueurs et d'angles dans un triangle quelconque et des ensembles de points",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle ($a=BC, b=AC, c=AB$) et $I$ le milieu de $[BC]$.\n` +
            "1) En développant $\\overrightarrow{BC}^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2$, démontrer la relation $a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$.\n" +
            "2) En écrivant $\\overrightarrow{AB} = \\overrightarrow{AI} + \\overrightarrow{IB}$ et $\\overrightarrow{AC} = \\overrightarrow{AI} + \\overrightarrow{IC}$, calculer $AB^2 + AC^2$ en fonction de $AI$ et $BC$.",
          `${red("Application :")} Soit $ABC$ un triangle avec $AB = 5$, $AC = 8$ et $\\widehat{BAC} = \\frac{\\pi}{3}$.\n` +
            "1) Calculer $BC$. 2) Calculer la longueur de la médiane $AI$ issue de $A$. 3) Calculer l'aire $\\mathcal{S}$ de $ABC$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Relations métriques dans un triangle :")}`,
          `${green("1) Théorème d'Al-Kashi :")} Dans tout triangle $ABC$ ($a=BC, b=AC, c=AB$) :\n` +
            "$$a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A} \\quad ; \\quad b^2 = a^2 + c^2 - 2ac\\cos\\widehat{B} \\quad ; \\quad c^2 = a^2 + b^2 - 2ab\\cos\\widehat{C}$$",
          `${green("2) Théorème de la médiane :")} Si $I$ est le milieu de $[BC]$, pour tout point $M$ du plan :\n` +
            "$$MB^2 + MC^2 = 2MI^2 + \\frac{BC^2}{2} \\qquad \\text{et} \\qquad \\overrightarrow{MB} \\cdot \\overrightarrow{MC} = MI^2 - \\frac{BC^2}{4}$$",
          `${green("3) Aire d'un triangle :")} $\\mathcal{S} = \\frac{1}{2}bc\\sin\\widehat{A} = \\frac{1}{2}ac\\sin\\widehat{B} = \\frac{1}{2}ab\\sin\\widehat{C}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle tel que $AB = 6$, $AC = 5$ et $BC = 7$. Calculer $\\cos\\widehat{A}$, puis $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ et la médiane $AI$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer l'ensemble des points $M$ du plan vérifiant $MA^2 + MB^2 = 20$ sachant que $AB = 4$ (utiliser le théorème de la médiane).\n" +
            "• **Exercice 3 :** Dans un carré $ABCD$ de côté $a$, placer $I$ milieu de $[AB]$ et $J$ milieu de $[BC]$. Calculer $\\overrightarrow{DI} \\cdot \\overrightarrow{AJ}$ et conclure que $(DI) \\perp (AJ)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $ABC$ un triangle rectangle en $A$, $H$ le projeté orthogonal de $A$ sur $(BC)$. En calculant de deux façons $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$, démontrer la relation métrique $BA^2 = BH \\times BC$ et $AH^2 = HB \\times HC$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-14 : Géométrie dans l'espace (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser les règles d'incidence (points non alignés, deux droites sécantes/parallèles) pour définir un plan et déterminer l'intersection de deux plans sécants.\n- Reconnaître les positions relatives de deux droites (coplanaires ou non coplanaires), d'une droite et d'un plan, et de deux plans.\n- Appliquer les théorèmes du parallélisme (dont le théorème du toit) et construire l'intersection d'un plan avec un cube ou un tétraèdre.\n- Caractériser et démontrer l'orthogonalité d'une droite et d'un plan, ainsi que l'orthogonalité de deux droites ou de deux plans.",
    programContents:
      "- Axiomes d'incidence et modes de détermination d'un plan.\n- Positions relatives (droite-droite, droite-plan, plan-plan).\n- Parallélisme dans l'espace et théorème du toit.\n- Orthogonalité d'une droite et d'un plan ; orthogonalité de deux plans.",
    pedagogicalGuidelines:
      "Privilégier les démonstrations axiomatiques à l'intérieur des solides de référence (cube $ABCDEFGH$, pavé droit, tétraèdre $ABCD$). Les vecteurs de l'espace, le produit scalaire dans l'espace et les équations cartésiennes de plans et de sphères relèvent de la 1ère et 2ème Bac.",
    prerequisites:
      "- Droites remarquables, parallélisme/perpendicularité plans et géométrie dans l'espace (3AC).",
    extensions:
      "- Vecteurs de l'espace et géométrie analytique spatiale (1BAC / 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Dans un cube $ABCDEFGH$, citer deux arêtes parallèles, deux sécantes et deux non coplanaires",
          tissageEnseignant:
            "- Poser les axiomes d'incidence et les 4 façons de définir un plan\n- Étudier les positions relatives et les théorèmes du parallélisme (dont le théorème du toit)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Incidence et positions relatives :")}\n${red("II. Parallélisme dans l'espace (Théorème du toit) :")}`,
          evalEnseignant:
            "- Proposer des recherches d'intersection de plans et de démonstrations de parallélisme dans un cube ou tétraèdre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $SABCD$ une pyramide à base parallélogramme $ABCD$.` +
            ggbBlock({
              type: "geometry",
              caption: "Cube et droite d'intersection de deux plans (Théorème du toit)",
              xRange: [-0.8, 5.8],
              yRange: [-0.6, 4.6],
              ggbCommands: [
                "A=(0.5,0.4)",
                "B=(3.5,0.4)",
                "C=(4.8,1.5)",
                "D=(1.8,1.5)",
                "S=(2.65,4.1)",
                "s1 = Segment(A,B)",
                "s2 = Segment(B,C)",
                "s3 = Segment(C,D)",
                "s4 = Segment(D,A)",
                "s5 = Segment(S,A)",
                "s6 = Segment(S,B)",
                "s7 = Segment(S,C)",
                "s8 = Segment(S,D)",
              ],
            }) +
            "1) Quelle est l'intersection des plans $(SAB)$ et $(SCD)$ ?\n" +
            "2) Comme $(AB) // (CD)$, que peut-on dire de la droite $(\\Delta) = (SAB) \\cap (SCD)$ par rapport à $(AB)$ et $(CD)$ ?",
          `${red("Application :")} Dans un cube $ABCDEFGH$, $I$ est le milieu de $[AE]$ et $J$ le milieu de $[BF]$.\n` +
            "1) Montrer que $(IJ) // (EFGH)$. 2) Déterminer l'intersection des plans $(IJC)$ et $(EFGH)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Détermination d'un plan et positions relatives :")}`,
          "• Un plan est défini de façon unique par : **3 points non alignés**, **une droite et un point extérieur**, **2 droites sécantes** ou **2 droites strictement parallèles**.\n" +
            "• Deux droites non coplanaires ne sont ni sécantes ni parallèles.\n" +
            "• L'intersection de deux plans sécants est **une droite**.",
          `${red("II. Parallélisme et théorème du toit :")}`,
          "• Si $(D) // (\\Delta)$ avec $(\\Delta) \\subset (P)$, alors $(D) // (P)$.\n" +
            "• **Théorème du toit :** Si deux plans sécants $(P_1)$ et $(P_2)$ contiennent respectivement deux droites parallèles $(D_1) \\subset (P_1)$ et $(D_2) \\subset (P_2)$, alors leur droite d'intersection $(\\Delta)$ est **parallèle** à $(D_1)$ et à $(D_2)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Dans un cube $ABCDEFGH$, quelles faces sont perpendiculaires à l'arête $(AE)$ ?",
          tissageEnseignant:
            "- Distinguer deux droites orthogonales (non nécessairement sécantes) de deux droites perpendiculaires\n- Établir le critère fondamental : $(D) \\perp (P) \\iff (D)$ orthogonale à deux droites sécantes de $(P)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Orthogonalité dans l'espace :")}\n${green("- Droites orthogonales vs perpendiculaires :")}\n${green("- Droite orthogonale à un plan et plans perpendiculaires :")}`,
          evalEnseignant:
            "- Proposer des démonstrations d'orthogonalité ($\\text{arête} \\perp \\text{diagonale}$ dans un cube/tétraèdre)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un cube $ABCDEFGH$ :\n` +
            "1) Montrer que la droite $(AE)$ est perpendiculaire à $(AB)$ et à $(AD)$.\n" +
            "2) En déduire que $(AE) \\perp (ABCD)$, puis que $(AE) \\perp (BD)$ et $(BF) \\perp (AC)$.",
          `${red("Application :")} Soit $ABCD$ un tétraèdre tel que $(AD) \\perp (ABC)$ et $ABC$ rectangle en $B$.\n` +
            "1) Montrer que $(BC) \\perp (AB)$ et $(BC) \\perp (AD)$. En déduire que $(BC) \\perp (ABD)$.\n" +
            "2) Montrer que le triangle $BCD$ est rectangle en $B$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Orthogonalité dans l'espace :")}`,
          `${green("Définitions :")}\n` +
            "• Deux droites sont **orthogonales** si leurs parallèles passant par un même point sont perpendiculaires *(exemple : $(AE)$ et $(BC)$ dans un cube)*.\n" +
            "• Une droite $(D)$ est **orthogonale à un plan $(P)$** ssi elle est orthogonale à **toute droite** de $(P)$.",
          `${green("Théorème fondamental :")} Une droite $(D)$ est orthogonale à un plan $(P)$ **si et seulement si** $(D)$ est orthogonale à **deux droites sécantes** contenues dans $(P)$.\n` +
            "• **Plans perpendiculaires :** $(P) \\perp (Q)$ ssi l'un contient une droite orthogonale à l'autre.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Dans un cube $ABCDEFGH$, montrer que $(BG) \\perp (CF)$, que $(AC) \\perp (BF)$ et en déduire que $(AC) \\perp (BDHF)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Dans un tétraèdre $ABCD$, $I$ milieu de $[AB]$, $J$ milieu de $[AC]$, $K \\in [AD]$ avec $AK = \\frac{1}{3}AD$. Déterminer l'intersection du plan $(IJK)$ avec le plan $(BCD)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $SABCD$ une pyramide de base carrée $ABCD$ de centre $O$ telle que $(SO) \\perp (ABCD)$. Montrer que $(AC) \\perp (SBD)$ et que $SA = SB = SC = SD$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S2-15 : Statistiques (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer et interpréter les paramètres de position : mode (classe modale), moyenne arithmétique $\\bar{x}$, médiane $M$ et quartiles ($Q_1, Q_2, Q_3$).\n- Calculer les paramètres de dispersion : étendue, écart moyen $e$, variance $V$ (formule de Koenig-Huygens $V = \\overline{x^2} - \\bar{x}^2$) et écart-type $\\sigma = \\sqrt{V}$.\n- Représenter une série par histogramme et polygone des ECC/FCC, et comparer la dispersion de deux séries.",
    programContents:
      "- Rappels : effectifs, ECC, fréquences, FCC, diagrammes et polygone des effectifs cumulés.\n- Paramètres de position : mode, moyenne, médiane, quartiles.\n- Paramètres de dispersion : étendue, écart moyen, variance $V$ et écart-type $\\sigma$.",
    pedagogicalGuidelines:
      "Utiliser la formule de Koenig-Huygens $V = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2$ et entraîner au calcul sur des séries discrètes et regroupées en classes. La statistique à deux variables et les probabilités relèvent de la 1ère et 2ème Bac.",
    prerequisites:
      "- Statistique (3AC) et calcul algébrique.",
    extensions:
      "- Dénombrement et probabilités (1BAC / 2BAC).\n- Statistique à deux variables (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Calculer moyenne et médiane de $8, 10, 10, 12, 14, 16, 18$",
          tissageEnseignant:
            "- Consolider moyenne, mode et médiane (discret et classes via interpolation/polygone des ECC)\n- Introduire les quartiles $Q_1, Q_3$ et l'écart interquartile",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Paramètres de position (Moyenne, Mode, Médiane, Quartiles) :")}\n${green("- Formules et lecture graphique (polygone des FCC) :")}`,
          evalEnseignant:
            "- Proposer un tableau en classes pour calculer $\\bar{x}$, classe modale, classe médiane et $Q_1, Q_3$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Voici la répartition des notes de $40$ élèves d'une classe de Tronc Commun :\n` +
            `<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Note</th><th>$[4;8[$</th><th>$[8;12[$</th><th>$[12;16[$</th><th>$[16;20[$</th></tr><tr><td>Effectif $n_i$</td><td>$6$</td><td>$14$</td><td>$12$</td><td>$8$</td></tr></table>` +
            "1) Calculer les centres $c_i$, les ECC, les FCC et la moyenne $\\bar{x}$.\n" +
            "2) Identifier la classe modale et la classe médiane ($\\text{ECC} \\ge 20$).",
          `${red("Application :")} Pour la série ordonnée $5, 7, 8, 10, 11, 12, 14, 15, 16, 18, 19, 20$, déterminer $Q_1$, la médiane $M = Q_2$ et $Q_3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Paramètres de position :")}`,
          "• **Moyenne :** $\\bar{x} = \\frac{1}{N} \\sum_{i=1}^p n_i x_i$ (pour des classes $[a_i; b_i[$, $x_i = c_i = \\frac{a_i + b_i}{2}$).\n" +
            "• **Médiane ($M$ ou $Q_2$) :** valeur partageant la série ordonnée en deux moitiés ($\\text{FCC} \\ge 50\\%$). En classe médiane $[a; b[$, on peut l'estimer par interpolation linéaire.\n" +
            "• **Quartiles :** $Q_1$ est la plus petite valeur telle qu'au moins $25\\%$ des données lui soient inférieures ; $Q_3$ correspond à $75\\%$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comparer $(9, 10, 11)$ et $(0, 10, 20)$ : même moyenne mais dispersion différente",
          tissageEnseignant:
            "- Définir écart moyen $e$, variance $V$ et écart-type $\\sigma = \\sqrt{V}$\n- Démontrer la formule de Koenig-Huygens et montrer l'effet d'une transformation affine $y_i = ax_i + b$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Paramètres de dispersion :")}\n${green("- Écart moyen, Variance (Koenig-Huygens) et Écart-type :")}\n${green("- Propriété de linéarité ($\\bar{y} = a\\bar{x}+b$ et $\\sigma_y = |a|\\sigma_x$) :")}`,
          evalEnseignant:
            "- Proposer des calculs complets de variance/écart-type et comparaisons de deux populations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne : $x_i : 2, 4, 6, 8$ d'effectifs $1, 3, 4, 2$ ($N = 10$).\n` +
            "1) Calculer $\\bar{x}$, puis $V_1 = \\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2$.\n" +
            "2) Calculer $V_2 = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2$ et vérifier que $V_1 = V_2$.",
          `${red("Application :")} Calculer l'écart moyen $e$, la variance $V$ et l'écart-type $\\sigma$ pour la série des classes $[4;8[, [8;12[, [12;16[, [16;20[$ de la séance 1.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Paramètres de dispersion :")}`,
          "• **Écart moyen :** $e = \\frac{1}{N} \\sum_{i=1}^p n_i |x_i - \\bar{x}|$.\n" +
            "• **Variance ($V$) :**\n" +
            "$$V = \\frac{1}{N}\\sum_{i=1}^p n_i (x_i - \\bar{x})^2 = \\left(\\frac{1}{N}\\sum_{i=1}^p n_i x_i^2\\right) - \\bar{x}^2$$\n" +
            "• **Écart-type ($\\sigma$) :** $\\sigma = \\sqrt{V}$.\n" +
            "• **Linéarité :** Si $y_i = ax_i + b$, alors $\\bar{y} = a\\bar{x} + b$, $V_y = a^2 V_x$ et $\\sigma_y = |a|\\sigma_x$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit la série : $x_i : 1, 3, 5, 7, 9$ d'effectifs $2, 5, 6, 4, 3$. Calculer $\\bar{x}$, l'écart moyen, $V$ et $\\sigma$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Un professeur ajoute $1{,}5$ point à toutes les copies d'une classe ayant $\\bar{x} = 10{,}2$ et $\\sigma = 2{,}8$. Sans recalculer chaque note, donner la nouvelle moyenne et le nouvel écart-type.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Une série en classes $[0;10[$ ($8$), $[10;20[$ ($a$), $[20;30[$ ($10$) a pour effectif total $30$ et moyenne $15{,}67$ (ou trouver $a$ connaissant $N=30$, puis tracer l'histogramme, calculer $V$, $\\sigma$ et la classe médiane).",
        ].join("<br><br>")
      ),
    ],
  },
];
