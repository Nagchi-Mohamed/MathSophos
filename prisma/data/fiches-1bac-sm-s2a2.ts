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

export const FICHES_1BAC_SM_S2A2: FicheSeedRecord[] = [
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler l'équation d'une droite passant par $A(x_0; y_0)$ et de coefficient directeur $m$",
          tissageEnseignant:
            "- Introduire le nombre dérivé $f'(x_0)$ comme limite du taux d'accroissement et interpréter géométriquement la tangente et l'approximation affine\n- Traiter la dérivabilité à droite / à gauche, les points anguleux et les demi-tangentes verticales",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nombre dérivé, dérivabilité en $x_0$ et tangentes :")}\n${green("- Définition ($f'(x_0)$, $f'_d(x_0)$, $f'_g(x_0)$) :")}\n${green("- Interprétation géométrique et approximation affine :")}`,
          evalEnseignant:
            "- Faire étudier la dérivabilité en un point (valeurs absolues, racines $\\sqrt{x^2-4}$) et interpréter graphiquement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x\\sqrt{x}$ définie sur $[0; +\\infty[$, et $g(x) = \\sqrt{x^2 - 1}$ sur $[1; +\\infty[$.` +
            ggbBlock({
              type: "plot",
              caption: "f(x) = x*sqrt(x) admet une demi-tangente horizontale en 0",
              xMin: -0.5,
              xMax: 3,
              yMin: -0.4,
              yMax: 4.5,
              grid: true,
              functions: [{ expr: "x * sqrt(x)", label: "f(x)", color: "#2563eb", domain: [0, 3] }],
            }) +
            "1) Calculer $\\lim_{x\\to 0^+} \\frac{f(x) - f(0)}{x - 0}$ puis $\\lim_{x\\to 1^+} \\frac{g(x) - g(1)}{x - 1}$.\n" +
            "2) Comparer graphiquement l'allure en $0$ de $\\mathcal{C}_f$ et l'allure en $1$ de $\\mathcal{C}_g$.",
          `${red("Application 1 :")} 1) Étudier la dérivabilité en $x_0 = 2$ de $h(x) = x|x - 2|$ puis interpréter géométriquement.\n` +
            "2) Calculer l'équation de la tangente à $\\mathcal{C}_u$ ($u(x) = \\frac{x+1}{x-1}$) au point d'abscisse $2$, puis calculer $\\lim_{x\\to 0} \\frac{\\sqrt{1+x}-1}{x}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivabilité en $x_0$ et interprétation géométrique :")}`,
          `${green("Définition 1 :")} $f$ est **dérivable en $x_0$** si $\\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} = \\ell \\in \\mathbb{R}$. Cette limite se note **$f'(x_0)$** *(nombre dérivé)*. En posant $h = x - x_0$, $f'(x_0) = \\lim_{h\\to 0} \\frac{f(x_0+h) - f(x_0)}{h}$.`,
          `${green("Tangente & Approximation affine :")} Si $f$ est dérivable en $x_0$, $\\mathcal{C}_f$ admet en $M_0(x_0; f(x_0))$ une **tangente** d'équation :\n` +
            "$$y = f'(x_0)(x - x_0) + f(x_0)$$\n" +
            "Au voisinage de $x_0$ : $f(x) \\approx f(x_0) + f'(x_0)(x - x_0)$ *(meilleure approximation affine)*.",
          `${green("Dérivabilité à droite / à gauche et demi-tangentes :")}\n` +
            "• $f$ est dérivable en $x_0$ ssi $f'_d(x_0)$ et $f'_g(x_0)$ existent dans $\\mathbb{R}$ **et $f'_d(x_0) = f'_g(x_0)$** *(sinon : **point anguleux**, 2 demi-tangentes)*.\n" +
            "• Si $\\lim_{x\\to x_0^+} \\frac{f(x)-f(x_0)}{x-x_0} = +\\infty$ (ou $-\\infty$), $f$ n'est pas dérivable en $x_0^+$ et $\\mathcal{C}_f$ admet une **demi-tangente verticale** dirigée vers le haut (resp. le bas).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler les formules de dérivées vues en dérivant $x^3 + 2x$ et $\\sqrt{x}$",
          tissageEnseignant:
            "- Démontrer les dérivées de $\\sin x$, $\\cos x$, $\\tan x$, $u \\cdot v$, $\\frac{u}{v}$ et $u^n$ par taux d'accroissement\n- Établir la dérivation de la fonction composée $(g \\circ f)' = (g' \\circ f) \\cdot f'$ et ses cas particuliers ($\\sqrt{u}$, $u^n$, $\\sin(ax+b)$)\n- Relier le signe de $f'$ à la monotonie et aux extrema locaux",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Calcul des dérivées et dérivée d'une composée :")}\n${red("III. Dérivation, monotonie et extrema locaux :")}`,
          evalEnseignant:
            "- Faire dériver des fonctions composées, utiliser la dérivée pour calculer des limites de forme $0/0$ et étudier des extrema",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Pour tout $x_0 \\in \\mathbb{R}$, écrire $\\frac{\\sin(x_0+h) - \\sin x_0}{h}$ à l'aide de $\\sin(p)-\\sin(q)$ (ou $\\sin(x_0+h)$) et passer à la limite quand $h\\to 0$ pour trouver $(\\sin)'(x_0)$.\n` +
            "2) Vérifier la règle de la dérivée composée sur $f(x) = (2x+1)^2$."].join("<br><br>"),
        cours: [`${red("II. Fonctions dérivées et opérations :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Fonction</th><th>Dérivée</th><th>Domaine de dérivabilité</th><th>Règle composée ($u$ dérivable)</th></tr>' +
            "<tr><td>$x^n$ ($n \\in \\mathbb{Z}^*$)</td><td>$n x^{n-1}$</td><td>$\\mathbb{R}$ ($n>0$) ; $\\mathbb{R}^*$ ($n<0$)</td><td>$(u^n)' = n\\,u'\\,u^{n-1}$</td></tr>" +
            "<tr><td>$\\sqrt{x}$</td><td>$\\frac{1}{2\\sqrt{x}}$</td><td>$]0; +\\infty[$</td><td>$(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ ($u>0$)</td></tr>" +
            "<tr><td>$\\sin x$ ; $\\cos x$</td><td>$\\cos x$ ; $-\\sin x$</td><td>$\\mathbb{R}$</td><td>$(\\sin u)' = u'\\cos u$ ; $(\\cos u)' = -u'\\sin u$</td></tr>" +
            "<tr><td>$\\tan x$</td><td>$1+\\tan^2 x = \\frac{1}{\\cos^2 x}$</td><td>$\\mathbb{R} \\setminus \\{\\frac{\\pi}{2}+k\\pi\\}$</td><td>$(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$</td></tr>" +
            "</table>",
          `${green("Opérations :")} $(u + v)' = u' + v'$ ; $(ku)' = ku'$ ; $(uv)' = u'v + uv'$ ; $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$ ($v \\neq 0$).`,
          `${green("Démonstration ($(\\sin x)' = \\cos x$) :")} $\\frac{\\sin(x_0+h)-\\sin x_0}{h} = \\frac{2\\sin(h/2)\\cos(x_0+h/2)}{h} = \\frac{\\sin(h/2)}{h/2}\\cos\\left(x_0+\\frac{h}{2}\\right) \\xrightarrow[h\\to 0]{} 1\\cdot\\cos x_0$.`].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 2 :")} 1) Calculer $f'(x)$ pour : $a)\\; \\frac{x^2+1}{x^2-x+1}$ ; $b)\\; \\sqrt{x^2 + 3x}$ ; $c)\\; \\cos^3(2x - \\frac{\\pi}{4})$ ; $d)\\; (x+1)\\sqrt{2x-1}$.\n` +
            "2) Étudier les variations et extrema de $g(x) = x + \\frac{4}{x}$ sur $\\mathbb{R}^*$ et $h(x) = \\sin x + \\cos x$ sur $[0; 2\\pi]$."].join("<br><br>"),
        cours: [`${red("III. Monotonie et extrema locaux :")}`,
          `${green("Théorème :")} Soit $f$ dérivable sur un intervalle $I$ :\n` +
            "• $f$ est constante sur $I \\iff \\forall x \\in I,\\; f'(x) = 0$.\n" +
            "• $f$ est croissante (resp. décroissante) sur $I \\iff \\forall x \\in I,\\; f'(x) \\ge 0$ (resp. $f'(x) \\le 0$).\n" +
            "• Si $f'$ est $> 0$ sur $I$ (sauf éventuellement en des points isolés), $f$ est **strictement croissante** sur $I$.\n" +
            "• **Extremum local :** Si $f$ dérivable sur $]a; b[$ admet un extremum local en $x_0 \\in ]a; b[$, alors **$f'(x_0) = 0$**. *(Réciproque : $f'$ s'annule en $x_0$ **en changeant de signe**.)*"].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 10 : « Dérivabilité »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « Dérivabilité »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « Dérivabilité »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** À l'aide du nombre dérivé, calculer les limites : $\\lim_{x\\to 0} \\frac{\\sqrt{1+3x}-1}{x}$ et $\\lim_{x\\to \\frac{\\pi}{6}} \\frac{2\\sin x - 1}{x - \\frac{\\pi}{6}}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\begin{cases} \\frac{x^2-1}{x+2} & \\text{si } x \\ge 1 \\\\ \\sqrt{1-x} & \\text{si } x < 1 \\end{cases}$. Étudier la dérivabilité de $f$ en $x_0 = 1$ à droite et à gauche et interpréter géométriquement.\n" +
            "• **Exercice 3 :** Déterminer les variations de $f(x) = \\frac{x^2 - 3x + 3}{x - 2}$ et montrer que $\\forall x > 2,\\; f(x) \\ge 3$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** On veut construire une boîte sans couvercle de base carrée de côté $x$ et de volume fixé $V = 32\\text{ cm}^3$. Exprimer l'aire totale de carton $S(x)$ en fonction de $x > 0$, et déterminer $x$ pour que $S(x)$ soit minimale.",
        ].join("<br><br>"),
          }
        ]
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Si $\\lim_{x\\to +\\infty} [f(x) - (2x - 1)] = 0$, que représente la droite $y = 2x - 1$ pour $\\mathcal{C}_f$ ?",
          tissageEnseignant:
            "- Structurer l'organigramme complet des branches infinies (asymptotes verticale, horizontale, oblique et les 3 types de branches paraboliques)\n- Introduire la dérivée seconde $f''$, convexité/concavité et points d'inflexion",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Branches infinies d'une courbe :")}\n${red("II. Concavité, convexité et points d'inflexion :")}`,
          evalEnseignant:
            "- Faire déterminer les branches infinies et points d'inflexion de fonctions rationnelles et irrationnelles",
        }),
        tissageEvaluation: [`${red("Activité :")} Comparer le comportement en $+\\infty$ de $f(x) = \\sqrt{x}$, $g(x) = x^2$ et $h(x) = x + \\frac{1}{x}$ en calculant $\\lim_{x\\to +\\infty} \\frac{\\varphi(x)}{x}$ puis $\\lim_{x\\to +\\infty}[h(x) - x]$.`].join("<br><br>"),
        cours: [`${red("I. Organigramme des branches infinies :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:left;">' +
            '<tr style="background:#dbeafe;"><th>Limite connue</th><th>Sous-cas / Calcul suivant</th><th>Conclusion géométrique pour $\\mathcal{C}_f$</th></tr>' +
            "<tr><td>$\\lim_{x\\to x_0^\\pm} f(x) = \\pm\\infty$</td><td>—</td><td><b>Asymptote verticale</b> d'équation $x = x_0$</td></tr>" +
            "<tr><td>$\\lim_{x\\to \\pm\\infty} f(x) = b \\in \\mathbb{R}$</td><td>—</td><td><b>Asymptote horizontale</b> d'équation $y = b$ (au V($\\pm\\infty$))</td></tr>" +
            "<tr><td rowspan=\"4\">$\\lim_{x\\to \\pm\\infty} f(x) = \\pm\\infty$</td><td>$\\lim \\frac{f(x)}{x} = 0$</td><td><b>Branche parabolique de direction $(Ox)$</b></td></tr>" +
            "<tr><td>$\\lim \\frac{f(x)}{x} = \\pm\\infty$</td><td><b>Branche parabolique de direction $(Oy)$</b></td></tr>" +
            "<tr><td>$\\lim \\frac{f(x)}{x} = a \\neq 0$ et $\\lim [f(x)-ax] = b \\in \\mathbb{R}$</td><td><b>Asymptote oblique</b> d'équation $y = ax + b$</td></tr>" +
            "<tr><td>$\\lim \\frac{f(x)}{x} = a \\neq 0$ et $\\lim [f(x)-ax] = \\pm\\infty$</td><td><b>Branche parabolique de direction $y = ax$</b></td></tr>" +
            "</table>"].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Étudier toutes les branches infinies de : $a)\\; f(x) = \\frac{x^2 + 3}{x - 1}$ ; $b)\\; g(x) = \\sqrt{x^2 + 2x}$ en $+\\infty$ et $-\\infty$ ; $c)\\; h(x) = x - 2\\sqrt{x}$.\n` +
            "2) Étudier la convexité et les points d'inflexion de $u(x) = x^3 - 3x^2 + 2$."].join("<br><br>"),
        cours: [`${red("II. Concavité, convexité et points d'inflexion :")}`,
          `${green("Théorème (Signe de $f''$) :")} Soit $f$ deux fois dérivable sur un intervalle $I$ :\n` +
            "• Si $\\forall x \\in I,\\; f''(x) \\ge 0$, alors $\\mathcal{C}_f$ est **convexe** sur $I$ ($\\cup$, située au-dessus de ses tangentes).\n" +
            "• Si $\\forall x \\in I,\\; f''(x) \\le 0$, alors $\\mathcal{C}_f$ est **concave** sur $I$ ($\\cap$, située au-dessous de ses tangentes).\n" +
            "• Si $f''$ s'annule en $x_0 \\in I$ **en changeant de signe**, alors $I(x_0; f(x_0))$ est un **point d'inflexion** (la courbe traverse sa tangente en $x_0$)."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Citer dans l'ordre les 6 étapes d'un plan complet d'étude d'une fonction",
          tissageEnseignant:
            "- Synthétiser le plan complet d'étude de fonction (domaine, réduction, limites/branches, dérivée/tableau, $f''$, tracé)\n- Mener en direct l'étude complète d'une fonction rationnelle à asymptote oblique et d'une fonction irrationnelle / trigonométrique",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Plan d'étude et exemples complets de courbes :")}\n${green("- Exemple 1 : fonction rationnelle avec asymptote oblique :")}\n${green("- Exemple 2 : fonction irrationnelle / trigonométrique :")}`,
          evalEnseignant:
            "- Faire réaliser l'étude et le tracé complet d'une fonction rationnelle et résoudre graphiquement $f(x) = m$",
        }),
        tissageEvaluation: [
          `${red("Activité (Étude complète guidée) :")} Soit $f(x) = \\frac{x^2 - 3x + 6}{x - 2}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = (x^2 - 3x + 6)/(x - 2), asymptotes x=2 et y=x-1",
              xMin: -4,
              xMax: 8,
              yMin: -6,
              yMax: 10,
              grid: true,
              functions: [{ expr: "(x^2 - 3*x + 6)/(x - 2)", label: "Cf", color: "#2563eb" }],
              asymptotes: [
                { axis: "x", value: 2, label: "x=2", color: "#dc2626" },
                { expr: "x - 1", label: "y=x-1", color: "#15803d" },
              ],
            }) +
            "1) Vérifier que $f(x) = x - 1 + \\frac{4}{x - 2}$, puis que $\\Omega(2; 1)$ est centre de symétrie de $\\mathcal{C}_f$.\n" +
            "2) Calculer les limites aux bornes, en déduire les asymptotes et dresser le tableau de variations complet.",
          `${red("Application 2 :")} Étudier et tracer la courbe de $g(x) = \\frac{x}{2} - \\sin x$ sur $[0; 2\\pi]$ (puis sur $[-2\\pi; 2\\pi]$ par imparité).`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Plan complet d'étude d'une fonction :")}`,
          `${green("Les 6 étapes obligatoires :")}\n` +
            "1) **Domaine $D_f$** et **réduction** éventuelle (parité, périodicité, axe ou centre de symétrie).\n" +
            "2) **Limites** aux bornes du domaine et **asymptotes / branches infinies**.\n" +
            "3) **Dérivabilité**, calcul de $f'(x)$, étude du signe de $f'$ et **tableau de variations**.\n" +
            "4) **Dérivée seconde $f''(x)$** (concavité, points d'inflexion) et **position relative** $\\mathcal{C}_f$ / asymptote ($f(x) - (ax+b)$).\n" +
            "5) **Points remarquables et tangentes** (intersections avec les axes, tangentes horizontales).\n" +
            "6) **Tracé précis** dans un repère orthonormé.",
          `${green("Exemple résolu (Activité) :")} $D_f = \\mathbb{R}\\setminus\\{2\\}$. $f'(x) = 1 - \\frac{4}{(x-2)^2} = \\frac{x(x-4)}{(x-2)^2}$ : croissante sur $]-\\infty;0]$ et $[4;+\\infty[$, décroissante sur $[0;2[$ et $]2;4]$. Asymptote verticale $x=2$ et oblique $y = x - 1$ ($\\mathcal{C}_f$ au-dessus pour $x>2$).`,
          `${green("Remarque (Équation paramétrique) :")} L'étude et le tracé permettent de discuter graphiquement le nombre de solutions de $f(x) = m$ comme intersections de $\\mathcal{C}_f$ avec la droite horizontale $y = m$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 11 : « Étude des fonctions »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 11 : « Étude des fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 11 : « Étude des fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer les branches infinies des fonctions : $f(x) = x\\sqrt{\\frac{x}{x-1}}$ et $g(x) = \\frac{2x^2 - x + 1}{x + 1}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Étudier complètement et tracer $\\mathcal{C}_f$ pour $f(x) = x - \\sqrt{x^2 - 1}$.\n" +
            "• **Exercice 3 :** Étudier et tracer $h(x) = \\cos(2x) - 2\\cos x$ sur $[0; \\pi]$ (utiliser parité et $2\\pi$-périodicité).",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $f(x) = \\frac{x^3}{(x - 1)^2}$ sur $\\mathbb{R}\\setminus\\{1\\}$.\n" +
            "  1) Vérifier que $f(x) = x + 2 + \\frac{3x - 2}{(x-1)^2}$, en déduire l'asymptote oblique $(\\Delta)$ et la position de $\\mathcal{C}_f$ par rapport à $(\\Delta)$.\n" +
            "  2) Calculer $f'(x)$ et $f''(x)$, montrer l'existence d'un point d'inflexion en $x = 0$, tracer $\\mathcal{C}_f$ et discuter le nombre de solutions de $x^3 = m(x-1)^2$.",
        ].join("<br><br>"),
          }
        ]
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Combien de nombres entiers à 2 chiffres peut-on former avec $\\{1; 2; 3\\}$ ?",
          tissageEnseignant:
            "- Définir le cardinal d'un ensemble fini, les formules de $\\text{card}(A \\cup B)$, $\\text{card}(\\bar{A})$ et $\\text{card}(E\\times F)$\n- Énoncer le principe fondamental du dénombrement et dénombrer $p$-listes ($n^p$), arrangements ($A_n^p$) et permutations ($n!$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Cardinal d'un ensemble fini et principe fondamental :")}\n${red("II. $p$-listes, arrangements et permutations :")}`,
          evalEnseignant:
            "- Faire dénombrer des codes, anagrammes, tirages successifs avec/sans remise et applications/injections",
        }),
        tissageEvaluation: [`${red("Activité :")} Dans une classe de $35$ élèves, $22$ pratiquent le football, $18$ le basket et $7$ les deux sports.` +
            ggbBlock({
              type: "tree",
              title: "Arbre de choix — Principe multiplicatif",
              caption: "Distinguer les $n^p$ applications, $A_n^p$ injections et $C_n^p$ parties à $p$ éléments",
              root: {
                label: "Choix",
                children: [
                  { label: "A", prob: "n", color: "#2563eb", children: [{ label: "B1", prob: "n-1", color: "#059669" }, { label: "B2", prob: "n-1", color: "#dc2626" }] },
                  { label: "A'", prob: "n", color: "#7c3aed", children: [{ label: "B1", prob: "n-1", color: "#059669" }, { label: "B2", prob: "n-1", color: "#dc2626" }] },
                ],
              },
            }) +
            "1) Combien d'élèves pratiquent au moins un des deux sports ? Aucun des deux ?\n" +
            "2) On veut élire un bureau (Président, Secrétaire, Trésorier) pris parmi $10$ candidats (sans cumul). De combien de manières ?"].join("<br><br>"),
        cours: [`${red("I. Cardinal et principe fondamental du dénombrement :")}`,
          `${green("Propriétés des ensembles finis :")} Soient $A, B \\subset E$ finis :\n` +
            "• $\\text{card}(A \\cup B) = \\text{card}(A) + \\text{card}(B) - \\text{card}(A \\cap B)$ ; $\\text{card}(\\bar{A}) = \\text{card}(E) - \\text{card}(A)$.\n" +
            "• $\\text{card}(A \\times B) = \\text{card}(A) \\times \\text{card}(B)$ ; $\\text{card}(\\mathcal{P}(E)) = 2^{\\text{card}(E)}$.\n" +
            "• **Principe multiplicatif :** Si un choix comporte $p$ étapes ayant respectivement $n_1, n_2, \\dots, n_p$ issues indépendantes, le nombre total d'issues est $n_1 \\times n_2 \\times \\dots \\times n_p$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Combien y a-t-il d'applications de $E$ ($4$ éléments) vers $F$ ($6$ éléments) ? Combien sont injectives ?\n` +
            "2) Combien de codes à $4$ chiffres pairs distincts ? Combien d'anagrammes du mot « MAROC » et du mot « MATHÉMATIQUE » ?"].join("<br><br>"),
        cours: [`${red("II. $p$-listes, arrangements et permutations ($n \\ge 1$) :")}`,
          "• **$p$-liste ($p$-uplet, ordre + répétition) :** $n^p$ *(nombre d'applications d'un ensemble à $p$ éléments vers un ensemble à $n$ éléments ; tirages successifs **avec remise**)*.\n" +
            "• **Arrangement sans répétition ($p \\le n$, ordre + sans répétition) :** $A_n^p = n(n-1)\\cdots(n-p+1) = \\frac{n!}{(n-p)!}$ *(nombre d'**injections** ; tirages successifs **sans remise**)*.\n" +
            "• **Permutation ($p = n$) :** $n! = n(n-1)\\cdots 2 \\cdot 1$, avec $0! = 1$ *(nombre de **bijections** d'un ensemble de cardinal $n$ dans lui-même)*."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Combien de sous-ensembles à $2$ éléments possède $E = \\{a, b, c, d\\}$ ?",
          tissageEnseignant:
            "- Déduire $C_n^p = \\frac{A_n^p}{p!}$ en oubliant l'ordre d'un arrangement\n- Démontrer les propriétés de $C_n^p$ (symétrie, relation de Pascal) et démontrer par récurrence la formule du binôme de Newton\n- Synthétiser les 3 modèles de tirages et les méthodes (« au moins », « au plus »)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Combinaisons $C_n^p$, triangle de Pascal et binôme de Newton :")}\n${red("IV. Tableau de synthèse des tirages et dénombrements :")}`,
          evalEnseignant:
            "- Proposer des dénombrements mixtes (comités, mains de cartes, urnes) et calculs de coefficients binomiaux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $E$ un ensemble à $n$ éléments ($1 \\le p \\le n$).\n` +
            "1) Sachant que chaque partie à $p$ éléments donne naissance à $p!$ arrangements possibles, retrouver la relation entre $A_n^p$ et $C_n^p$.\n" +
            "2) Vérifier algébriquement la relation de Pascal : $C_n^{p-1} + C_n^p = C_{n+1}^p$.",
          `${red("Application 2 :")} Une urne contient $5$ boules blanches, $4$ rouges et $3$ vertes.\n` +
            "On tire **simultanément** $3$ boules. Dénombrer les tirages contenant :\n" +
            "1) $3$ boules de même couleur ; 2) $3$ boules de couleurs deux à deux distinctes ; 3) **au moins** une boule blanche.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Combinaisons et binôme de Newton :")}`,
          `${green("Définition & Propriétés :")} Le nombre de **parties à $p$ éléments** (tirage simultané, **sans ordre et sans répétition**) d'un ensemble à $n$ éléments ($0 \\le p \\le n$) est :\n` +
            "$$C_n^p = \\binom{n}{p} = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$$\n" +
            "• **Symétrie :** $C_n^p = C_n^{n-p}$ ($C_n^0 = C_n^n = 1$, $C_n^1 = n$). **Relation de Pascal :** $C_n^{p-1} + C_n^p = C_{n+1}^p$.",
          `${green("Démonstration (Pascal) :")} $C_n^{p-1} + C_n^p = \\frac{n!}{(p-1)!(n-p+1)!} + \\frac{n!}{p!(n-p)!} = \\frac{n!\\,[p + (n-p+1)]}{p!(n-p+1)!} = \\frac{(n+1)!}{p!(n+1-p)!} = C_{n+1}^p$.`,
          `${green("Formule du binôme de Newton :")} Pour tous réels $a, b$ et $n \\in \\mathbb{N}^*$ : $(a+b)^n = \\sum_{k=0}^n C_n^k a^{n-k}b^k$ *(pour $a=b=1$, on retrouve $\\sum_{k=0}^n C_n^k = 2^n = \\text{card}(\\mathcal{P}(E))$)*.\n` +
            '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Type de tirage ($p$ parmi $n$)</th><th>Ordre ?</th><th>Répétition ?</th><th>Outil mathématique</th><th>Formule</th></tr>' +
            "<tr><td>Successif <b>avec remise</b></td><td>Oui</td><td>Oui</td><td>$p$-liste</td><td>$n^p$</td></tr>" +
            "<tr><td>Successif <b>sans remise</b></td><td>Oui</td><td>Non</td><td>Arrangement</td><td>$A_n^p$</td></tr>" +
            "<tr><td><b>Simultané</b></td><td>Non</td><td>Non</td><td>Combinaison</td><td>$C_n^p$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 12 : « Dénombrement »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 12 : « Dénombrement »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 12 : « Dénombrement »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{N}$ : $A_n^2 = 72$ et $C_n^2 + C_n^3 = 10n$.\n" +
            "• **Exercice 2 :** Développer $(2x - 1)^5$ et trouver le coefficient de $x^3$ dans $(x + \\frac{2}{x})^7$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Une urne contient $4$ boules blanches numérotées $1,1,2,3$ et $3$ noires numérotées $1,2,2$. On tire **successivement sans remise** $3$ boules.\n" +
            "  Dénombrer les tirages : 1) Unicolores ; 2) Contenant au moins une noire ; 3) Dont la somme des numéros vaut $5$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** 1) Montrer par récurrence que $\\forall n \\ge 1$, $\\sum_{k=0}^n (-1)^k C_n^k = 0$ et en déduire la somme des $C_n^k$ d'indices pairs.\n" +
            "  2) Soit $E$ de cardinal $n$. Dénombrer les couples $(A; B) \\in \\mathcal{P}(E)^2$ tels que $A \\subset B$ (réponse : $3^n$).",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
