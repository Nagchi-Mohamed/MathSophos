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
      "- Maîtriser les propriétés algébriques, équations/inéquations et dérivée de $\\ln$.\n- Connaître et appliquer les limites usuelles de $\\ln$ ($\\lim_{x\\to 0^+} x\\ln x = 0$, $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$, etc.).\n- Utiliser le logarithme décimal $\\log$ (applications en chimie pH / physique dB).",
    programContents:
      "- Définition de $\\ln$, propriétés algébriques, équations et inéquations.\n- Dérivée de $\\ln(u(x))$ et limites fondamentales ($\\frac{\\ln x}{x^n}, x^n\\ln x, \\frac{\\ln(1+x)}{x}, \\frac{\\ln x}{x-1}$).\n- Étude de fonctions avec $\\ln$ (schéma National : fonction auxiliaire $g$ puis $f$) et logarithme décimal $\\log$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, entraîner intensivement les élèves à la structure du Grand Problème d'Analyse de l'Examen National (Partie I : étude de $g(x)$ pour en déduire son signe via extremum ou TVI ; Partie II : étude de $f(x)$ et tracé ; Partie III : suite $u_{n+1} = f(u_n)$).",
    prerequisites: "- Continuité et dérivation (2BAC PC/SVT S1).",
    extensions: "- Fonctions exponentielles, primitives et chimie ($\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la primitive de $\\frac{1}{x}$ sur $]0; +\\infty[$ qui s'annule en $1$ ?",
          tissageEnseignant:
            "- Définir $\\ln$, ses propriétés algébriques, le nombre $e$, la dérivée $(\\ln|u|)' = \\frac{u'}{u}$ et résoudre équations/inéquations (domaine d'existence d'abord !)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction logarithme népérien $\\ln$ et algèbre :")}\n${green("- Définition, propriétés algébriques et nombre $e$ :")}\n${green("- Équations/inéquations et dérivée $(\\ln u)' = \\frac{u'}{u}$ :")}`,
          evalEnseignant:
            "- Faire résoudre des équations/inéquations avec $\\ln$ et dériver des fonctions logarithmiques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) À l'aide des propriétés de $\\ln$, simplifier $\\ln(e^3) - \\ln\\left(\\frac{1}{e^2}\\right) + \\ln(\\sqrt{e})$.\n` +
            "2) Trouver l'ensemble de définition puis résoudre $\\ln(x + 3) + \\ln(x - 1) = \\ln(x + 7)$.",
          `${red("Application 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $(\\ln x)^2 - 4\\ln x + 3 \\le 0$ et $\\ln(2x - 1) > 1$.\n` +
            "2) Dériver : $f(x) = x\\ln x - x$ ($x > 0$) et $g(x) = \\ln(x^2 + x + 1)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition, propriétés algébriques et dérivée :")}`,
          "• $\\ln$ est l'unique primitive de $\\frac{1}{x}$ sur $]0; +\\infty[$ telle que $\\ln(1) = 0$. $\\ln(e) = 1$ ($e \\approx 2{,}718$).\n" +
            "• **Signe :** $\\ln x > 0 \\iff x > 1$ ; $\\ln x < 0 \\iff 0 < x < 1$.\n" +
            "• **Algèbre ($a,b > 0$) :** $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\frac{a}{b} = \\ln a - \\ln b$ ; $\\ln(a^r) = r\\ln a$ ($r \\in \\mathbb{Q}$).\n" +
            "• **Dérivée :** $(\\ln u(x))' = \\frac{u'(x)}{u(x)}$ ($u > 0$) et $(\\ln|u(x)|)' = \\frac{u'(x)}{u(x)}$ ($u \\neq 0$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Que vaut $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x}$ et $\\lim_{x\\to 0^+} x\\ln x$ ?",
          tissageEnseignant:
            "- Donner toutes les limites de référence de $\\ln$ et les techniques de levée d'indétermination\n- Entraîner sur la structure complète du Grand Problème National PC/SVT ($g(x)$ auxiliaire $\\to$ signe de $g$ $\\to$ étude de $f(x)$ et tracé)\n- Présenter le logarithme décimal $\\log(x) = \\frac{\\ln x}{\\ln 10}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Limites de référence et étude de fonctions (Problème National) :")}\n${red("III. Logarithme décimal $\\log$ :")}`,
          evalEnseignant:
            "- Faire traiter un sujet type National complet (fonction auxiliaire $g$, étude/asymptote/tracé de $f$, application au pH)",
        }),
        tissageEvaluation: [
          `${red("Activité (Schéma National PC/SVT) :")} Soit $g(x) = x^2 - 1 + 2\\ln x$ sur $]0; +\\infty[$, et $f(x) = x - 1 - \\frac{2\\ln x}{x}$.\n` +
            "1) Calculer $g(1)$ et étudier les variations de $g$ pour en déduire le signe de $g(x)$ sur $]0; +\\infty[$.\n" +
            "2) Vérifier que $f'(x) = \\frac{g(x)}{x^2}$, étudier les limites de $f$, montrer que $y = x - 1$ est asymptote oblique et tracer $\\mathcal{C}_f$.",
          `${red("Application 2 :")} 1) Calculer $\\lim_{x\\to +\\infty} \\frac{\\ln^2 x}{x}$, $\\lim_{x\\to 0^+} \\sqrt{x}\\ln x$ et $\\lim_{x\\to 1} \\frac{\\ln(x^2)}{x - 1}$.\n` +
            "2) Calculer le pH d'une solution de concentration $[\\text{H}_3\\text{O}^+] = 2{,}5\\times 10^{-4}\\text{ mol/L}$ sachant $\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$ (et $\\log 2{,}5 \\approx 0{,}4$).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites usuelles de $\\ln$ ($n \\in \\mathbb{N}^*$) :")}`,
          "• $\\lim_{x\\to 0^+} \\ln x = -\\infty$ ; $\\lim_{x\\to +\\infty} \\ln x = +\\infty$.\n" +
            "• **$\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^n} = 0$** $\\quad$;$\\quad$ **$\\lim_{x\\to 0^+} x^n \\ln x = 0$** $\\quad$;$\\quad$ **$\\lim_{x\\to 1} \\frac{\\ln x}{x - 1} = \\lim_{h\\to 0} \\frac{\\ln(1+h)}{h} = 1$**.\n" +
            "• En $+\\infty$, $\\mathcal{C}_{\\ln}$ admet une **branche parabolique de direction $(Ox)$**.",
          `${red("III. Logarithme décimal :")}`,
          "• **$\log(x) = \\frac{\\ln x}{\\ln 10}$** ($x > 0$) : $\\log(10^k) = k$ pour tout $k \\in \\mathbb{Z}$. Utilisé pour l'échelle de pH, les décibels (dB) et le nombre de chiffres d'un entier.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $\\ln(x^2 - 4) = \\ln(3x)$ et calculer $\\lim_{x\\to +\\infty} (x - \\ln x)$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** I) Soit $g(x) = x - 1 - \\ln x$ sur $]0; +\\infty[$. Montrer que $\\forall x > 0,\\; g(x) \\ge 0$.\n" +
            "  II) Soit $f(x) = (x - 1)\\ln x$. Étudier les limites aux bornes, calculer $f'(x)$ (dériver le produit et observer son signe), dresser le tableau de variations et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>")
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
      "- Maîtriser la fonction $\\exp(x) = e^x$, ses propriétés algébriques et équations/inéquations.\n- Appliquer les limites usuelles ($\\lim_{x\\to +\\infty}\\frac{e^x}{x^n} = +\\infty$, $\\lim_{x\\to -\\infty} x^n e^x = 0$) et $(e^u)' = u'e^u$.\n- Connaître $a^x = e^{x\\ln a}$.",
    programContents:
      "- Fonction exponentielle népérienne $\\exp(x) = e^x$ : définition comme réciproque de $\\ln$, propriétés algébriques, signe strictement positif.\n- Dérivée $(e^{u(x)})' = u'(x)e^{u(x)}$ et limites usuelles ($\\frac{e^x}{x^n}, x^n e^x, \\frac{e^x-1}{x}$).\n- Étude complète de fonctions exponentielles (sujets National PC/SVT) et exponentielle de base $a$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare directement au Problème d'Analyse de l'Examen National PC/SVT (fonction auxiliaire + étude de $f(x)$ avec $e^x$ ou $e^{-x}$ + TVI + tangente/concavité). Pas de fonctions hyperboliques formelles.",
    prerequisites: "- Fonctions logarithmes (2BAC PC/SVT S1).",
    extensions: "- Primitives, intégrales, équations différentielles et nombres complexes ($e^{i\\theta}$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Résoudre $\\ln y = 2$ et $\\ln y = -1$",
          tissageEnseignant:
            "- Définir $\\exp(x) = e^x$ comme bijection réciproque de $\\ln$, rappeler les règles de calcul ($e^{a+b}=e^a e^b$), positivité stricte ($\\forall x, e^x > 0$)\n- Résoudre équations et inéquations exponentielles (changement $X = e^x$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction exponentielle $e^x$, algèbre et équations :")}\n${green("- Définition ($e^x > 0$) et propriétés :")}\n${green("- Équations et inéquations exponentielles :")}`,
          evalEnseignant:
            "- Faire résoudre des équations $e^{2x} - e^x - 6 = 0$ et inéquations $e^{2x} - 3e^x + 2 \\le 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Simplifier $e^{2\\ln 3} - e^{-\\ln 2}$ et résoudre $e^{2x} - 5e^x + 4 = 0$ en posant $X = e^x > 0$.`,
          `${red("Application 1 :")} Résoudre dans $\\mathbb{R}$ : $e^{x^2-3} = e^{2x}$ ; $(e^x - 2)(e^{-x} + 1) \\ge 0$ ; $e^x + 2e^{-x} = 3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction exponentielle népérienne $e^x$ :")}`,
          "• **Définition :** $\\exp$ est la bijection réciproque de $\\ln$ : $\\forall x \\in \\mathbb{R},\\; e^x > 0$ et $y = e^x \\iff x = \\ln y$ ($y > 0$).\n" +
            "• **Algèbre :** $e^{a+b} = e^a e^b$, $e^{-a} = \\frac{1}{e^a}$, $e^{a-b} = \\frac{e^a}{e^b}$, $(e^a)^r = e^{ra}$, $\\ln(e^x)=x$, $e^{\\ln y}=y$.\n" +
            "• **Croissance stricte :** $e^a = e^b \\iff a = b$ et $e^a < e^b \\iff a < b$.\n" +
            "• **Base $a > 0$ :** $a^x = e^{x\\ln a}$ et $(a^x)' = (\\ln a)a^x$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Calculer la dérivée de $e^{-2x}$ et de $(x-1)e^x$",
          tissageEnseignant:
            "- Donner les limites de référence et croissances comparées ($\\frac{e^x}{x^n}, x^n e^x, \\frac{e^x-1}{x}$)\n- Dériver $(e^{u(x)})' = u'(x)e^{u(x)}$ et traiter un sujet complet d'Examen National PC/SVT",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Limites, dérivation et étude de fonctions exponentielles :")}\n${green("- Croissances comparées et $(e^u)' = u'e^u$ :")}\n${green("- Modèle du Problème d'Analyse (Examen National PC/SVT) :")}`,
          evalEnseignant:
            "- Faire traiter les limites usuelles et l'étude complète d'une fonction de type $(x-2)e^x + x$ ou $(x^2-x)e^{-x}$",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Soit $f(x) = (x - 1)^2 e^x$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = (x-1)^2 * e^x : asymptote y=0 en -infini et branche parabolique (Oy) en +infini",
              xMin: -3.5,
              xMax: 2.2,
              yMin: -0.3,
              yMax: 4,
              grid: true,
              functions: [{ expr: "(x - 1)^2 * exp(x)", label: "f(x)", color: "#2563eb" }],
            }) +
            "1) Calculer $\\lim_{x\\to -\\infty} f(x)$ (développer et utiliser $\\lim_{-\\infty} x^n e^x = 0$) et $\\lim_{x\\to +\\infty} \\frac{f(x)}{x}$.\n" +
            "2) Calculer $f'(x) = (x^2 - 1)e^x$ et dresser le tableau de variations.",
          `${red("Application 2 :")} Calculer : $\\lim_{x\\to +\\infty} \\frac{e^x - x^3}{e^x + 1}$ ; $\\lim_{x\\to -\\infty} (x^2 + 3x)e^x$ ; $\\lim_{x\\to 0} \\frac{e^{2x} - 1}{3x}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites usuelles et dérivation :")}`,
          "• **Limites de référence ($n \\in \\mathbb{N}^*$) :**\n" +
            "  $\\lim_{x\\to -\\infty} e^x = 0$ $\\quad$;$\\quad$ $\\lim_{x\\to +\\infty} e^x = +\\infty$ $\\quad$;$\\quad$ **$\\lim_{x\\to +\\infty} \\frac{e^x}{x^n} = +\\infty$** $\\quad$;$\\quad$ **$\\lim_{x\\to -\\infty} x^n e^x = 0$** $\\quad$;$\\quad$ **$\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$**.\n" +
            "• **Dérivée :** $(e^x)' = e^x$ et **$(e^{u(x)})' = u'(x)e^{u(x)}$**. *(Signe toujours dicté par celui de $u'(x)$ car $e^u > 0$ !)*",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to +\\infty} (x - e^x)$ et dériver $f(x) = \\frac{e^x - 1}{e^x + 1}$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** I) Soit $g(x) = e^x - x - 1$. Montrer que $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$.\n" +
            "  II) Soit $f(x) = x - 1 + \\frac{x}{e^x - 1}$ (ou $f(x) = (x+1)e^{-x}$). Étudier les limites en $\\pm\\infty$, calculer $f'(x)$, montrer les asymptotes et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>")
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
      "- Déterminer les fonctions primitives d'une fonction continue sur un intervalle.\n- Reconnaître les formes usuelles ($u'u^n$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{\\sqrt{u}}$) et trouver la primitive vérifiant $F(x_0) = y_0$.",
    programContents:
      "- Définition d'une primitive et théorème d'existence sur un intervalle pour toute fonction continue.\n- Ensemble des primitives $F + C$ et unicité sous condition initiale $F(x_0) = y_0$.\n- Tableau des primitives usuelles et formes composées ($u'u^r$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{\\sqrt{u}}$, trigonométriques).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare directement au calcul intégral du S2. Insister sur la reconnaissance des formes $u' \\cdot f(u)$ et sur la vérification systématique par dérivation inverse. Pas de changement de variable général (SM).",
    prerequisites: "- Dérivation, $\\ln$ et $\\exp$ (2BAC PC/SVT S1).",
    extensions: "- Calcul intégral et équations différentielles (2BAC PC/SVT S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $F(x) = (x^2 + 1)^4$ ? Qu'en déduit-on pour une primitive de $x(x^2+1)^3$ ?",
          tissageEnseignant:
            "- Définir primitive d'une fonction sur $I$, ensemble $F + C$ et unicité sous condition $F(x_0) = y_0$\n- Dresser le tableau complet des primitives usuelles et formes composées ($u'u^r, \\frac{u'}{u}, u'e^u, \\frac{u'}{\\sqrt{u}}, \\dots$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition, existence et unicité d'une primitive :")}\n${red("II. Tableau des primitives usuelles et composées :")}`,
          evalEnseignant:
            "- Faire déterminer des primitives composées (en ajustant la constante multiplicative) et vérifier par dérivation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer la dérivée de $F_1(x) = \\ln(x^2+3)$ et $F_2(x) = e^{-2x}$.\n` +
            "2) En déduire une primitive de $f_1(x) = \\frac{x}{x^2+3}$ et de $f_2(x) = e^{-2x}$, puis celle de $f_2$ qui vaut $5$ en $x = 0$.",
          `${red("Application 1 :")} Déterminer une primitive sur $I$ de :\n` +
            "1) $f(x) = x(x^2 + 1)^4$ sur $\\mathbb{R}$ ;\n" +
            "2) $g(x) = \\frac{2x + 1}{x^2 + x + 5}$ sur $\\mathbb{R}$ ;\n" +
            "3) $h(x) = \\frac{\\ln x}{x}$ sur $]0; +\\infty[$ et $k(x) = \\sin(2x - \\frac{\\pi}{3})$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Notion de primitive :")}`,
          "• $F$ est une **primitive** de $f$ sur un intervalle $I$ ssi $F$ est dérivable sur $I$ et $\\forall x \\in I,\\; F'(x) = f(x)$.\n" +
            "• **Théorème d'existence :** Toute fonction **continue** sur un intervalle $I$ admet des primitives sur $I$.\n" +
            "• **Unicité à constante près :** Si $F$ est une primitive de $f$ sur $I$, toutes les primitives sont $F(x) + C$ ($C \\in \\mathbb{R}$). Il existe une **unique** primitive vérifiant $F(x_0) = y_0$.",
          `${red("II. Tableau complet des primitives ($+ C$) :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Fonction</th><th>Primitive</th><th>Forme composée</th><th>Primitive</th></tr>' +
            "<tr><td>$x^r$ ($r\\in\\mathbb{Q}\\setminus\\{-1\\}$)</td><td>$\\frac{x^{r+1}}{r+1}$</td><td>$u'\\,u^r$</td><td>$\\frac{u^{r+1}}{r+1}$</td></tr>" +
            "<tr><td>$\\frac{1}{x}$ ($x>0$ ou $<0$)</td><td>$\\ln|x|$</td><td>$\\frac{u'}{u}$ ($u\\neq 0$)</td><td>$\\ln|u|$</td></tr>" +
            "<tr><td>$\\frac{1}{\\sqrt{x}}$ ; $e^{ax}$</td><td>$2\\sqrt{x}$ ; $\\frac{1}{a}e^{ax}$</td><td>$\\frac{u'}{\\sqrt{u}}$ ; $u'\\,e^u$</td><td>$2\\sqrt{u}$ ; $e^u$</td></tr>" +
            "<tr><td>$\\cos(ax+b)$ ; $\\sin(ax+b)$</td><td>$\\frac{1}{a}\\sin(ax+b)$ ; $-\\frac{1}{a}\\cos(ax+b)$</td><td>$\\frac{1}{\\cos^2 x} = 1+\\tan^2 x$</td><td>$\\tan x$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer les primitives de $f(x) = \\frac{e^x}{e^x + 2}$ sur $\\mathbb{R}$, $g(x) = \\frac{1}{x\\ln x}$ sur $]1; +\\infty[$ et $h(x) = \\frac{x}{\\sqrt{x^2 + 4}}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\frac{x^2 + 2x + 3}{x + 1}$ sur $]-1; +\\infty[$. Écrire $f(x) = ax + b + \\frac{c}{x+1}$, puis trouver la primitive $F$ de $f$ telle que $F(0) = 2$.",
        ].join("<br><br>")
      ),
    ],
  },
];
