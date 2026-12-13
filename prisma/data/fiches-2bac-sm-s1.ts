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
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S1: FicheSeedRecord[] = [
  // 2SM-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Limites et continuité",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la continuité en un point, à droite/gauche, et sur un intervalle (opérations, composée).\n- Déterminer l'image d'un intervalle et appliquer le Théorème des Valeurs Intermédiaires (TVI) et la méthode de dichotomie.\n- Appliquer le théorème de la bijection, étudier $f^{-1}$, la racine $n$-ième $\\sqrt[n]{x}$ et la fonction $\\arctan x$.",
    programContents:
      "- Continuité en un point et sur un intervalle ; prolongement par continuité.\n- Image d'un intervalle (segment) par une fonction continue ; TVI et dichotomie.\n- Théorème de la bijection et fonction réciproque $f^{-1}$.\n- Fonctions $\\sqrt[n]{x}$ ($n \\in \\mathbb{N}^*$) et $\\arctan x$.",
    pedagogicalGuidelines: "Démontrer les propriétés exigées par les OP SM (image d'un intervalle, propriétés de $\\sqrt[n]{x}$, $\\arctan x + \\arctan(1/x) = \\pm\\frac{\\pi}{2}$). Développements limités et L'Hôpital sont hors programme.",
    prerequisites: "- Limites et fonctions (1BAC SM).",
    extensions: "- Dérivation, suites, fonctions $\\ln$ et $\\exp$ (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Formaliser la continuité en $x_0$ (à droite/gauche), la continuité d'une composée et l'image d'un intervalle pour énoncer le TVI.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Continuité en un point et sur un intervalle :")}\n${red("2) Image d'un intervalle et Théorème des Valeurs Intermédiaires :")}`,
          evalEnseignant: "- Proposer des études de continuité et des preuves d'existence/unicité de solutions d'équations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Montrer que l'équation $x^3 + x - 1 = 0$ admet une unique solution $\\alpha \\in ]0; 1[$, puis encadrer $\\alpha$ à $0{,}25$ près par dichotomie.`,
          `${red("Application :")} Étudier la continuité de $f(x) = \\frac{\\sin(x - 1)}{x^2 - 1}$ ($x\\neq \\pm 1$) prolongée en $x = 1$ par $f(1) = \\frac{1}{2}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Continuité :")}`,
          "• $f$ est **continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ (soit $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$).\n" +
            "• Si $f$ est continue sur $I$ et $g$ continue sur $J$ avec $f(I) \\subset J$, alors $g \\circ f$ est continue sur $I$.",
          `${red("2) Image d'un intervalle et TVI :")}`,
          "• L'image d'un intervalle $[a; b]$ par une fonction continue est un segment $[m; M]$.\n" +
            "• **TVI :** Si $f$ est continue sur $[a;b]$ et $k$ est compris entre $f(a)$ et $f(b)$, il existe $c \\in [a;b]$ tel que $f(c) = k$. Si de plus $f$ est **strictement monotone**, $c$ est **unique**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Énoncer le théorème de la bijection, tracer $(C_{f^{-1}})$ par symétrie, puis étudier $\\sqrt[n]{x}$ et $\\arctan x$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Fonction réciproque $f^{-1}$ :")}\n${red("4) Racine $n$-ième $\\sqrt[n]{x}$ et fonction $\\arctan$ :")}`,
          evalEnseignant: "- Proposer des recherches de $f^{-1}(x)$, simplifications avec $\\sqrt[n]{x}$ et équations/limites avec $\\arctan$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer les courbes de $\\tan$ sur $]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[$ et de sa réciproque $\\arctan$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              caption: "Symétrie entre f(x) = x^3 sur [0;2] et sa réciproque x^(1/3) par rapport à y = x",
              xMin: -0.5,
              xMax: 4,
              yMin: -0.5,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "x^3", label: "x^3", color: "#2563eb", domain: [0, 1.58] },
                { expr: "nthRoot(x, 3)", label: "x^(1/3)", color: "#dc2626", domain: [0, 4] },
                { expr: "x", label: "y=x", color: "#94a3b8", dashed: true },
              ],
            }),
          `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ : $\\sqrt[3]{x + 1} - \\sqrt[3]{x - 1} = 1$ ; $\\arctan(2x) + \\arctan(x) = \\frac{\\pi}{4}$.\n` +
            "2) Montrer que $\\forall x > 0,\\; \\arctan(x) + \\arctan\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Théorème de la bijection :")}`,
          "Si $f$ est **continue et strictement monotone** sur un intervalle $I$, elle réalise une **bijection** de $I$ sur $J = f(I)$. Sa réciproque $f^{-1} : J \\to I$ est continue et de **même monotonie** que $f$, et $(C_{f^{-1}})$ est symétrique de $(C_f)$ par rapport à $y = x$.",
          `${red("4) Fonctions $\\sqrt[n]{x}$ et $\\arctan x$ :")}`,
          "• Pour $n \\in \\mathbb{N}^*$, $\\sqrt[n]{\\cdot} : \\mathbb{R}^+ \\to \\mathbb{R}^+$ est la réciproque de $x \\mapsto x^n$ ($\\sqrt[n]{x} = x^{1/n}$). Limites : $\\lim_{x\\to +\\infty}\\sqrt[n]{x} = +\\infty$.\n" +
            "• $\\arctan : \\mathbb{R} \\to ]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[$ est impaire, strictement croissante, avec $\\lim_{\\pm\\infty}\\arctan x = \\pm\\frac{\\pi}{2}$ et $\\lim_{x\\to 0}\\frac{\\arctan x}{x} = 1$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de limites avec $\\sqrt[n]{u(x)}$ (conjugué d'ordre $n$), équations avec $\\arctan$ et suites implicites TVI."),
    ],
  },

  // 2SM-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et applications",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée d'une composée $(g \\circ f)'$ et de la réciproque $(f^{-1})'$ (en particulier $(\\arctan x)' = \\frac{1}{1+x^2}$ et $(\\sqrt[n]{x})' = \\frac{1}{n}x^{\\frac{1}{n}-1}$).\n- Démontrer et appliquer le théorème de Rolle, le Théorème des Accroissements Finis (TAF) et l'Inégalité des Accroissements Finis (IAF).\n- Conduire l'étude complète d'une fonction.",
    programContents:
      "- Dérivabilité en un point, sur un intervalle ; dérivée d'une composée.\n- Dérivabilité de $f^{-1}$ : $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$.\n- Dérivée de $\\sqrt[n]{u}$ et $\\arctan(u)$.\n- Théorème de Rolle, TAF et IAF (et application aux suites $u_{n+1} = f(u_n)$).",
    pedagogicalGuidelines: "Insister sur l'utilisation de l'IAF $|f(x)-f(y)| \\le k|x-y|$ pour majorer $|u_{n+1}-\\ell| \\le k|u_n-\\ell|$ dans les suites récurrentes.",
    prerequisites: "- Dérivabilité (1BAC SM), limites et continuité (2BAC SM).",
    extensions: "- Suites numériques, $\\ln$, $\\exp$, intégrales (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir la formule de dérivation de $f^{-1}$ par taux d'accroissement et l'appliquer à $\\sqrt[n]{x}$ et $\\arctan x$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Dérivée d'une composée et de la fonction réciproque $f^{-1}$ :")}\n${red("2) Dérivées de $\\sqrt[n]{u}$ et $\\arctan u$ :")}`,
          evalEnseignant: "- Proposer des études de dérivabilité de $f^{-1}$ (dont tangentes verticales aux points où $f'=0$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} En posant $y = \\arctan x \\iff x = \\tan y$, dériver l'identité $\\tan(\\arctan x) = x$ pour établir $(\\arctan x)' = \\frac{1}{1 + x^2}$.`,
          `${red("Application :")} Soit $f(x) = x + \\sqrt{x^2 + 1}$. Étudier sa bijectivité sur $\\mathbb{R}$ vers $]0; +\\infty[$, puis calculer $(f^{-1})'(2)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Dérivée de $f^{-1}$ :")}`,
          "Si $f$ réalise une bijection de $I$ sur $J$, dérivable en $x_0 \\in I$ avec $f'(x_0) \\neq 0$, alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et :\n" +
            "$$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'(f^{-1}(y_0))}$$\n" +
            "(Si $f'(x_0) = 0$, $(C_{f^{-1}})$ admet une demi-tangente verticale en $y_0$).",
          `${red("2) Nouvelles formules :")}`,
          "• $(\\arctan u)' = \\frac{u'}{1 + u^2}$ ; • $(u^r)' = r u' u^{r-1}$ pour tout $r \\in \\mathbb{Q}^*$ ($u > 0$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Démontrer Rolle, puis en déduire le TAF via la fonction auxiliaire $\\varphi(x) = f(x) - f(a) - \\frac{f(b)-f(a)}{b-a}(x-a)$, et l'IAF.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Théorème de Rolle :")}\n${red("4) Théorème et Inégalité des Accroissements Finis (TAF / IAF) :")}`,
          evalEnseignant: "- Proposer des preuves d'inégalités via TAF/IAF (ex. $\\frac{x}{1+x^2} < \\arctan x < x$ pour $x>0$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Appliquer le TAF à $f(t) = \\arctan t$ sur $[0; x]$ ($x > 0$) pour encadrer $\\arctan x$ entre $\\frac{x}{1+x^2}$ et $x$.`,
          `${red("Application :")} 1) Montrer par Rolle que $x^5 + 5x + 1 = 0$ admet au plus une racine réelle.\n` +
            "2) En appliquant l'IAF à $g(x) = \\cos x$, montrer que $\\forall x, y \\in \\mathbb{R},\\; |\\cos x - \\cos y| \\le |x - y|$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Théorème de Rolle :")}`,
          "Si $f$ est **continue sur $[a; b]$**, **dérivable sur $]a; b[$** et **$f(a) = f(b)$**, alors il existe $c \\in ]a; b[$ tel que **$f'(c) = 0$**.",
          `${red("4) Théorème des Accroissements Finis (TAF) et IAF :")}`,
          "• **TAF :** Si $f$ est continue sur $[a; b]$ et dérivable sur $]a; b[$, $\\exists c \\in ]a; b[,\\; f(b) - f(a) = f'(c)(b - a)$.\n" +
            "• **IAF :** Si de plus $\\forall t \\in ]a; b[,\\; |f'(t)| \\le M$, alors **$|f(b) - f(a)| \\le M |b - a|$**.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices combinant TAF/IAF, suites récurrentes et études de fonctions avec $\\arctan$ et $\\sqrt[n]{x}$."),
    ],
  },

  // 2SM-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la limite d'une suite via les limites usuelles, théorèmes de comparaison/encadrement et convergence monotone.\n- Étudier deux suites adjacentes et les suites extraites ($u_{2n}, u_{2n+1}$).\n- Étudier complètement une suite récurrente $u_{n+1} = f(u_n)$ à l'aide de $f(\\ell) = \\ell$ et de l'IAF.",
    programContents:
      "- Limite d'une suite numérique : définitions, opérations, théorèmes d'ordre.\n- Théorème de convergence monotone et suites adjacentes.\n- Suites récurrentes $u_{n+1} = f(u_n)$ : point fixe par continuité de $f$, utilisation de l'IAF.\n- Suites de référence ($q^n, n^\\alpha$) et sous-suites ($u_{2n}, u_{2n+1}$).",
    pedagogicalGuidelines: "Relier systématiquement la limite d'une suite récurrente à la continuité de $f$ ($\\lim u_n = \\ell \\implies f(\\ell)=\\ell$). Bolzano-Weierstrass et Cauchy sont hors programme.",
    prerequisites: "- Suites (1BAC SM), continuité et IAF (2BAC SM).",
    extensions: "- Sommes de Riemann (Calcul intégral 2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Formaliser la limite finie/infinie d'une suite, énoncer les critères de convergence monotone et démontrer le théorème des suites adjacentes.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limite d'une suite et critères de convergence :")}\n${red("2) Suites adjacentes et suites extraites :")}`,
          evalEnseignant: "- Proposer des calculs de limites de suites et des preuves de convergence par suites adjacentes (ex. $\\sum \\frac{1}{k!}$ ou $e$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $u_n = \\sum_{k=1}^n \\frac{1}{k^2}$ et $v_n = u_n + \\frac{1}{n}$. Montrer que $(u_n)$ et $(v_n)$ sont adjacentes.`,
          `${red("Application :")} Calculer $\\lim_{n\\to +\\infty} \\frac{3^n - 2^n}{3^n + 5^n}$ et montrer que $w_n = \\sum_{k=1}^n \\frac{1}{n+k}$ est croissante et majorée par $1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Théorèmes de convergence :")}`,
          "• $\\lim q^n = 0$ ssi $|q| < 1$ ; $+\\infty$ ssi $q > 1$. • **Convergence monotone :** Toute suite croissante et majorée (resp. décroissante et minorée) est **convergente**.\n" +
            "• **Encadrement :** Si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$.",
          `${red("2) Suites adjacentes et suites extraites :")}`,
          "• Deux suites $(u_n)$ et $(v_n)$ sont **adjacentes** ssi $(u_n)$ croissante, $(v_n)$ décroissante et $\\lim(v_n - u_n) = 0$. Elles convergent alors vers une **même limite $\\ell$**.\n" +
            "• $(u_n)$ converge vers $\\ell$ ssi $(u_{2n})$ et $(u_{2n+1})$ convergent vers la même limite $\\ell$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Étudier le schéma complet de convergence de $u_{n+1} = f(u_n)$ (intervalle stable $f(I) \\subset I$, sens de variation selon $u_1 - u_0$ ou IAF, équation $f(\\ell)=\\ell$).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Suites récurrentes $u_{n+1} = f(u_n)$ :")}`,
          evalEnseignant: "- Proposer des problèmes complets d'analyse couplés à $u_{n+1} = f(u_n)$ utilisant TVI et IAF.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\cos x$ sur $I = [0; 1]$ et $u_0 = 0, u_{n+1} = f(u_n)$.\n` +
            "1) Montrer que $f(x) = x$ admet une unique solution $\\alpha \\in [0; 1]$.\n" +
            "2) Par l'IAF (avec $\\sin 1 < 0{,}85$), montrer que $|u_{n+1} - \\alpha| \\le \\sin(1)|u_n - \\alpha|$, et conclure.",
          `${red("Application :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{1}{2}\\left(u_n + \\frac{2}{u_n}\\right)$. Montrer que $u_n \\ge \\sqrt{2}$ ($n\\ge 1$), $(u_n)$ décroissante puis $\\lim u_n = \\sqrt{2}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Étude de $u_{n+1} = f(u_n)$ :")}`,
          "Si $(u_n) \\subset I$ converge vers $\\ell \\in I$ et si $f$ est **continue en $\\ell$**, alors **$f(\\ell) = \\ell$**.\n" +
            "Si $|f'(x)| \\le k < 1$ sur $I$, alors par l'IAF $|u_{n+1}-\\alpha| \\le k|u_n-\\alpha| \\le k^n |u_0-\\alpha| \\to 0$ (convergence géométrique sans monotonie).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de suites implicites ($f_n(x)=0$) et de suites récurrentes alternées ($f$ décroissante)."),
    ],
  },

  // 2SM-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Définir $\\ln$ comme primitive de $x \\mapsto \\frac{1}{x}$ sur $]0; +\\infty[$ s'annulant en $1$.\n- Maîtriser propriétés algébriques, équations/inéquations, dérivée $(\\ln|u|)' = \\frac{u'}{u}$ et les limites usuelles (croissances comparées).\n- Étudier des fonctions composées avec $\\ln$ et le logarithme de base $a$ ($\\log_a x = \\frac{\\ln x}{\\ln a}$, $\\log$).",
    programContents:
      "- Fonction logarithme népérien $\\ln$ : définition, propriétés algébriques, dérivée et sens de variation.\n- Limites usuelles et branches infinies ($\\frac{\\ln x}{x^n}$, $x^n\\ln x$, $\\frac{\\ln(1+x)}{x}$).\n- Étude de fonctions comportant $\\ln|u(x)|$.\n- Logarithme de base $a$ et logarithme décimal $\\log$.",
    pedagogicalGuidelines: "Inclure l'étude de fonctions composées avec $\\ln|u(x)|$ et valeur absolue. Les développements limités de $\\ln(1+x)$ sont hors programme.",
    prerequisites: "- Continuité et dérivation (2BAC SM).",
    extensions: "- Fonctions exponentielles et primitives (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Construire $\\ln$ par sa dérivée $\\frac{1}{x}$ et $\\ln(1)=0$, en déduire l'équation fonctionnelle $\\ln(ab)=\\ln a + \\ln b$ et résoudre équations/inéquations.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition et propriétés algébriques de $\\ln$ :")}\n${red("2) Dérivée de $\\ln(u)$ et $\\ln|u|$ :")}`,
          evalEnseignant: "- Proposer des résolutions d'équations/inéquations et calculs de dérivées.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} En posant $g(x) = \\ln(ax) - \\ln(x)$ pour $a>0$ fixé sur $]0; +\\infty[$, calculer $g'(x)$ et en déduire $\\ln(ax) = \\ln a + \\ln x$.`,
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ : $\\ln(x - 1) + \\ln(x + 2) = \\ln 4$ et $(\\ln x)^2 - 3\\ln x + 2 \\le 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et algèbre de $\\ln$ :")}`,
          "$\ln$ est la bijection strictement croissante de $]0; +\\infty[$ sur $\\mathbb{R}$ vérifiant $(\\ln x)' = \\frac{1}{x}$ et $\\ln 1 = 0$ ($\ln e = 1$ avec $e \\approx 2{,}718$).\n" +
            "• Pour $a, b > 0$ et $r \\in \\mathbb{Q}$ : $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ ; $\\ln(a^r) = r\\ln a$.",
          `${red("2) Dérivation :")}`,
          "Si $u$ est dérivable et ne s'annule pas sur $I$, alors $(\\ln|u(x)|)' = \\frac{u'(x)}{u(x)}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir les limites de référence et croissances comparées, tracer $\\mathcal{C}_{\\ln}$, puis définir $\\log_a x$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Limites remarquables et courbe de $\\ln$ :")}\n${red("4) Logarithme de base $a$ :")}`,
          evalEnseignant: "- Proposer des calculs de limites avec $\\ln$ et une étude complète avec fonction auxiliaire $g$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer $(C_{\\ln})$ sur $]0; 5]$ et vérifier la position par rapport à la tangente en $x = 1$ ($\\ln x \\le x - 1$).` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de ln(x) et sa tangente y = x - 1 au point (1;0)",
              xMin: -0.5,
              xMax: 5.5,
              yMin: -3,
              yMax: 3,
              grid: true,
              functions: [
                { expr: "log(x)", label: "ln(x)", color: "#2563eb", domain: [0.05, 5.5] },
                { expr: "x - 1", label: "y=x-1", color: "#dc2626" },
              ],
              points: [{ x: 1, y: 0, label: "(1;0)", color: "#16a34a" }],
            }),
          `${red("Application :")} Calculer $\\lim_{x\\to 0^+} x^2\\ln x$, $\\lim_{x\\to +\\infty} \\frac{\\ln(x^2+1)}{x}$ et $\\lim_{x\\to 1} \\frac{\\ln x}{x - 1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Limites usuelles :")}`,
          "• $\\lim_{x\\to 0^+} \\ln x = -\\infty$ ; $\\lim_{x\\to +\\infty} \\ln x = +\\infty$ ; $\\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = 1$.\n" +
            "• **Croissances comparées ($n \\in \\mathbb{N}^*$) :** $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^n} = 0$ et $\\lim_{x\\to 0^+} x^n \\ln x = 0$.",
          `${red("4) Logarithme de base $a > 0$ ($a \\neq 1$) :")}`,
          "$\\log_a(x) = \\frac{\\ln x}{\\ln a}$. En particulier le **logarithme décimal** est $\\log(x) = \\log_{10}(x) = \\frac{\\ln x}{\\ln 10}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer un problème complet d'étude de fonction avec $\\ln$ et suite récurrente associée."),
    ],
  },

  // 2SM-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Définir $\\exp$ comme bijection réciproque de $\\ln$ et maîtriser $e^{a+b} = e^a e^b$, $(e^u)' = u'e^u$.\n- Calculer les limites usuelles de $\\exp$ et les croissances comparées ($\\lim_{x\\to+\\infty}\\frac{e^x}{x^n} = +\\infty$, $\\lim_{x\\to -\\infty} x^n e^x = 0$, $\\lim_{x\\to 0}\\frac{e^x-1}{x}=1$).\n- Étudier l'exponentielle de base $a$ ($a^x = e^{x\\ln a}$) et les fonctions puissances $x \\mapsto x^\\alpha$ ($\\alpha \\in \\mathbb{R}$).",
    programContents:
      "- Fonction exponentielle népérienne : propriétés algébriques, dérivée, limites et courbe.\n- Exponentielle de base $a$ ($a > 0$) et fonction puissance $x^\\alpha$ ($\\alpha \\in \\mathbb{R}$).\n- Étude de fonctions et familles de fonctions $f_n$.",
    pedagogicalGuidelines: "Résoudre des équations/inéquations et étudier des familles de fonctions $f_n$ (position des zéros $\\alpha_n$ et comportement asymptotique).",
    prerequisites: "- Fonctions logarithmes et fonction réciproque (2BAC SM).",
    extensions: "- Primitives, calcul intégral et équations différentielles (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Déduire directement toutes les propriétés de $\\exp = \\ln^{-1}$ (positivité stricte, algèbre, dérivée via $(f^{-1})'$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition, algèbre et dérivée de $\\exp$ :")}\n${red("2) Limites usuelles et courbe de $\\exp$ :")}`,
          evalEnseignant: "- Proposer des équations/inéquations exponentielles et des calculs de limites.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À l'aide de $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$, démontrer que $\\exp'(x) = \\exp(x)$ pour tout $x \\in \\mathbb{R}$.`,
          `${red("Application :")} 1) Résoudre : $e^{2x} - 3e^x + 2 = 0$ et $e^{x+1} \\ge \\frac{1}{e}$.\n` +
            "2) Calculer $\\lim_{x\\to +\\infty} (x - e^x)$ et $\\lim_{x\\to -\\infty} (x^2 + 1)e^x$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Propriétés et dérivée :")}`,
          "• $\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $e^x = y \\iff x = \\ln y$ ($y>0$) ; $e^{a+b} = e^a e^b$ ; $(e^x)^r = e^{rx}$.\n" +
            "• **Dérivée :** $(e^{u(x)})' = u'(x)e^{u(x)}$.",
          `${red("2) Limites remarquables :")}`,
          "• $\\lim_{x\\to -\\infty} e^x = 0$ ; $\\lim_{x\\to +\\infty} e^x = +\\infty$ ; $\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$.\n" +
            "• **Croissances comparées ($n \\in \\mathbb{N}^*$) :** $\\lim_{x\\to +\\infty} \\frac{e^x}{x^n} = +\\infty$ et $\\lim_{x\\to -\\infty} x^n e^x = 0$." +
            ggbBlock({
              type: "plot",
              caption: "Courbe de exp(x) et symétrie avec ln(x) par rapport à y = x",
              xMin: -3,
              xMax: 4,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "exp(x)", label: "e^x", color: "#2563eb" },
                { expr: "log(x)", label: "ln(x)", color: "#dc2626", domain: [0.1, 4] },
                { expr: "x", label: "y=x", color: "#94a3b8", dashed: true },
              ],
            }),
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Généraliser à $a^x = e^{x\\ln a}$ et $x^\\alpha = e^{\\alpha\\ln x}$, puis traiter une famille de fonctions $f_n$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Exponentielle de base $a$ et puissances réelles :")}`,
          evalEnseignant: "- Proposer des équations $2^x = 5$, dérivées de $x^x$ et étude de $f_n(x)$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Exprimer $f(x) = x^x$ ($x > 0$) à l'aide de $\\exp$ et $\\ln$, calculer sa dérivée et son minimum.`,
          `${red("Application :")} Soit $f_n(x) = x e^{-nx} - 1$ ($n \\ge 1$). Étudier ses variations sur $\\mathbb{R}^+$ et la limite de $\\frac{f_n(x)}{x}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Base $a > 0$ et fonctions puissances :")}`,
          "• $a^x = e^{x\\ln a}$ ($a > 0$) ; $(a^x)' = (\\ln a) a^x$.\n" +
            "• Pour $\\alpha \\in \\mathbb{R}$ et $x > 0$ : $x^\\alpha = e^{\\alpha\\ln x}$ et $(x^\\alpha)' = \\alpha x^{\\alpha - 1}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes complets d'analyse avec famille de fonctions $f_n$ et suite des solutions $\\alpha_n$."),
    ],
  },

  // 2SM-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Nombres complexes (Partie 1)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer dans $\\mathbb{C}$ sous forme algébrique ($z = a + ib$), manipuler le conjugué $\\bar{z}$ et le module $|z|$.\n- Interpréter géométriquement : affixe d'un point/vecteur, distance $AB = |z_B - z_A|$, alignement, cocyclicité et orthogonalité via $\\frac{z_C-z_A}{z_B-z_A}$.\n- Passer à la forme trigonométrique $[r; \\theta]$ et exponentielle $re^{i\\theta}$, et appliquer les formules de Moivre et d'Euler.",
    programContents:
      "- Construction de $\\mathbb{C}$, forme algébrique, opérations.\n- Conjugué et module : propriétés algébriques et géométriques.\n- Argument, forme trigonométrique $[r; \\theta]$ et exponentielle $re^{i\\theta}$.\n- Formules de Moivre et d'Euler (linéarisation trigonométrique).",
    pedagogicalGuidelines: "Mettre en évidence l'isomorphisme entre $\\mathbb{C}$ et le plan complexe pour traduire toutes les configurations géométriques.",
    prerequisites: "- Trigonométrie (1BAC), produit scalaire et barycentre.",
    extensions: "- Nombres complexes (Partie 2) et équations différentielles du 2nd ordre (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire $i^2 = -1$, la forme algébrique unique $a + ib$, les règles sur $\\bar{z}$ et $|z|$ et l'affixe d'un point/vecteur.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Forme algébrique, conjugué et module :")}\n${red("2) Interprétation géométrique (distances et angles) :")}`,
          evalEnseignant: "- Proposer des mises sous forme algébrique, résolutions d'équations en $z$ et $\\bar{z}$, et ensembles de points $|z - z_A| = r$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Mettre sous forme algébrique $\\frac{3 + 2i}{1 - i}$ et résoudre $2z + i\\bar{z} = 5 + 4i$.\n` +
            "Déterminer géométriquement l'ensemble des points $M(z)$ tels que $|z - 2 + i| = |z + 1 - 3i|$.",
          `${red("Application :")} Soient $A(1+i)$, $B(3+2i)$ et $C(2-i)$. Calculer $\\frac{z_C - z_A}{z_B - z_A}$ et en déduire la nature du triangle $ABC$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Forme algébrique, conjugué et module :")}`,
          "• Tout $z \\in \\mathbb{C}$ s'écrit de manière unique $z = x + iy$ ($x, y \\in \\mathbb{R}$, $i^2 = -1$).\n" +
            "• **Conjugué :** $\\bar{z} = x - iy$ ; $z \\in \\mathbb{R} \\iff z = \\bar{z}$ ; $z \\in i\\mathbb{R} \\iff z = -\\bar{z}$.\n" +
            "• **Module :** $|z| = \\sqrt{x^2 + y^2} = \\sqrt{z\\bar{z}}$ ; $|zz'| = |z||z'|$ ; $|z + z'| \\le |z| + |z'|$.",
          `${red("2) Géométrie dans le plan complexe :")}`,
          "• $z_{\\overrightarrow{AB}} = z_B - z_A$ ; $AB = |z_B - z_A|$.\n" +
            "• $(\\overrightarrow{AB}; \\overrightarrow{AC}) \\equiv \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) \\,[2\\pi]$ : réel $\\iff$ alignés ; imaginaire pur $\\iff$ orthogonaux.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir argument, notation exponentielle $re^{i\\theta}$ et démontrer les formules de Moivre et d'Euler pour linéariser $\\cos^n x$ et $\\sin^n x$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Forme trigonométrique et forme exponentielle :")}\n${red("4) Formules de Moivre et d'Euler :")}`,
          evalEnseignant: "- Proposer des passages algébrique $\\leftrightarrow$ exponentielle et une linéarisation complète.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Écrire $z_1 = 1 + i\\sqrt{3}$ et $z_2 = 1 - i$ sous forme exponentielle, puis calculer $(z_1)^{12}$ et $e^{i\\frac{\\pi}{12}} = \\frac{z_1}{\\dots}$.`,
          `${red("Application :")} À l'aide des formules d'Euler, linéariser $\\cos^3 x$ et $\\sin^4 x$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Forme trigonométrique et exponentielle :")}`,
          "Tout $z \\neq 0$ s'écrit $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ avec $r = |z|$ et $\\theta \\equiv \\arg(z) \\,[2\\pi]$.\n" +
            "Opérations : $(r e^{i\\theta})(r' e^{i\\theta'}) = rr' e^{i(\\theta+\\theta')}$ et $\\frac{1}{r e^{i\\theta}} = \\frac{1}{r}e^{-i\\theta}$.",
          `${red("4) Formules de Moivre et d'Euler :")}`,
          "• **Moivre :** $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ ($n \\in \\mathbb{Z}$).\n" +
            "• **Euler :** $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de linéarisation, somme trigonométrique $\\sum e^{ik\\theta}$ et géométrie complexe (triangle équilatéral, cocyclicité)."),
    ],
  },
];
