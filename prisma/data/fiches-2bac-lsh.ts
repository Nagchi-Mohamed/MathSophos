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
const STREAM = "LETTRES_HUMAINES";
const TEXTBOOK = "Manuel officiel 2BAC Lettres";

export const FICHES_2BAC_LSH: FicheSeedRecord[] = [
  // =========================================================================
  // 2LSH-S1-01 : Les suites numériques (8h)
  // =========================================================================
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
      "- Rappels sur les suites arithmétiques et géométriques (terme général, somme, monotonie).\n- Limites en $+\\infty$ des suites de référence ($n, n^2, \\frac{1}{n}, q^n$ selon $q$).\n- Opérations simples sur les limites de suites et étude d'une suite $u_{n+1} = au_n + b$ guidée par suite auxiliaire.",
    pedagogicalGuidelines:
      "Conformément au programme allégé et aux Orientations Pédagogiques de 2BAC Lettres & Sciences Humaines, rester simple et progressif : éviter les suites adjacentes, la récurrence difficile et l'IAF.",
    prerequisites: "- Suites arithmétiques et géométriques (1BAC Lettres S1).",
    extensions: "- Exercice de suites à l'Examen National 2BAC Lettres.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la somme de $1 + 2 + \\dots + 10$ et le 5e terme de $v_n = 3\\times 2^n$ ?",
          tissageEnseignant:
            "- Consolider les formules de terme général et somme des suites arithmétiques/géométriques\n- Introduire les limites usuelles ($n^p$, $\\frac{1}{n^p}$, $q^n$) et le calcul de limite d'un quotient de polynômes en $n$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Rappels et limites des suites usuelles :")}`,
          evalEnseignant: "- Faire calculer des limites de suites rationnelles simples et de $q^n$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer la limite quand $n \\to +\\infty$ de :\n` +
            "1) $u_n = 3n - 5$ ; $\\quad$ 2) $v_n = \\left(\\frac{1}{2}\\right)^n + 4$ ; $\\quad$ 3) $w_n = \\frac{4n + 3}{2n - 1}$ ; $\\quad$ 4) $t_n = 2\\cdot 3^n - 5$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Rappels et limites en $+\\infty$ :")}`,
          `${green("1) Limites usuelles ($p \\in \\mathbb{N}^*$) :")} $\\lim n^p = +\\infty$ ; $\\lim \\frac{1}{n^p} = 0$ ; $\\lim \\sqrt{n} = +\\infty$.\n` +
            `${green("2) Limite de $q^n$ ($q > 0$) :")} Si $q > 1$, $\\lim q^n = +\\infty$ ; si $q = 1$, $\\lim q^n = 1$ ; si **$-1 < q < 1$**, **$\\lim q^n = 0$**.\n` +
            `${green("3) Quotient de polynômes en $n$ :")} On met le terme de plus haut degré en facteur (même limite que le quotient des termes dominants).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment exprimer $u_n$ si $v_n = u_n - 5$ est géométrique ?",
          tissageEnseignant:
            "- Traiter des exercices types du Bac Lettres avec $u_{n+1} = au_n + b$ et suite auxiliaire donnée dans l'énoncé\n- Calculer la limite finale en utilisant $\\lim q^n = 0$ ($|q| < 1$)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Étude guidée d'une suite récurrente $u_{n+1} = a u_n + b$ :")}`,
          evalEnseignant: "- Faire rédiger un exercice complet type Examen National 2BAC LSH",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National Lettres) :")} Soit $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$.\n` +
            "1) Calculer $u_1$ et $u_2$.\n" +
            "2) On pose $v_n = u_n - 6$. Montrer que $(v_n)$ est géométrique de raison $\\frac{1}{2}$, puis exprimer $v_n$ et $u_n$ en fonction de $n$.\n" +
            "3) Calculer $\\lim_{n\\to +\\infty} u_n$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Méthode d'étude d'une suite $u_{n+1} = au_n + b$ :")}`,
          `${green("Étapes guidées :")}\n` +
            "1. Exprimer $v_{n+1}$ en fonction de $u_{n+1}$, remplacer par $a u_n + b$ et factoriser par $a$ pour obtenir $v_{n+1} = a\\, v_n$.\n" +
            "2. En déduire $v_n = v_0\\, a^n$, puis $u_n = v_n + c$.\n" +
            "3. Conclure sur la limite de $u_n$ à l'aide de $\\lim a^n$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{n\\to+\\infty} \\frac{3n^2 + 2n}{n^2 + 5}$ et $\\lim_{n\\to+\\infty} 5\\left(\\frac{2}{3}\\right)^n - 1$.`,
          `${blue("Exercice 2 :")} $(u_n)$ est arithmétique avec $u_0 = 4, r = -2$ et $(v_n)$ géométrique avec $v_0 = 3, q = 1{,}5$. Calculer leurs limites en $+\\infty$.`,
          `${blue("Exercice 3 :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{1}{3}u_n + 4$. Avec $v_n = u_n - 6$, trouver $u_n$ et $\\lim u_n$.`,
          `${red("Points de vigilance :")} Veiller à ne pas traiter les suites adjacentes ni l'IAF (hors programme 2BAC Lettres).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S1-02 : Les fonctions numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les fonctions numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier les limites, la continuité intuitive, la dérivée et tracer le graphe de fonctions polynômes ou homographiques.",
    programContents:
      "- Limites aux bornes et asymptotes horizontales/verticales.\n- Dérivation des fonctions polynômes et rationnelles simples, signe de $f'(x)$ et tableau de variations.\n- Concavité simple, équation de tangente et représentation graphique.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, consolider l'étude complète des fonctions polynômes (degré $\\le 3$) et homographiques/rationnelles simples en vue des chapitres $\\ln$ et $\\exp$. Exclure les fonctions trigonométriques, Rolle et TAF.",
    prerequisites: "- Limites et dérivation (1BAC Lettres S2).",
    extensions: "- Fonctions logarithmes et exponentielles (2BAC Lettres S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la limite en $+\\infty$ et en $2^+$ de $\\frac{3x + 1}{x - 2}$ ?",
          tissageEnseignant:
            "- Consolider calcul de limites, identification des asymptotes V et H et continuité intuitive\n- Réviser la dérivation des polynômes et quotients $\\frac{u}{v}$ et l'équation de tangente",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites, asymptotes et dérivation (révision consolidée) :")}`,
          evalEnseignant: "- Faire trouver les asymptotes et dériver une fonction polynôme et une homographique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 - 3x^2 + 2$ sur $\\mathbb{R}$.\n` +
            "1) Calculer $\\lim_{\\pm\\infty} f(x)$, $f'(x)$ et dresser le tableau de variations.\n" +
            "2) Écrire l'équation de la tangente au point d'abscisse $x_0 = 2$ et le point d'inflexion ($f''(x) = 0$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites, dérivées et tangentes :")}`,
          `${green("1) Asymptotes :")} Si $\\lim_{\\pm\\infty} f(x) = b$, $y=b$ asymptote horizontale ; si $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty$, $x=a$ asymptote verticale.\n` +
            `${green("2) Dérivée et tangente :")} Tangente en $a$ : **$y = f'(a)(x-a) + f(a)$**. $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment trouver les points d'intersection d'une courbe avec les deux axes du repère ?",
          tissageEnseignant:
            "- Conduire une étude complète d'une fonction homographique et d'une fonction rationnelle simple $x + a + \\frac{b}{x-c}$\n- Tracer avec soin les asymptotes, les extrema et les axes",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Plan d'étude et tracé de la courbe représentative :")}`,
          evalEnseignant: "- Faire tracer une hyperbole avec asymptotes et points particuliers",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier et tracer la courbe de $g(x) = \\frac{2x - 3}{x - 1}$ sur $\\mathbb{R} \\setminus \\{1\\}$ (asymptotes $x=1$ et $y=2$, dérivée $g'(x) = \\frac{1}{(x-1)^2}$, variations et intersections avec les axes).`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Étude complète et tracé :")}`,
          `${green("Méthode :")} 1) Domaine ; 2) Limites et asymptotes ; 3) Calcul et signe de $f'(x)$ ; 4) Tableau de variations ; 5) Points d'intersection avec $(Ox)$ ($f(x)=0$) et $(Oy)$ ($f(0)$) et tracé.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Étudier et tracer $f(x) = -x^3 + 3x + 1$ sur $\\mathbb{R}$.`,
          `${blue("Exercice 2 :")} Étudier complètement $h(x) = \\frac{-x + 4}{x + 1}$ sur $\\mathbb{R} \\setminus \\{-1\\}$.`,
          `${blue("Exercice 3 :")} Calculer $f'(x)$ et la tangente en $0$ pour $f(x) = x^2 - 4x + 5$.`,
          `${red("Points de vigilance :")} En 2BAC LSH, pas de fonctions trigonométriques, Rolle ou TAF.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S2-03 : Fonctions logarithmes (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions logarithmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la fonction $\\ln$, ses propriétés algébriques, sa dérivée et résoudre des équations simples avec $\\ln$.",
    programContents:
      "- Définition de $\\ln$ sur $]0; +\\infty[$, valeurs remarquables ($\ln 1 = 0, \\ln e = 1$) et signe.\n- Propriétés algébriques ($\\ln(ab)$, $\\ln(a/b)$, $\\ln(a^n)$) et résolution d'équations/inéquations simples.\n- Dérivée $(\\ln x)' = \\frac{1}{x}$, limites usuelles et étude de fonctions simples avec $\\ln$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, limiter les études aux fonctions simples avec $\\ln$ (ex. $a x + b + c\\ln x$ ou $\\ln(ax+b)$) sans croissances comparées complexes ni intégration par parties.",
    prerequisites: "- Les fonctions numériques (2BAC LSH S1).",
    extensions: "- Fonctions exponentielles (2BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment résoudre $2^n = 16$ puis comment définir la fonction réciproque des puissances ?",
          tissageEnseignant:
            "- Introduire $\\ln$ sur $]0; +\\infty[$, $\\ln 1 = 0, \\ln e = 1$, le signe de $\\ln x$ et ses propriétés algébriques\n- Résoudre des équations et inéquations simples avec $\\ln$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propriétés algébriques et équations avec $\\ln$ :")}`,
          evalEnseignant: "- Faire résoudre des équations $\\ln(ax+b) = \\ln(cx+d)$ en vérifiant le domaine",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Simplifier $A = \\ln(8) + \\ln\\left(\\frac{1}{2}\\right) - 2\\ln(2)$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ : $\\ln(x - 1) = \\ln(3)$ ; $\\ln(2x + 1) = 0$ ; $\\ln(x) \\ge 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction logarithme népérien $\\ln$ :")}`,
          `${green("1) Définition et signe :")} Définie sur $]0; +\\infty[$, strictement croissante, $\\ln(1) = 0$ et $\\ln(e) = 1$ ($e \\approx 2{,}72$). Ainsi $\\ln x > 0 \\iff x > 1$ et $\\ln x < 0 \\iff 0 < x < 1$.\n` +
            `${green("2) Formules algébriques ($a, b > 0, n\\in\\mathbb{Z}$) :")} $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ ; $\\ln(a^n) = n\\ln a$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $\\ln x$ sur $]0; +\\infty[$ ?",
          tissageEnseignant:
            "- Donner $(\\ln x)' = \\frac{1}{x}$ et $(\\ln(ax+b))' = \\frac{a}{ax+b}$, ainsi que $\\lim_{x\\to 0^+} \\ln x = -\\infty$ et $\\lim_{x\\to +\\infty} \\ln x = +\\infty$\n- Étudier et tracer une fonction simple type Examen National LSH",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites, dérivée et étude d'une fonction avec $\\ln$ :")}`,
          evalEnseignant: "- Faire dresser le tableau de variations et tracer $f(x) = x - 1 - \\ln x$",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National LSH) :")} Soit $f(x) = x - 1 - \\ln x$ sur $]0; +\\infty[$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x - 1 - ln(x) : minimum 0 en x = 1 et asymptote verticale x = 0",
              xMin: 0.05,
              xMax: 5,
              yMin: -0.5,
              yMax: 4,
              grid: true,
              functions: [{ expr: "x - 1 - ln(x)", label: "Cf", color: "#2563eb" }],
            }) +
            "1) Calculer $\\lim_{x\\to 0^+} f(x)$ et $\\lim_{x\\to +\\infty} f(x)$ (avec $\\lim \\frac{\\ln x}{x} = 0$).\n" +
            "2) Calculer $f'(x) = \\frac{x - 1}{x}$, dresser le tableau de variations et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Dérivée, limites et variations :")}`,
          `${green("1) Limites usuelles :")} $\\lim_{x\\to 0^+} \\ln x = -\\infty$ ($x=0$ asymptote verticale), $\\lim_{x\\to +\\infty} \\ln x = +\\infty$ et $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$.\n` +
            `${green("2) Dérivée :")} $(\\ln x)' = \\frac{1}{x}$ et $(\\ln u(x))' = \\frac{u'(x)}{u(x)}$ ($u(x) > 0$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $\\ln(x - 2) + \\ln(x + 1) = \\ln(4)$ et $\\ln(3x - 6) < 0$.`,
          `${blue("Exercice 2 :")} Dériver $f(x) = x + 2\\ln x$ et $g(x) = \\ln(3x + 1)$ sur leur domaine.`,
          `${blue("Exercice 3 :")} Étudier les variations de $h(x) = x^2 - 2\\ln x$ sur $]0; +\\infty[$ et trouver son minimum.`,
          `${red("Points de vigilance :")} Limiter l'étude aux fonctions simples sans IPP ni croissances comparées complexes.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S2-04 : Fonctions exponentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la fonction $\\exp$, ses propriétés algébriques, sa dérivée et résoudre des équations simples.",
    programContents:
      "- Définition de $\\exp(x) = e^x$ comme fonction réciproque de $\\ln$, positivité ($e^x > 0$).\n- Propriétés algébriques ($e^{a+b}, e^{-a}, e^{na}$) et résolution d'équations/inéquations simples.\n- Dérivée $(e^x)' = e^x$ et $(e^{ax+b})' = ae^{ax+b}$, limites usuelles et étude de fonctions simples.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, entraîner aux exercices de type Examen National Bac Lettres (résolution de $e^{2x} + b e^x + c = 0$, étude de $x - e^x$ ou $(x+a)e^x$). Pas d'équations différentielles.",
    prerequisites: "- Fonctions logarithmes (2BAC LSH S2).",
    extensions: "- Épreuve du Baccalauréat 2BAC Lettres.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est l'unique solution de $\\ln y = x$ pour un réel $x$ donné ?",
          tissageEnseignant:
            "- Définir $e^x$ ($>0$ pour tout $x \\in \\mathbb{R}$), établir les propriétés algébriques et le lien avec $\\ln$\n- Résoudre des équations et inéquations simples avec $e^x$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction exponentielle $e^x$ et équations :")}`,
          evalEnseignant: "- Faire résoudre $e^{2x-1} = 1$, $e^x = 5$ et $e^{2x} - 3e^x + 2 = 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{R}$ : $e^{3x - 6} = 1$ ; $e^x > 4$ ; $e^{2x} - 5e^x + 4 = 0$.\n` +
            "2) Simplifier $B = \\ln(e^3) + e^{\\ln 5} - \\frac{e^4}{e^2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition, propriétés et équations :")}`,
          `${green("1) Définition :")} $\\forall x \\in \\mathbb{R},\\; e^x > 0$ et $y = e^x \\iff x = \\ln y$ ($y>0$). $e^0 = 1$, $e^1 = e$.\n` +
            `${green("2) Règles de calcul :")} $e^{a+b} = e^a e^b$ ; $e^{a-b} = \\frac{e^a}{e^b}$ ; $e^{-a} = \\frac{1}{e^a}$ ; $(e^a)^n = e^{na}$.\n` +
            `${green("3) Équations :")} $e^a = e^b \\iff a = b$ ; $e^x = k$ ($k>0$) $\\iff x = \\ln k$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $e^x$ ?",
          tissageEnseignant:
            "- Donner $(e^x)' = e^x$, $(e^{ax+b})' = a e^{ax+b}$ et les limites $\\lim_{-\\infty} e^x = 0$, $\\lim_{+\\infty} e^x = +\\infty$, $\\lim_{+\\infty} \\frac{e^x}{x} = +\\infty$, $\\lim_{-\\infty} x e^x = 0$\n- Étudier et tracer une fonction simple avec $e^x$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Dérivation, limites et étude de fonction avec $e^x$ :")}`,
          evalEnseignant: "- Faire dresser le tableau de variations et tracer $f(x) = e^x - x$",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National LSH) :")} Soit $f(x) = e^x - x$ définie sur $\\mathbb{R}$.\n` +
            "1) Calculer $\\lim_{x\\to -\\infty} f(x)$ et $\\lim_{x\\to +\\infty} f(x) = \\lim x\\left(\\frac{e^x}{x} - 1\\right)$.\n" +
            "2) Calculer $f'(x) = e^x - 1$, dresser le tableau de variations et montrer que $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites et dérivée de $\\exp$ :")}`,
          `${green("1) Limites :")} $\\lim_{x\\to -\\infty} e^x = 0$ ($y=0$ asymptote en $-\\infty$), $\\lim_{x\\to+\\infty} e^x = +\\infty$, $\\lim_{x\\to+\\infty} \\frac{e^x}{x} = +\\infty$, $\\lim_{x\\to -\\infty} x e^x = 0$.\n` +
            `${green("2) Dérivées :")} $(e^x)' = e^x$ ; $(e^{ax+b})' = a e^{ax+b}$ ; $(e^u)' = u' e^u$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $e^{2x} - e^x - 6 = 0$ et $e^{-x+2} \\le e^3$.`,
          `${blue("Exercice 2 :")} Dériver $f(x) = (x + 2)e^x$ et $g(x) = e^{-2x + 1}$.`,
          `${blue("Exercice 3 :")} Étudier les variations et tracer $\\mathcal{C}_h$ pour $h(x) = (x - 1)e^x$ sur $\\mathbb{R}$.`,
          `${red("Points de vigilance :")} En 2BAC LSH, ne pas traiter les équations différentielles ni le calcul intégral.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S2-05 : Probabilités (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer des probabilités dans des situations d'équiprobabilité à l'aide du dénombrement et des arbres.",
    programContents:
      "- Expérience aléatoire, univers $\\Omega$, événement certain, impossible, contraire $\\bar{A}$, réunion $A\\cup B$ et intersection $A\\cap B$.\n- Équiprobabilité : $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ et $P(\\bar{A}) = 1 - P(A)$.\n- Réinvestissement du dénombrement (tirages simultanés $C_n^p$, successifs sans remise $A_n^p$ et avec remise $n^p$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, s'en tenir à l'équiprobabilité sur des problèmes concrets de tirages d'urnes ou de lancers de dés/pièces via le dénombrement et les arbres. Exclure les probabilités conditionnelles complexes, la loi binomiale approfondie et les lois continues.",
    prerequisites: "- Dénombrement (1BAC Lettres S2).",
    extensions: "- Culture statistique en sciences humaines et sociales.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- En lançant un dé à $6$ faces, quelle chance a-t-on d'obtenir un nombre pair ?",
          tissageEnseignant:
            "- Introduire le vocabulaire des événements ($\\Omega$, $A\\cap B$, $A\\cup B$, $\\bar{A}$, incompatibilité)\n- Énoncer la formule d'équiprobabilité et la règle de l'événement contraire $P(\\bar{A}) = 1 - P(A)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Vocabulaire des événements et équiprobabilité :")}`,
          evalEnseignant: "- Faire calculer des probabilités d'événements contraires et de réunions sur un jeu de cartes ou dé",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On lance deux dés équilibrés et on observe la somme des faces (tableau ou arbre à $36$ issues).\n` +
            "Calculer la probabilité des événements : $A$ : « la somme vaut $7$ » ; $B$ : « la somme est $\\ge 10$ » ; $C$ : « obtenir au moins un $6$ » (via $\\bar{C}$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Expérience aléatoire, événements et équiprobabilité :")}`,
          `${green("1) Vocabulaire et règles :")} $0 \\le P(A) \\le 1$, $P(\\emptyset) = 0$, $P(\\Omega) = 1$.\n` +
            "• **$P(\\bar{A}) = 1 - P(A)$** (très utile pour « au moins un »).\n" +
            "• **$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$** (si $A \\cap B = \\emptyset$, $P(A \\cup B) = P(A) + P(B)$).\n" +
            `${green("2) Équiprobabilité :")} $P(A) = \\frac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}} = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Combien de tirages simultanés de $2$ boules parmi $7$ ?",
          tissageEnseignant:
            "- Réinvestir $C_n^p$, $A_n^p$ et $n^p$ dans les problèmes d'urnes de l'Examen National 2BAC Lettres\n- Comparer tirages simultanés et tirages successifs",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Problèmes de tirages (dénombrement et probabilités) :")}`,
          evalEnseignant: "- Faire résoudre deux problèmes complets de tirages d'urnes (simultané puis successif)",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National LSH) :")} Une urne contient $4$ boules blanches et $3$ boules noires. On tire simultanément $2$ boules.\n` +
            "1) Vérifier que $\\text{card}(\\Omega) = C_7^2 = 21$.\n" +
            "2) Calculer la probabilité de : $A$ : « $2$ blanches » ; $B$ : « $2$ de même couleur » ; $C$ : « au moins une noire ».",
        ].join("<br><br>"),
        cours: [
          `${red("II. Méthode pour les tirages aléatoires :")}`,
          `${green("1) Identifier le modèle :")} Simultané $\\to C_n^p$ ; Successif sans remise $\\to A_n^p$ ; Successif avec remise $\\to n^p$.\n` +
            `${green("2) Traduire l'événement :")} Calculer $\\text{card}(A)$ dans le même modèle puis diviser par $\\text{card}(\\Omega)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Un sac contient $5$ jetons rouges et $4$ verts. On tire $3$ jetons simultanément. Calculer $P(\\text{« 3 rouges »})$, $P(\\text{« 2 rouges et 1 vert »})$ et $P(\\text{« au moins 1 vert »})$.`,
          `${blue("Exercice 2 :")} Même sac, tirage successif avec remise de $2$ jetons. Calculer la probabilité d'obtenir $2$ couleurs différentes.`,
          `${blue("Exercice 3 :")} Dans une classe de $30$ élèves, $18$ étudient l'anglais, $12$ l'espagnol et $6$ les deux. On choisit un élève au hasard : calculer $P(A \\cup E)$.`,
          `${red("Points de vigilance :")} En 2BAC LSH, s'en tenir à l'équiprobabilité et aux arbres simples (pas de lois continues ni conditionnelles complexes).`,
        ].join("<br><br>")
      ),
    ],
  },
];
