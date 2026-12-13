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

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S1: FicheSeedRecord[] = [
  // =========================================================================
  // 2SM-S1-01 : Limites et continuité (12h)
  // =========================================================================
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
      "- Continuité en un point, à droite/gauche, sur un intervalle ; prolongement par continuité.\n- Image d'un intervalle / d'un segment par une fonction continue ; Théorème des Valeurs Intermédiaires et méthode de dichotomie.\n- Fonction réciproque d'une fonction continue strictement monotone ; fonctions $\\sqrt[n]{x}$, puissances rationnelles $x^r$ et $\\arctan x$.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de 2BAC SM, démontrer le théorème de la bijection dans le cadre des propriétés des fonctions continues sur un intervalle, exploiter systématiquement la dichotomie pour encadrer une solution et maîtriser la fonction $\\arctan$ ($\arctan(x) + \\arctan(\\frac{1}{x}) = \\pm\\frac{\\pi}{2}$). Ne pas introduire les développements limités ni la règle de L'Hôpital.",
    prerequisites: "- Limites et fonctions (1BAC SM).",
    extensions: "- Dérivation de $f^{-1}$, suites $u_{n+1} = f(u_n)$ et primitives/intégrales.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la définition de $\\lim_{x\\to x_0} f(x) = f(x_0)$ ?",
          tissageEnseignant:
            "- Définir la continuité en $x_0$, à droite/gauche, le prolongement par continuité et la continuité sur un intervalle\n- Établir les théorèmes d'opérations et de composition ($g\\circ f$ continue)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Continuité en un point et sur un intervalle :")}\n${green("- Continuité à droite/gauche et prolongement :")}\n${green("- Opérations et continuité d'une composée :")}`,
          evalEnseignant: "- Faire étudier la continuité d'une fonction par morceaux avec $E(x)$ ou paramètre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\begin{cases} \\frac{\\sqrt{x^2 + 3} - 2}{x - 1} & \\text{si } x > 1 \\\\ a x + \\frac{1}{2} & \\text{si } x \\le 1 \\end{cases}$.\n` +
            "1) Calculer $\\lim_{x\\to 1^+} f(x)$.\n" +
            "2) Déterminer la valeur de $a$ pour que $f$ soit continue en $1$.\n" +
            "3) Étudier la continuité sur $[0; 2]$ de $g(x) = x - E(x)$ (en $0, 1, 2$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Continuité d'une fonction numérique :")}`,
          `${green("1) Continuité en $x_0$ et sur un intervalle :")}\n` +
            "• $f$ est **continue en $x_0 \\in D_f$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ (équivaut à $f$ continue à droite et à gauche en $x_0$).\n" +
            "• Si $f$ n'est pas définie en $x_0$ mais $\\lim_{x\\to x_0} f(x) = \\ell \\in \\mathbb{R}$, on la prolonge par continuité en posant $\\tilde{f}(x_0) = \\ell$.\n" +
            "• **Composition :** si $f$ est continue sur $I$ et $g$ est continue sur $J$ avec $f(I) \\subset J$, alors $g \\circ f$ est continue sur $I$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est l'image de $[0; 2]$ par $x \\mapsto x^2$ puis par $x \\mapsto \\frac{1}{x}$ sur $]0; 2]$ ?",
          tissageEnseignant:
            "- Énoncer l'image d'un intervalle / segment par une fonction continue (cas monotone et continu)\n- Démontrer l'existence (et l'unicité si stricte monotonie) via le TVI et illustrer la dichotomie",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Image d'un intervalle et TVI :")}\n${green("- Image d'un segment $[a;b]$ et d'un intervalle :")}\n${green("- TVI et méthode de dichotomie :")}`,
          evalEnseignant: "- Faire prouver l'existence et l'unicité d'une solution $\\alpha$ et l'encadrer à $10^{-1}$ près",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 + x - 1$ sur $\\mathbb{R}$.\n` +
            "1) Montrer que l'équation $f(x) = 0$ admet une unique solution $\\alpha \\in ]0; 1[$.\n" +
            "2) En appliquant la méthode de dichotomie, donner un encadrement de $\\alpha$ d'amplitude $0{,}25$.",
          `${red("Application :")} Soit $g$ continue sur $[0; 1]$ telle que $g([0;1]) \\subset [0; 1]$. Montrer (en posant $h(x) = g(x) - x$) que $g$ admet au moins un point fixe dans $[0; 1]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Image d'un intervalle et Théorème des Valeurs Intermédiaires :")}`,
          `${green("1) Image d'un intervalle :")}\n` +
            "• L'image d'un intervalle par une fonction continue est un intervalle ; l'image d'un segment $[a; b]$ est un segment $[m; M]$.\n" +
            "• Si $f$ est continue et strictement croissante (resp. décroissante) sur $[a; b[$, son image est $[f(a); \\lim_{b^-} f[$ (resp. $]\\lim_{b^-} f; f(a)]$).",
          `${green("2) TVI et corollaire :")} Si $f$ est continue sur $[a; b]$ et $f(a)\\cdot f(b) < 0$, il existe au moins $c \\in ]a; b[$ tel que $f(c) = 0$. Si de plus $f$ est **strictement monotone** sur $[a; b]$, ce réel $c$ est **unique**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment sont placées les courbes de $x \\mapsto x^2$ ($x\\ge 0$) et $x \\mapsto \\sqrt{x}$ par rapport à $y = x$ ?",
          tissageEnseignant:
            "- Énoncer le théorème de la fonction réciproque $f^{-1}$ (propriétés et graphe symétrique par rapport à $y=x$)\n- Étudier la racine $n$-ième $\\sqrt[n]{x}$ (limites, propriétés algébriques, équations) et la fonction $\\arctan x$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Fonction réciproque, $\\sqrt[n]{x}$ et $\\arctan x$ :")}`,
          evalEnseignant: "- Faire déterminer $f^{-1}(x)$ explicitement et résoudre des équations avec $\\sqrt[n]{\\cdot}$ et $\\arctan$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer que $f(x) = x - 2\\sqrt{x}$ réalise une bijection de $[1; +\\infty[$ sur un intervalle $J$ à préciser, et exprimer $f^{-1}(y)$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de y = tan(x) sur ]-pi/2, pi/2[ et de sa réciproque y = arctan(x)",
              xMin: -4,
              xMax: 4,
              yMin: -2.5,
              yMax: 2.5,
              grid: true,
              functions: [
                { expr: "atan(x)", label: "arctan(x)", color: "#2563eb" },
                { expr: "x", label: "y=x", color: "#94a3b8", dashed: true },
              ],
            }) +
            "2) Calculer $\\lim_{x\\to +\\infty} (\\sqrt[3]{x^3 + x^2} - x)$ et montrer que $\\forall x > 0,\\; \\arctan x + \\arctan\\frac{1}{x} = \\frac{\\pi}{2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonction réciproque, racine $n$-ième et $\\arctan$ :")}`,
          `${green("1) Théorème de la bijection :")} Si $f$ est continue et strictement monotone sur un intervalle $I$, elle réalise une **bijection** de $I$ sur $J = f(I)$, sa réciproque $f^{-1} : J \\to I$ est continue, de même sens de variation, et $\\mathcal{C}_{f^{-1}}$ est symétrique de $\\mathcal{C}_f$ par rapport à la droite $y = x$.`,
          `${green("2) Racine $n$-ième ($n \\in \\mathbb{N}^*$) :")} Bijection réciproque de $x \\mapsto x^n$ sur $\\mathbb{R}_+$ : $y = \\sqrt[n]{x} \\iff y^n = x$ ($x,y \\ge 0$) ; $x^{p/q} = \\sqrt[q]{x^p}$ ($x > 0$).\n` +
            `${green("3) Fonction $\\arctan$ :")} Bijection réciproque de $\\tan : ]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[ \\to \\mathbb{R}$. $\\arctan$ est impaire, strictement croissante, bornée dans $]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[$ avec $\\lim_{x\\to\\pm\\infty} \\arctan x = \\pm\\frac{\\pi}{2}$ et $\\lim_{x\\to 0}\\frac{\\arctan x}{x} = 1$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to 0} \\frac{\\sqrt[3]{1+x} - 1}{x}$ et $\\lim_{x\\to +\\infty} \\left(\\sqrt[3]{x^3+2x^2} - \\sqrt{x^2+1}\\right)$.`,
          `${blue("Exercice 2 :")} Montrer que $\\cos x = x$ admet une unique solution $\\alpha \\in [0; \\frac{\\pi}{2}]$ et encadrer $\\alpha$ à $0{,}2$ près.`,
          `${blue("Exercice 3 :")} Résoudre dans $\\mathbb{R}$ : $\\arctan(x) + \\arctan(2x) = \\frac{\\pi}{4}$ et simplifier $\\arctan\\sqrt{\\frac{1-\\cos x}{1+\\cos x}}$ pour $x \\in ]0; \\pi[$.`,
          `${red("Points de vigilance :")} Veiller à ne pas utiliser la règle de L'Hôpital ni les développements limités (hors programme lycée).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S1-02 : Dérivation et applications (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et applications",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée d'une fonction composée et de la fonction réciproque $f^{-1}$ (dont $\\arctan'$).\n- Appliquer le théorème de Rolle, le Théorème des Accroissements Finis (TAF) et l'Inégalité des Accroissements Finis (IAF).",
    programContents:
      "- Dérivabilité en un point et sur un intervalle ; dérivée de $g \\circ f$ et de $f^{-1}$ (application à $\\sqrt[n]{u}$ et $\\arctan u$).\n- Théorème de Rolle, Théorème des Accroissements Finis (TAF) et Inégalité des Accroissements Finis (IAF).\n- Concavité, inflexion et étude approfondie de fonctions.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, démontrer les théorèmes de Rolle, du TAF et de l'IAF et insister sur l'application de l'IAF aux encadrements d'expressions (trigonométriques, $\\arctan$) et aux suites récurrentes $u_{n+1} = f(u_n)$.",
    prerequisites: "- Dérivabilité (1BAC SM) et limites/continuité (2BAC SM).",
    extensions: "- Suites récurrentes, logarithmes, exponentielles et calcul intégral.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Rappeler l'interprétation géométrique de $f'(a)$ et la condition pour qu'une courbe possède une tangente horizontale",
          tissageEnseignant:
            "- Établir $(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$ et $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ ($f'(x_0) \\neq 0$)\n- En déduire $(\\sqrt[n]{u})'$, $(u^r)'$ et $(\\arctan u)' = \\frac{u'}{1+u^2}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivées d'une composée et d'une réciproque :")}\n${green("- Formules $(g\\circ f)'$, $(f^{-1})'$ et $\\arctan'$ :")}`,
          evalEnseignant: "- Faire calculer $(f^{-1})'(y_0)$ sans expliciter $f^{-1}$, et dériver des expressions avec $\\arctan$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $f(x) = x^3 + x - 2$ sur $\\mathbb{R}$. Montrer que $f$ admet une réciproque $f^{-1}$, puis calculer $(f^{-1})'(0)$.\n` +
            "2) Calculer la dérivée de $g(x) = \\arctan\\left(\\frac{1-x}{1+x}\\right)$ sur $]-1; +\\infty[$ et en déduire une expression simplifiée de $g(x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivation d'une fonction composée et de la fonction réciproque :")}`,
          `${green("1) Fonction composée :")} Si $f$ est dérivable sur $I$ et $g$ dérivable sur $J$ avec $f(I)\\subset J$, alors $g\\circ f$ est dérivable sur $I$ et :\n` +
            "$$(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$$",
          `${green("2) Fonction réciproque :")} Si $f$ est continue, strictement monotone sur $I$, dérivable en $x_0$ avec **$f'(x_0) \\neq 0$**, alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et :\n` +
            "$$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'(f^{-1}(y_0))}$$\n" +
            "• Applications : $(\\sqrt[n]{u})' = \\frac{u'}{n(\\sqrt[n]{u})^{n-1}}$ ($u>0$) ; **$\\left(\\arctan u\\right)' = \\frac{u'}{1 + u^2}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Une fonction continue sur $[a;b]$ et nulle aux bornes $a, b$ a-t-elle toujours une tangente horizontale ?",
          tissageEnseignant:
            "- Démontrer le théorème de Rolle puis le Théorème des Accroissements Finis (TAF)\n- Déduire l'Inégalité des Accroissements Finis (IAF) : $|f(b) - f(a)| \\le M|b - a|$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Théorème de Rolle, TAF et IAF :")}`,
          evalEnseignant: "- Faire démontrer des inégalités par TAF/IAF et trouver le nombre de racines d'un polynôme par Rolle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Appliquer le TAF à $t \\mapsto \\arctan t$ sur $[0; x]$ ($x>0$) pour montrer que $\\frac{x}{1+x^2} < \\arctan x < x$.\n` +
            "2) Soit $P(x) = x^5 + x - 1$. En appliquant Rolle par l'absurde sur $P'$, montrer que $P$ admet une unique racine réelle.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Théorème de Rolle, TAF et IAF :")}`,
          `${green("1) Théorème de Rolle :")} Si $f$ est continue sur $[a; b]$, dérivable sur $]a; b[$ et $f(a) = f(b)$, alors il existe $c \\in ]a; b[$ tel que **$f'(c) = 0$**.\n` +
            `${green("2) Théorème des Accroissements Finis (TAF) :")} Si $f$ est continue sur $[a; b]$ et dérivable sur $]a; b[$, alors il existe $c \\in ]a; b[$ tel que **$f(b) - f(a) = f'(c)(b - a)$**.\n` +
            `${green("3) Inégalité des Accroissements Finis (IAF) :")} Si $\\forall t \\in ]a;b[,\\; m \\le f'(t) \\le M$, alors $m(b-a) \\le f(b)-f(a) \\le M(b-a)$ ; en particulier si $|f'(t)| \\le k$, alors **$|f(b) - f(a)| \\le k |b - a|$**`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment relier le signe de $f'$ à la stricte monotonie puis au TAF pour caractériser les fonctions constantes ?",
          tissageEnseignant:
            "- Étudier des fonctions irrationnelles et trigonométriques réciproques ($\\arctan$)\n- Analyser la concavité ($f''$) et tracer soigneusement $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Étude approfondie de fonctions et applications :")}`,
          evalEnseignant: "- Faire étudier complètement une fonction contenant $\\sqrt{\\cdot}$ ou $\\arctan$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier et tracer la courbe de $f(x) = x\\sqrt{\\frac{x}{2 - x}}$ sur $[0; 2[$ (dérivabilité en $0^+$, asymptote verticale $x=2$, variation, concavité).`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Compléments sur l'étude de fonctions :")}`,
          `${green("Points clés SM :")}\n` +
            "• Dérivabilité en une borne : si $\\lim_{x\\to a^+} f'(x) = \\ell \\in \\mathbb{R}$, $f'_d(a) = \\ell$ ; si $\\pm\\infty$, demi-tangente verticale.\n" +
            "• Point d'inflexion : $f''$ s'annule et change de signe en $x_0$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Démontrer par le TAF que pour tout $x > 0$ : $\\frac{1}{x+1} < \\ln(x+1) - \\ln(x)$ (ou $\\frac{x}{\\sqrt{1+x^2}} < \\dots$ pour $\\sqrt{1+x} - 1 < \\frac{x}{2}$).`,
          `${blue("Exercice 2 :")} Soit $f(x) = \\frac{1}{3}\\cos(x)$. Montrer par l'IAF que $\\forall x, y \\in \\mathbb{R},\\; |f(x) - f(y)| \\le \\frac{1}{3}|x - y|$.`,
          `${blue("Exercice 3 :")} Montrer que pour tout $x \\in \\mathbb{R}$, $\\arctan(x) + \\arctan\\left(\\frac{1-x}{1+x}\\right)$ est constant sur $]-1; +\\infty[$ et trouver cette constante.`,
          `${red("Points de vigilance :")} Toujours vérifier l'hypothèse de continuité sur le fermé $[a;b]$ et de dérivabilité sur l'ouvert $]a;b[$ avant d'invoquer Rolle ou TAF.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S1-03 : Les suites numériques (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la convergence d'une suite (monotone bornée, critères de convergence, suites adjacentes).\n- Étudier les suites récurrentes du type $u_{n+1} = f(u_n)$ (point fixe $f(l)=l$, IAF).\n- Utiliser les suites extraites ($u_{2n}$ et $u_{2n+1}$).",
    programContents:
      "- Limite d'une suite et théorèmes de convergence (suites monotones bornées, gendarmes).\n- Suites adjacentes.\n- Suites récurrentes $u_{n+1} = f(u_n)$ ($f(I)\\subset I$, continuité $\\implies f(\\ell)=\\ell$, IAF $|u_{n+1}-\\ell| \\le k|u_n-\\ell|$).\n- Sous-suites ($u_{2n}, u_{2n+1}$) ; critère de divergence.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, relier directement ce chapitre à la continuité et à l'IAF. Éviter le critère de Cauchy et le théorème de Bolzano-Weierstrass formels.",
    prerequisites: "- Suites (1BAC SM), continuité et IAF (2BAC SM S1).",
    extensions: "- Sommes de Riemann en calcul intégral.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la limite de $q^n$ selon les valeurs de $q \\in \\mathbb{R}$ ?",
          tissageEnseignant:
            "- Donner les limites de référence et les critères d'ordre / encadrement\n- Énoncer le théorème de convergence monotone et définir deux suites adjacentes",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Convergence, suites monotones et suites adjacentes :")}`,
          evalEnseignant: "- Faire montrer la convergence de deux suites adjacentes classiques ($\\sum \\frac{1}{k!}$ ou moyenne arithmético-géométrique)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On pose $u_n = \\sum_{k=0}^n \\frac{1}{k!}$ et $v_n = u_n + \\frac{1}{n\\cdot n!}$ ($n\\ge 1$).\n` +
            "Montrer que $(u_n)$ et $(v_n)$ sont adjacentes et en déduire qu'elles convergent vers une même limite $\\ell$ (le nombre $e$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites, convergence monotone et suites adjacentes :")}`,
          `${green("1) Convergence monotone :")} Toute suite **croissante majorée** converge ; toute suite **décroissante minorée** converge.\n` +
            `${green("2) Suites adjacentes :")} Deux suites $(u_n)$ et $(v_n)$ sont **adjacentes** si $(u_n)$ est croissante, $(v_n)$ est décroissante et $\\lim_{n\\to +\\infty} (v_n - u_n) = 0$.\n` +
            "**Théorème :** Deux suites adjacentes convergent vers la **même limite $\\ell$** et $\\forall n,\\; u_n \\le \\ell \\le v_n$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "4 h",
        planification: makePlanif({
          warmup: "- Si $u_{n+1} = f(u_n)$ et $u_n \\to \\ell$, à quelle condition $\\ell$ vérifie-t-il $f(\\ell) = \\ell$ ?",
          tissageEnseignant:
            "- Exposer la méthode complète d'étude d'une suite $u_{n+1} = f(u_n)$ via monotonie + continuité ($f(\\ell)=\\ell$)\n- Appliquer l'IAF lorsque $f$ est $k$-contractante ($k \\in ]0;1[$) pour prouver $|u_n - \\ell| \\le k^n |u_0 - \\ell| \\to 0$ ; traiter les sous-suites $u_{2n}, u_{2n+1}$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Suites récurrentes $u_{n+1} = f(u_n)$ et sous-suites :")}`,
          evalEnseignant: "- Faire étudier une suite $u_{n+1}=f(u_n)$ par l'IAF quand $f$ est décroissante",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\cos x$ sur $[0; 1]$ et $u_0 = 0$, $u_{n+1} = \\cos(u_n)$.\n` +
            "1) Montrer que $\\alpha \\in [0; 1]$ existe unique tel que $\\cos(\\alpha) = \\alpha$.\n" +
            "2) Vérifier que $\\forall x \\in [0; 1],\\; |f'(x)| \\le \\sin(1) < 1$ et déduire par l'IAF que $\\lim u_n = \\alpha$.\n" +
            "3) Que dire des sous-suites $(u_{2n})$ et $(u_{2n+1})$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites $u_{n+1} = f(u_n)$ et suites extraites :")}`,
          `${green("1) Point fixe :")} Si $(u_n)$ converge vers $\\ell \\in I$, $f(I)\\subset I$ et $f$ continue en $\\ell$, alors **$f(\\ell) = \\ell$**.\n` +
            `${green("2) Contraction par l'IAF :")} Si $\\forall x \\in I, |f'(x)| \\le k < 1$ et $f(\\ell)=\\ell$, alors $|u_{n+1} - \\ell| \\le k|u_n - \\ell|$, d'où par récurrence $|u_n - \\ell| \\le k^n |u_0 - \\ell| \\to 0$.\n` +
            `${green("3) Suites extraites :")} $(u_n)$ converge vers $\\ell \\iff$ $(u_{2n})$ et $(u_{2n+1})$ convergent vers la **même** limite $\\ell$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Étudier la suite $u_n = \\sum_{k=1}^{n} \\frac{n}{n^2 + k}$ par encadrement (théorème des gendarmes).`,
          `${blue("Exercice 2 :")} Soit $u_0 = 1$ et $u_{n+1} = \\sqrt{2 + u_n}$. Étudier monotonie, majoration et convergence vers $\\ell$.`,
          `${blue("Exercice 3 :")} Soit $v_0 = \\frac{1}{2}$ et $v_{n+1} = \\frac{1}{1 + v_n}$. Étudier $(v_{2n})$ et $(v_{2n+1})$ ou utiliser l'IAF sur $[\frac{1}{2}; 1]$ pour prouver $v_n \\to \\frac{\\sqrt{5}-1}{2}$.`,
          `${red("Points de vigilance :")} Ne pas oublier de prouver que $u_n \\in I$ par récurrence avant d'appliquer l'IAF sur $I$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S1-04 : Fonctions logarithmes (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Définir $\\ln$ comme primitive de $\\frac{1}{x}$ sur $]0,+\\infty[$ s'annulant en $1$.\n- Maîtriser les propriétés algébriques, dérivées ($\\frac{u'}{u}$), limites usuelles et croissances comparées.\n- Étudier le logarithme de base $a$ ($\\log_a x = \\frac{\\ln x}{\\ln a}$).",
    programContents:
      "- Définition de $\\ln$ comme primitive de $x \\mapsto \\frac{1}{x}$ sur $]0; +\\infty[$ nulle en $1$, propriétés algébriques et nombre $e$.\n- Limites usuelles, croissances comparées ($\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^r}=0$, $\\lim_{x\\to 0^+} x^r\\ln x = 0$) et dérivée de $\\ln|u(x)|$.\n- Logarithme de base $a > 0$ ($a\\neq 1$) et logarithme décimal $\\log$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, construire $\\ln$ par l'analyse (primitive de $\\frac{1}{x}$) avant $\\exp$, inclure $\\ln|u(x)|$ pour préparer le calcul de primitives et entraîner sur des problèmes de synthèse avec fonction auxiliaire. Ne pas introduire le DL de $\\ln(1+x)$.",
    prerequisites: "- Dérivation et continuité (2BAC SM S1).",
    extensions: "- Fonction exponentielle, primitives et équations différentielles.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la limite de $f(x) = x^{-1}$ ? Pourquoi aucune puissance $x^n$ n'a-t-elle pour dérivée $\\frac{1}{x}$ ?",
          tissageEnseignant:
            "- Introduire $\\ln$ comme l'unique primitive sur $]0;+\\infty[$ de $\\frac{1}{x}$ s'annulant en $1$\n- Démontrer $\\ln(ab) = \\ln a + \\ln b$ via la dérivée de $x \\mapsto \\ln(ax)$, puis toutes les propriétés algébriques et le nombre $e$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition et propriétés algébriques de $\\ln$ :")}`,
          evalEnseignant: "- Faire résoudre des équations et inéquations logarithmiques en veillant au domaine",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $a > 0$ fixé et $\\varphi(x) = \\ln(ax) - \\ln(x)$ sur $]0; +\\infty[$. Calculer $\\varphi'(x)$ et $\\varphi(1)$ pour en déduire $\\ln(ax) = \\ln a + \\ln x$.\n` +
            `${red("Application :")} Résoudre dans $\\mathbb{R}$ : $\\ln(x - 1) + \\ln(x + 2) = \\ln(4)$ et $(\\ln x)^2 - 3\\ln x + 2 \\le 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction logarithme népérien $\\ln$ :")}`,
          `${green("1) Définition et propriétés algébriques :")} $\\ln : ]0; +\\infty[ \\to \\mathbb{R}$ est dérivable, $\\ln'(x) = \\frac{1}{x}$ et $\\ln(1) = 0$.\n` +
            "• $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ ; $\\ln(a^r) = r\\ln a$ ($r \\in \\mathbb{Q}$).\n" +
            "• Bijection strictement croissante de $]0;+\\infty[$ sur $\\mathbb{R}$ ; l'unique antécédent de $1$ est **$e \\approx 2{,}718$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Calculer $\\lim_{x\\to 1} \\frac{\\ln x}{x - 1}$ à l'aide du nombre dérivé de $\\ln$ en $1$",
          tissageEnseignant:
            "- Établir les limites de référence et les croissances comparées de $\\ln x$ devant $x^r$ ($r \\in \\mathbb{Q}_+^*$)\n- Dériver $\\ln|u(x)|$ et introduire $\\log_a(x) = \\frac{\\ln x}{\\ln a}$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites usuelles, $\\ln|u|$ et logarithme de base $a$ :")}`,
          evalEnseignant: "- Faire étudier une fonction type Bac SM avec $\\ln$ et fonction auxiliaire $g$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) $\\lim_{x\\to +\\infty} \\frac{\\ln(x^2+1)}{x}$ ; $\\quad$ 2) $\\lim_{x\\to 0^+} x(\\ln x)^2$ ; $\\quad$ 3) $\\lim_{x\\to 0} \\frac{\\ln(1+3x)}{x}$.\n" +
            "4) Dériver $h(x) = \\ln|x^2 - 1|$ sur $\\mathbb{R} \\setminus \\{-1, 1\\}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites fondamentales, dérivée $\\ln|u|$ et base $a$ :")}`,
          `${green("1) Limites de référence :")} $\\lim_{x\\to +\\infty} \\ln x = +\\infty$ ; $\\lim_{x\\to 0^+} \\ln x = -\\infty$ ; $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^r} = 0$ ; $\\lim_{x\\to 0^+} x^r\\ln x = 0$ ($r>0$ rationnel) ; $\\lim_{h\\to 0} \\frac{\\ln(1+h)}{h} = 1$.\n` +
            `${green("2) Dérivée :")} Si $u$ est dérivable et ne s'annule pas sur $I$, $(\\ln|u(x)|)' = \\frac{u'(x)}{u(x)}$.\n` +
            `${green("3) Base $a > 0$ ($a \\neq 1$) :")} $\\log_a(x) = \\frac{\\ln x}{\\ln a}$ (cas $a=10$ : $\\log(x)$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $\\log_2(x) + \\log_4(x) = 3$ dans $]0; +\\infty[$.`,
          `${blue("Exercice 2 :")} Calculer $\\lim_{x\\to +\\infty} \\left(x - \\ln(x^2+1)\\right)$ et $\\lim_{x\\to 1} \\frac{\\ln x}{x^2 - 1}$.`,
          `${blue("Exercice 3 (Type Examen National) :")} Partie I : $g(x) = x^2 - 1 + \\ln x$ sur $]0;+\\infty[$. Partie II : $f(x) = x - 1 - \\frac{\\ln x}{x}$ ; dresser le tableau de variations, montrer que $y = x - 1$ est asymptote et tracer $\\mathcal{C}_f$.`,
          `${red("Points de vigilance :")} Ne jamais appliquer $\\ln(ab) = \\ln a + \\ln b$ sans vérifier $a>0$ et $b>0$ séparément.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S1-05 : Fonctions exponentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Définir $\\exp$ comme fonction réciproque de $\\ln$.\n- Maîtriser les propriétés algébriques, limites usuelles, croissances comparées et dérivée $(e^u)' = u'e^u$.\n- Étudier la fonction exponentielle de base $a$ ($a^x = e^{x\\ln a}$) et les fonctions puissances $x^\\alpha$.",
    programContents:
      "- Fonction exponentielle népérienne $\\exp(x) = e^x$ comme bijection réciproque de $\\ln$.\n- Propriétés algébriques, limites de référence et croissances comparées ; dérivée de $e^{u(x)}$.\n- Exponentielle de base $a > 0$ ($a^x = e^{x\\ln a}$) et fonctions puissances réelles $x \\mapsto x^\\alpha$ ($\\alpha \\in \\mathbb{R}$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, inclure l'étude de familles de fonctions paramétriques $f_n$ (suite des zéros $\\alpha_n$) fréquente dans les sujets d'Examen National SM. Pas de fonctions hyperboliques formelles.",
    prerequisites: "- Fonctions logarithmes et théorème de la bijection (2BAC SM S1).",
    extensions: "- Nombres complexes ($e^{i\\theta}$), calcul intégral et équations différentielles.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Résoudre $\\ln y = x$ pour $x \\in \\mathbb{R}$ fixé",
          tissageEnseignant:
            "- Définir $\\exp$ comme réciproque de $\\ln$ et établir $(e^x)' = e^x$ par $(f^{-1})'$\n- Établir toutes les propriétés algébriques et les équations/inéquations avec $e^x$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction exponentielle népérienne $\\exp$ :")}`,
          evalEnseignant: "- Faire résoudre des équations et inéquations en $e^x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer que $\\forall x \\in \\mathbb{R},\\; \\exp'(x) = \\exp(x)$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ : $e^{2x} - 3e^x + 2 = 0$ et $e^{x+1} \\le \\frac{1}{e^x}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction exponentielle népérienne :")}`,
          `${green("1) Définition :")} $\\exp : \\mathbb{R} \\to ]0; +\\infty[$ est la réciproque de $\\ln$ : $y = e^x \\iff x = \\ln y$ ($y > 0$).\n` +
            "• $\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $e^{a+b} = e^a e^b$ ; $e^{-a} = \\frac{1}{e^a}$ ; $(e^a)^r = e^{ra}$.\n" +
            "• Dérivée : $(e^x)' = e^x$ et **$(e^{u(x)})' = u'(x)\\, e^{u(x)}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment déduire $\\lim_{x\\to+\\infty} \\frac{e^x}{x} = +\\infty$ à partir de $\\lim_{y\\to+\\infty} \\frac{\\ln y}{y} = 0$ ?",
          tissageEnseignant:
            "- Démonstration des limites usuelles et croissances comparées de $e^x$ devant $x^n$\n- Définir $a^x = e^{x\\ln a}$ ($a>0$) et la fonction puissance réelle $x^\\alpha = e^{\\alpha\\ln x}$ ($x>0$)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites, base $a$ et fonctions puissances $x^\\alpha$ :")}`,
          evalEnseignant: "- Faire résoudre $x^x$ limites et étudier une famille de fonctions $f_n(x) = x - n + \\frac{e^x}{\\dots}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) $\\lim_{x\\to +\\infty} (e^x - x^3)$ ; $\\quad$ 2) $\\lim_{x\\to -\\infty} x^2 e^x$ ; $\\quad$ 3) $\\lim_{x\\to 0} \\frac{e^{3x}-1}{x}$ ; $\\quad$ 4) $\\lim_{x\\to 0^+} x^x$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites de référence, base $a$ et fonctions puissances :")}`,
          `${green("1) Limites fondamentales :")} $\\lim_{x\\to +\\infty} \\frac{e^x}{x^n} = +\\infty$ ; $\\lim_{x\\to -\\infty} |x|^n e^x = 0$ ($n\\in\\mathbb{N}^*$) ; $\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$.\n` +
            `${green("2) Base $a > 0$ et puissance réelle $\\alpha \\in \\mathbb{R}$ :")}\n` +
            "• $a^x = e^{x\\ln a}$ et $(a^x)' = (\\ln a) a^x$.\n" +
            "• Sur $]0; +\\infty[$, $x^\\alpha = e^{\\alpha \\ln x}$ et $(x^\\alpha)' = \\alpha\\, x^{\\alpha - 1}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Étudier $f(x) = (x - 1)e^x - x$ (limites aux bornes, branches infinies, variations, concavité).`,
          `${blue("Exercice 2 :")} Résoudre $2^{2x} - 3 \\cdot 2^{x+1} + 8 = 0$.`,
          `${blue("Exercice 3 (Famille $f_n$) :")} Pour $n \\in \\mathbb{N}^*$, $f_n(x) = x e^{-x} - \\frac{1}{n}$ sur $[0; 1]$. Montrer l'existence d'un unique zéro $u_n \\in [0; 1]$ et étudier la monotonie et la convergence de $(u_n)$.`,
          `${red("Points de vigilance :")} Veiller à ce que $\\cosh$ et $\\sinh$ ne soient traités qu'à titre d'exemples applicatifs si besoin.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S1-06 : Nombres complexes (Partie 1) (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Nombres complexes (Partie 1)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Manipuler la forme algébrique, le conjugué et le module d'un nombre complexe.\n- Interpréter géométriquement affixe d'un point, d'un vecteur, distance et alignement/orthogonalité.\n- Déterminer la forme trigonométrique et exponentielle et utiliser les formules de Moivre et d'Euler.",
    programContents:
      "- Construction de $\\mathbb{C}$, forme algébrique $z = a + ib$, opérations, conjugué $\\bar{z}$ et module $|z|$.\n- Plan complexe : affixe d'un point/vecteur, barycentre, distance $AB = |z_B-z_A|$, argument $\\arg(z)$, angles orientés $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$.\n- Forme trigonométrique et notation exponentielle $re^{i\\theta}$, formules de Moivre et d'Euler (linéarisation).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, mettre en évidence la correspondance entre les propriétés algébriques de $\\mathbb{C}$ et la géométrie plane (alignement, cocyclicité, triangle équilatéral/rectangle isocèle).",
    prerequisites: "- Calcul trigonométrique et géométrie analytique (1BAC SM).",
    extensions: "- Nombres complexes Partie 2 (équations, racines $n$-ièmes, similitudes) au S2.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- L'équation $x^2 + 1 = 0$ a-t-elle une solution dans $\\mathbb{R}$ ?",
          tissageEnseignant:
            "- Introduire $\\mathbb{C}$ ($i^2 = -1$), l'unicité de l'écriture algébrique $a+ib$, le conjugué $\\bar{z}$ et le module $|z|$\n- Traduire les conditions $\\text{réel}$, $\\text{imaginaire pur}$ et résoudre des équations du 1er degré en $z$ et $\\bar{z}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Forme algébrique, conjugué et module :")}`,
          evalEnseignant: "- Faire calculer des quotients complexes, conjugués et modules",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Écrire sous forme algébrique : $z_1 = \\frac{3 + 2i}{1 - i}$ et $z_2 = (1 + i)^4$.\n` +
            "2) Résoudre dans $\\mathbb{C}$ : $2z + i\\bar{z} = 5 - i$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Forme algébrique, conjugué et module :")}`,
          `${green("1) Opérations et conjugué :")} Tout $z \\in \\mathbb{C}$ s'écrit de manière unique $z = x + iy$ ($x, y \\in \\mathbb{R}$). Son conjugué est $\\bar{z} = x - iy$.\n` +
            "• $z \\in \\mathbb{R} \\iff \\bar{z} = z$ ; $z \\in i\\mathbb{R} \\iff \\bar{z} = -z$.\n" +
            "• $\\overline{z + z'} = \\bar{z} + \\bar{z'}$ ; $\\overline{zz'} = \\bar{z}\\bar{z'}$ ; $\\overline{(z/z')} = \\bar{z}/\\bar{z'}$.",
          `${green("2) Module :")} $|z| = \\sqrt{x^2 + y^2} = \\sqrt{z\\bar{z}}$ ; $|zz'| = |z||z'|$ ; $|z + z'| \\le |z| + |z'|$ (inégalité triangulaire).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment exprimer la distance $AB$ et le milieu de $[AB]$ en termes d'affixes ?",
          tissageEnseignant:
            "- Définir argument, forme trigonométrique $r(\\cos\\theta + i\\sin\\theta)$ et forme exponentielle $re^{i\\theta}$\n- Traduire alignement, orthogonalité et cocyclicité via $\\arg\\left(\\frac{z_D-z_C}{z_B-z_A}\\right)$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Plan complexe, forme trigonométrique et exponentielle :")}`,
          evalEnseignant: "- Faire caractériser un triangle rectangle isocèle ou 4 points cocycliques par les affixes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Écrire $z_A = 1 + i\\sqrt{3}$ et $z_B = 1 - i$ sous forme trigonométrique et exponentielle.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Plan complexe : représentation polaire de z_A = 1 + i*sqrt(3) (module 2, arg pi/3)",
              xRange: [-1, 3.2],
              yRange: [-1.5, 2.5],
              ggbCommands: [
                "O=(0,0)",
                "A=(1,1.732)",
                "B=(1,-1)",
                "Segment(O,A)",
                "Segment(O,B)",
                "ShowLabel(O,true)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
              ],
            }) +
            "2) En déduire la forme algébrique et trigonométrique de $\\frac{z_A}{z_B}$, puis $\\cos\\frac{7\\pi}{12}$ et $\\sin\\frac{7\\pi}{12}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Forme trigonométrique, exponentielle et géométrie :")}`,
          `${green("1) Formes polaires :")} Pour $z \\neq 0$ de module $r = |z|$ et d'argument $\\theta$ : $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$.\n` +
            "• $re^{i\\theta}\\cdot r'e^{i\\theta'} = rr' e^{i(\\theta+\\theta')}$ et $\\frac{re^{i\\theta}}{r'e^{i\\theta'}} = \\frac{r}{r'} e^{i(\\theta-\\theta')}$.",
          `${green("2) Traductions géométriques :")}\n` +
            "• $A, B, C$ alignés $\\iff \\frac{z_C-z_A}{z_B-z_A} \\in \\mathbb{R}$ ; $(AB)\\perp(AC) \\iff \\frac{z_C-z_A}{z_B-z_A} \\in i\\mathbb{R}$.\n" +
            "• $A, B, C, D$ cocycliques ou alignés $\\iff \\frac{z_D-z_A}{z_B-z_A} \\div \\frac{z_D-z_C}{z_B-z_C} \\in \\mathbb{R}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Que vaut $e^{i\\theta} + e^{-i\\theta}$ ?",
          tissageEnseignant:
            "- Démontrer la formule de Moivre $(e^{i\\theta})^n = e^{in\\theta}$ et les formules d'Euler\n- Appliquer à la linéarisation de $\\cos^n\\theta$, $\\sin^n\\theta$ et à l'angle moitié ($1 \\pm e^{i\\theta}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Formules de Moivre et d'Euler (linéarisation) :")}`,
          evalEnseignant: "- Faire linéariser $\\cos^3 x$ et $\\sin^4 x$ et factoriser $1 + e^{i\\theta}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) À l'aide des formules d'Euler, linéariser $\\cos^3 x$ et $\\sin^3 x$.\n` +
            "2) En factorisant par $e^{i\\frac{\\theta}{2}}$, mettre $1 + e^{i\\theta}$ sous forme exponentielle pour $\\theta \\in ]-\\pi; \\pi[$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Moivre, Euler et factorisation par l'angle moitié :")}`,
          `${green("Formules clés :")}\n` +
            "• **Moivre :** $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$ ($n\\in\\mathbb{Z}$).\n" +
            "• **Euler :** $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ $\\quad$ et $\\quad$ $\\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$.\n" +
            "• **Angle moitié :** $1 + e^{i\\theta} = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$ $\\quad$ et $\\quad$ $1 - e^{i\\theta} = -2i\\sin\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Déterminer l'ensemble des points $M(z)$ tels que $|z - 2 + i| = |z + 1 - 3i|$ puis $\\frac{z - 1}{z + i} \\in i\\mathbb{R}$.`,
          `${blue("Exercice 2 :")} Montrer que pour $A(1+i)$, $B(3+2i)$, $C(2+4i)$, le triangle $ABC$ est rectangle isocèle.`,
          `${blue("Exercice 3 :")} Calculer la somme $S_n = \\sum_{k=0}^{n} \\cos(kx)$ pour $x \\not\\equiv 0\\;[2\\pi]$ via $\\text{Re}\\left(\\sum_{k=0}^n e^{ikx}\\right)$.`,
          `${red("Points de vigilance :")} Lorsqu'on écrit $z = 2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}$, vérifier le signe de $\\cos(\\frac{\\theta}{2})$ avant de conclure sur le module et l'argument !`,
        ].join("<br><br>")
      ),
    ],
  },
];
