import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S1: FicheSeedRecord[] = [
  // 2EXP-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Limites et continuité",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la continuité d'une fonction en un point $x_0$ (à droite/gauche) et sur un intervalle.\n- Déterminer l'image d'un intervalle par une fonction continue et appliquer le Théorème des Valeurs Intermédiaires (TVI) pour prouver l'existence et l'unicité d'une solution de $f(x) = 0$.\n- Appliquer le théorème de la fonction réciproque $f^{-1}$, déterminer son expression et manipuler la racine $n$-ième $\\sqrt[n]{x}$ et les puissances rationnelles.",
    programContents:
      "- Continuité en un point, à droite, à gauche, sur un intervalle (polynômes, rationnelles, trigonométriques, composées).\n- Image d'un intervalle par une fonction continue et TVI (dichotomie).\n- Fonction réciproque $f^{-1}$ et symétrie graphique par rapport à $y = x$.\n- Fonction racine $n$-ième $\\sqrt[n]{x}$ et puissances rationnelles $x^r$.",
    pedagogicalGuidelines: "Ne pas exiger la définition $(\\varepsilon, \\alpha)$ ni la fonction $\\arctan$ approfondie (réservées aux Sciences Mathématiques).",
    prerequisites: "- Limites et dérivation (1BAC Sc. Exp).",
    extensions: "- Dérivation, suites, fonctions $\\ln$ et $\\exp$ (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Relier continuité en $x_0$ et limite finie, traiter les fonctions par morceaux, puis appliquer le TVI à l'existence/unicité de solutions.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Continuité en un point et sur un intervalle :")}\n${red("2) Image d'un intervalle et TVI :")}`,
          evalEnseignant: "- Proposer des études de continuité et des applications du TVI typées Examen National.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 + 2x - 4$. Montrer que l'équation $f(x) = 0$ admet une unique solution $\\alpha \\in ]1; 2[$ et vérifier que $1 < \\alpha < 1{,}25$.`,
          `${red("Application :")} Déterminer $a \\in \\mathbb{R}$ pour que $g(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{si } x \\neq 3 \\\\ a & \\text{si } x = 3 \\end{cases}$ soit continue en $3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Continuité :")}`,
          "• $f$ est **continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ (soit $\\lim_{x_0^+} f = \\lim_{x_0^-} f = f(x_0)$).\n" +
            "• Polynômes, rationnelles, $\\sin, \\cos$ sont continus sur tout intervalle de leur domaine ; $\\sqrt{u}$ est continue là où $u$ est continue positive.",
          `${red("2) Image d'un intervalle et TVI :")}`,
          "• Si $f$ est **continue** sur $[a; b]$, alors $f([a;b])$ est un segment $[m; M]$. Si elle est **strictement monotone**, $f([a; b]) = [f(a); f(b)]$ (si croissante) ou $[f(b); f(a)]$ (si décroissante).\n" +
            "• **TVI :** Si $f$ est continue et strictement monotone sur $[a;b]$ et $f(a)\\cdot f(b) < 0$, alors $f(x) = 0$ admet une **unique solution $\\alpha \\in ]a; b[$**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter le théorème de la fonction réciproque $f^{-1}$ (calcul explicite pour des cas simples et tracé symétrique) et la fonction $\\sqrt[n]{x}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Fonction réciproque $f^{-1}$ :")}\n${red("4) Fonction racine $n$-ième $\\sqrt[n]{x}$ :")}`,
          evalEnseignant: "- Proposer des recherches de $f^{-1}(x)$, simplifications avec $\\sqrt[3]{x}$ et résolutions d'équations irrationnelles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^2 - 2x + 3$ sur $I = [1; +\\infty[$. Montrer que $f$ admet une fonction réciproque $f^{-1}$ définie sur $J = [2; +\\infty[$ et déterminer $f^{-1}(x)$.` +
            ggbBlock({
              type: "plot",
              caption: "Symétrie de f(x) = x^2 sur [0;+∞[ et f^(-1)(x) = sqrt(x) par rapport à y = x",
              xMin: -0.5,
              xMax: 4,
              yMin: -0.5,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "x^2", label: "x^2", color: "#2563eb", domain: [0, 2] },
                { expr: "sqrt(x)", label: "sqrt(x)", color: "#dc2626", domain: [0, 4] },
                { expr: "x", label: "y=x", color: "#94a3b8", dashed: true },
              ],
            }),
          `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ : $\\sqrt[3]{x - 1} = 2$ et comparer $\\sqrt[3]{2}$ et $\\sqrt[4]{3}$.\n` +
            "2) Calculer $\\lim_{x\\to +\\infty} (\\sqrt[3]{x^3 + x^2} - x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Fonction réciproque :")}`,
          "Si $f$ est **continue et strictement monotone** sur $I$, elle admet une fonction réciproque $f^{-1}$ définie sur $J = f(I)$, continue, de **même monotonie** que $f$, et dont la courbe est symétrique de $\\mathcal{C}_f$ par rapport à $y = x$.",
          `${red("4) Racine $n$-ième ($n \\in \\mathbb{N}^*$) :")}`,
          "$\\sqrt[n]{x} = y \\iff x = y^n$ (pour $x \\ge 0, y \\ge 0$). Règles : $(\\sqrt[n]{a})^n = a$, $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$, $a^{p/q} = \\sqrt[q]{a^p}$ ($a>0$).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices du Bac National PC/SVT combinant continuité, TVI et fonction réciproque $\\sqrt[3]{x}$."),
    ],
  },

  // 2EXP-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et étude de fonctions",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée d'une fonction composée $(g \\circ f)'$, de $f^{-1}$ (en un point ou sur un intervalle) et de $\\sqrt[n]{u}$.\n- Déterminer les branches infinies, la concavité, les points d'inflexion ($f''$) et les éléments de symétrie.\n- Conduire une étude complète d'une fonction en combinant dérivée, TVI et courbe.",
    programContents:
      "- Rappels sur la dérivabilité, tangentes et demi-tangentes.\n- Dérivée d'une fonction composée $(g \\circ f)'$ et dérivée de la fonction réciproque $(f^{-1})'$.\n- Dérivée de $\\sqrt[n]{u}$ et puissances rationnelles.\n- Branches infinies, concavité, points d'inflexion et plan complet d'étude.",
    pedagogicalGuidelines: "STRICTEMENT PAS de théorème de Rolle, ni de TAF, ni d'IAF en PC/SVT.",
    prerequisites: "- Limites et continuité (2BAC PC-SVT), dérivation (1BAC).",
    extensions: "- Fonctions $\\ln$, $\\exp$, primitives et intégrales (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider la dérivabilité (demi-tangentes verticales/anguleuses), établir $(g \\circ f)'$ et $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Dérivabilité, composée et fonction réciproque $f^{-1}$ :")}\n${red("2) Dérivée de $\\sqrt[n]{u(x)}$ :")}`,
          evalEnseignant: "- Proposer des calculs de dérivées composées et de $(f^{-1})'(y_0)$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 + 2x$ sur $\\mathbb{R}$. Vérifier que $f$ admet une réciproque $f^{-1}$, calculer $f(1)$ puis $(f^{-1})'(3)$.`,
          `${red("Application :")} Calculer $g'(x)$ pour $g(x) = \\sqrt[3]{x^2 + 1}$ et étudier la dérivabilité de $h(x) = \\sqrt{x^2 - 1}$ à droite en $x = 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Dérivée d'une composée et de $f^{-1}$ :")}`,
          "• **Composée :** $(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$.\n" +
            "• **Réciproque :** Si $f$ est dérivable en $x_0$ avec $f'(x_0) \\neq 0$, alors $(f^{-1})'(f(x_0)) = \\frac{1}{f'(x_0)}$. (Si $f'(x_0) = 0$, demi-tangente verticale en $f(x_0)$).",
          `${red("2) Dérivée de $\\sqrt[n]{u}$ :")}`,
          "Pour $u$ dérivable et $u > 0$ : $(\\sqrt[n]{u})' = \\frac{u'}{n (\\sqrt[n]{u})^{n-1}} = \\frac{1}{n} u' u^{\\frac{1}{n} - 1}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider concavité, points d'inflexion, asymptotes obliques/branches paraboliques et tracer $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Concavité, branches infinies et tracé :")}`,
          evalEnseignant: "- Proposer une étude complète typée Examen National PC/SVT avec tracé de $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier les variations et les branches infinies de $f(x) = x - 2\\sqrt{x}$ sur $[0; +\\infty[$, puis tracer $\\mathcal{C}_f$.`,
          `${red("Application :")} Étudier la concavité et les points d'inflexion de $g(x) = x^4 - 6x^2 + 2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Concavité et étude complète :")}`,
          "• $f'' > 0 \\implies$ convexe ; $f'' < 0 \\implies$ concave ; changement de signe de $f'' \\implies$ point d'inflexion.\n" +
            "• Plan d'étude : 1) Domaine et limites ; 2) Branches infinies ; 3) Dérivée et tableau de variations ; 4) Inflexions et tangentes ; 5) Tracé.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices d'annales PC/SVT sur étude de fonctions irrationnelles et réciproque $f^{-1}$."),
    ],
  },

  // 2EXP-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la limite d'une suite via les suites de référence ($q^n, n^\\alpha$) et les théorèmes de comparaison / convergence monotone.\n- Étudier une suite récurrente $u_{n+1} = f(u_n)$ (bornitude et monotonie par récurrence, convergence, équation $f(\\ell) = \\ell$).\n- Exprimer $u_n$ en fonction de $n$ à l'aide d'une suite auxiliaire géométrique ou arithmétique.",
    programContents:
      "- Limite d'une suite numérique : suites de référence ($n^p, \\sqrt{n}, q^n$).\n- Opérations sur les limites et critères de convergence (monotone bornée, gendarme).\n- Suites récurrentes $u_{n+1} = f(u_n)$ ($f$ continue sur un intervalle stable $I$).\n- Suites auxiliaires.",
    pedagogicalGuidelines: "En PC/SVT, privilégier les suites auxiliaires et les inégalités par récurrence ($|u_{n+1}-\\ell| \\le k|u_n-\\ell|$ donnée). Suites adjacentes et IAF sont hors programme.",
    prerequisites: "- Suites (1BAC), continuité et dérivation (2BAC PC-SVT).",
    extensions: "- Suites couplées à une fonction $\\ln$ ou $\\exp$ dans le Problème du Bac.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir les limites de $q^n$ et $n^\\alpha$, puis énoncer les critères de convergence (monotone bornée, encadrement).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limites de suites et théorèmes de convergence :")}`,
          evalEnseignant: "- Proposer des calculs de limites de suites et preuves de convergence monotone.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer $\\lim_{n\\to +\\infty} \\left(\\frac{2}{3}\\right)^n$, $\\lim_{n\\to +\\infty} \\frac{5^n - 3^n}{5^n + 2^n}$ et $\\lim_{n\\to +\\infty} \\frac{n + (-1)^n}{n + 1}$.`,
          `${red("Application :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$. Montrer que $u_n \\le 6$ et que $(u_n)$ est croissante. Que peut-on conclure ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limites et critères de convergence :")}`,
          "• $\\lim q^n = 0$ si $|q| < 1$ ; $+\\infty$ si $q > 1$ ; $1$ si $q = 1$ ; n'existe pas si $q \\le -1$.\n" +
            "• Toute suite **croissante et majorée** (ou **décroissante et minorée**) est **convergente**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Traiter les deux méthodes classiques de l'Examen National : suite auxiliaire géométrique/arithmétique et limite de $u_{n+1} = f(u_n)$ par continuité de $f$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Suites $u_{n+1} = f(u_n)$ et suites auxiliaires :")}`,
          evalEnseignant: "- Proposer deux exercices typés Examen National PC/SVT ($u_{n+1} = \\frac{au_n+b}{cu_n+d}$ et $u_{n+1} = f(u_n)$ issu d'une étude de fonction).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 3$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$.\n` +
            "1) Montrer par récurrence que $u_n > 1$ et que $(u_n)$ est décroissante.\n" +
            "2) En posant $v_n = \\frac{u_n - 1}{u_n + 2}$, montrer que $(v_n)$ est géométrique de raison $\\frac{2}{5}$ et calculer $\\lim u_n$.",
          `${red("Application :")} Soit $w_0 = \\frac{1}{2}$ et $w_{n+1} = \\sqrt{w_n + 2}$. Étudier la convergence de $(w_n)$ et calculer sa limite via $f(\\ell) = \\ell$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Convergence de $u_{n+1} = f(u_n)$ :")}`,
          "Si $f$ est **continue sur $I$**, $f(I) \\subset I$, $u_0 \\in I$ et $(u_n)$ **converge vers $\\ell \\in I$**, alors $\\ell$ est solution de **$f(\\ell) = \\ell$**.\n" +
            "• Méthode d'inégalité récurrente : si $|u_{n+1}-\\ell| \\le k|u_n-\\ell|$ ($0 < k < 1$), alors $|u_n-\\ell| \\le k^n|u_0-\\ell| \\to 0$, d'où $\\lim u_n = \\ell$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices d'annales du Bac National PC/SVT sur les suites numériques."),
    ],
  },

  // 2EXP-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser les propriétés algébriques de $\\ln$, résoudre des équations et inéquations et dériver $\\ln(u(x))$.\n- Connaître et utiliser les limites usuelles ($\\lim_{x\\to 0^+} x\\ln x = 0$, $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$, $\\lim_{x\\to 1}\\frac{\\ln x}{x-1} = 1$).\n- Étudier des fonctions comportant $\\ln$ selon le schéma classique (fonction auxiliaire $g$ puis $f$) et utiliser le logarithme décimal $\\log$.",
    programContents:
      "- Définition, propriétés algébriques et équations avec $\\ln$.\n- Limites remarquables et dérivée de $\\ln(u)$.\n- Étude de fonctions avec $\\ln$.\n- Logarithme décimal $\\log(x) = \\frac{\\ln x}{\\ln 10}$ (pH, décibels).",
    pedagogicalGuidelines: "Utiliser systématiquement la structure en deux parties (fonction auxiliaire $g$ pour le signe, puis étude de $f$) des sujets du Baccalauréat National.",
    prerequisites: "- Continuité et dérivation (2BAC PC-SVT).",
    extensions: "- Fonctions exponentielles et calcul intégral (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter la définition de $\\ln$, ses propriétés algébriques, équations/inéquations et le calcul de $(\\ln u)'$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition, propriétés algébriques et équations :")}\n${red("2) Dérivée et logarithme décimal :")}`,
          evalEnseignant: "- Proposer des équations/inéquations avec $\\ln$ (avec recherche préalable du domaine de validité!).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Simplifier $\\ln(e^2\\sqrt{e}) + \\ln\\left(\\frac{1}{e^3}\\right)$ et résoudre $\\ln(2x - 1) \\ge \\ln(x + 3)$.`,
          `${red("Application :")} Déterminer $D_f$ et calculer $f'(x)$ pour $f(x) = \\ln(x^2 + 1)$ et $g(x) = x\\ln x - x$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Fonction $\\ln$ et propriétés :")}`,
          "$\ln$ est définie et strictement croissante sur $]0; +\\infty[$, avec $\\ln 1 = 0$, $\\ln e = 1$, $\\ln(ab)=\\ln a+\\ln b$, $\\ln(a/b)=\\ln a-\\ln b$, $\\ln(a^n)=n\\ln a$.",
          `${red("2) Dérivée et logarithme décimal :")}`,
          "• $(\\ln x)' = \\frac{1}{x}$ ; $(\\ln u)' = \\frac{u'}{u}$ ($u>0$).\n" +
            "• **Logarithme décimal :** $\\log(x) = \\frac{\\ln x}{\\ln 10}$ ($\\log(10^n) = n$, utilisé en chimie $\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Maîtriser les limites usuelles de $\\ln$ et étudier une fonction complète typée Examen National.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Limites remarquables et étude de fonction :")}`,
          evalEnseignant: "- Proposer un problème d'analyse typé Bac PC/SVT avec $g(x) = x - 1 - \\ln x$ puis $f$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $\\lim_{x\\to +\\infty} (x - \\ln x)$, $\\lim_{x\\to 0^+} (x\\ln x - 2x)$ et $\\lim_{x\\to +\\infty} \\frac{\\ln(x+1)}{\\sqrt{x}}$.`,
          `${red("Application :")} Étudier $f(x) = x - 1 + \\frac{\\ln x}{x}$ sur $]0; +\\infty[$ (asymptote oblique $y = x - 1$, signe de $g(x) = x^2 + 1 - \\ln x$).`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Limites usuelles de $\\ln$ :")}`,
          "$\\lim_{0^+} \\ln x = -\\infty$ ; $\\lim_{+\\infty} \\ln x = +\\infty$ ; $\\lim_{+\\infty}\\frac{\\ln x}{x^n} = 0$ ; $\\lim_{0^+} x^n\\ln x = 0$ ; $\\lim_{x\\to 1}\\frac{\\ln x}{x-1} = 1$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer deux problèmes d'annales du Bac PC/SVT autour de $\\ln$ avec asymptote oblique, TVI et courbe."),
    ],
  },

  // 2EXP-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la fonction $\\exp(x) = e^x$, ses propriétés algébriques, équations/inéquations et dérivée $(e^u)' = u'e^u$.\n- Calculer les limites remarquables ($\\lim_{+\\infty}\\frac{e^x}{x^n}=+\\infty$, $\\lim_{-\\infty}x^n e^x = 0$, $\\lim_0\\frac{e^x-1}{x}=1$).\n- Étudier des fonctions exponentielles (problème d'analyse du Bac) et connaître $a^x = e^{x\\ln a}$.",
    programContents:
      "- Fonction exponentielle népérienne : propriétés, dérivée, limites de référence.\n- Étude complète de fonctions comportant $\\exp$ et $\\ln$.\n- Exponentielle de base $a$.",
    pedagogicalGuidelines: "Préparer directement les élèves au Problème d'Analyse de l'Examen National PC/SVT.",
    prerequisites: "- Fonctions logarithmes (2BAC PC-SVT).",
    extensions: "- Primitives, intégrales et équations différentielles (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter $\\exp = \\ln^{-1}$, propriétés algébriques, équations/inéquations et dérivation $(e^u)' = u'e^u$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition, propriétés et dérivée de $\\exp$ :")}\n${red("2) Limites remarquables et exponentielle de base $a$ :")}`,
          evalEnseignant: "- Proposer des résolutions d'équations, limites et calculs de dérivées.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $e^{2x} - 5e^x + 6 = 0$ et $e^x - e^{-x} > 0$, puis calculer $\\lim_{x\\to -\\infty} (2x + 1)e^x$ et $\\lim_{x\\to +\\infty} (e^x - 3x)$.`,
          `${red("Application :")} Soit $f(x) = (x - 1)e^x + x$. Calculer les limites en $\\pm\\infty$, les branches infinies, $f'(x)$ et dresser le tableau de variations.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Propriétés et dérivée :")}`,
          "$e^x > 0$ pour tout $x \\in \\mathbb{R}$, $e^0 = 1$, $e^{a+b} = e^a e^b$, $(e^u)' = u'e^u$.",
          `${red("2) Limites usuelles :")}`,
          "$\\lim_{-\\infty} e^x = 0$ ; $\\lim_{+\\infty} e^x = +\\infty$ ; $\\lim_{+\\infty} \\frac{e^x}{x^n} = +\\infty$ ; $\\lim_{-\\infty} x^n e^x = 0$ ; $\\lim_{x\\to 0}\\frac{e^x - 1}{x} = 1$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer un sujet complet d'Examen National PC/SVT avec fonction exponentielle et suite récurrente $u_{n+1} = f(u_n)$."),
    ],
  },

  // 2EXP-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions primitives",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les primitives d'une fonction continue sur un intervalle donné.\n- Reconnaître les formes usuelles ($u'u^n$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{\\sqrt{u}}$, trigonométriques) et trouver l'unique primitive vérifiant $F(x_0) = y_0$.",
    programContents:
      "- Définition et théorème d'existence des primitives d'une fonction continue.\n- Ensemble des primitives ($F(x) + c$, $c \\in \\mathbb{R}$) et condition initiale.\n- Tableau des primitives usuelles et formes composées.",
    pedagogicalGuidelines: "Insister sur la vérification systématique par dérivation inverse. Le changement de variable général relève des SM.",
    prerequisites: "- Dérivation, $\\ln$, $\\exp$ (2BAC PC-SVT).",
    extensions: "- Calcul intégral et équations différentielles (2BAC PC-SVT S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir la primitive comme opération inverse de la dérivation, dresser le tableau des primitives usuelles et entraîner à la reconnaissance de $u'$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition et condition initiale :")}\n${red("2) Tableau des primitives usuelles et composées :")}`,
          evalEnseignant: "- Proposer des recherches de primitives variées ($u'u^n, \\frac{u'}{u}, u'e^u$) et vérification par dérivation.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer une primitive de $f(x) = 3x^2 - \\frac{2}{x} + e^{2x}$ sur $]0; +\\infty[$ puis celle qui s'annule en $1$.`,
          `${red("Application :")} Trouver les primitives de : $g(x) = x(x^2 + 1)^4$ ; $h(x) = \\frac{e^x}{e^x + 1}$ ; $k(x) = \\frac{\\ln x}{x}$ ; $m(x) = \\sin(3x - 1)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et unicité :")}`,
          "$F$ est une **primitive** de $f$ sur $I$ ssi $F$ est dérivable sur $I$ et $\\forall x \\in I,\\; F'(x) = f(x)$. Toutes les primitives diffèrent d'une constante $c \\in \\mathbb{R}$, et une seule vérifie $F(x_0) = y_0$.",
          `${red("2) Primitives usuelles :")}`,
          "• $u' u^r \\to \\frac{u^{r+1}}{r+1}$ ($r \\neq -1$) ; • $\\frac{u'}{u} \\to \\ln|u|$ ; • $\\frac{u'}{2\\sqrt{u}} \\to \\sqrt{u}$ ; • $u' e^u \\to e^u$ ; • $u'\\cos u \\to \\sin u$ ; • $u'\\sin u \\to -\\cos u$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices typés Examen National (vérifier que $H$ est une primitive de $h$ par dérivation, ou décomposer une fraction simple)."),
    ],
  },
];
