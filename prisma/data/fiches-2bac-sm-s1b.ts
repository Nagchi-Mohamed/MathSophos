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

export const FICHES_2BAC_SM_S1B: FicheSeedRecord[] = [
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Existe-t-il un monôme $x^n$ dont la dérivée soit $\\frac{1}{x}$ ?",
          tissageEnseignant:
            "- Définir $\\ln$ comme l'unique primitive de $\\frac{1}{x}$ sur $]0; +\\infty[$ nulle en $1$\n- Démontrer la relation fonctionnelle $\\ln(ab) = \\ln a + \\ln b$ par dérivation de $x \\mapsto \\ln(ax) - \\ln x$ et définir le nombre $e$\n- Résoudre équations et inéquations logarithmiques et dériver $\\ln|u(x)|$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition analytique de $\\ln$ et propriétés algébriques :")}\n${green("- Relation fondamentale (démonstration) et nombre $e$ :")}\n${green("- Équations/inéquations et dérivée de $\\ln|u(x)|$ :")}`,
          evalEnseignant:
            "- Faire simplifier des expressions avec $\\ln$, résoudre $\\ln(x^2-1) = \\ln(x+5)$ (avec domaine !) et dériver $\\ln|u|$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $\\ln : ]0; +\\infty[ \\to \\mathbb{R}$ la fonction dérivable vérifiant $\\ln'(x) = \\frac{1}{x}$ et $\\ln(1) = 0$.\n` +
            "1) Pour $a > 0$ fixé, dériver $g(x) = \\ln(ax) - \\ln(x)$ sur $]0; +\\infty[$ et calculer $g(1)$.\n" +
            "2) En déduire $\\ln(ab) = \\ln a + \\ln b$, puis $\\ln(1/b) = -\\ln b$ et $\\ln(a^r) = r\\ln a$ ($r \\in \\mathbb{Q}$).",
          `${red("Application 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $\\ln(x+2) + \\ln(x-1) = \\ln 4$ et $(\\ln x)^2 - 3\\ln x + 2 \\le 0$.\n` +
            "2) Calculer $f'(x)$ pour $f(x) = \\ln|x^2 - 4|$ et $g(x) = x\\ln x - x$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction logarithme népérien $\\ln$ :")}`,
          `${green("Définition & Algèbre :")} $\\ln$ est l'unique primitive de $x \\mapsto \\frac{1}{x}$ sur $]0; +\\infty[$ telle que $\\ln(1) = 0$. Pour $a, b > 0$ et $r \\in \\mathbb{Q}$ :\n` +
            "• $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ ; $\\ln(a^r) = r\\ln a$.\n" +
            "• **Nombre $e$ :** $\\ln$ est strictement croissante de $]0; +\\infty[$ sur $\\mathbb{R}$ ; il existe un unique réel $e \\approx 2{,}718$ tel que **$\\ln(e) = 1$**.\n" +
            "• **Équivalence clé :** $a = b \\iff \\ln a = \\ln b$ ; $a < b \\iff \\ln a < \\ln b$ *(sur $]0;+\\infty[$)*.",
          `${green("Dérivée de $\\ln|u|$ :")} Si $u$ est dérivable et **ne s'annule pas** sur $I$, alors $x \\mapsto \\ln|u(x)|$ est dérivable sur $I$ et **$(\\ln|u(x)|)' = \\frac{u'(x)}{u(x)}$** *(car pour $u < 0$, $(\\ln(-u))' = \\frac{-u'}{-u} = \\frac{u'}{u}$ !)*`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier la condition $u(x) > 0$ avant d'appliquer $\\ln(ab) = \\ln a + \\ln b$.\n" +
          "• Écrire $\\ln|u|'$ avec un signe moins quand $u < 0$ (non : $(\\ln(-u))' = \\frac{-u'}{-u} = \\frac{u'}{u}$ !).",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer $\\ln(10^6)$ comparé à $10^6$ pour conjecturer $\\lim_{x\\to+\\infty}\\frac{\\ln x}{x}$",
          tissageEnseignant:
            "- Démontrer les limites usuelles de $\\ln$ en $0^+$ et $+\\infty$, les croissances comparées et $\\lim_{x\\to 0}\\frac{\\ln(1+x)}{x} = 1$\n- Étudier la fonction $\\log_a(x) = \\frac{\\ln x}{\\ln a}$ ($a > 0, a \\neq 1$) et les inégalités de concavité ($\\ln x \\le x - 1$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Limites, croissances comparées et étude de $\\ln$ :")}\n${red("III. Logarithme de base $a$ ($\\log_a$) et logarithme décimal :")}`,
          evalEnseignant:
            "- Faire calculer des limites par changement de variable, étudier une fonction avec fonction auxiliaire et résoudre avec $\\log_{10}$",
        }),
        tissageEvaluation: [`${red("Activité :")} Observer la courbe de $\\ln$ et sa tangente en $(1; 0)$ d'équation $y = x - 1$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de y = ln(x) concave et située sous sa tangente y = x - 1",
              xMin: -0.5,
              xMax: 5.5,
              yMin: -2.5,
              yMax: 2.8,
              grid: true,
              animation: {
                slider: "x0",
                min: 0.3,
                max: 4.5,
                step: 0.1,
                defaultValue: 1,
                autoPlay: true,
                description: "Faire glisser la tangente le long de ln(x) (courbe concave)",
              },
              functions: [
                { expr: "log(x)", label: "ln(x)", color: "#2563eb", domain: [0.05, 5.5] },
                { expr: "x - 1", label: "y=x-1", color: "#dc2626", dashed: true },
              ],
            }) +
            "1) Étudier le signe de $\\varphi(x) = \\ln x - (x - 1)$ sur $]0; +\\infty[$ pour montrer que $\\forall x > 0,\\; \\ln x \\le x - 1$.\n" +
            "2) En remplaçant $x$ par $\\sqrt{x}$, montrer $\\ln x \\le 2\\sqrt{x}$ et en déduire $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$."].join("<br><br>"),
        cours: [`${red("II. Limites usuelles et croissances comparées :")}`,
          "• $\\lim_{x\\to 0^+} \\ln x = -\\infty$ $\\quad$;$\\quad$ $\\lim_{x\\to +\\infty} \\ln x = +\\infty$ $\\quad$;$\\quad$ **$\\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = \\lim_{t\\to 1} \\frac{\\ln t}{t - 1} = 1$** *(nombre dérivé en $1$)*.\n" +
            "• **Croissances comparées ($r \\in \\mathbb{Q}^+$) :** **$\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^r} = 0$** $\\quad$;$\\quad$ **$\\lim_{x\\to 0^+} x^r \\ln x = 0$**.\n" +
            "• **Branche parabolique :** $\\mathcal{C}_{\\ln}$ admet une branche parabolique de direction $(Ox)$ en $+\\infty$ et est **concave** ($\\ln''(x) = -\\frac{1}{x^2} < 0$)."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 2 :")} 1) Calculer : $\\lim_{x\\to +\\infty} \\frac{\\ln(x^2+1)}{x}$ ; $\\lim_{x\\to 0^+} \\sqrt{x}\\ln x$ ; $\\lim_{x\\to 1} \\frac{\\ln x}{x^2 - 1}$ ; $\\lim_{x\\to +\\infty} x\\ln\\left(1 + \\frac{2}{x}\\right)$.\n` +
            "2) Étudier $x \\mapsto \\log_2(x)$ et résoudre $\\log(x) + \\log(x+3) = 1$ *(où $\\log = \\log_{10}$)*."].join("<br><br>"),
        cours: [`${red("III. Logarithme de base $a$ ($a > 0, a \\neq 1$) :")}`,
          "• **Définition :** $\\log_a(x) = \\frac{\\ln x}{\\ln a}$. Elle vérifie $\\log_a(a) = 1$, $\\log_a(xy) = \\log_a x + \\log_a y$, et $(\\log_a x)' = \\frac{1}{x\\ln a}$ (croissante si $a > 1$, décroissante si $0 < a < 1$)."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Fonctions logarithmes »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Fonctions logarithmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Fonctions logarithmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to +\\infty} (x - \\ln(x^2+1))$, $\\lim_{x\\to 0^+} x(\\ln x)^2$ et dériver $f(x) = \\ln|\\tan x|$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM) :")}\n` +
            "• **Exercice 2 :** Soit $g(x) = x - 1 - \\ln x$ puis $f(x) = \\frac{\\ln x}{x - 1}$ si $x \\notin \\{0; 1\\}$ et $f(1) = 1$.\n" +
            "  1) Étudier la continuité et la dérivabilité de $f$ en $1$ (encadrer ou étudier $\\ln(1+h)-h$).\n" +
            "  2) Étudier $f$ sur $]0; +\\infty[$, montrer que l'équation $f(x) = \\frac{1}{2}$ admet une unique solution $\\alpha > 1$ et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
          }
        ]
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la réciproque d'une bijection continue strictement croissante de $]0;+\\infty[$ sur $\\mathbb{R}$ ?",
          tissageEnseignant:
            "- Construire $\\exp : \\mathbb{R} \\to ]0; +\\infty[$ comme réciproque de $\\ln$ et déduire ses propriétés algébriques ($e^{a+b}=e^a e^b$), positivité stricte et dérivée $(e^x)' = e^x$\n- Démontrer les limites usuelles et croissances comparées ($\\frac{e^x}{x^n}$, $x^n e^{-x}$, $\\frac{e^x-1}{x}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction exponentielle népérienne $e^x$ :")}\n${green("- Définition, propriétés algébriques et dérivation :")}\n${green("- Limites de référence et croissances comparées :")}`,
          evalEnseignant:
            "- Faire résoudre $e^{2x}-3e^x+2=0$, calculer des limites avec croissances comparées et dériver $e^{u(x)}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} $\\exp$ est la bijection réciproque de $\\ln$ : $y = e^x \\iff x = \\ln y$ ($y > 0$).\n` +
            "1) Calculer $\\ln(e^{a+b})$ pour prouver $e^{a+b} = e^a e^b$.\n" +
            "2) Appliquer $(f^{-1})'(x) = \\frac{1}{\\ln'(e^x)}$ pour montrer que $(e^x)' = e^x$, et en déduire $\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$.",
          `${red("Application 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $e^{2x} - 5e^x + 6 \\le 0$ et $e^x - 2e^{-x} = 1$.\n` +
            "2) Calculer : $\\lim_{x\\to +\\infty} \\frac{e^{2x} - 1}{x^3}$ ; $\\lim_{x\\to -\\infty} x^2 e^x$ ; $\\lim_{x\\to 0} \\frac{e^{3x} - 1}{\\sin(2x)}$ ; $\\lim_{x\\to +\\infty} \\left(1 + \\frac{1}{x}\\right)^x$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Exponentielle népérienne ($\\exp(x) = e^x$) :")}`,
          "• **Bijection :** $\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $\\ln(e^x) = x$ ; $\\forall y > 0,\\; e^{\\ln y} = y$.\n" +
            "• **Algèbre :** $e^{a+b} = e^a e^b$ ; $e^{-a} = \\frac{1}{e^a}$ ; $(e^a)^r = e^{ra}$ ; $e^a = e^b \\iff a=b$ ; $e^a < e^b \\iff a < b$.\n" +
            "• **Dérivation :** $(e^x)' = e^x$ et **$(e^{u(x)})' = u'(x)e^{u(x)}$**. *(Convexe car $(e^x)'' = e^x > 0$, et $e^x \\ge 1 + x$.)*\n" +
            "• **Limites usuelles & Croissances comparées ($n \\in \\mathbb{N}^*$) :**\n" +
            "  $\\lim_{x\\to -\\infty} e^x = 0$ ; $\\lim_{x\\to +\\infty} e^x = +\\infty$ ; **$\\lim_{x\\to 0}\\frac{e^x-1}{x}=1$** ; **$\\lim_{x\\to +\\infty}\\frac{e^x}{x^n} = +\\infty$** ; **$\\lim_{x\\to -\\infty} |x|^n e^x = 0$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment exprimer $2^x$ avec l'exponentielle népérienne ?",
          tissageEnseignant:
            "- Définir $a^x = e^{x\\ln a}$ ($a > 0$) et les fonctions puissances $x^\\alpha = e^{\\alpha\\ln x}$ ($x > 0, \\alpha \\in \\mathbb{R}$)\n- Étudier le cas des familles de fonctions paramétriques $f_n(x)$ et suite de zéros $\\alpha_n$ (classique Bac SM)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Exponentielle de base $a$ et puissances réelles $x^\\alpha$ :")}\n${red("III. Étude de familles de fonctions $f_n$ :")}`,
          evalEnseignant:
            "- Faire étudier $x \\mapsto x^x$ ($x > 0$) et une famille paramétrique $f_n(x) = x - n + e^{-x}$ ou $x e^{-nx}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour $a > 0$ et $x > 0$, comparer la variation de $x \\mapsto 2^x$ et $x \\mapsto (\\frac{1}{2})^x$, puis dériver $f(x) = x^x = e^{x\\ln x}$.` +
            ggbBlock({
              type: "plot",
              caption: "Comparaison de e^x (croissante) et e^(-x) (décroissante) symétriques par (Oy)",
              xMin: -2.5,
              xMax: 2.5,
              yMin: -0.2,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "exp(x)", label: "e^x", color: "#2563eb" },
                { expr: "exp(-x)", label: "e^(-x)", color: "#dc2626" },
              ],
            }),
          `${red("Application 2 (Famille $f_n$) :")} Soit $f_n(x) = \\frac{e^x}{x^n}$ (ou $f_n(x) = x - n\\ln x$ / $x + e^{-nx}$) pour $n \\ge 1$.\n` +
            "Pour $g_n(x) = x^n e^{-x}$ sur $[0; +\\infty[$, déterminer le maximum $M_n$ en fonction de $n$, montrer que $g_n(x) = \\frac{1}{e^n}$ ou comparer $M_n$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Exponentielle de base $a$ et puissances $x^\\alpha$ :")}`,
          "• **Base $a > 0$ :** $\\forall x \\in \\mathbb{R},\\; a^x = e^{x\\ln a}$. Dérivée : **$(a^x)' = (\\ln a)\\,a^x$** (croissante si $a>1$, décroissante si $0<a<1$).\n" +
            "• **Puissance $\\alpha \\in \\mathbb{R}$ ($x > 0$) :** $x^\\alpha = e^{\\alpha\\ln x}$ et **$(x^\\alpha)' = \\alpha x^{\\alpha - 1}$**.\n" +
            "• **Remarque (Familles $f_n$) :** Pour étudier la position relative de $\\mathcal{C}_{f_{n+1}}$ et $\\mathcal{C}_{f_n}$, étudier le signe de $f_{n+1}(x) - f_n(x)$. Pour encadrer un zéro $\\alpha_n$ ($f_n(\\alpha_n)=0$), utiliser la stricte monotonie de $f_n$ et le signe de $f_n(\\alpha_{n+1})$ ou $f_{n+1}(\\alpha_n)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 5 : « Fonctions exponentielles »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Fonctions exponentielles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Fonctions exponentielles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to 0} \\frac{2^x - 1}{x}$, $\\lim_{x\\to +\\infty} x^3 e^{-\\sqrt{x}}$ et $\\lim_{x\\to 0^+} x^x$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM) :")}\n` +
            "• **Exercice 2 :** Pour $n \\in \\mathbb{N}^*$, on considère $f_n(x) = x + e^{-x} - n$ sur $\\mathbb{R}$ (ou $g_n(x) = x e^x - n$ sur $[0; +\\infty[$).\n" +
            "  1) Étudier $g_n$ sur $[0; +\\infty[$ et montrer que $g_n(x) = 0$ admet une unique solution $\\alpha_n \\in ]0; +\\infty[$.\n" +
            "  2) Montrer que $(\\alpha_n)$ est strictement croissante et déterminer $\\lim_{n\\to+\\infty} \\alpha_n$.",
        ].join("<br><br>"),
          }
        ]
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer $(2 + 3i)(2 - 3i)$ sachant que $i^2 = -1$",
          tissageEnseignant:
            "- Définir $\\mathbb{C}$, la forme algébrique $a + ib$, $\\text{Re}(z), \\text{Im}(z)$, le conjugué $\\bar{z}$ et le module $|z| = \\sqrt{a^2+b^2}$\n- Relier $\\mathbb{C}$ au plan complexe : affixes de points/vecteurs, barycentre, distance $AB = |z_B - z_A|$, et ensembles de points ($|z - z_A| = R$, $|z - z_A| = |z - z_B|$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Forme algébrique, conjugué et module :")}\n${red("II. Plan complexe et ensembles de points :")}`,
          evalEnseignant:
            "- Faire mettre des quotients sous forme algébrique, résoudre des équations linéaires en $z, \\bar{z}$ et trouver des lieux",
        }),
        tissageEvaluation: [`${red("Activité :")} Soit $z = x + iy$ ($x,y \\in \\mathbb{R}$).\n` +
            "1) Calculer $z + \\bar{z}$, $z - \\bar{z}$ et $z\\bar{z}$ en fonction de $x$ et $y$.\n" +
            "2) En déduire une CNS sur $\\bar{z}$ pour que $z \\in \\mathbb{R}$, puis pour que $z \\in i\\mathbb{R}$."].join("<br><br>"),
        cours: [`${red("I. Forme algébrique, conjugué et module :")}`,
          "• $z = a + ib$ ($a, b \\in \\mathbb{R}$, $i^2 = -1$). Conjugué : $\\bar{z} = a - ib$.\n" +
            "• **Critères :** $z \\in \\mathbb{R} \\iff \\text{Im}(z) = 0 \\iff \\bar{z} = z$ ; $z \\in i\\mathbb{R} \\iff \\text{Re}(z) = 0 \\iff \\bar{z} = -z$.\n" +
            "• **Opérations :** $\\overline{z+z'} = \\bar{z}+\\bar{z'}$ ; $\\overline{zz'} = \\bar{z}\\bar{z'}$ ; $\\overline{\\left(\\frac{z}{z'}\\right)} = \\frac{\\bar{z}}{\\bar{z'}}$.\n" +
            "• **Module :** $|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\bar{z}}$. Il vérifie $|zz'| = |z||z'|$, $|\\frac{z}{z'}| = \\frac{|z|}{|z'|}$, $|z+z'| \\le |z|+|z'|$ *(inégalité triangulaire)*."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Écrire sous forme algébrique $Z = \\frac{3 + 2i}{1 - 2i}$ et résoudre $2z + i\\bar{z} = 5 - i$.\n` +
            "2) Déterminer l'ensemble des points $M(z)$ tels que $|z - 2 + i| = 3$, puis $|z - 1| = |\\bar{z} + i|$ *(rappel : $|\\bar{u}| = |u|$)*."].join("<br><br>"),
        cours: [`${red("II. Plan complexe :")}`,
          "• $M(a; b)$ a pour affixe $z_M = a + ib$ ; $\\overrightarrow{AB}$ a pour affixe $z_B - z_A$ ; distance $AB = |z_B - z_A|$ ; milieu $I$ a pour affixe $\\frac{z_A + z_B}{2}$ ; barycentre $G$ : $z_G = \\frac{\\sum \\alpha_i z_{A_i}}{\\sum \\alpha_i}$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Écrire $1 + i$ sous la forme $r(\\cos\\theta + i\\sin\\theta)$",
          tissageEnseignant:
            "- Définir argument $\\arg(z)$, forme trigonométrique et forme exponentielle $re^{i\\theta}$ ($e^{i\\theta}\\cdot e^{i\\theta'} = e^{i(\\theta+\\theta')}$)\n- Démontrer Moivre ($(\\cos\\theta+i\\sin\\theta)^n = \\cos(n\\theta)+i\\sin(n\\theta)$) et Euler (linéarisation / factorisation par l'angle moitié $e^{i\\alpha}+e^{i\\beta}$)\n- Traduire alignement, orthogonalité, triangle équilatéral et cocyclicité via $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Formes trigonométrique et exponentielle (Moivre & Euler) :")}\n${red("IV. Applications géométriques de l'argument :")}`,
          evalEnseignant:
            "- Faire linéariser $\\cos^3 x$, résoudre avec angle moitié $1+e^{i\\theta}$, et caractériser un triangle ou 4 points cocycliques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $z = re^{i\\theta}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Représentation polaire z = r(cos(theta) + i*sin(theta)) dans le plan complexe",
              xRange: [-0.8, 4.2],
              yRange: [-0.6, 3.2],
              showAxes: true,
              showGrid: true,
              animation: {
                slider: "theta",
                min: 0,
                max: 1.5,
                step: 0.05,
                defaultValue: 0.59,
                autoPlay: true,
                description: "Faire varier l'argument theta de M à module fixe",
              },
              points: {
                O: { x: 0, y: 0, offset: [-12, -12] },
                M: { x: 3, y: 2, color: "#dc2626", offset: [6, 6] },
              },
              segments: [
                { from: "O", to: "M", color: "#2563eb" },
                { from: "M", to: [3, 0], dashed: true, color: "#94a3b8" },
                { from: "M", to: [0, 2], dashed: true, color: "#94a3b8" },
              ],
            }) +
            "1) Calculer $\\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ et $\\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$.\n" +
            "2) En factorisant $e^{i\\alpha} + e^{i\\beta} = e^{i\\frac{\\alpha+\\beta}{2}}\\left(e^{i\\frac{\\alpha-\\beta}{2}} + e^{-i\\frac{\\alpha-\\beta}{2}}\\right)$, trouver le module et un argument de $1 + e^{i\\theta}$ ($\\theta \\in ]-\\pi; \\pi[$).",
          `${red("Application 2 :")} 1) Écrire $(1 + i\\sqrt{3})^{12}$ sous forme algébrique puis linéariser $\\sin^3 x$.\n` +
            "2) Soient $A(1+i)$, $B(3+3i)$ et $C(-1+3i)$. Calculer $\\frac{z_C - z_A}{z_B - z_A}$ sous forme trigonométrique et en déduire la nature précise du triangle $ABC$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Formes trigonométrique, exponentielle, Moivre et Euler :")}`,
          "• Pour $z \\neq 0$, $r = |z|$ et $\\theta \\equiv \\arg(z)\\;[2\\pi]$ : $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$.\n" +
            "• **Règles :** $\\arg(zz') \\equiv \\arg(z) + \\arg(z')\\;[2\\pi]$ ; $\\arg\\left(\\frac{z}{z'}\\right) \\equiv \\arg(z) - \\arg(z')\\;[2\\pi]$ ; $\\arg(z^n) \\equiv n\\arg(z)\\;[2\\pi]$.\n" +
            "• **Moivre :** $(e^{i\\theta})^n = e^{in\\theta} \\implies (\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$.\n" +
            "• **Euler :** $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$ *(base de la linéarisation)*.",
          `${red("IV. Géométrie par les complexes :")}`,
          "• $(\\overrightarrow{AB}, \\overrightarrow{CD}) \\equiv \\arg\\left(\\frac{z_D - z_C}{z_B - z_A}\\right)\\;[2\\pi]$.\n" +
            "• **$A, B, C$ alignés** $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$. **$(AB) \\perp (CD)$** $\\iff \\frac{z_D - z_C}{z_B - z_A} \\in i\\mathbb{R}$.\n" +
            "• **$A, B, C, D$ cocycliques ou alignés** $\\iff \\frac{z_D - z_A}{z_B - z_A} : \\frac{z_D - z_C}{z_B - z_C} \\in \\mathbb{R}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 6 : « Nombres complexes (Partie 1) »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Nombres complexes (Partie 1) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Nombres complexes (Partie 1) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner la forme exponentielle de $z_1 = -\\sqrt{3} + i$, $z_2 = 1 - i$ et $\\frac{z_1^4}{z_2^3}$, puis déduire $\\cos\\frac{\\pi}{12}$ et $\\sin\\frac{\\pi}{12}$ via $\\frac{z_1}{z_2}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Calculer $S = \\sum_{k=0}^n \\cos(k\\theta)$ et $T = \\sum_{k=0}^n \\sin(k\\theta)$ pour $\\theta \\not\\equiv 0\\,[2\\pi]$ à l'aide de $\\sum_{k=0}^n e^{ik\\theta}$.\n" +
            "• **Exercice 3 :** Pour $z \\neq i$, on pose $Z = \\frac{z - 2}{z - i}$. Déterminer l'ensemble des points $M(z)$ tels que : a) $|Z| = 1$ ; b) $Z \\in \\mathbb{R}$ ; c) $Z \\in i\\mathbb{R}^*$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
