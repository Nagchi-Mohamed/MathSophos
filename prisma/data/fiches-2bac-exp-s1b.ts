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
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S1B: FicheSeedRecord[] = [
  // =========================================================================
  // 2EXP-S1-04 : Fonctions logarithmes (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser les propriétés algébriques, équations/inéquations et dérivée de $\\ln$.\n- Connaître et appliquer les limites usuelles de $\\ln$ ($\\lim_{0^+} x^n\\ln x = 0$, $\\lim_{+\\infty} \\frac{\\ln x}{x^n} = 0$, etc.).\n- Utiliser le logarithme décimal $\\log$ (applications en chimie pH / physique dB).",
    programContents:
      "- Définition de $\\ln$, propriétés algébriques, équations et inéquations.\n- Dérivée de $\\ln(u(x))$ et limites fondamentales ($\\frac{\\ln x}{x^n}, x^n\\ln x, \\frac{\\ln(1+x)}{x}, \\frac{\\ln x}{x-1}$).\n- Étude de fonctions avec $\\ln$ (schéma National : fonction auxiliaire $g$ puis $f$) et logarithme décimal $\\log$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, entraîner intensivement les élèves à la structure du Grand Problème d'Analyse de l'Examen National (Partie I : étude de $g(x)$ pour en déduire son signe ; Partie II : étude de $f(x)$ et tracé ; Partie III : suite $u_{n+1} = f(u_n)$).",
    prerequisites: "- Continuité et dérivation (2BAC PC/SVT S1).",
    extensions: "- Fonctions exponentielles, primitives et chimie ($\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la primitive de $\\frac{1}{x}$ sur $]0; +\\infty[$ qui s'annule en $1$ ?",
          tissageEnseignant:
            "- Définir $\\ln$, ses propriétés algébriques, le nombre $e$, la dérivée $(\\ln|u|)' = \\frac{u'}{u}$\n- Résoudre équations/inéquations avec $\\ln$ (domaine d'existence obligatoire d'abord !)",
          tracesEnseignant: `- Structurer :\n${red("I. Définition, propriétés algébriques et équations :")}\n${red("II. Dérivée de $\\ln|u|$ et signe :")}`,
          evalEnseignant:
            "- Faire résoudre des équations/inéquations avec $\\ln$ et dériver des fonctions logarithmiques composées",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} 1) Simplifier $\\ln(e^3) - \\ln\\left(\\frac{1}{e^2}\\right) + \\ln(\\sqrt{e})$.\n` +
            "2) Déterminer le domaine puis résoudre $\\ln(x + 3) + \\ln(x - 1) = \\ln(x + 7)$."].join("<br><br>"),
        cours: [`${red("I. Définition, algèbre et signe de $\\ln$ :")}`,
          "• $\\ln$ est l'unique primitive de $\\frac{1}{x}$ sur $]0; +\\infty[$ vérifiant $\\ln(1) = 0$. $\\ln(e) = 1$ ($e \\approx 2{,}718$).\n" +
            "• **Signe :** $\\ln x > 0 \\iff x > 1$ ; $\\ln x < 0 \\iff 0 < x < 1$.\n" +
            "• **Algèbre ($a,b > 0$) :** $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\frac{a}{b} = \\ln a - \\ln b$ ; $\\ln(a^r) = r\\ln a$ ($r \\in \\mathbb{Q}$).\n" +
            "• **Bijection :** $\\ln a = \\ln b \\iff a = b$ et $\\ln a < \\ln b \\iff a < b$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Résoudre : $(\\ln x)^2 - 4\\ln x + 3 \\le 0$ et $\\ln(2x - 1) > 1$.\n` +
            "2) Dériver : $f(x) = x\\ln x - x$ ($x > 0$) et $g(x) = \\ln(x^2 + x + 1)$."].join("<br><br>"),
        cours: [`${red("II. Dérivation :")}`,
          "• $(\\ln u(x))' = \\frac{u'(x)}{u(x)}$ ($u > 0$) et $(\\ln|u(x)|)' = \\frac{u'(x)}{u(x)}$ ($u \\neq 0$).\n" +
            "• **Inégalité classique :** $\\forall x > 0,\\; \\ln x \\le x - 1$ (la courbe est sous sa tangente en $x=1$)."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Résoudre $\\ln(x+3)+\\ln(x-1)=\\ln(x+7)$ sans poser $x > 1$ avant de regrouper $\\ln((x+3)(x-1))$.\n" +
          "• Oublier la valeur absolue dans le domaine de $\\ln|u(x)|$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Que vaut $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x}$ et $\\lim_{x\\to 0^+} x\\ln x$ ?",
          tissageEnseignant:
            "- Donner toutes les limites de référence de $\\ln$ et les techniques de levée d'indétermination\n- Traiter le schéma du Grand Problème National PC/SVT ($g$ auxiliaire $\\to$ $f$ avec asymptote oblique et tracé)\n- Présenter le logarithme décimal $\\log(x)$ (pH, dB)",
          tracesEnseignant: `- Compléter :\n${red("III. Limites de référence et branches infinies :")}\n${red("IV. Logarithme décimal $\\log$ et schéma National :")}`,
          evalEnseignant:
            "- Faire traiter un problème type National complet avec $g(x) = x^2 - 1 + 2\\ln x$ et $f(x) = x - 1 - \\frac{2\\ln x}{x}$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Schéma National PC/SVT) :")} Soit $g(x) = x^2 - 1 + 2\\ln x$ et $f(x) = x - 1 - \\frac{2\\ln x}{x}$ sur $]0; +\\infty[$.` +
            ggbBlock({
              type: "plot",
              title: "f(x) = x - 1 - 2ln(x)/x et asymptote oblique y = x - 1",
              caption: "Asymptote verticale $x=0$, asymptote oblique $y=x-1$ et point d'intersection $(1; 0)$",
              xMin: 0,
              xMax: 7,
              yMin: -2.5,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "x - 1 - (2*log(x))/x", label: "f(x)", color: "#2563eb", domain: [0.22, 7] },
                { expr: "x - 1", label: "y = x - 1", color: "#dc2626", dashed: true },
              ],
              asymptotes: [{ axis: "x", value: 0, label: "x = 0", color: "#059669" }],
              points: [{ x: 1, y: 0, label: "(1;0)", color: "#7c3aed" }],
            }) +
            "1) Calculer $g(1)$ et étudier les variations de $g$ pour en déduire son signe sur $]0; +\\infty[$.\n" +
            "2) Vérifier $f'(x) = \\frac{g(x)}{x^2}$, montrer que $y = x - 1$ est asymptote oblique et étudier la position relative.",
          `${red("Application 2 :")} Calculer $\\lim_{+\\infty}\\frac{\\ln^2 x}{x}$, $\\lim_{0^+}\\sqrt{x}\\ln x$, $\\lim_{1}\\frac{\\ln(x^2)}{x-1}$, puis le pH pour $[\\text{H}_3\\text{O}^+] = 2{,}5\\times 10^{-4}\\text{ mol/L}$ ($\\log 2{,}5 \\approx 0{,}4$).`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Limites usuelles de $\\ln$ ($n \\in \\mathbb{N}^*$) :")}`,
          "• $\\lim_{x\\to 0^+} \\ln x = -\\infty$ ; $\\lim_{x\\to +\\infty} \\ln x = +\\infty$.\n" +
            "• **$\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^n} = 0$** $\\quad$;$\\quad$ **$\\lim_{x\\to 0^+} x^n \\ln x = 0$** $\\quad$;$\\quad$ **$\\lim_{x\\to 1} \\frac{\\ln x}{x - 1} = \\lim_{h\\to 0} \\frac{\\ln(1+h)}{h} = 1$**.\n" +
            "• En $+\\infty$, $\\mathcal{C}_{\\ln}$ admet une **branche parabolique de direction $(Ox)$**.",
          `${red("IV. Logarithme décimal :")}`,
          "• **$\\log(x) = \\frac{\\ln x}{\\ln 10}$** ($x > 0$) : $\\log(10^k) = k$ ($k \\in \\mathbb{Z}$). Utilisé en chimie ($\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$) et acoustique (décibels).",
        ].join("<br><br>"),
        notes:
          `${green("Astuce Examen National :")}\n` +
          "• Pour $\\lim_{+\\infty} \\frac{(\\ln x)^2}{x}$, écrire $\\left(\\frac{\\ln x}{\\sqrt{x}}\\right)^2 = 4\\left(\\frac{\\ln \\sqrt{x}}{\\sqrt{x}}\\right)^2 \\to 0$ !\n" +
          "• Correction de typographie fréquente : toujours écrire $\\log$ avec une barre oblique inverse en LaTeX.",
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
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $\\ln(x^2 - 4) = \\ln(3x)$ et calculer $\\lim_{x\\to +\\infty} (x - \\ln x)$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Calculer $\\lim_{x\\to 0^+} x(\\ln x)^2$ et étudier le signe de $x - 1 - \\ln x$ sur $]0; +\\infty[$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $f(x) = (x - 1)\\ln x$ sur $]0; +\\infty[$. Étudier limites aux bornes, calculer $f'(x) = \\ln x + 1 - \\frac{1}{x}$, vérifier $f'(1) = 0$ et montrer que $f'(x)$ a le signe de $x - 1$, dresser le tableau et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-05 : Fonctions exponentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la fonction $\\exp(x) = e^x$, ses propriétés algébriques et équations/inéquations.\n- Appliquer les limites usuelles ($\\lim_{+\\infty}\\frac{e^x}{x^n} = +\\infty$, $\\lim_{-\\infty} x^n e^x = 0$, $\\lim_0 \\frac{e^x-1}{x}=1$) et $(e^u)' = u'e^u$.\n- Connaître $a^x = e^{x\\ln a}$ et traiter un problème complet National.",
    programContents:
      "- Fonction exponentielle népérienne $e^x$ : réciproque de $\\ln$, algèbre, positivité stricte.\n- Dérivée $(e^{u(x)})' = u'(x)e^{u(x)}$ et limites usuelles.\n- Étude complète de fonctions exponentielles et exponentielle de base $a > 0$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare directement au Problème d'Analyse de l'Examen National PC/SVT (fonction auxiliaire + étude de $f(x)$ avec $e^x$ ou $e^{-x}$ + TVI + tangente/concavité). Pas de fonctions hyperboliques formelles.",
    prerequisites: "- Fonctions logarithmes (2BAC PC/SVT S1).",
    extensions: "- Primitives, intégrales, équations différentielles et nombres complexes ($e^{i\\theta}$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Résoudre $\\ln y = 2$ et $\\ln y = -1$.",
          tissageEnseignant:
            "- Définir $e^x$ comme bijection réciproque de $\\ln$, positivité stricte, règles de calcul et $a^x = e^{x\\ln a}$\n- Résoudre équations et inéquations exponentielles ($X = e^x > 0$)",
          tracesEnseignant: `- Structurer :\n${red("I. Fonction exponentielle $e^x$, algèbre et base $a$ :")}\n${red("II. Équations et inéquations exponentielles :")}`,
          evalEnseignant:
            "- Faire résoudre $e^{2x} - 5e^x + 4 = 0$ et $e^x + 2e^{-x} = 3$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Simplifier $e^{2\\ln 3} - e^{-\\ln 2}$ et résoudre $e^{2x} - 5e^x + 4 = 0$ en posant $X = e^x > 0$.`].join("<br><br>"),
        cours: [`${red("I. Fonction exponentielle népérienne $e^x$ :")}`,
          "• **Définition :** $\\exp$ est la bijection réciproque de $\\ln$ : **$\\forall x \\in \\mathbb{R},\\; e^x > 0$** et $y = e^x \\iff x = \\ln y$ ($y > 0$).\n" +
            "• **Algèbre :** $e^{a+b} = e^a e^b$, $e^{-a} = \\frac{1}{e^a}$, $e^{a-b} = \\frac{e^a}{e^b}$, $(e^a)^r = e^{ra}$, $\\ln(e^x)=x$, $e^{\\ln y}=y$.\n" +
            "• **Base $a > 0$ :** $a^x = e^{x\\ln a}$ et $(a^x)' = (\\ln a)a^x$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Résoudre dans $\\mathbb{R}$ : $e^{x^2-3} = e^{2x}$ ; $(e^x - 2)(e^{-x} + 1) \\ge 0$ ; $e^x + 2e^{-x} = 3$.`].join("<br><br>"),
        cours: [`${red("II. Équations et inéquations :")}`,
          "• $e^a = e^b \\iff a = b$ ; $e^a < e^b \\iff a < b$.\n" +
            "• Pour $e^x + 2e^{-x} = 3$, multiplier par $e^x > 0$ pour obtenir $(e^x)^2 - 3e^x + 2 = 0$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $e^{-\\ln 2} = -2$ au lieu de $\\frac{1}{2}$ !\n" +
          "• Diviser ou multiplier par $e^x$ en oubliant son signe strictement positif.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer la dérivée de $e^{-2x}$ et de $(x-1)e^x$.",
          tissageEnseignant:
            "- Donner les limites de référence ($\\frac{e^x}{x^n}, x^n e^x, \\frac{e^x-1}{x}$) et $(e^u)' = u'e^u$\n- Traiter l'étude complète d'une fonction de type National PC/SVT",
          tracesEnseignant: `- Compléter :\n${red("III. Limites usuelles et dérivation $(e^u)'$ :")}\n${red("IV. Problème d'Analyse type Examen National :")}`,
          evalEnseignant:
            "- Faire lever des F.I. et tracer $(x - 1)^2 e^x$ avec ses branches infinies",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Type National PC/SVT) :")} Soit $f(x) = (x - 1)^2 e^x$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              title: "Courbe de f(x) = (x - 1)^2 e^x",
              caption: "Asymptote horizontale $y=0$ en $-\\infty$, max local $(-1; 4e^{-1})$, min $(1;0)$, branche parabolique $(Oy)$ en $+\\infty$",
              xMin: -3.5,
              xMax: 2.2,
              yMin: -0.3,
              yMax: 4,
              grid: true,
              functions: [{ expr: "(x - 1)^2 * exp(x)", label: "f(x)", color: "#2563eb" }],
              asymptotes: [{ axis: "y", value: 0, label: "y = 0", color: "#dc2626" }],
              points: [
                { x: -1, y: 1.47, label: "Max (-1; 4/e)", color: "#059669" },
                { x: 1, y: 0, label: "Min (1;0)", color: "#059669" },
              ],
            }) +
            "1) Calculer $\\lim_{x\\to -\\infty} f(x)$ et $\\lim_{x\\to +\\infty} \\frac{f(x)}{x}$.\n" +
            "2) Calculer $f'(x) = (x^2 - 1)e^x$ et dresser le tableau de variations.",
          `${red("Application 2 :")} Calculer $\\lim_{+\\infty} \\frac{e^x - x^3}{e^x + 1}$, $\\lim_{-\\infty} (x^2 + 3x)e^x$ et $\\lim_0 \\frac{e^{2x} - 1}{3x}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Limites usuelles et dérivation :")}`,
          "• $\\lim_{-\\infty} e^x = 0$ ; $\\lim_{+\\infty} e^x = +\\infty$ ; **$\\lim_{+\\infty} \\frac{e^x}{x^n} = +\\infty$** ; **$\\lim_{-\\infty} x^n e^x = 0$** ; **$\\lim_{+\\infty} x^n e^{-x} = 0$** ; **$\\lim_0 \\frac{e^x - 1}{x} = 1$**.\n" +
            "• **Dérivée :** $(e^{u(x)})' = u'(x)e^{u(x)}$ *(signe dicté uniquement par $u'(x)$ !)*.\n" +
            "• **Inégalité utile :** $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$ *(égalité ssi $x = 0$)*.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Pour $\\lim_{+\\infty} \\frac{e^x - x^3}{e^x + 1}$, factoriser par $e^x$ au numérateur et au dénominateur.",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 5 : « Fonctions exponentielles »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Fonctions exponentielles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Fonctions exponentielles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Calculer $\\lim_{x\\to +\\infty} (x - e^x)$ et dériver $f(x) = \\frac{e^x - 1}{e^x + 1}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Prouver que $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$ et en déduire le signe de $f(x) = x - e^{-x} + 1$ sur $[0; +\\infty[$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $f(x) = (x+1)e^{-x} + x$. Étudier les limites en $\\pm\\infty$, montrer que $y = x$ est asymptote oblique en $+\\infty$, calculer $f'(x)$ et $f''(x)$, et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-06 : Fonctions primitives (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions primitives",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Justifier l'existence de primitives d'une fonction continue sur un intervalle.\n- Reconnaître et utiliser les formes usuelles ($u'u^r, \\frac{u'}{u}, u'e^u, \\frac{u'}{\\sqrt{u}}$, trigonométriques).\n- Déterminer l'unique primitive vérifiant $F(x_0) = y_0$.",
    programContents:
      "- Définition d'une primitive et théorème d'existence pour toute fonction continue.\n- Ensemble des primitives $F + C$ et unicité sous condition initiale $F(x_0) = y_0$.\n- Tableau des primitives usuelles et formes composées ($u'u^r, \\frac{u'}{u}, u'e^u, \\frac{u'}{\\sqrt{u}}$, trigonométriques).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare directement au calcul intégral du S2. Exiger la vérification systématique par dérivation inverse. Pas de changement de variable général.",
    prerequisites: "- Dérivation, $\\ln$ et $\\exp$ (2BAC PC/SVT S1).",
    extensions: "- Calcul intégral et équations différentielles (2BAC PC/SVT S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $F(x) = (x^2 + 1)^4$ ? Qu'en déduit-on pour une primitive de $x(x^2+1)^3$ ?",
          tissageEnseignant:
            "- Définir primitive, existence (continuité) et unicité sous $F(x_0) = y_0$\n- Visualiser la famille de primitives $F(x) + C$ (courbes décalées verticalement)",
          tracesEnseignant: `- Structurer :\n${red("I. Définition, existence et famille $F + C$ :")}\n${red("II. Tableau complet des primitives usuelles :")}`,
          evalEnseignant:
            "- Faire déterminer des primitives avec constante multiplicative ajustée et condition initiale",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Observer les primitives $F_C(x) = \\frac{1}{2}x^2 - 1 + C$ de $f(x) = x$ pour $C \\in \\{-1; 0; 1\\}$.` +
            ggbBlock({
              type: "plot",
              title: "Famille de primitives F(x) + C de f(x) = x",
              caption: "Toutes les primitives ont la même dérivée $x$ : leurs courbes se déduisent par translation verticale",
              xMin: -3,
              xMax: 3,
              yMin: -3,
              yMax: 4,
              grid: true,
              animation: {
                slider: "C",
                min: -2,
                max: 2,
                step: 0.2,
                defaultValue: 0,
                autoPlay: true,
                description: "Translater verticalement la primitive F(x) + C",
              },
              functions: [
                { expr: "0.5*x^2 - 1", label: "C = -1", color: "#94a3b8", dashed: true },
                { expr: "0.5*x^2", label: "C = 0", color: "#2563eb" },
                { expr: "0.5*x^2 + 1", label: "C = +1", color: "#dc2626", dashed: true },
              ],
              points: [{ x: 0, y: 1, label: "F(0)=1", color: "#059669" }],
            }) +
            "Quelle est l'unique primitive vérifiant $F(0) = 1$ ? Et $F(2) = 1$ ?",
          `${red("Application 1 :")} Déterminer une primitive de $f(x) = x(x^2 + 1)^4$, $g(x) = \\frac{2x + 1}{x^2 + x + 5}$, $h(x) = \\frac{\\ln x}{x}$ ($x>0$) et $k(x) = \\sin(2x - \\frac{\\pi}{3})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Notion de primitive :")}`,
          "• $F$ est une **primitive** de $f$ sur $I$ ssi $F$ est dérivable sur $I$ et $\\forall x \\in I,\\; F'(x) = f(x)$.\n" +
            "• Toute fonction **continue** sur $I$ admet des primitives sur $I$. Elles sont toutes de la forme $F(x) + C$ ($C \\in \\mathbb{R}$), et une **unique** vérifie $F(x_0) = y_0$.",
          `${red("II. Tableau complet des primitives ($+ C$) :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Fonction</th><th>Primitive</th><th>Forme composée</th><th>Primitive</th></tr>' +
            "<tr><td>$x^r$ ($r\\in\\mathbb{Q}\\setminus\\{-1\\}$)</td><td>$\\frac{x^{r+1}}{r+1}$</td><td>$u'\\,u^r$</td><td>$\\frac{u^{r+1}}{r+1}$</td></tr>" +
            "<tr><td>$\\frac{1}{x}$</td><td>$\\ln|x|$</td><td>$\\frac{u'}{u}$ ($u\\neq 0$)</td><td>$\\ln|u|$</td></tr>" +
            "<tr><td>$\\frac{1}{\\sqrt{x}}$ ; $e^{ax}$</td><td>$2\\sqrt{x}$ ; $\\frac{1}{a}e^{ax}$</td><td>$\\frac{u'}{\\sqrt{u}}$ ; $u'\\,e^u$</td><td>$2\\sqrt{u}$ ; $e^u$</td></tr>" +
            "<tr><td>$\\cos(ax+b)$ ; $\\sin(ax+b)$</td><td>$\\frac{1}{a}\\sin(ax+b)$ ; $-\\frac{1}{a}\\cos(ax+b)$</td><td>$\\frac{1}{\\cos^2 x} = 1+\\tan^2 x$</td><td>$\\tan x$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier la constante $+C$ ou ne pas redériver pour vérifier le facteur $\\frac{1}{a}$.\n" +
          "• Oublier la décomposition en éléments simples pour $\\frac{x^2+2x+3}{x+1}$.",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment réécrire $\\cos^2 x$ grâce à la duplication pour trouver sa primitive ?",
          tissageEnseignant:
            "- Pratiquer les astuces de linéarisation ($\\cos^2 x = \\frac{1+\\cos 2x}{2}$), de décomposition rationnelle et la recherche de $F$ sous $F(x_0)=y_0$",
          tracesEnseignant: `- Compléter :\n${red("III. Astuces pratiques de recherche de primitives :")}`,
          evalEnseignant:
            "- Faire primitiver $\\cos^2 x$, $\\frac{1}{x\\ln x}$ et $\\frac{x^2+2x+3}{x+1}$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Déterminer les primitives de $f(x) = \\cos^2 x$ sur $\\mathbb{R}$, $g(x) = \\frac{1}{x\\ln x}$ sur $]1; +\\infty[$, et $h(x) = \\frac{e^x}{e^x + 2}$ sur $\\mathbb{R}$.`,
          `${red("Application 2 :")} Trouver la primitive $F$ de $f(x) = \\frac{x^2 + 2x + 3}{x + 1}$ sur $]-1; +\\infty[$ vérifiant $F(0) = 2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Trois réflexes indispensables :")}`,
          "1) **Forme $\\frac{u'}{u}$ cachée :** $\\frac{1}{x\\ln x} = \\frac{(\\ln x)'}{\\ln x} \\implies \\ln|\\ln x|$ ; $\\tan x = -\\frac{(\\cos x)'}{\\cos x} \\implies -\\ln|\\cos x|$.\n" +
            "2) **Fractions rationnelles :** division euclidienne $f(x) = ax + b + \\frac{c}{x - x_0}$ avant d'intégrer.\n" +
            "3) **Carrés trigonométriques :** $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$ et $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Sur $]-\\infty; 0[$, une primitive de $\\frac{1}{x}$ est $\\ln(-x)$ (et non $\\ln x$ !).",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 6 : « Fonctions primitives »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 6 : « Fonctions primitives » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Primitives de $f(x) = \\frac{e^x}{e^x + 2}$, $g(x) = \\frac{x}{\\sqrt{x^2 + 4}}$ et $h(x) = (2x-1)^5$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Primitives de $\\sin^2(3x)$ et de $\\frac{e^{2x} - 1}{e^{2x} + 1}$ (penser à multiplier par $e^{-x}$ ou séparer $\\frac{2e^{2x}}{e^{2x}+1} - 1$).",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $f(x) = \\frac{x^2 + 2x + 3}{x + 1}$ sur $]-1;+\\infty[$. Déterminer $a,b,c$ tels que $f(x)=ax+b+\\frac{c}{x+1}$, puis l'unique primitive $F$ vérifiant $F(0)=2$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
