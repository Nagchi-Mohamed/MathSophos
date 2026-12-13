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
const TEXTBOOK = "An-Najah en Mathématiques TCS";

export const FICHES_TC_S2: FicheSeedRecord[] = [
  // TC-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La droite dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le déterminant de deux vecteurs $\\det(\\vec{u}, \\vec{v}) = xy' - x'y$ et caractériser la colinéarité.\n- Déterminer une équation cartésienne $ax + by + c = 0$ d'une droite et en déduire un vecteur directeur.\n- Déterminer et utiliser une représentation paramétrique d'une droite.\n- Étudier la position relative de deux droites (parallèles, sécantes, confondues).",
    programContents:
      "- Repère du plan et déterminant de deux vecteurs.\n- Équation cartésienne d'une droite $(D) : ax + by + c = 0$ et vecteur directeur $\\vec{u}(-b; a)$.\n- Représentation paramétrique d'une droite.\n- Positions relatives de deux droites.",
    pedagogicalGuidelines:
      "Faire le pont entre l'équation réduite $y = mx + p$ vue en 3AC et l'équation cartésienne $ax + by + c = 0$. Le vecteur normal et l'équation d'un cercle relèvent de la 1BAC.",
    prerequisites:
      "- Calcul vectoriel dans le plan, déterminants $2\\times 2$ (TC S1) et équation d'une droite (3AC).",
    extensions:
      "- Étude analytique du produit scalaire et du cercle (1BAC).\n- Droite dans l'espace.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le déterminant de deux vecteurs pour tester la colinéarité et en déduire la condition $M(x;y) \\in (AB) \\iff \\det(\\overrightarrow{AM}, \\overrightarrow{AB}) = 0$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Déterminant et colinéarité :")}\n${red("2) Équation cartésienne d'une droite :")}`,
          evalEnseignant:
            "- Proposer des calculs de déterminants, des équations cartésiennes passant par $A, B$ ou dirigées par $\\vec{u}$, et le passage vers l'équation réduite.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O;\\vec{i};\\vec{j})$, soient $A(1; 2)$, $B(4; 3)$ et $M(x; y)$.\n` +
            "1) Exprimer $\\overrightarrow{AM}$ et $\\overrightarrow{AB}$.\n" +
            "2) Montrer que $M \\in (AB)$ ssi $1(x-1) - 3(y-2) = 0$, soit $x - 3y + 5 = 0$.",
          `${red("Application :")} 1) Les vecteurs $\\vec{u}(6; -4)$ et $\\vec{v}(-9; 6)$ sont-ils colinéaires ?\n` +
            "2) Déterminer l'équation cartésienne de la droite $(D)$ passant par $A(2; -1)$ de vecteur directeur $\\vec{u}(3; 5)$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Déterminant de deux vecteurs :")}`,
          `${green("Définition et critère :")} Pour $\\vec{u}(x; y)$ et $\\vec{v}(x'; y')$, $\\det(\\vec{u}, \\vec{v}) = \\begin{vmatrix} x & x' \\\\ y & y' \\end{vmatrix} = xy' - x'y$.\n` +
            "$$\\vec{u} \\text{ et } \\vec{v} \\text{ sont colinéaires} \\iff \\det(\\vec{u}, \\vec{v}) = 0$$",
          `${red("2) Équation cartésienne d'une droite :")}`,
          `${green("Propriété :")} Toute droite $(D)$ admet une équation cartésienne de la forme **$ax + by + c = 0$** avec $(a;b) \\neq (0;0)$, et le vecteur **$\\vec{u}(-b; a)$** en est un **vecteur directeur**.\n` +
            `${green("Lien avec l'équation réduite :")} Si $b \\neq 0$, $y = -\\frac{a}{b}x - \\frac{c}{b}$ (pente $m = -\\frac{a}{b}$ et vecteur directeur $\\vec{u}(1; m)$).`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Traduire $\\overrightarrow{AM} = t\\vec{u}$ ($t \\in \\mathbb{R}$) par le système paramétrique d'une droite, puis étudier le parallélisme et l'intersection de deux droites.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Représentation paramétrique d'une droite :")}\n${red("4) Position relative de deux droites :")}`,
          evalEnseignant:
            "- Proposer des passages cartésienne $\\leftrightarrow$ paramétrique et le calcul du point d'intersection.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(D)$ passant par $A(2; -3)$ et dirigée par $\\vec{u}(1; 4)$. Traduire $\\overrightarrow{AM} = t\\vec{u}$ ($t \\in \\mathbb{R}$) en fonction des coordonnées $(x;y)$ de $M$.`,
          `${red("Application :")} Étudier la position relative des droites $(D_1) : 2x - 3y + 1 = 0$ et $(D_2) : \\begin{cases} x = 1 + 3t \\\\ y = 2 + 2t \\end{cases}$ ($t\\in\\mathbb{R}$), puis de $(D_1)$ et $(D_3) : x + y - 2 = 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Représentation paramétrique :")}`,
          "La droite passant par $A(x_A; y_A)$ et dirigée par $\\vec{u}(\\alpha; \\beta)$ admet pour **représentation paramétrique** :\n" +
            "$$\\begin{cases} x = x_A + \\alpha t \\\\ y = y_A + \\beta t \\end{cases} \\quad (t \\in \\mathbb{R})$$",
          `${red("4) Positions relatives de $(D): ax+by+c=0$ et $(D'): a'x+b'y+c'=0$ :")}`,
          "Leurs vecteurs directeurs sont $\\vec{u}(-b; a)$ et $\\vec{v}(-b'; a')$, et $\\det(\\vec{u}, \\vec{v}) = ba' - ab'$.\n" +
            "• Si $ab' - a'b = 0$, alors $(D) // (D')$ (confondues ou strictement parallèles).\n" +
            "• Si $ab' - a'b \\neq 0$, alors $(D)$ et $(D')$ sont **sécantes** en un unique point.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant équations cartésiennes, paramétriques, alignement et médianes d'un triangle."
      ),
    ],
  },

  // TC-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Trigonométrie 1 (Calculs)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Convertir les mesures d'angles entre degrés, radians et grades et déterminer l'abscisse curviligne principale dans $]-\\pi; \\pi]$.\n- Placer sur le cercle trigonométrique les points associés aux angles remarquables.\n- Calculer $\\cos x$, $\\sin x$ et $\\tan x$ et appliquer les formules d'angles associés ($-x$, $\\pi \\pm x$, $\\frac{\\pi}{2} \\pm x$).",
    programContents:
      "- Cercle trigonométrique orienté, radian et grade.\n- Abscisses curvilignes d'un point et abscisse curviligne principale.\n- Angles orientés de deux demi-droites ou de deux vecteurs ; relation de Chasles.\n- Rapports trigonométriques $\\cos x, \\sin x, \\tan x$, valeurs remarquables et angles associés.",
    pedagogicalGuidelines:
      "Insister sur la recherche de l'abscisse curviligne principale dans $]-\\pi; \\pi]$ et la lecture géométrique des formules d'angles associés sur le cercle. Les formules d'addition $\\cos(a+b)$ relèvent de la 1BAC.",
    prerequisites:
      "- Trigonométrie dans le triangle rectangle (3AC).",
    extensions:
      "- Équations trigonométriques et fonctions $\\sin, \\cos$ (TC S2).\n- Calcul trigonométrique approfondi (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le cercle trigonométrique, la définition du radian par la longueur d'arc et l'enroulement de la droite réelle autour du cercle.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Cercle trigonométrique et unités d'angles :")}\n${red("2) Abscisse curviligne principale :")}`,
          evalEnseignant:
            "- Proposer des conversions degrés/radians et des recherches d'abscisses curvilignes principales.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un cercle de rayon $R = 1$ a pour périmètre $2\\pi$. Quelle est la longueur d'un arc correspondant à $180^\\circ$, $90^\\circ$, $60^\\circ$, $45^\\circ$, $30^\\circ$ ?\n` +
            "Déterminer l'abscisse curviligne principale de $\\frac{25\\pi}{6}$ et $-\\frac{19\\pi}{4}$." +
            ggbBlock({
              type: "geometry",
              caption: "Cercle trigonométrique orienté et point M(cos x ; sin x)",
              xRange: [-1.5, 1.5],
              yRange: [-1.5, 1.5],
              showAxes: true,
              ggbCommands: [
                "O=(0,0)",
                "I=(1,0)",
                "J=(0,1)",
                "c = Circle(O, 1)",
                "M=(0.866, 0.5)",
                "s1 = Segment(O, M)",
                "H=(0.866, 0)",
                "s2 = Segment(M, H)",
                "SetColor(c, \"#2563eb\")",
                "SetColor(s1, \"#dc2626\")",
              ],
            }),
          `${red("Application :")} 1) Convertir en radians : $120^\\circ$, $135^\\circ$, $210^\\circ$.\n` +
            "2) Trouver l'abscisse curviligne principale des points associés à $\\frac{43\\pi}{6}$ et $-\\frac{37\\pi}{3}$ et les placer sur le cercle.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Cercle trigonométrique et radian :")}`,
          "• Le **cercle trigonométrique** est le cercle de centre $O$, de rayon $1$, muni du **sens direct** (anti-horaire) et d'une origine $I$.\n" +
            "• **Conversion :** $\\pi\\text{ rad} = 180^\\circ = 200\\text{ gr}$ ($\\frac{d}{180} = \\frac{r}{\\pi} = \\frac{g}{200}$).",
          `${red("2) Abscisses curvilignes :")}`,
          "Si $x$ est une abscisse curviligne de $M$, toutes les autres s'écrivent $x + 2k\\pi$ ($k \\in \\mathbb{Z}$). L'unique abscisse curviligne **principale** $\\alpha$ appartient à **$]-\\pi; \\pi]$**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir $\\cos x, \\sin x$ comme coordonnées sur le cercle et $\\tan x = \\frac{\\sin x}{\\cos x}$, puis exploiter les symétries du cercle pour les angles associés.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Rapports trigonométriques et relations fondamentales :")}\n${red("4) Angles associés (symétries sur le cercle) :")}`,
          evalEnseignant:
            "- Proposer des simplifications d'expressions trigonométriques et le calcul de $\\sin x, \\tan x$ connaissant $\\cos x$ et l'intervalle.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, comparer les coordonnées des points d'abscisses $-x$, $\\pi - x$, $\\pi + x$ et $\\frac{\\pi}{2} - x$ avec celles de $M(x)$.`,
          `${red("Application :")} 1) Simplifier $A(x) = \\cos(\\pi - x) + \\sin\\left(\\frac{\\pi}{2} + x\\right) - \\cos(-x) + \\sin(\\pi + x)$.\n` +
            "2) Sachant que $x \\in \\left[-\\frac{\\pi}{2}; 0\\right]$ et $\\cos x = \\frac{3}{5}$, calculer $\\sin x$ et $\\tan x$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Relations fondamentales :")}`,
          "Pour tout $x \\in \\mathbb{R}$ : $-1 \\le \\cos x \\le 1$, $-1 \\le \\sin x \\le 1$, **$\\cos^2 x + \\sin^2 x = 1$**.\n" +
            "Pour $x \\neq \\frac{\\pi}{2} + k\\pi$ : **$\\tan x = \\frac{\\sin x}{\\cos x}$** et **$1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$**.",
          `${red("4) Formules des angles associés :")}\n` +
            "• $\\cos(-x) = \\cos x$ ; $\\sin(-x) = -\\sin x$ ; $\\tan(-x) = -\\tan x$.\n" +
            "• $\\cos(\\pi - x) = -\\cos x$ ; $\\sin(\\pi - x) = \\sin x$.\n" +
            "• $\\cos(\\pi + x) = -\\cos x$ ; $\\sin(\\pi + x) = -\\sin x$ ; $\\tan(\\pi + x) = \\tan x$.\n" +
            "• $\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x$ ; $\\sin\\left(\\frac{\\pi}{2} - x\\right) = \\cos x$.\n" +
            "• $\\cos\\left(\\frac{\\pi}{2} + x\\right) = -\\sin x$ ; $\\sin\\left(\\frac{\\pi}{2} + x\\right) = \\cos x$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de calculs d'angles orientés par la relation de Chasles, d'identités trigonométriques et d'évaluation d'angles non usuels comme $\\frac{\\pi}{12}$."
      ),
    ],
  },

  // TC-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Trigonométrie 2 (Équations)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre dans $\\mathbb{R}$ puis dans un intervalle donné ($[0; 2\\pi]$, $]-\\pi; \\pi]$) les équations fondamentales $\\cos x = a$, $\\sin x = a$ et $\\tan x = a$.\n- Résoudre graphiquement sur le cercle trigonométrique des inéquations trigonométriques simples.",
    programContents:
      "- Résolution de $\\cos x = \\cos \\alpha$ et $\\cos x = a$.\n- Résolution de $\\sin x = \\sin \\alpha$ et $\\sin x = a$.\n- Résolution de $\\tan x = \\tan \\alpha$ et $\\tan x = a$.\n- Inéquations trigonométriques sur un intervalle donné.",
    pedagogicalGuidelines:
      "Toujours accompagner la résolution d'une équation ou inéquation d'un tracé sur le cercle trigonométrique. Les équations linéaires $a\\cos x + b\\sin x = c$ relèvent de la 1BAC.",
    prerequisites:
      "- Trigonométrie 1 (TC).",
    extensions:
      "- Calcul trigonométrique et équations $a\\cos x + b\\sin x = c$ (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Lire sur le cercle trigonométrique les deux points d'abscisse $\\cos\\alpha$ ou d'ordonnée $\\sin\\alpha$ pour établir les formules générales dans $\\mathbb{R}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équations $\\cos x = a$, $\\sin x = a$, $\\tan x = a$ :")}\n${red("2) Recherche des solutions dans un intervalle donné :")}`,
          evalEnseignant:
            "- Proposer des équations dans $\\mathbb{R}$ puis dans $]-\\pi; \\pi]$ et $[0; 2\\pi]$ (y compris du type $\\cos(2x - \\frac{\\pi}{3}) = \\frac{1}{2}$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, placer tous les points $M$ dont l'abscisse vaut $\\frac{1}{2}$, puis ceux dont l'ordonnée vaut $\\frac{\\sqrt{2}}{2}$. En déduire toutes les abscisses curvilignes possibles dans $\\mathbb{R}$.`,
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ puis dans $[0; 2\\pi]$ :\n` +
            "$a)\\; 2\\cos x + \\sqrt{3} = 0$ ; $b)\\; \\sin\\left(2x - \\frac{\\pi}{4}\\right) = \\frac{1}{2}$ ; $c)\\; \\tan x = \\sqrt{3}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Équations trigonométriques fondamentales :")}`,
          "• **Cosinus ($a \\in [-1;1]$) :** Si $a = \\cos \\alpha$, alors $\\cos x = \\cos \\alpha \\iff x = \\alpha + 2k\\pi \\text{ ou } x = -\\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$).\n" +
            "• **Sinus ($a \\in [-1;1]$) :** Si $a = \\sin \\alpha$, alors $\\sin x = \\sin \\alpha \\iff x = \\alpha + 2k\\pi \\text{ ou } x = \\pi - \\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$).\n" +
            "• **Tangente ($a \\in \\mathbb{R}$) :** Si $a = \\tan \\alpha$, alors $\\tan x = \\tan \\alpha \\iff x = \\alpha + k\\pi$ ($k \\in \\mathbb{Z}$).",
          `${red("2) Sélection sur un intervalle $I$ :")}`,
          "Pour trouver les solutions dans $I$ (ex. $[0; 2\\pi]$), on encadre $k \\in \\mathbb{Z}$ pour chaque famille de solutions afin d'identifier les entiers relatifs $k$ convenables.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Résoudre graphiquement les inéquations du type $\\cos x \\ge a$ ou $\\sin x < a$ sur $[0; 2\\pi]$ et $]-\\pi; \\pi]$ en colorant l'arc solution sur le cercle.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Inéquations trigonométriques sur le cercle :")}`,
          evalEnseignant:
            "- Proposer des inéquations simples et des inéquations factorisées du type $(2\\cos x - 1)(\\sin x + \\frac{\\sqrt{2}}{2}) \\le 0$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, hachurer la portion d'axe des abscisses correspondant à $\\cos x \\ge \\frac{1}{2}$, puis lire l'arc correspondant sur $]-\\pi; \\pi]$ et sur $[0; 2\\pi]$.` +
            ggbBlock({
              type: "geometry",
              caption: "Résolution graphique de cos(x) >= 1/2 sur le cercle trigonométrique",
              xRange: [-1.4, 1.4],
              yRange: [-1.4, 1.4],
              showAxes: true,
              ggbCommands: [
                "O=(0,0)",
                "c = Circle(O, 1)",
                "A=(0.5, 0.866)",
                "B=(0.5, -0.866)",
                "s = Segment(A, B)",
                "SetColor(c, \"#2563eb\")",
                "SetColor(s, \"#dc2626\")",
              ],
            }),
          `${red("Application :")} Résoudre sur $]-\\pi; \\pi]$ puis sur $[0; 2\\pi]$ : $2\\sin x - \\sqrt{3} \\ge 0$ et $2\\cos x + 1 < 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Méthode de résolution d'une inéquation trigonométrique :")}`,
          "1) Résoudre d'abord l'équation associée (ex. $\\cos x = \\frac{1}{2}$) et placer les points correspondants sur le cercle trigonométrique.\n" +
            "2) Identifier sur le cercle le ou les **arcs** où la condition ($\cos x \\ge \\frac{1}{2}$) est vérifiée.\n" +
            "3) Parcourir le cercle dans le sens direct sur l'intervalle demandé ($]-\\pi; \\pi]$ ou $[0; 2\\pi]$) pour écrire l'ensemble $S$ sous forme d'intervalle ou de réunion d'intervalles.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des équations trigonométriques du 2nd degré par changement de variable $X = \\cos x$ ou $X = \\sin x$, et des systèmes d'inéquations sur $[0; 2\\pi]$."
      ),
    ],
  },

  // TC-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Généralités sur les fonctions",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer le domaine de définition $D_f$ d'une fonction numérique et comparer deux fonctions.\n- Étudier la parité d'une fonction et interpréter la symétrie de sa courbe.\n- Étudier les variations d'une fonction à l'aide du taux de variation $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$, dresser le tableau de variations et déterminer les extrema.\n- Étudier et représenter les fonctions de référence : $ax^2+bx+c$, $\\frac{ax+b}{cx+d}$, $\\sqrt{x+a}$, $\\sin x$ et $\\cos x$.",
    programContents:
      "- Domaine de définition, courbe représentative, égalité de deux fonctions.\n- Fonctions paires et impaires (symétries par rapport à $(Oy)$ et à $O$).\n- Monotonie, taux de variation et extrema.\n- Parabole $y = ax^2+bx+c$, hyperbole $y = \\frac{ax+b}{cx+d}$, fonction racine carrée $\\sqrt{x+a}$, fonctions circulaires $\\sin x$ et $\\cos x$.\n- Résolution graphique d'équations et d'inéquations $f(x)=g(x)$, $f(x)\\le g(x)$.",
    pedagogicalGuidelines:
      "Aucune dérivée ni limite ne doit être utilisée ! La monotonie s'étudie exclusivement via le taux de variation. Les limites, la continuité et la dérivation relèvent de la 1BAC / 2BAC.",
    prerequisites:
      "- Ordre dans $\\mathbb{R}$, équations du 2nd degré (TC S1), fonctions affines (3AC).",
    extensions:
      "- Limites, dérivation et étude complète de fonctions (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir le domaine de définition (dénominateur non nul, radicande positif), la parité et l'étude de la monotonie par le taux de variation.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Domaine de définition et parité :")}\n${red("2) Monotonie, taux de variation et extrema :")}`,
          evalEnseignant:
            "- Proposer des recherches de $D_f$, des tests de parité et des études de monotonie via le taux de variation.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x}{x^2 + 1}$.\n` +
            "1) Déterminer $D_f$ et comparer $f(-x)$ et $f(x)$.\n" +
            "2) Calculer le taux de variation $T = \\frac{f(a) - f(b)}{a - b}$ pour $a \\neq b$ et étudier son signe sur $[0;1]$ puis sur $[1; +\\infty[$.",
          `${red("Application :")} 1) Déterminer $D_f$ et étudier la parité de $g(x) = \\frac{\\sqrt{4 - x^2}}{|x| - 1}$.\n` +
            "2) Montrer que $h(x) = x^2 - 4x + 5$ admet un minimum sur $\\mathbb{R}$ en $x = 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Domaine de définition et parité :")}`,
          "• **$D_f$ :** Ensemble des réels $x$ ayant une image $f(x)$ (contrainte de quotient $B(x)\\neq 0$ et de racine $\\sqrt{A(x)} \\implies A(x) \\ge 0$).\n" +
            "• **$f$ paire :** $\\forall x \\in D_f, -x \\in D_f$ et $f(-x) = f(x)$ (courbe symétrique par rapport à $(Oy)$).\n" +
            "• **$f$ impaire :** $\\forall x \\in D_f, -x \\in D_f$ et $f(-x) = -f(x)$ (courbe symétrique par rapport à $O$).",
          `${red("2) Taux de variation et monotonie :")}`,
          "Pour $a \\neq b \\in I$, $T(a;b) = \\frac{f(a) - f(b)}{a - b}$ :\n" +
            "• $T \\ge 0$ sur $I \\iff f$ est **croissante** sur $I$ ($T > 0 \\implies$ strictement croissante).\n" +
            "• $T \\le 0$ sur $I \\iff f$ est **décroissante** sur $I$.\n" +
            "• $M$ est un **maximum** de $f$ sur $I$ s'il existe $x_0 \\in I$ avec $f(x_0) = M$ et $\\forall x \\in I, f(x) \\le M$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Étudier la fonction polynôme du 2nd degré $ax^2 + bx + c$ (parabole, sommet, axe de symétrie) et la fonction homographique $\\frac{ax+b}{cx+d}$ (hyperbole, asymptotes).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Étude de $f(x) = ax^2 + bx + c$ (Parabole) :")}\n${red("4) Étude de $g(x) = \\frac{ax+b}{cx+d}$ (Hyperbole) :")}`,
          evalEnseignant:
            "- Faire tracer paraboles et hyperboles et résoudre graphiquement $f(x) = g(x)$ et $f(x) \\ge g(x)$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer dans un même repère la courbe de $f(x) = x^2 - 2x - 3$ et celle de $g(x) = \\frac{2x + 1}{x - 1}$ après avoir déterminé sommet et centre de symétrie.` +
            ggbBlock({
              type: "plot",
              caption: "Parabole f(x) = x^2 - 2x - 3 (sommet S(1;-4)) et hyperbole g(x) = (2x+1)/(x-1)",
              xMin: -4,
              xMax: 6,
              yMin: -6,
              yMax: 8,
              grid: true,
              functions: [
                { expr: "x^2 - 2*x - 3", label: "f(x)", color: "#2563eb" },
                { expr: "(2*x + 1)/(x - 1)", label: "g(x)", color: "#dc2626", domain: [-4, 0.85] },
                { expr: "(2*x + 1)/(x - 1)", color: "#dc2626", domain: [1.15, 6] },
              ],
              asymptotes: [
                { axis: "x", value: 1, color: "#94a3b8" },
                { axis: "y", value: 2, color: "#94a3b8" },
              ],
              points: [{ x: 1, y: -4, label: "S(1;-4)", color: "#16a34a" }],
            }),
          `${red("Application :")} Dresser le tableau de variations et tracer $(C_f)$ pour $f(x) = -2x^2 + 8x - 5$ et $(C_h)$ pour $h(x) = \\frac{x - 3}{x + 2}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Fonction polynôme du 2nd degré $f(x) = ax^2 + bx + c$ ($a \\neq 0$) :")}`,
          "Sa forme canonique est $f(x) = a(x - \\alpha)^2 + \\beta$ avec $\\alpha = -\\frac{b}{2a}$ et $\\beta = f(\\alpha)$.\n" +
            "La courbe $(C_f)$ est une **parabole** de **sommet $\\Omega(\\alpha; \\beta)$** et d'**axe de symétrie $x = \\alpha$**.\n" +
            "• Si $a > 0$ : décroissante sur $]-\\infty; \\alpha]$, croissante sur $[\\alpha; +\\infty[$ (minimum $\\beta$).\n" +
            "• Si $a < 0$ : croissante sur $]-\\infty; \\alpha]$, décroissante sur $[\\alpha; +\\infty[$ (maximum $\\beta$).",
          `${red("4) Fonction homographique $g(x) = \\frac{ax+b}{cx+d}$ ($c \\neq 0, ad - bc \\neq 0$) :")}`,
          "Sa forme réduite est $g(x) = \\beta + \\frac{k}{x - \\alpha}$ avec $\\alpha = -\\frac{d}{c}$ et $\\beta = \\frac{a}{c}$.\n" +
            "La courbe $(C_g)$ est une **hyperbole** de **centre de symétrie $\\Omega(\\alpha; \\beta)$** et d'asymptotes $x = \\alpha$ et $y = \\beta$. Si $\\Delta = ad - bc > 0$, $g$ est strictement croissante sur chacun des deux intervalles ; si $\\Delta < 0$, elle est strictement décroissante.",
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Compléter les fonctions de référence par $\\sqrt{x + a}$ et les fonctions périodiques $\\sin x$ et $\\cos x$ sur $[0; 2\\pi]$.",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("5) Fonction racine carrée et fonctions circulaires ($\\sin, \\cos$) :")}`,
          evalEnseignant:
            "- Faire comparer courbes et résoudre graphiquement des équations/inéquations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier la monotonie de $f(x) = \\sqrt{x - 2}$ sur $[2; +\\infty[$ à l'aide du taux de variation, puis tracer sa courbe.` +
            ggbBlock({
              type: "plot",
              caption: "Courbes de f(x) = sqrt(x - 2) et des fonctions sin(x), cos(x)",
              xMin: -1,
              xMax: 7,
              yMin: -1.5,
              yMax: 3,
              grid: true,
              functions: [
                { expr: "sqrt(x - 2)", label: "sqrt(x-2)", color: "#16a34a", domain: [2, 7] },
                { expr: "sin(x)", label: "sin(x)", color: "#2563eb" },
                { expr: "cos(x)", label: "cos(x)", color: "#dc2626" },
              ],
            }),
          `${red("Application :")} Tracer la courbe de $f(x) = \\sqrt{x + 1}$ et résoudre graphiquement $\\sqrt{x + 1} = x - 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("5) Fonction $f(x) = \\sqrt{x + a}$ et fonctions $\\sin, \\cos$ :")}`,
          "• **$f(x) = \\sqrt{x + a}$** est définie et strictement croissante sur $[-a; +\\infty[$, avec $f(-a) = 0$.\n" +
            "• **$\cos$ (paire) et $\\sin$ (impaire)** sont définies sur $\\mathbb{R}$ et **$2\\pi$-périodiques** : il suffit de les étudier sur $[0; \\pi]$ puis compléter par parité et périodicité.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des études complètes de fonctions de référence, comparaisons graphiques $f(x) \\le g(x)$ et problèmes d'optimisation géométrique (aire maximale d'un rectangle)."
      ),
    ],
  },

  // TC-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Transformations du plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et construire les images de points et figures par la symétrie axiale, la symétrie centrale, la translation et l'homothétie.\n- Utiliser la propriété caractéristique de la translation ($\\overrightarrow{M'N'} = \\overrightarrow{MN}$) et de l'homothétie ($\\overrightarrow{M'N'} = k\\overrightarrow{MN}$).\n- Utiliser les propriétés de conservation (alignement, parallélisme, barycentre/milieu, angles, rapport des longueurs et aires).",
    programContents:
      "- Symétrie axiale $S_{(\\Delta)}$ et symétrie centrale $S_O$.\n- Translation $t_{\\vec{u}}$ et propriété caractéristique.\n- Homothétie $h(\\Omega, k)$ : définition, propriété caractéristique, expression analytique.\n- Propriétés de conservation et images des figures usuelles.",
    pedagogicalGuidelines:
      "Insister sur la propriété caractéristique de l'homothétie $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$ et son utilité pour déterminer le centre et le rapport. La rotation approfondie et les similitudes complexes relèvent de la 1BAC / 2BAC.",
    prerequisites:
      "- Calcul vectoriel dans le plan (TC S1), translation (3AC).",
    extensions:
      "- La rotation dans le plan (1BAC).\n- Transformations complexes (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Unifier les transformations du collège sous forme d'applications du plan et établir les propriétés caractéristiques vectorielles de $S_O$ et $t_{\\vec{u}}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Symétrie axiale, symétrie centrale et translation :")}`,
          evalEnseignant:
            "- Proposer des caractérisations vectorielles et des constructions géométriques de lieux géométriques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $M' = t_{\\vec{u}}(M)$ et $N' = t_{\\vec{u}}(N)$. Montrer que $\\overrightarrow{M'N'} = \\overrightarrow{MN}$.\n` +
            "Si $M' = S_O(M)$ et $N' = S_O(N)$, quelle relation relie $\\overrightarrow{M'N'}$ et $\\overrightarrow{MN}$ ?",
          `${red("Application :")} Soit $\\mathcal{C}(A; 3)$ un cercle et $B$ un point fixe. Pour tout $M \\in \\mathcal{C}$, on construit $N$ tel que $ABMN$ soit un parallélogramme. Déterminer le lieu géométrique du point $N$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Symétries et translation :")}`,
          "• **Symétrie axiale $S_{(D)}$ :** $M' = S_{(D)}(M) \\iff (D)$ est la médiatrice de $[MM']$ (ou $M=M'\\in(D)$).\n" +
            "• **Symétrie centrale $S_O$ :** $M' = S_O(M) \\iff \\overrightarrow{OM'} = -\\overrightarrow{OM}$ ; propriété caractéristique : $\\overrightarrow{M'N'} = -\\overrightarrow{MN}$.\n" +
            "• **Translation $t_{\\vec{u}}$ :** $M' = t_{\\vec{u}}(M) \\iff \\overrightarrow{MM'} = \\vec{u}$ ; propriété caractéristique : $\\overrightarrow{M'N'} = \\overrightarrow{MN}$.\n" +
            "Ces trois transformations sont des **isométries** (elles conservent les distances et les aires).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire l'homothétie $h(\\Omega, k)$ et démontrer la relation fondamentale $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$ ainsi que l'image d'une droite et d'un cercle.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) L'homothétie $h(\\Omega, k)$ :")}\n${red("3) Propriétés et images de figures :")}`,
          evalEnseignant:
            "- Proposer des recherches de centre et rapport d'homothétie, des lieux géométriques et des expressions analytiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $\\Omega$ un point fixe et $k \\in \\mathbb{R}^*$. On définit $M'$ par $\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$ et $N'$ par $\\overrightarrow{\\Omega N'} = k\\overrightarrow{\\Omega N}$. Exprimer $\\overrightarrow{M'N'}$ en fonction de $\\overrightarrow{MN}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Homothétie de centre Ω et de rapport k = 2 transformant ABC en A'B'C'",
              xRange: [-0.8, 6.8],
              yRange: [-0.8, 4.8],
              ggbCommands: [
                "O=(0.2,0.2)",
                "A=(1.8,0.8)",
                "B=(2.8,0.6)",
                "C=(2.0,2.1)",
                "Ap=(3.4,1.4)",
                "Bp=(5.4,1.0)",
                "Cp=(3.8,4.0)",
                "t1 = Polygon(A,B,C)",
                "t2 = Polygon(Ap,Bp,Cp)",
                "r1 = Ray(O,A)",
                "r2 = Ray(O,B)",
                "r3 = Ray(O,C)",
                "SetColor(t2,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Dans un repère, déterminer l'expression analytique de l'homothétie de centre $\\Omega(1; -2)$ et de rapport $k = -3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) L'homothétie :")}`,
          `${green("Définition :")} Soient $\\Omega$ un point du plan et $k \\in \\mathbb{R}^*$. L'**homothétie de centre $\\Omega$ et de rapport $k$**, notée $h(\\Omega, k)$, associe à tout $M$ le point $M'$ tel que :\n` +
            "$$\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$$\n" +
            `${green("Propriété caractéristique :")} $f$ est une homothétie de rapport $k \\neq 1$ (ou $S_\\Omega$ si $k=-1$) $\\iff \\forall M, N, \\; \\overrightarrow{M'N'} = k\\overrightarrow{MN}$.`,
          `${red("3) Propriétés de conservation :")}\n` +
            "L'homothétie de rapport $k$ conserve l'**alignement**, le **parallélisme**, les **angles orientés/géométriques**, et multiplie les **distances par $|k|$** et les **aires par $k^2$**. L'image d'un cercle $\\mathcal{C}(O; R)$ est $\\mathcal{C}'(h(O); |k|R)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des problèmes de synthèse sur les lieux géométriques (droite d'Euler, cercle des 9 points simplifié) utilisant homothétie et translation."
      ),
    ],
  },

  // TC-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Le produit scalaire (plan)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire $\\vec{u} \\cdot \\vec{v}$ par les normes et l'angle ($\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$) ou par projection orthogonale.\n- Utiliser les propriétés algébriques (symétrie, bilinéarité, identités remarquables vectorielles) et caractériser l'orthogonalité ($\\vec{u}\\cdot\\vec{v}=0$).\n- Appliquer le théorème d'Al-Kashi, le théorème de la médiane et la formule de l'aire dans un triangle.",
    programContents:
      "- Définition trigonométrique du produit scalaire et définition par projection orthogonale.\n- Propriétés algébriques et orthogonalité.\n- Formules métriques dans un triangle : Al-Kashi (Pythagore généralisé), théorème de la médiane, loi des sinus et aire $\\mathcal{S} = \\frac{1}{2}bc\\sin\\hat{A}$.",
    pedagogicalGuidelines:
      "Rester sur l'approche géométrique et métrique du produit scalaire. L'étude analytique complète (droite par vecteur normal, équation d'un cercle) relève de la 1BAC.",
    prerequisites:
      "- Calcul vectoriel, projection orthogonale, trigonométrie (TC) et Pythagore.",
    extensions:
      "- Étude analytique du produit scalaire et du cercle (1BAC).\n- Produit scalaire dans l'espace (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le produit scalaire à partir du travail d'une force en physique ($W = \\vec{F} \\cdot \\overrightarrow{AB}$) et relier définition trigonométrique et projection orthogonale.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définitions du produit scalaire :")}\n${red("2) Bilinéarité, symétrie et orthogonalité :")}`,
          evalEnseignant:
            "- Proposer des calculs de produits scalaires dans des triangles, carrés et rectangles via projection orthogonale.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A, B, C$ trois points tels que $AB = 5$, $AC = 4$ et $\\widehat{BAC} = 60^\\circ$. Soit $H$ le projeté orthogonal de $C$ sur $(AB)$.\n` +
            "Calculer $AH$ puis comparer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\cos(\\widehat{BAC})$ et $AB \\times AH$.",
          `${red("Application :")} Soit $ABCD$ un rectangle de centre $O$ avec $AB = 6$ et $AD = 4$. Calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, $\\overrightarrow{AC}\\cdot\\overrightarrow{BD}$ et $(\\overrightarrow{AB}+\\overrightarrow{AD})^2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définitions du produit scalaire :")}`,
          "• **Formule trigonométrique :** $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\cdot \\|\\vec{v}\\| \\cos(\\widehat{\\vec{u}, \\vec{v}})$ (et $0$ si $\\vec{u}=\\vec{0}$ ou $\\vec{v}=\\vec{0}$).\n" +
            "• **Par projection orthogonale :** Si $H$ est le projeté orthogonal de $C$ sur $(AB)$, alors $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overline{AB} \\times \\overline{AH}$ ($+AB \\cdot AH$ si même sens, $-AB \\cdot AH$ si sens contraires).\n" +
            "• **Carré scalaire :** $\\vec{u}^2 = \\vec{u}\\cdot\\vec{u} = \\|\\vec{u}\\|^2$.",
          `${red("2) Propriétés et orthogonalité :")}\n` +
            "• Symétrie ($\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}$) et bilinéarité ($(\\vec{u}+\\vec{v})^2 = \\vec{u}^2 + 2\\vec{u}\\cdot\\vec{v} + \\vec{v}^2$, etc.).\n" +
            "• **Orthogonalité :** $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Développer $(\\overrightarrow{AC} - \\overrightarrow{AB})^2$ pour démontrer Al-Kashi, puis $(\\overrightarrow{MI} + \\overrightarrow{IA})^2 + (\\overrightarrow{MI} + \\overrightarrow{IB})^2$ pour démontrer le théorème de la médiane.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Théorème d'Al-Kashi :")}\n${red("4) Théorème de la médiane et aire d'un triangle :")}`,
          evalEnseignant:
            "- Proposer des calculs d'angles, de côtés et de longueurs de médianes dans des triangles quelconques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle ($a=BC, b=AC, c=AB$). Développer $\\overrightarrow{BC}^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2$ pour exprimer $a^2$ en fonction de $b, c$ et $\\cos\\hat{A}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Triangle ABC pour Al-Kashi et théorème de la médiane [AI]",
              xRange: [-0.8, 6.2],
              yRange: [-0.8, 4.0],
              ggbCommands: [
                "A=(1.6,3.2)",
                "B=(0,0)",
                "C=(5.2,0)",
                "t = Polygon(A,B,C)",
                "I = Midpoint(B,C)",
                "m = Segment(A,I)",
                "SetColor(m,\"#16a34a\")",
              ],
            }),
          `${red("Application :")} Dans un triangle $ABC$, $AB = 5$, $AC = 7$ et $\\widehat{BAC} = 60^\\circ$. Calculer $BC$, la médiane $AI$ ($I$ milieu de $[BC]$) et l'aire de $ABC$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Théorème d'Al-Kashi (Pythagore généralisé) :")}`,
          "Dans tout triangle $ABC$ ($a=BC, b=AC, c=AB$) :\n" +
            "$$a^2 = b^2 + c^2 - 2bc\\cos\\hat{A}$$\n" +
            "Et de même : $b^2 = a^2 + c^2 - 2ac\\cos\\hat{B}$ et $c^2 = a^2 + b^2 - 2ab\\cos\\hat{C}$.",
          `${red("4) Théorème de la médiane et aire :")}\n` +
            "• **Théorème de la médiane :** Si $I$ est le milieu de $[BC]$, pour tout point $M$ :\n" +
            "$$MB^2 + MC^2 = 2MI^2 + \\frac{BC^2}{2} \\qquad \\text{et} \\qquad \\overrightarrow{MB}\\cdot\\overrightarrow{MC} = MI^2 - \\frac{BC^2}{4}$$\n" +
            "• **Aire d'un triangle :** $\\mathcal{S} = \\frac{1}{2}bc\\sin\\hat{A} = \\frac{1}{2}ac\\sin\\hat{B} = \\frac{1}{2}ab\\sin\\hat{C}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de détermination de lieux géométriques ($MA^2 + MB^2 = k$ ou $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$) et de résolution complète de triangles."
      ),
    ],
  },

  // TC-S2-14
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître les axiomes d'incidence et les façons de déterminer un plan dans l'espace.\n- Étudier les positions relatives (droite-droite, droite-plan, plan-plan).\n- Démontrer le parallélisme dans l'espace à l'aide des théorèmes fondamentaux (dont le théorème du toit).\n- Démontrer l'orthogonalité de deux droites, d'une droite et d'un plan, ou de deux plans.",
    programContents:
      "- Axiomes d'incidence et détermination d'un plan.\n- Positions relatives de droites et de plans.\n- Parallélisme dans l'espace et théorème du toit.\n- Orthogonalité droite-droite, droite-plan et plan-plan.",
    pedagogicalGuidelines:
      "Privilégier le raisonnement déductif sur des solides familiers (cube, pavé, tétraèdre régulier). Les vecteurs de l'espace et équations cartésiennes de plans/sphères relèvent de la 1BAC / 2BAC.",
    prerequisites:
      "- Géométrie dans l'espace (3AC).",
    extensions:
      "- Vecteurs de l'espace et produit scalaire dans l'espace (1BAC SM / 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Poser les axiomes d'incidence et classer les positions relatives (en soulignant l'existence de droites non coplanaires), puis étudier les théorèmes de parallélisme.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Détermination d'un plan et positions relatives :")}\n${red("2) Parallélisme et théorème du toit :")}`,
          evalEnseignant:
            "- Proposer des recherches d'intersections de plans dans un tétraèdre ou un cube en utilisant le théorème du toit.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $SABCD$ une pyramide à base rectangulaire $ABCD$.\n` +
            "1) Montrer que $(AB) // (SCD)$.\n" +
            "2) En déduire l'intersection des deux plans $(SAB)$ et $(SCD)$." +
            ggbBlock({
              type: "geometry",
              caption: "Pyramide SABCD dans l'espace : intersection des plans (SAB) et (SCD)",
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
                "L=(0.8,4.1)",
                "R=(4.5,4.1)",
                "t = Line(L,R)",
                "SetColor(t,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Dans un cube $ABCDEFGH$, déterminer l'intersection des plans $(ABF)$ et $(DCG)$ puis démontrer que $(EG) // (ABC)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Détermination d'un plan et positions relatives :")}`,
          "Un plan est déterminé par : trois points non alignés ; une droite et un point extérieur ; deux droites sécantes ; deux droites strictement parallèles.\n" +
            "• Deux droites peuvent être **coplanaires** (sécantes ou parallèles) ou **non coplanaires**.\n" +
            "• Une droite et un plan sont soit sécants en un point, soit parallèles ($D \\subset P$ ou $D \\cap P = \\emptyset$).",
          `${red("2) Parallélisme et théorème du toit :")}`,
          "• **Droite parallèle à un plan :** Si $(D)$ est parallèle à une droite $(\\Delta)$ incluse dans $(P)$, alors $(D) // (P)$.\n" +
            "• **Théorème du toit :** Si deux plans $(P)$ et $(Q)$ sécants suivant $(\\Delta)$ contiennent respectivement deux droites parallèles $(d_1) \\subset P$ et $(d_2) \\subset Q$ avec $(d_1) // (d_2)$, alors l'intersection $(\\Delta)$ est parallèle à $(d_1)$ et $(d_2)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Distinguer perpendicularité (droites coplanaires) et orthogonalité dans l'espace, puis formaliser l'orthogonalité droite-plan et plans perpendiculaires.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Orthogonalité de deux droites et d'une droite et d'un plan :")}\n${red("4) Plans perpendiculaires :")}`,
          evalEnseignant:
            "- Proposer des démonstrations d'orthogonalité d'arêtes dans un tétraèdre orthogonal ou un cube (ex. $(DF) \\perp (EBG)$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un cube $ABCDEFGH$, les droites $(EH)$ et $(AB)$ sont-elles sécantes ? Quelle est l'angle entre $(AB)$ et $(EF)$, sachant que $(EH) // (EF)$ ? Non : $(EF) // (HG)$ et $(AE) \\perp (EF)$ donc $(AE) \\perp (HG)$.`,
          `${red("Application :")} Soit $ABCD$ un tétraèdre tel que $(AB) \\perp (BCD)$ et $BCD$ rectangle en $C$. Montrer que $(BC) \\perp (ACD)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Orthogonalité dans l'espace :")}`,
          "• **Deux droites orthogonales** ($(D) \\perp (\\Delta)$) sont deux droites dont les parallèles respectives passant par un même point sont perpendiculaires.\n" +
            "• **Droite orthogonale à un plan :** $(D) \\perp (P)$ ssi $(D)$ est orthogonale à **deux droites sécantes** de $(P)$. Dans ce cas, $(D)$ est orthogonale à **toute droite** de $(P)$.",
          `${red("4) Plans perpendiculaires :")}`,
          "Deux plans $(P)$ et $(Q)$ sont **perpendiculaires** ssi l'un d'eux contient une droite orthogonale à l'autre.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de tracé de sections planes d'un cube ou d'un tétraèdre et des démonstrations d'orthogonalité (ex. grande diagonale orthogonale à un plan)."
      ),
    ],
  },

  // TC-S2-15
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Organiser des séries discrètes ou continues et tracer les représentations graphiques (histogramme, polygone des effectifs cumulés).\n- Calculer les paramètres de position : mode, moyenne $\\bar{x}$, médiane $M$ et quartiles.\n- Calculer les paramètres de dispersion : étendue, écart moyen $e_m$, variance $V$ (dont Koenig-Huygens) et écart-type $\\sigma$.",
    programContents:
      "- Rappels sur effectifs, fréquences, valeurs cumulées et histogrammes.\n- Paramètres de position : mode, moyenne arithmétique, médiane.\n- Paramètres de dispersion : écart moyen, variance $V = \\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2 = \\overline{x^2} - \\bar{x}^2$, écart-type $\\sigma = \\sqrt{V}$.",
    pedagogicalGuidelines:
      "Utiliser la formule de Koenig-Huygens $V = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2$ et vérifier avec le mode statistique de la calculatrice. Les probabilités relèvent de la 2BAC.",
    prerequisites:
      "- Statistique (3AC).",
    extensions:
      "- Statistiques à deux variables et probabilités (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Consolider les séries continues (classes d'amplitudes éventuellement inégales, médiane par interpolation linéaire).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Séries statistiques et graphiques :")}\n${red("2) Paramètres de position (mode, moyenne, médiane) :")}`,
          evalEnseignant:
            "- Proposer un exercice d'histogramme et de détermination de médiane par théorème de Thalès / interpolation.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les vitesses relevées par un radar donnent : $[60;80[$ ($15$), $[80;100[$ ($35$), $[100;120[$ ($30$), $[120;140[$ ($20$).\n` +
            "Construire le tableau des ECC, déterminer la classe médiane et estimer la médiane par interpolation linéaire.",
          `${red("Application :")} Pour la série précédente, calculer le mode (classe modale), la moyenne $\\bar{x}$ et la médiane $M$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Rappels et histogramme :")}`,
          "Dans un histogramme, l'**aire** de chaque rectangle est proportionnelle à l'effectif de la classe. Si toutes les classes ont même amplitude, la hauteur est proportionnelle à l'effectif.",
          `${red("2) Paramètres de position :")}\n` +
            "• **Moyenne :** $\\bar{x} = \\frac{1}{N}\\sum_{i=1}^p n_i x_i$.\n" +
            "• **Médiane par interpolation linéaire :** Si la classe médiane est $[a; b[$ avec $\\text{ECC}(a) = E_1$ et $\\text{ECC}(b) = E_2$, alors $\\frac{M - a}{b - a} = \\frac{\\frac{N}{2} - E_1}{E_2 - E_1}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Montrer l'insuffisance des paramètres de position seuls pour comparer deux séries, puis introduire écart moyen, variance et écart-type (avec la formule de Koenig-Huygens).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Paramètres de dispersion (écart moyen, variance, écart-type) :")}`,
          evalEnseignant:
            "- Proposer le calcul complet de $V$ et $\\sigma$ et l'interprétation comparative de deux séries.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne la série de notes : $8$ ($2$ fois), $10$ ($3$ fois), $12$ ($4$ fois), $14$ ($1$ fois).\n` +
            "1) Calculer $\\bar{x}$. 2) Comparer $\\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2$ et $\\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2$.",
          `${red("Application :")} Un contrôle qualité mesure les masses (en g) de $20$ sachets : $98$ ($3$), $99$ ($5$), $100$ ($7$), $101$ ($3$), $102$ ($2$). Calculer l'écart moyen, la variance et l'écart-type.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Paramètres de dispersion :")}`,
          "• **Étendue :** $e = x_{\\max} - x_{\\min}$.\n" +
            "• **Écart moyen :** $e_m = \\frac{1}{N}\\sum_{i=1}^p n_i |x_i - \\bar{x}|$.\n" +
            "• **Variance ($V$) :**\n" +
            "$$V = \\frac{1}{N}\\sum_{i=1}^p n_i (x_i - \\bar{x})^2 = \\left(\\frac{1}{N}\\sum_{i=1}^p n_i x_i^2\\right) - \\bar{x}^2$$\n" +
            "• **Écart-type ($\\sigma$) :** $\\sigma = \\sqrt{V}$ (même unité que la variable ; plus $\\sigma$ est petit, plus la série est homogène).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices complets avec effet d'une transformation affine $y_i = ax_i + b$ sur la moyenne et l'écart-type ($\\bar{y} = a\\bar{x}+b$ et $\\sigma_y = |a|\\sigma_x$)."
      ),
    ],
  },
];
