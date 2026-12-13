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
const STREAM = "LETTRES_HUMAINES";
const TEXTBOOK = "Manuel officiel 2BAC Lettres";

export const FICHES_2BAC_LSH: FicheSeedRecord[] = [
  // 2LSH-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Réinvestir les formules des suites arithmétiques et géométriques.\n- Calculer la limite d'une suite arithmétique, d'une suite géométrique ($q^n$) ou d'une suite rationnelle simple en $+\\infty$.",
    programContents:
      "- Rappels sur les suites arithmétiques et géométriques.\n- Limites des suites de référence ($n, n^2, q^n$) et opérations simples sur les limites.\n- Convergence d'une suite arithmético-géométrique $u_{n+1} = au_n + b$ via suite auxiliaire.",
    pedagogicalGuidelines: "Rester simple et progressif. Suites adjacentes et IAF sont hors programme.",
    prerequisites: "- Suites arithmétiques et géométriques (1BAC Lettres).",
    extensions: "- Modèles démographiques simples.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Réactiver terme général et somme, puis présenter les limites de $q^n$ et des suites rationnelles en $n$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Rappels et limite d'une suite géométrique $q^n$ :")}\n${red("2) Suite auxiliaire et calcul de limite :")}`,
          evalEnseignant: "- Proposer des limites de $\\frac{an+b}{cn+d}$ et une suite $u_{n+1} = \\frac{1}{2}u_n + 3$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer les termes $u_n = \\left(\\frac{1}{2}\\right)^n$ pour $n=1, 5, 10$ : vers quelle valeur tend $u_n$ ? Comparer avec $v_n = 2^n$.`,
          `${red("Application :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{1}{3}u_n + 4$. Poser $v_n = u_n - 6$, trouver $u_n$ et calculer $\\lim_{n\\to+\\infty} u_n$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limite de $q^n$ et suites usuelles :")}`,
          "• Si $-1 < q < 1$ : $\\lim_{n\\to+\\infty} q^n = 0$. • Si $q > 1$ : $\\lim_{n\\to+\\infty} q^n = +\\infty$.\n" +
            "• $\\lim_{n\\to+\\infty} \\frac{k}{n^p} = 0$ ($p \\ge 1$).",
          `${red("2) Méthode avec suite auxiliaire :")}`,
          "On exprime $v_n = v_0 q^n$, on en déduit $u_n$, puis on passe à la limite en utilisant $\\lim q^n$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices typés Bac National Lettres sur les suites numériques."),
    ],
  },

  // 2LSH-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les fonctions numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier les limites, les asymptotes horizontales et verticales et la continuité intuitive.\n- Calculer la dérivée, déterminer la tangente, dresser le tableau de variations et tracer le graphe de fonctions polynômes ou homographiques.",
    programContents:
      "- Rappels sur les limites et asymptotes.\n- Continuité intuitive et dérivabilité.\n- Tableau de variations et représentation graphique.",
    pedagogicalGuidelines: "Conforme au programme allégé 2BAC Lettres. Fonctions trigonométriques, Rolle et TAF sont hors programme.",
    prerequisites: "- Limites et dérivation (1BAC Lettres).",
    extensions: "- Fonctions logarithmes et exponentielles (2BAC Lettres S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider l'étude complète d'un polynôme de degré 3 et d'une fonction homographique en vue de l'introduction de $\\ln$ et $\\exp$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limites, asymptotes et dérivée :")}\n${red("2) Tableau de variations et tracé :")}`,
          evalEnseignant: "- Proposer deux études complètes guidées typées Examen National Lettres.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier $f(x) = \\frac{3x - 2}{x - 1}$ ($D_f$, limites aux bornes, asymptotes, $f'(x)$, variations et courbe).`,
          `${red("Application :")} Soit $g(x) = x^3 - 3x^2 + 4$. Calculer $g'(x)$, dresser les variations et tracer $(C_g)$ en précisant la tangente en $x = 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limites et asymptotes :")}`,
          "Si $\\lim_{\\pm\\infty} f(x) = b$, asymptote horizontale $y = b$. Si $\\lim_{a^\\pm} f(x) = \\pm\\infty$, asymptote verticale $x = a$.",
          `${red("2) Dérivée et variations :")}`,
          "Signe de $f'(x) \\implies$ variations de $f$. Tangente en $a$ : $y = f'(a)(x - a) + f(a)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices récapitulatifs d'étude de fonctions pour le Bac Lettres."),
    ],
  },

  // 2LSH-S2-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions logarithmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la fonction $\\ln$, son domaine $]0; +\\infty[$ et ses propriétés algébriques.\n- Résoudre des équations et inéquations simples avec $\\ln$.\n- Calculer $(\\ln x)' = \\frac{1}{x}$ et étudier les variations de fonctions simples comportant $\\ln$.",
    programContents:
      "- Fonction logarithme népérien $\\ln$ : domaine, valeurs particulières ($\\ln 1 = 0, \\ln e = 1$).\n- Propriétés algébriques ($\\ln(ab), \\ln(a/b), \\ln(a^n)$) et équations simples.\n- Dérivée, limites usuelles et variations de fonctions simples.",
    pedagogicalGuidelines: "Se limiter aux études simples. Croissances comparées complexes et intégration par parties sont hors programme.",
    prerequisites: "- Fonctions numériques (2BAC Lettres S1).",
    extensions: "- Fonctions exponentielles (2BAC Lettres S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter $\\ln$, ses règles de calcul, la résolution d'équations et la dérivée $(\\ln x)' = \\frac{1}{x}$ avec étude de variations simple.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonction $\\ln$ et propriétés algébriques :")}\n${red("2) Équations, dérivée et variations :")}`,
          evalEnseignant: "- Proposer des simplifications, équations et étude de $f(x) = x - \\ln x$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $\\ln(2x - 4) = \\ln(x + 1)$ (en précisant le domaine) puis $\\ln x \\ge 1$.`,
          `${red("Application :")} Soit $f(x) = x - 1 - \\ln x$ sur $]0; +\\infty[$. Calculer $f'(x)$, dresser le tableau de variations et en déduire que $\\ln x \\le x - 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Propriétés de $\\ln$ :")}`,
          "$D_{\\ln} = ]0; +\\infty[$, $\\ln 1 = 0$, $\\ln e = 1$, $\\ln(ab) = \\ln a + \\ln b$, $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$, $\\ln(a^n) = n\\ln a$.",
          `${red("2) Limites et dérivée :")}`,
          "$\\lim_{0^+} \\ln x = -\\infty$, $\\lim_{+\\infty} \\ln x = +\\infty$, et $(\\ln x)' = \\frac{1}{x} > 0$ ($\ln$ est strictement croissante).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices types du Baccalauréat Lettres sur la fonction logarithme."),
    ],
  },

  // 2LSH-S2-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la fonction $\\exp(x) = e^x$, sa positivité stricte et ses propriétés algébriques.\n- Résoudre des équations et inéquations simples avec $e^x$.\n- Calculer $(e^x)' = e^x$ et $(e^{ax+b})' = a e^{ax+b}$ et étudier les variations de fonctions simples.",
    programContents:
      "- Fonction exponentielle $e^x$ : définition comme réciproque de $\\ln$, propriétés algébriques.\n- Équations et inéquations simples.\n- Dérivée, limites en $\\pm\\infty$ et tableau de variations.",
    pedagogicalGuidelines: "Exercices types Bac National Lettres. Les équations différentielles sont hors programme.",
    prerequisites: "- Fonctions logarithmes (2BAC Lettres S2).",
    extensions: "- Modèles démographiques exponentiels.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter $e^x$, la correspondance $e^x = y \\iff x = \\ln y$, la dérivation $(e^{ax+b})'$ et les variations de fonctions exponentielles simples.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonction $e^x$ et propriétés algébriques :")}\n${red("2) Équations, limites et dérivée :")}`,
          evalEnseignant: "- Proposer des équations $e^{2x} - 3e^x + 2 = 0$ et une étude de $f(x) = e^x - x$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre dans $\\mathbb{R}$ : $e^{2x - 1} = 1$ et $e^{2x} - 5e^x + 4 = 0$.`,
          `${red("Application :")} Soit $f(x) = e^x - 2x$ sur $\\mathbb{R}$. Calculer $f'(x)$, dresser le tableau de variations et montrer que $f$ admet un minimum.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Propriétés de $e^x$ :")}`,
          "$\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $e^0 = 1$ ; $e^{a+b} = e^a e^b$ ; $e^{-a} = \\frac{1}{e^a}$ ; $e^x = e^y \\iff x = y$.",
          `${red("2) Limites et dérivée :")}`,
          "$\\lim_{-\\infty} e^x = 0$, $\\lim_{+\\infty} e^x = +\\infty$, et $(e^x)' = e^x > 0$ ; $(e^{ax+b})' = a e^{ax+b}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices types du Baccalauréat Lettres sur l'exponentielle."),
    ],
  },

  // 2LSH-S2-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser le vocabulaire des événements (événement contraire $\\bar{A}$, intersection $A \\cap B$, réunion $A \\cup B$).\n- Calculer des probabilités en situation d'équiprobabilité à l'aide du dénombrement ($C_n^p, A_n^p$) et d'arbres de choix.",
    programContents:
      "- Vocabulaire des expériences aléatoires et des événements.\n- Loi de probabilité en situation d'équiprobabilité : $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$.\n- Probabilité de l'événement contraire, de l'intersection et de la réunion ($P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$).",
    pedagogicalGuidelines: "Proposer des problèmes concrets de tirages de boules, cartes ou jetons. Lois continues et probabilités conditionnelles complexes sont hors programme.",
    prerequisites: "- Dénombrement (1BAC Lettres).",
    extensions: "- Culture citoyenne et statistique.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Relier les exercices de dénombrement (1BAC) au calcul de probabilités par la formule d'équiprobabilité et aux propriétés de $P(\\bar{A})$ et $P(A\\cup B)$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équiprobabilité et calcul de $P(A)$ :")}\n${red("2) Propriétés ($\\bar{A}$ et $A \\cup B$) :")}`,
          evalEnseignant: "- Proposer des exercices complets de tirages d'urnes typés Bac Lettres.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $5$ boules rouges et $3$ boules vertes indiscernables au toucher. On tire simultanément $2$ boules. Calculer $\\text{card}(\\Omega)$, puis la probabilité d'obtenir : $A$ : « $2$ rouges » ; $B$ : « $2$ de même couleur » ; $C$ : « au moins $1$ verte ».`,
          `${red("Application :")} Si l'on tire successivement sans remise $2$ boules, recalculer $P(A)$ et $P(C)$ à l'aide de $A_n^p$ ou d'un arbre.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Équiprobabilité :")}`,
          "Lorsque tous les événements élémentaires ont la même chance de se réaliser : **$P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$**, avec toujours $0 \\le P(A) \\le 1$.",
          `${red("2) Formules usuelles :")}`,
          "• **Événement contraire :** $P(\\bar{A}) = 1 - P(A)$ (très utile pour « au moins un »).\n" +
            "• **Réunion :** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer trois exercices d'annales du Baccalauréat Lettres sur les tirages simultanés et successifs."),
    ],
  },
];
