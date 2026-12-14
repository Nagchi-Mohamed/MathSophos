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
          warmup: "- Rappeler le terme général d'une suite arithmétique et d'une suite géométrique",
          tissageEnseignant:
            "- Consolider terme général et somme (suites arithmétiques et géométriques)\n- Calculer les limites en $+\\infty$ ($n, n^2, \\frac{1}{n}, q^n$) et traiter une suite $u_{n+1} = au_n + b$ guidée par suite auxiliaire $v_n$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Rappels et limites de suites de référence :")}\n${red("II. Étude guidée de $u_{n+1} = au_n + b$ :")}`,
          evalEnseignant:
            "- Faire résoudre un exercice type Examen National Lettres sur $u_{n+1} = au_n + b$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$. On pose $v_n = u_n - 6$.\n` +
            "1) Calculer $u_1$, $u_2$, $v_0$, puis montrer que $(v_n)$ est géométrique de raison $\\frac{1}{2}$.\n" +
            "2) Exprimer $v_n$ puis $u_n$ en fonction de $n$, et calculer $\\lim_{n\\to +\\infty} u_n$.",
          `${red("Application 1 :")} Calculer $\\lim_{n\\to+\\infty} (3n + 1)$, $\\lim_{n\\to+\\infty} \\frac{4n - 1}{2n + 5}$ et $\\lim_{n\\to+\\infty} \\left(\\left(\\frac{1}{3}\\right)^n + 2\\right)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites de référence ($n \\to +\\infty$) :")}`,
          "• $\\lim n = +\\infty$, $\\lim n^2 = +\\infty$, $\\lim \\frac{1}{n} = 0$, $\\lim \\frac{1}{n^2} = 0$.\n" +
            "• **Pour $q^n$ :** si $q > 1$, $\\lim q^n = +\\infty$ ; si $-1 < q < 1$, **$\\lim q^n = 0$** ; si $q = 1$, $\\lim q^n = 1$.",
          `${red("II. Suites arithmético-géométriques :")}`,
          "• Pour $u_{n+1} = au_n + b$, on utilise la suite auxiliaire donnée $v_n = u_n - \\ell$, on montre $v_{n+1} = a v_n$, on écrit $v_n = v_0 a^n$, puis $u_n = \\ell + v_0 a^n$ et on passe à la limite.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe (Type National Lettres) :")}\n` +
            "• **Exercice 1 :** Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \\frac{1}{3}u_n + 4$. Poser $v_n = u_n - 6$, montrer que $(v_n)$ est géométrique, trouver $u_n$, $\\lim u_n$ et $\\sum_{k=0}^n v_k$.",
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Dériver $f(x) = x^3 - 3x + 4$ et dresser le tableau de signes de $f'(x)$",
          tissageEnseignant:
            "- Consolider limites aux bornes, asymptotes ($x = a, y = b$), dérivation ($u+v, ku, u/v$), tangente et point d'inflexion\n- Entraîner au passage du tableau de variations au tracé complet de polynômes ($\\deg \\le 3$) et homographiques",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites, asymptotes et dérivées usuelles :")}\n${red("II. Plan d'étude et représentation graphique :")}`,
          evalEnseignant:
            "- Faire réaliser l'étude et le tracé complet d'un polynôme de degré $3$ et d'une fonction homographique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{2x + 3}{x - 1}$ sur $\\mathbb{R}\\setminus\\{1\\}$.\n` +
            "1) Calculer les 4 limites aux bornes ($\\pm\\infty$, $1^+$, $1^-$) et donner les deux asymptotes.\n" +
            "2) Calculer $f'(x) = \\frac{-5}{(x-1)^2}$, dresser le tableau de variations, donner la tangente en $x_0 = 2$ et tracer $\\mathcal{C}_f$.",
          `${red("Application 1 :")} Étudier $g(x) = x^3 - 3x^2 + 4$ sur $\\mathbb{R}$ (limites, $g'(x)$, extrema, point d'inflexion via $g''$, tracé).`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Outils d'analyse (Polynômes $\\deg\\le 3$ et homographiques) :")}`,
          "• **Limites en $\\pm\\infty$ :** terme de plus haut degré (ou rapport des termes de plus haut degré).\n" +
            "• **Asymptotes :** $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty \\implies x = a$ (verticale) ; $\\lim_{x\\to\\pm\\infty} f(x) = b \\implies y = b$ (horizontale).\n" +
            "• **Dérivée :** $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad-bc}{(cx+d)^2}$ ; tangente en $x_0$ : $y = f'(x_0)(x - x_0) + f(x_0)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Étudier et tracer $f(x) = -x^3 + 3x + 2$, puis trouver graphiquement le nombre de solutions de $f(x) = 0$.",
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
      "- Définition de $\\ln$ sur $]0; +\\infty[$, valeurs remarquables ($\\ln 1 = 0, \\ln e = 1$) et signe.\n- Propriétés algébriques ($\\ln(ab)$, $\\ln(a/b)$, $\\ln(a^n)$) et résolution d'équations/inéquations simples.\n- Dérivée $(\\ln x)' = \\frac{1}{x}$, limites usuelles et étude de fonctions simples avec $\\ln$.",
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
          warmup: "- Que vaut $\\ln 1$ et $\\ln e$ ?",
          tissageEnseignant:
            "- Présenter $\\ln$ sur $]0; +\\infty[$, son signe, ses propriétés algébriques et la résolution d'équations $\\ln u = \\ln v$\n- Donner $(\\ln x)' = \\frac{1}{x}$, limites $\\lim_{0^+}\\ln x = -\\infty$, $\\lim_{+\\infty}\\ln x = +\\infty$, et étudier $f(x) = ax + b + c\\ln x$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction $\\ln$ : propriétés algébriques et équations :")}\n${red("II. Dérivation, limites et étude de fonctions simples avec $\\ln$ :")}`,
          evalEnseignant:
            "- Faire résoudre des équations avec $\\ln$ (sans oublier le domaine $u(x) > 0$) et étudier $x - 2\\ln x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $]0; +\\infty[$ : $\\ln(2x - 4) = 0$ et $\\ln x + \\ln(x - 1) = \\ln 2$.\n` +
            "2) Soit $f(x) = x - 2\\ln x$ sur $]0; +\\infty[$. Calculer $f'(x) = \\frac{x - 2}{x}$ et dresser son tableau de variations.",
          `${red("Application 1 :")} Étudier et tracer $g(x) = 2x - 1 + \\ln x$ sur $]0; +\\infty[$ (limites, dérivée, tangente au point $x = 1$).`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Propriétés de $\\ln$ sur $]0; +\\infty[$ :")}`,
          "• $\\ln 1 = 0$, $\\ln e = 1$ ($e \\approx 2{,}72$). Signe : $\\ln x > 0 \\iff x > 1$ et $\\ln x < 0 \\iff 0 < x < 1$.\n" +
            "• $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ ; $\\ln(a^n) = n\\ln a$.\n" +
            "• $\\ln a = \\ln b \\iff a = b$ et $\\ln a < \\ln b \\iff a < b$ ($a, b > 0$).",
          `${red("II. Limites et dérivée :")}`,
          "• $\\lim_{x\\to 0^+} \\ln x = -\\infty$ et $\\lim_{x\\to +\\infty} \\ln x = +\\infty$.\n" +
            "• **$(\\ln x)' = \\frac{1}{x} > 0$** (donc $\\ln$ est strictement croissante) et $(\\ln(ax+b))' = \\frac{a}{ax+b}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe (Type National Lettres) :")}\n` +
            "• **Exercice 1 :** Résoudre $\\ln(3x - 5) = \\ln(x + 1)$ et $(\\ln x)^2 - 3\\ln x + 2 = 0$, puis étudier les variations de $f(x) = x - \\ln x$.",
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
          warmup: "- Quel est le signe de $e^x$ pour tout $x \\in \\mathbb{R}$ ?",
          tissageEnseignant:
            "- Définir $e^x$ comme réciproque de $\\ln$, propriétés algébriques ($e^{a+b}=e^a e^b$), positivité ($e^x > 0$) et résolution de $e^{2x} + be^x + c = 0$\n- Donner $(e^x)' = e^x$, $(e^{ax+b})' = a e^{ax+b}$, limites ($\\lim_{-\\infty} e^x = 0$, $\\lim_{+\\infty} e^x = +\\infty$) et étudier $(x+a)e^x$ ou $x - e^x$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction exponentielle $e^x$, algèbre et équations :")}\n${red("II. Limites, dérivées et étude de fonctions simples :")}`,
          evalEnseignant:
            "- Faire résoudre des équations $e^{2x} - 3e^x + 2 = 0$ et étudier $f(x) = (x - 1)e^x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{R}$ : $e^x = 3$, $e^{2x} - 5e^x + 6 = 0$ (poser $X = e^x$) et $e^x - 1 \\ge 0$.\n` +
            "2) Soit $f(x) = (x - 1)e^x$ sur $\\mathbb{R}$. Calculer $f'(x) = x e^x$ et dresser le tableau de variations.",
          `${red("Application 1 :")} Calculer $\\lim_{x\\to -\\infty} (e^x + 2x - 1)$ et étudier les variations de $g(x) = 2x - e^x$ sur $\\mathbb{R}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Propriétés de $e^x$ :")}`,
          "• $\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $e^0 = 1$, $e^1 = e$. $\\ln(e^x) = x$ et $e^{\\ln y} = y$ ($y > 0$).\n" +
            "• **Algèbre :** $e^{a+b} = e^a e^b$, $e^{-a} = \\frac{1}{e^a}$, $(e^a)^n = e^{na}$. $e^a = e^b \\iff a = b$ et $e^a < e^b \\iff a < b$.",
          `${red("II. Dérivation et limites :")}`,
          "• $\\lim_{x\\to -\\infty} e^x = 0$ et $\\lim_{x\\to +\\infty} e^x = +\\infty$. *(Et $\\lim_{x\\to -\\infty} x e^x = 0$, $\\lim_{x\\to +\\infty} \\frac{e^x}{x} = +\\infty$.)*\n" +
            "• **$(e^x)' = e^x$** et **$(e^{ax+b})' = a\\,e^{ax+b}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe (Type National Lettres) :")}\n` +
            "• **Exercice 1 :** Résoudre $e^{2x} - e^x - 2 = 0$, puis étudier les variations de $f(x) = x - e^x$ (tangente en $x = 0$ et maximum).",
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
          warmup: "- On lance un dé à 6 faces : quelle est la probabilité d'obtenir un nombre pair ?",
          tissageEnseignant:
            "- Définir univers $\\Omega$, événements ($\\bar{A}$, $A \\cup B$, $A \\cap B$) et **équiprobabilité** $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$\n- Réinvestir $C_n^p$, $A_n^p$ et $n^p$ sur des problèmes d'urnes typés Examen National Lettres",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Vocabulaire probabiliste et propriétés :")}\n${red("II. Équiprobabilité et calcul avec $C_n^p$, $A_n^p$, $n^p$ :")}`,
          evalEnseignant:
            "- Faire traiter des exercices de tirage simultané et successif dans une urne",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules blanches et $3$ boules rouges indiscernables au toucher. On tire **simultanément** $2$ boules.\n` +
            "1) Calculer $\\text{card}(\\Omega) = C_7^2$.\n" +
            "2) Calculer la probabilité d'avoir : $A$ « $2$ blanches » ; $B$ « $2$ boules de même couleur » ; $C$ « au moins une rouge » ($C = \\bar{A}$).",
          `${red("Application 1 :")} Un sac contient $5$ jetons numérotés $1, 2, 3, 4, 5$. On tire **successivement sans remise** $2$ jetons. Quelle est la probabilité d'obtenir deux numéros impairs ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Univers et propriétés des probabilités :")}`,
          "• $0 \\le P(A) \\le 1$ ; $P(\\Omega) = 1$ ; $P(\\emptyset) = 0$.\n" +
            "• **Événement contraire :** $P(\\bar{A}) = 1 - P(A)$ *(très utile pour « au moins un »)*.\n" +
            "• **Réunion :** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ *(et si $A \\cap B = \\emptyset$, $P(A \\cup B) = P(A) + P(B)$)*.",
          `${red("II. Équiprobabilité :")}`,
          "• Quand toutes les issues ont la même chance de se réaliser : **$P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$**.\n" +
            "• Tirage simultané $\\to C_n^p$ ; successif sans remise $\\to A_n^p$ ; successif avec remise $\\to n^p$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe (Type National Lettres) :")}\n` +
            "• **Exercice 1 :** Une boîte contient $5$ boules rouges et $3$ vertes. On tire **simultanément** $3$ boules. Calculer la probabilité d'obtenir : 1) $3$ boules rouges ; 2) $2$ rouges et $1$ verte ; 3) au moins une boule verte.",
        ].join("<br><br>")
      ),
    ],
  },
];
