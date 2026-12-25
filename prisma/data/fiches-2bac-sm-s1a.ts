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

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S1A: FicheSeedRecord[] = [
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
      "Conformément aux Orientations Pédagogiques de 2BAC SM, démontrer le théorème de la bijection dans le cadre des propriétés des fonctions continues sur un intervalle, exploiter systématiquement la dichotomie pour encadrer une solution et maîtriser la fonction $\\arctan$ ($\\arctan(x) + \\arctan(\\frac{1}{x}) = \\pm\\frac{\\pi}{2}$). Ne pas introduire les développements limités ni la règle de L'Hôpital.",
    prerequisites: "- Limites et fonctions (1BAC SM).",
    extensions: "- Dérivation de $f^{-1}$, suites $u_{n+1} = f(u_n)$ et primitives/intégrales.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler $\\lim_{x\\to 0} \\frac{\\sin x}{x}$ et quand une fonction est continue en $x_0$",
          tissageEnseignant:
            "- Définir continuité en $x_0$, à droite/gauche, prolongement par continuité et continuité sur un intervalle (opérations, composée $g\\circ f$)\n- Déterminer l'image d'un segment et d'un intervalle par une fonction continue (monotone ou non)\n- Démontrer et appliquer le TVI et la méthode de dichotomie",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Continuité en un point et sur un intervalle :")}\n${red("II. Image d'un intervalle, TVI et dichotomie :")}`,
          evalEnseignant:
            "- Faire prouver l'existence et l'unicité d'une solution $\\alpha$, et encadrer $\\alpha$ à $10^{-1}$ près par dichotomie",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Soit $f(x) = \\frac{x^3 - 1}{x - 1}$ pour $x \\neq 1$. Peut-on définir $f(1)$ pour que $f$ soit continue en $1$ ?\n` +
            "2) Soit $g(x) = x^3 + x - 1$. Calculer $g(0)$ et $g(1)$, puis partager $[0; 1]$ en deux moitiés successives pour encadrer $\\alpha$ tel que $g(\\alpha) = 0$."].join("<br><br>"),
        cours: [`${red("I. Continuité et prolongement :")}`,
          "• **$f$ continue en $x_0 \\iff \\lim_{x\\to x_0} f(x) = f(x_0)$** *(soit $\\lim_{x_0^+} f = \\lim_{x_0^-} f = f(x_0)$)*.\n" +
            "• **Prolongement par continuité :** Si $x_0 \\notin D_f$ mais $\\lim_{x\\to x_0} f(x) = \\ell \\in \\mathbb{R}$, $\\tilde{f}$ définie par $\\tilde{f}(x_0) = \\ell$ et $\\tilde{f}(x) = f(x)$ ailleurs prolonge $f$ par continuité.\n" +
            "• **Composée :** Si $f$ est continue sur $I$ et $g$ continue sur $J$ avec $f(I) \\subset J$, alors **$g \\circ f$ est continue sur $I$**."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Étudier la continuité en $x_0 = 2$ de $h(x) = \\begin{cases} \\frac{\\sqrt{x+2}-2}{x-2} & \\text{si } x > 2 \\\\ \\frac{x^2-4}{4x+8} & \\text{si } x \\le 2 \\end{cases}$.\n` +
            "2) Montrer que l'équation $\\cos x = x$ admet une unique solution $\\alpha \\in \\left]0; \\frac{\\pi}{2}\\right[$ et encadrer $\\alpha$ à $0{,}25$ près par dichotomie."].join("<br><br>"),
        cours: [`${red("II. Image d'un intervalle et TVI :")}`,
          "• L'image d'un segment $[a; b]$ par une fonction continue est un **segment $[m; M]$** (elle est bornée et atteint ses bornes).\n" +
            "• **Théorème des Valeurs Intermédiaires (TVI) :** Si $f$ est **continue** sur $[a; b]$, pour tout $k$ compris entre $f(a)$ et $f(b)$, il existe $c \\in [a; b]$ tel que $f(c) = k$.\n" +
            "• **Corollaire (Unicité) :** Si $f$ est **continue et strictement monotone** sur $I$, pour tout $k \\in f(I)$, l'équation $f(x) = k$ admet une **unique** solution dans $I$. *(Cas de $k=0$ sur $[a;b]$ : $f(a)f(b) < 0 \\implies \\exists !\\,\\alpha \\in ]a; b[,\\; f(\\alpha)=0$.)*"].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la symétrie liant les courbes de $f$ et $f^{-1}$ dans un R.O.N. ?",
          tissageEnseignant:
            "- Démontrer le théorème de la fonction réciproque (existence, continuité, stricte monotonie de même sens, symétrie par rapport à $y = x$)\n- Étudier en détail $\\sqrt[n]{x}$, les puissances rationnelles $x^r$ ($r \\in \\mathbb{Q}^*$) et la fonction $\\arctan x$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Théorème de la bijection et fonction réciproque $f^{-1}$ :")}\n${red("IV. Fonctions $\\sqrt[n]{x}$, $x^r$ ($r\\in\\mathbb{Q}^*$) et $\\arctan x$ :")}`,
          evalEnseignant:
            "- Faire déterminer $f^{-1}(y)$, résoudre équations irrationnelles d'ordre $n$, et démontrer $\\arctan(x)+\\arctan(\\frac{1}{x})=\\pm\\frac{\\pi}{2}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer que $\\tan : \\left]-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right[ \\to \\mathbb{R}$ est continue et strictement croissante.` +
            ggbBlock({
              type: "plot",
              caption: "Courbes de f(x) = sqrt(x) et f^{-1}(x) = x^2 (x>=0), symétriques par rapport à y = x",
              xMin: -0.5,
              xMax: 4,
              yMin: -0.5,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "sqrt(x)", label: "sqrt(x)", color: "#2563eb", domain: [0, 4] },
                { expr: "x^2", label: "x^2", color: "#dc2626", domain: [0, 2] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
            }) +
            "2) En déduire les propriétés de sa réciproque $\\arctan : \\mathbb{R} \\to \\left]-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right[$.",
          `${red("Application 2 :")} 1) Simplifier $A = \\frac{\\sqrt[3]{16} \\times \\sqrt[6]{2}}{\\sqrt[4]{8}}$ et calculer $\\lim_{x\\to 1} \\frac{\\sqrt[3]{x} - 1}{x - 1}$.\n` +
            "2) Démontrer que $\\forall x > 0,\\; \\arctan(x) + \\arctan\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}$ et résoudre $\\arctan(2x) + \\arctan(x) = \\frac{\\pi}{4}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Théorème de la bijection (Fonction réciproque) :")}`,
          `${green("Théorème :")} Si $f$ est **continue et strictement monotone** sur un intervalle $I$, alors $f$ réalise une bijection de $I$ sur $J = f(I)$ et admet une fonction réciproque $f^{-1} : J \\to I$ qui est **continue**, **strictement monotone de même sens** que $f$, et dont la courbe $\\mathcal{C}_{f^{-1}}$ est symétrique de $\\mathcal{C}_f$ par rapport à la droite $y = x$.`,
          `${red("IV. Racine $n$-ième ($\\sqrt[n]{x}$) et fonction $\\arctan$ :")}`,
          "• **$\\sqrt[n]{x}$ ($n \\ge 2$) :** réciproque de $x \\mapsto x^n$ sur $[0; +\\infty[$. Pour $a,b \\ge 0$ : $(\\sqrt[n]{a})^n = a$, $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$, $\\sqrt[n]{\\sqrt[p]{a}} = \\sqrt[np]{a}$, et pour $r = \\frac{p}{q} \\in \\mathbb{Q}$ ($x>0$) : $x^r = \\sqrt[q]{x^p}$.\n" +
            "• **Astuce limites :** $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, donc $\\sqrt[3]{x} - 1 = \\frac{x - 1}{\\sqrt[3]{x^2} + \\sqrt[3]{x} + 1}$.\n" +
            "• **$\\arctan : \\mathbb{R} \\to \\left]-\\frac{\\pi}{2}; \\frac{\\pi}{2}\\right[$ :** impaire, continue, strictement croissante ; $\\lim_{\\pm\\infty} \\arctan x = \\pm\\frac{\\pi}{2}$ ; **$\\lim_{x\\to 0} \\frac{\\arctan x}{x} = 1$**.\n" +
            "• **Identité clé :** $\\arctan(x) + \\arctan\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}$ si $x > 0$ (et $-\\frac{\\pi}{2}$ si $x < 0$).",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 2)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 2 — suite)",
        }),
        tissageEvaluation: [
              `${red("Application 3 :")} Soit $f(x) = x - 2\\sqrt{x}$ sur $I = [1; +\\infty[$.\n` +
                "1) Montrer que $f$ admet une fonction réciproque $f^{-1}$ définie sur un intervalle $J$ à déterminer.\n" +
                "2) Déterminer explicitement $f^{-1}(y)$ pour tout $y \\in J$.",
            ].join("<br><br>"),
        cours: [
              `${green("Démonstration ($\\arctan x + \\arctan(1/x) = \\frac{\\pi}{2}$ pour $x > 0$) :")} Pour $x > 0$, posons $\\theta = \\arctan x \\in \\left]0; \\frac{\\pi}{2}\\right[$. Alors $\\tan\\theta = x$, donc $\\tan\\left(\\frac{\\pi}{2} - \\theta\\right) = \\frac{1}{\\tan\\theta} = \\frac{1}{x}$. Comme $\\frac{\\pi}{2} - \\theta \\in \\left]0; \\frac{\\pi}{2}\\right[$, on a $\\frac{\\pi}{2} - \\theta = \\arctan\\left(\\frac{1}{x}\\right)$, soit $\\arctan x + \\arctan\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2}$.`,
              `${green("Exemple résolu (App. 3) :")} Pour $x \\ge 1$, $y = x - 2\\sqrt{x} = (\\sqrt{x} - 1)^2 - 1 \\ge -1$, donc $J = [-1; +\\infty[$ et $(\\sqrt{x} - 1)^2 = y + 1 \\implies \\sqrt{x} = 1 + \\sqrt{y + 1}$ (car $\\sqrt{x} \\ge 1$), d'où $f^{-1}(y) = \\left(1 + \\sqrt{y + 1}\\right)^2$.`,
            ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 1 : « Limites et continuité »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Limites et continuité »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Limites et continuité »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to 0} \\frac{\\sqrt[3]{1+x} - 1}{x}$, $\\lim_{x\\to +\\infty} (\\sqrt[3]{x^3 + x^2} - x)$ et $\\lim_{x\\to 0} \\frac{\\arctan(3x)}{\\sin(2x)}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Montrer que l'équation $x^3 + x - 1 = 0$ admet une unique solution $\\alpha \\in ]0; 1[$, vérifier que $\\alpha = \\frac{1}{\\alpha^2 + 1}$ et encadrer $\\alpha$ à $10^{-1}$ près par dichotomie.\n" +
            "• **Exercice 3 :** Résoudre dans $\\mathbb{R}$ : $\\sqrt[3]{x + 1} - \\sqrt[3]{x - 1} = 1$ et $\\arctan(x) + \\arctan(2x) = \\frac{\\pi}{2}$.",
          `${red("3. Problème de synthèse (National SM) :")}\n` +
            "• **Exercice 4 :** Pour $n \\in \\mathbb{N}^*$, on considère $f_n(x) = x^n + x - 1$ sur $[0; +\\infty[$.\n" +
            "  1) Montrer que $\\exists !\\, x_n \\in ]0; 1[$ tel que $f_n(x_n) = 0$.\n" +
            "  2) Vérifier que $f_{n+1}(x_n) < 0$ et en déduire la monotonie de $(x_n)$ puis sa convergence.",
        ].join("<br><br>"),
          }
        ]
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la formule de $(g \\circ f)'(x)$",
          tissageEnseignant:
            "- Consolider dérivabilité en $x_0$, lien dérivabilité $\\implies$ continuité (et réciproque fausse : $|x|$)\n- Démontrer la dérivabilité et la formule de la dérivée de $f^{-1}$ : $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivée d'une fonction composée et de la réciproque $f^{-1}$ :")}\n${green("- Dérivabilité de $f^{-1}$ et formule $(f^{-1})'(y) = \\frac{1}{f'(f^{-1}(y))}$ :")}`,
          evalEnseignant:
            "- Faire justifier la dérivabilité de $f^{-1}$ en un point et calculer $(f^{-1})'(y_0)$ sans expliciter $f^{-1}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f : I \\to J$ bijective dérivable en $x_0 \\in I$ avec $y_0 = f(x_0)$ et $f'(x_0) \\neq 0$.\n` +
            "En posant $y = f(x) \\neq y_0$, transformer $\\frac{f^{-1}(y) - f^{-1}(y_0)}{y - y_0} = \\frac{1}{\\frac{f(x) - f(x_0)}{x - x_0}}$ et passer à la limite quand $y \\to y_0$ ($x \\to x_0$ par continuité de $f^{-1}$).",
          `${red("Application 1 :")} Soit $f(x) = x^3 + 2x - 1$ sur $\\mathbb{R}$. Montrer que $f$ réalise une bijection $\\mathbb{R} \\to \\mathbb{R}$, puis calculer $(f^{-1})'(2)$ *(observer $f(1)=2$)*.\n` +
            "Interpréter graphiquement le cas $f'(x_0) = 0$ pour la courbe $\\mathcal{C}_{f^{-1}}$ au point $(y_0 ; x_0)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivabilité de la composée et de la réciproque $f^{-1}$ :")}`,
          "• **Dérivabilité $\\implies$ Continuité** *(réciproque fausse : $x \\mapsto |x|$ est continue mais non dérivable en $0$)*.\n" +
            "• **Composée :** $(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$.\n" +
            "• **Théorème (Dérivée de $f^{-1}$) :** Si $f$ est continue et strictement monotone sur $I$, dérivable en $x_0 \\in I$ avec **$f'(x_0) \\neq 0$**, alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et :\n" +
            "$$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'\\big(f^{-1}(y_0)\\big)}$$\n" +
            "*(Si $f'(x_0) = 0$, alors $\\mathcal{C}_{f^{-1}}$ admet une **tangente verticale** en $y_0$ !)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la formule de dérivation de la réciproque $f^{-1}$",
          tissageEnseignant:
            "- Appliquer la formule de $(f^{-1})'$ pour démontrer $(\\sqrt[n]{u})'$ et $(\\arctan u)' = \\frac{u'}{1 + u^2}$\n- Exploiter la dérivation pour établir des identités fonctionnelles avec $\\arctan$",
          tracesEnseignant: `- Présenter la suite du cours :\n${green("- Dérivées de $\\sqrt[n]{u}$ et $\\arctan u$ :")}\n${green("- Démonstration de $(\\arctan x)' = \\frac{1}{1+x^2}$ :")}`,
          evalEnseignant:
            "- Faire calculer des dérivées de fonctions comportant $\\sqrt[n]{u}$ et $\\arctan u$ et simplifier $\\arctan x + \\arctan(1/x)$",
        }),
        tissageEvaluation: [
          `${red("Application 1 (suite) :")} Calculer $g'(x)$ pour $g(x) = \\arctan(2x + 1)$ et $h(x) = \\arctan\\left(\\sqrt{x}\\right)$ ($x > 0$), puis simplifier $\\arctan(x) + \\arctan\\left(\\frac{1}{x}\\right)$ par dérivation !`,
        ].join("<br><br>"),
        cours: [
          `${green("Conséquences fondamentales :")}\n` +
            "• **$(\\sqrt[n]{x})' = \\frac{1}{n\\sqrt[n]{x^{n-1}}} = \\frac{1}{n}x^{\\frac{1}{n}-1}$** ($x > 0$), et **$(\\sqrt[n]{u})' = \\frac{u'}{n\\sqrt[n]{u^{n-1}}}$** ($u > 0$).\n" +
            "• **$(\\arctan x)' = \\frac{1}{1 + x^2}$** sur $\\mathbb{R}$, et **$(\\arctan u)' = \\frac{u'}{1 + u^2}$**.",
          `${green("Démonstration ($(\\arctan x)'$) :")} $\\tan$ est dérivable sur $]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[$ avec $\\tan'(y) = 1 + \\tan^2 y \\neq 0$. Pour $y = \\arctan x$, $(\\arctan)'(x) = \\frac{1}{1 + \\tan^2(\\arctan x)} = \\frac{1}{1 + x^2}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Géométriquement, qu'est-ce qu'une tangente horizontale entre deux points où $f(a)=f(b)$ ?",
          tissageEnseignant:
            "- Énoncer et démontrer le Théorème de Rolle, puis en déduire le Théorème des Accroissements Finis (TAF) via $g(x) = f(x) - f(a) - \\frac{f(b)-f(a)}{b-a}(x-a)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Théorèmes de Rolle et des Accroissements Finis (TAF) :")}\n${green("- Énoncés et démonstrations (Rolle $\\to$ TAF) :")}`,
          evalEnseignant:
            "- Faire appliquer le théorème de Rolle (existence d'une racine de $f'$) et le TAF sur un intervalle donné",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f$ continue sur $[a; b]$, dérivable sur $]a; b[$. On pose $g(x) = f(x) - f(a) - \\frac{f(b)-f(a)}{b-a}(x - a)$.` +
            ggbBlock({
              type: "plot",
              title: "Interprétation géométrique du TAF (tangente parallèle à la sécante)",
              caption: "Sur $[0; 2]$, pour $f(x)=x^3-2x+1$, la tangente en $c=\\frac{2}{\\sqrt{3}}\\approx 1{,}15$ est parallèle à la sécante $(AB)$",
              xMin: -0.2,
              xMax: 2.3,
              yMin: -0.5,
              yMax: 5.5,
              grid: true,
              animation: {
                slider: "c",
                min: 0.1,
                max: 1.9,
                step: 0.05,
                defaultValue: 1.15,
                autoPlay: true,
                description: "Déplacer c pour aligner la tangente parallèlement à (AB)",
              },
              functions: [
                { expr: "x^3 - 2*x + 1", label: "f(x)", color: "#2563eb", domain: [0, 2.2] },
                { expr: "2*x + 1", label: "Sécante (AB)", color: "#64748b", dashed: true },
              ],
              tangents: [{ at: 1.15, expr: "x^3 - 2*x + 1", label: "T en c", color: "#dc2626" }],
              points: [
                { x: 0, y: 1, label: "A(0;1)", color: "#059669" },
                { x: 2, y: 5, label: "B(2;5)", color: "#059669" },
              ],
            }) +
            "1) Calculer $g(a)$ et $g(b)$.\n" +
            "2) En appliquant le théorème de Rolle à $g$, déduire l'existence de $c \\in ]a; b[$ tel que $f(b) - f(a) = f'(c)(b - a)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Théorème de Rolle et Théorème des Accroissements Finis (TAF) :")}`,
          `${green("1) Théorème de Rolle :")} Si $f$ est **continue sur $[a; b]$**, **dérivable sur $]a; b[$** et **$f(a) = f(b)$**, alors il existe au moins $c \\in ]a; b[$ tel que **$f'(c) = 0$**. *(Preuve : si $f$ est non constante, son max ou min sur $[a;b]$ est atteint en $c \\in ]a;b[$, où $f'(c)=0$.)*`,
          `${green("2) Théorème des Accroissements Finis (TAF) :")} Si $f$ est **continue sur $[a; b]$** et **dérivable sur $]a; b[$**, alors il existe $c \\in ]a; b[$ tel que :\n` +
            "$$f(b) - f(a) = f'(c)(b - a)$$\n" +
            "*(Interprétation : il existe un point $c$ où la tangente est parallèle à la sécante $(AB)$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler les hypothèses exactes des théorèmes de Rolle et du TAF",
          tissageEnseignant:
            "- Établir l'Inégalité des Accroissements Finis (IAF) à partir du TAF\n- Montrer son efficacité pour les encadrements (trigonométrie, $\\arctan$) et les suites récurrentes",
          tracesEnseignant: `- Présenter la suite du cours :\n${green("- 3) Inégalité des Accroissements Finis (IAF) :")}\n${green("- Démonstration type et applications aux encadrements :")}`,
          evalEnseignant:
            "- Faire établir des inégalités du type $\\frac{x}{1+x^2} < \\arctan x < x$ et $|\\sin x - \\sin y| \\le |x - y|$",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} 1) Montrer par le TAF que $\\forall x > 0,\\; \\frac{x}{1 + x^2} < \\arctan x < x$.\n` +
            "2) Montrer que l'équation $\\cos x = 0$ (ou $(P(x))' = 0$) possède une racine via Rolle, puis utiliser l'IAF pour montrer que $\\forall x, y \\in \\mathbb{R},\\; |\\sin x - \\sin y| \\le |x - y|$.",
        ].join("<br><br>"),
        cours: [
          `${green("3) Inégalité des Accroissements Finis (IAF) :")} Si $f$ est dérivable sur $I$ et $\\forall t \\in I,\\; m \\le f'(t) \\le M$ (resp. $|f'(t)| \\le k$), alors pour tous $a < b$ dans $I$ :\n` +
            "$$m(b - a) \\le f(b) - f(a) \\le M(b - a) \\qquad \\text{et} \\qquad |f(b) - f(a)| \\le k|b - a|$$",
          `${green("Démonstration (App. 2-1) :")} Appliquons le TAF à $\\arctan$ sur $[0; x]$ ($x > 0$) : $\\exists c \\in ]0; x[,\\; \\arctan x - \\arctan 0 = \\frac{x - 0}{1 + c^2}$. Or $0 < c < x \\implies 1 < 1+c^2 < 1+x^2 \\implies \\frac{1}{1+x^2} < \\frac{1}{1+c^2} < 1$, d'où $\\frac{x}{1+x^2} < \\arctan x < x$.`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier la continuité sur $[a; b]$ **fermé** et la dérivabilité sur $]a; b[$ **ouvert** dans Rolle/TAF.\n" +
          "• Utiliser l'IAF sans préciser l'intervalle $I$ contenant $a$ et $b$ où $|f'(t)| \\le k$.",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 2 : « Dérivation et applications »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Dérivation et applications »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 2 : « Dérivation et applications »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 7 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Dérivation et applications »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $f(x) = x + \\sin x$. Montrer que $f$ réalise une bijection $\\mathbb{R} \\to \\mathbb{R}$, et calculer $(f^{-1})'(\\pi)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 (TAF) :** Montrer que $\\forall x > 0,\\; \\frac{1}{2\\sqrt{x+1}} < \\sqrt{x+1} - \\sqrt{x} < \\frac{1}{2\\sqrt{x}}$. En déduire $\\lim_{n\\to +\\infty} \\sum_{k=1}^n \\frac{1}{\\sqrt{k}}$ ou $\\lim_{x\\to+\\infty}(\\sqrt{x+1}-\\sqrt{x})$.\n" +
            "• **Exercice 3 (Rolle) :** Soit $P(x) = a_n x^n + \\dots + a_1 x$ tel que $\\frac{a_n}{n+1} + \\dots + \\frac{a_1}{2} + a_0 = 0$ : montrer qu'un polynôme s'annule sur $]0; 1[$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Étudier $f(x) = \\arctan\\left(\\frac{1-x}{1+x}\\right)$ sur $\\mathbb{R}\\setminus\\{-1\\}$ en calculant $f'(x)$ et en retrouvant l'expression de $f(x)$ à l'aide de $\\arctan x$.",
        ].join("<br><br>"),
          }
        ]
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Que vaut $\\lim_{n\\to +\\infty} q^n$ selon les valeurs de $q \\in \\mathbb{R}$ ?",
          tissageEnseignant:
            "- Définir convergence / divergence d'une suite, limites de référence ($n^\\alpha$, $q^n$), comparaison et gendarmes\n- Énoncer le théorème de convergence monotone et ses applications directes",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites de référence et convergence monotone :")}\n${green("- Limites de $q^n$, gendarmes et suites monotones bornées :")}`,
          evalEnseignant:
            "- Faire calculer des limites de suites géométriques et prouver la convergence via convergence monotone",
        }),
        tissageEvaluation: [
          `${red("Application 1 :")} Étudier $\\lim_{n\\to +\\infty} \\frac{2^n - 3^n}{2^n + 3^n}$ et $\\lim_{n\\to +\\infty} \\frac{n + (-1)^n}{2n + 1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites de référence et convergence monotone :")}`,
          "• **Limites de $q^n$ :** Si $q > 1$, $\\lim q^n = +\\infty$ ; si $|q| < 1$, $\\lim q^n = 0$ ; si $q = 1$, $\\lim = 1$ ; si $q \\le -1$, **pas de limite** (diverge).\n" +
            "• **Théorème de convergence monotone :** Toute suite **croissante et majorée** converge ; toute suite **décroissante et minorée** converge.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler le théorème de convergence monotone",
          tissageEnseignant:
            "- Introduire la notion de **suites adjacentes** à partir de l'activité sur $u_n = \\sum_{k=1}^n \\frac{1}{k^2}$\n- Énoncer le critère de convergence/divergence par les **sous-suites** $(u_{2n})$ et $(u_{2n+1})$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Suites adjacentes et suites extraites :")}`,
          evalEnseignant:
            "- Faire prouver la convergence de deux suites adjacentes et la divergence de $(-1)^n$ par sous-suites",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On pose $u_n = \\sum_{k=1}^n \\frac{1}{k^2}$ ($n \\ge 1$) et $v_n = u_n + \\frac{1}{n}$.\n` +
            "1) Montrer que $(u_n)$ est croissante et que $(v_n)$ est décroissante.\n" +
            "2) Calculer $\\lim_{n\\to +\\infty}(v_n - u_n)$ et conclure quant à la convergence de $(u_n)$ et $(v_n)$.",
          `${red("Application :")} Montrer que $w_n = (-1)^n$ diverge (en considérant $w_{2n}$ et $w_{2n+1}$), et que $a_n = \\sum_{k=0}^n \\frac{1}{k!}$ et $b_n = a_n + \\frac{1}{n\\cdot n!}$ ($n\\ge 1$) sont adjacentes.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites adjacentes et suites extraites :")}`,
          "• **Suites adjacentes :** $(u_n)$ et $(v_n)$ sont adjacentes ssi $(u_n)$ croissante, $(v_n)$ décroissante et $\\lim_{n\\to+\\infty}(v_n - u_n) = 0$. Alors **elles convergent vers la même limite $\\ell$** et $\\forall n,\\; u_n \\le \\ell \\le v_n$.\n" +
            "• **Suites extraites :** $\\lim u_n = \\ell \\iff (\\lim u_{2n} = \\ell \\text{ et } \\lim u_{2n+1} = \\ell)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Si $u_{n+1} = f(u_n)$ converge vers $\\ell$ et $f$ est continue en $\\ell$, que vaut $f(\\ell)$ ?",
          tissageEnseignant:
            "- Démontrer le théorème du point fixe ($f$ continue et $\\lim u_n = \\ell \\implies f(\\ell) = \\ell$)\n- Structurer la méthode complète d'étude d'une suite récurrente $u_{n+1} = f(u_n)$ : stabilité $f(I) \\subset I$, monotonie ($f(x)-x$), point fixe ou contraction par IAF $|u_{n+1}-\\ell| \\le k|u_n-\\ell|$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Suites récurrentes $u_{n+1} = f(u_n)$ et suites $v_n = f(u_n)$ :")}\n${green("- Théorème de continuité ($v_n = f(u_n)$ et point fixe $f(\\ell)=\\ell$) :")}\n${green("- Étude par l'IAF : $|u_{n+1}-\\ell| \\le k|u_n-\\ell|$ :")}`,
          evalEnseignant:
            "- Faire traiter un sujet complet de type Examen National combinant étude de fonction $f$, TVI $\\ell$ et convergence de $u_{n+1} = f(u_n)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{1}{2}\\left(x + \\frac{2}{x}\\right)$ sur $I = [\\sqrt{2}; +\\infty[$, et $u_0 = 2,\\; u_{n+1} = f(u_n)$.` +
            ggbBlock({
              type: "plot",
              title: "Algorithme de Héron : u_{n+1} = (u_n + 2/u_n)/2",
              caption: "Convergence quadratique vers le point fixe $\\ell = \\sqrt{2} \\approx 1{,}414$ (intersection avec $y=x$)",
              xMin: 0.7,
              xMax: 2.5,
              yMin: 0.7,
              yMax: 2.5,
              grid: true,
              functions: [
                { expr: "0.5*(x + 2/x)", label: "f(x)", color: "#2563eb", domain: [0.7, 2.5] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
              points: [
                { x: 2, y: 1.5, label: "u0->u1", color: "#d97706" },
                { x: 1.414, y: 1.414, label: "sqrt(2)", color: "#059669" },
              ],
            }) +
            "1) Montrer que $f(I) \\subset I$ et $|f'(x)| \\le \\frac{1}{2}$ sur $I$.\n" +
            "2) En appliquant l'IAF entre $u_n$ et $\\ell = \\sqrt{2}$, montrer que $|u_{n+1}-\\sqrt{2}| \\le \\frac{1}{2}|u_n - \\sqrt{2}|$, puis déduire $\\lim u_n$.",
          `${red("Application 2 :")} Soit $u_0 = 0$ et $u_{n+1} = \\cos(u_n)$ *(sur $I = [0; 1]$)*.\n` +
            "1) Montrer que $f(x) = \\cos x - x$ s'annule en un unique $\\alpha \\in [0; 1]$, et que $|\\cos'(x)| \\le \\sin(1) < 1$ sur $[0; 1]$.\n" +
            "2) Montrer que $|u_n - \\alpha| \\le (\\sin 1)^n |u_0 - \\alpha|$ et conclure que $\\lim_{n\\to +\\infty} u_n = \\alpha$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Suites définies par $u_{n+1} = f(u_n)$ et $v_n = f(u_n)$ :")}`,
          "• **Image d'une suite :** Si $\\lim u_n = \\ell$ et $f$ est continue en $\\ell$, alors $\\lim f(u_n) = f(\\ell)$.\n" +
            "• **Théorème du point fixe :** Si $u_{n+1} = f(u_n)$, $f$ continue sur $I$, $f(I) \\subset I$, $u_0 \\in I$ et $\\lim u_n = \\ell \\in I$, alors **$f(\\ell) = \\ell$**.\n" +
            "• **Méthode par IAF (Point fixe contractant) :** Si $|f'(x)| \\le k < 1$ sur $I$ avec $f(\\ell) = \\ell$, alors par IAF :\n" +
            "$$|u_{n+1} - \\ell| = |f(u_n) - f(\\ell)| \\le k|u_n - \\ell| \\implies |u_n - \\ell| \\le k^n |u_0 - \\ell| \\xrightarrow[n\\to+\\infty]{} 0$$",
          `${green("Démonstration (Suites $f(I)\\subset I$) :")} On vérifie par récurrence que $u_n \\in I$, puis on étudie le signe de $f(x) - x$ pour trouver la monotonie de $(u_n)$ et conclure via convergence monotone + résolution de $f(\\ell) = \\ell$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 3 : « Les suites numériques »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 3 : « Les suites numériques »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{n\\to+\\infty} \\sqrt[n]{n}$ (si vue ou via $\\ln$) ou $\\lim_{n\\to+\\infty} \\left(1 + \\frac{1}{n}\\right)$ et $\\lim_{n\\to+\\infty} n\\sin\\left(\\frac{\\pi}{n}\\right)$ (via $v_n = f(u_n)$).",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $u_n = \\sum_{k=1}^n \\frac{(-1)^{k-1}}{k}$. Montrer que $(u_{2n})$ et $(u_{2n+1})$ sont adjacentes et donc que $(u_n)$ converge.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $f(x) = \\sqrt{2 + x}$ sur $[0; 2]$, $u_0 = 0$ et $u_{n+1} = f(u_n)$.\n" +
            "  1) Montrer que $\\forall n \\in \\mathbb{N},\\; 0 \\le u_n \\le 2$ et que $(u_n)$ est croissante.\n" +
            "  2) En déduire sa limite $\\ell$ et vérifier à l'aide de $2 - u_{n+1} \\le \\frac{1}{2}(2 - u_n)$ la vitesse de convergence.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
