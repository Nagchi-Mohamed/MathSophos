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

const LEVEL = EducationalLevel.LYCEE_TC;
const STREAM = "TC_LETTRES";
const TEXTBOOK = "Manuel officiel Tronc Commun Lettres";

export const FICHES_TC_LETTRES: FicheSeedRecord[] = [
  // TCL-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul numérique dans R",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser les opérations sur les fractions, puissances, racines carrées et proportions dans $\\mathbb{R}$.\n- Résoudre des problèmes de proportionnalité, pourcentages (augmentation, diminution, pourcentages successifs) et échelles.",
    programContents:
      "- Opérations dans $\\mathbb{R}$ : fractions, puissances, écriture scientifique, racines carrées.\n- Proportions et quatrième proportionnelle.\n- Pourcentages, taux d'évolution et échelles.",
    pedagogicalGuidelines:
      "Ancrer les exercices dans des contextes socio-économiques, démographiques et géographiques. L'arithmétique formelle et les polynômes de degré $\\ge 3$ sont hors programme.",
    prerequisites:
      "- Calcul numérique, racines carrées et proportionnalité (Collège).",
    extensions:
      "- L'ordre dans $\\mathbb{R}$, équations et statistiques (TC Lettres).\n- Suites numériques et dénombrement (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Consolider le calcul fractionnaire, les puissances de $10$, l'écriture scientifique et les racines carrées.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Calculs dans $\\mathbb{R}$ (fractions, puissances, radicaux) :")}`,
          evalEnseignant:
            "- Proposer des calculs numériques et simplifications d'expressions.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer et simplifier $A = \\frac{3}{4} - \\frac{5}{6} \\div \\frac{10}{9}$ et $B = \\sqrt{48} - 2\\sqrt{12} + \\sqrt{27}$.`,
          `${red("Application :")} Donner l'écriture scientifique de $C = \\frac{4{,}5 \\times 10^6 \\times 8 \\times 10^{-3}}{1{,}2 \\times 10^2}$, puis rendre rationnel le dénominateur de $\\frac{4}{\\sqrt{5} - 1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Rappels et règles de calcul dans $\\mathbb{R}$ :")}`,
          "• **Fractions :** $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$ ; $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.\n" +
            "• **Puissances :** $a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^{-n} = \\frac{1}{a^n}$.\n" +
            "• **Racines carrées ($a, b \\ge 0$) :** $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ ; $\\frac{c}{\\sqrt{a} - \\sqrt{b}} = \\frac{c(\\sqrt{a}+\\sqrt{b})}{a - b}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Exploiter des données démographiques et commerciales pour maîtriser coefficients multiplicateurs et échelles.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Proportions et échelles :")}\n${red("3) Pourcentages et évolutions :")}`,
          evalEnseignant:
            "- Proposer des problèmes de soldes, TVA, démographie et cartes géographiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un article coûte $400\\text{ DH}$. Son prix augmente de $20\\%$ puis baisse de $20\\%$. Retrouve-t-il son prix initial ? Justifier par le calcul.`,
          `${red("Application :")} 1) Sur une carte à l'échelle $\\frac{1}{250\\,000}$, deux villes sont distantes de $14\\text{ cm}$. Quelle est la distance réelle en km ?\n` +
            "2) Une population de $80\\,000$ habitants augmente de $15\\%$ en 5 ans. Calculer le nouvel effectif.",
        ].join("<br><br>"),
        cours: [
          `${red("2) Proportions et échelles :")}`,
          "• **Proportion :** $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$. • **Échelle :** $e = \\frac{\\text{distance sur le plan}}{\\text{distance réelle}}$ (même unité).",
          `${red("3) Pourcentages et coefficients multiplicateurs :")}`,
          "• Prendre $t\\%$ de $x$ : multiplier par $\\frac{t}{100}$.\n" +
            "• Augmenter de $t\\%$ : multiplier par **$1 + \\frac{t}{100}$**.\n" +
            "• Diminuer de $t\\%$ : multiplier par **$1 - \\frac{t}{100}$**.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices issus de tableaux démographiques, de calculs de prix hors taxe / TTC et de partages proportionnels."
      ),
    ],
  },

  // TCL-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "L'ordre dans R",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux nombres réels et utiliser les propriétés de l'ordre.\n- Représenter et manipuler les intervalles de $\\mathbb{R}$ (réunion et intersection).\n- Encadrer des sommes et produits simples et utiliser la valeur absolue $|x|$ sur la droite graduée.",
    programContents:
      "- Comparaison et opérations sur les inégalités.\n- Intervalles de $\\mathbb{R}$, intersection $I \\cap J$ et réunion $I \\cup J$.\n- Encadrements simples.\n- Valeur absolue d'un réel et distance.",
    pedagogicalGuidelines:
      "Privilégier la lecture et la représentation sur la droite graduée ; éviter les démonstrations abstraites.",
    prerequisites:
      "- Ordre et opérations (3AC), calcul numérique dans $\\mathbb{R}$.",
    extensions:
      "- Équations, inéquations et fonctions numériques (TC Lettres).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver la comparaison de réels et les règles d'addition/multiplication et d'encadrement.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Comparaison et ordre dans $\\mathbb{R}$ :")}\n${red("2) Encadrements :")}`,
          evalEnseignant:
            "- Proposer des comparaisons ($a-b$) et des encadrements de $2x + 3$, $-3y + 1$ et $x - y$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer $\\frac{5}{7}$ et $\\frac{7}{9}$, puis $2\\sqrt{3}$ et $\\sqrt{13}$.`,
          `${red("Application :")} Sachant que $2 \\le x \\le 5$ et $1 \\le y \\le 3$, encadrer $x + y$, $x - y$, $2x + 3y$ et $xy$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Ordre et opérations :")}`,
          "• $a \\le b \\iff a - b \\le 0$. • Si $a \\le b$ et $k > 0$, $ka \\le kb$ ; si $k < 0$, $ka \\ge kb$.\n" +
            "• Si $0 \\le a \\le b$, alors $a^2 \\le b^2$ et $\\sqrt{a} \\le \\sqrt{b}$ ; si $0 < a \\le b$, alors $\\frac{1}{a} \\ge \\frac{1}{b}$.",
          `${red("2) Règles d'encadrement :")}\n` +
            "Pour encadrer $x - y$, on encadre d'abord $-y$ puis on additionne $x + (-y)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire les intervalles bornés et non bornés sur la droite réelle, puis la valeur absolue $|x - a|$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Intervalles de $\\mathbb{R}$, $I \\cap J$ et $I \\cup J$ :")}\n${red("4) Valeur absolue :")}`,
          evalEnseignant:
            "- Proposer des déterminations graphiques d'intersections/réunions d'intervalles et $|x-a| \\le r$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Colorier sur la droite graduée $I = [-3; 4]$ et $J = ]1; 6[$, puis lire $I \\cap J$ et $I \\cup J$.` +
            ggbBlock({
              type: "numberline",
              caption: "Intersection [-3 ; 4] ∩ ]1 ; 6[ = ]1 ; 4]",
              min: -4,
              max: 7,
              step: 1,
              intervals: [{ from: 1, to: 4, leftOpen: true, rightOpen: false, color: "#16a34a" }],
            }),
          `${red("Application :")} Calculer $|3 - \\sqrt{10}|$, puis traduire sous forme d'intervalle : $|x - 1| \\le 3$ et $|x + 2| < 4$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Intervalles de $\\mathbb{R}$ :")}`,
          "• $I \\cap J$ est l'ensemble des réels appartenant **à la fois** à $I$ et à $J$.\n" +
            "• $I \\cup J$ est l'ensemble des réels appartenant **au moins à l'un** des deux intervalles $I$ ou $J$.",
          `${red("4) Valeur absolue :")}`,
          "$|x| = x$ si $x \\ge 0$ et $|x| = -x$ si $x \\le 0$. Pour $r > 0$ : $|x - a| \\le r \\iff x \\in [a - r; a + r]$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices d'encadrement concrets (périmètre et aire d'une parcelle), d'opérations sur les intervalles et de lecture sur droite graduée."
      ),
    ],
  },

  // TCL-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre des équations et inéquations du 1er degré dans $\\mathbb{R}$.\n- Résoudre une équation du 2nd degré $ax^2 + bx + c = 0$ via le discriminant $\\Delta$, dresser le tableau de signe du trinôme et résoudre des inéquations du 2nd degré.\n- Résoudre un système linéaire de 2 équations à 2 inconnues et modéliser des problèmes.",
    programContents:
      "- Équations et inéquations du 1er degré, tableau de signe de $ax + b$.\n- Équation du 2nd degré ($\\Delta = b^2 - 4ac$) et factorisation.\n- Signe du trinôme $ax^2 + bx + c$ et inéquations.\n- Systèmes linéaires $2\\times 2$ et problèmes.",
    pedagogicalGuidelines:
      "Insister sur la maîtrise du tableau de signe du trinôme et sur la résolution de problèmes concrets. Éviter les paramètres complexes dans les équations.",
    prerequisites:
      "- Équations, inéquations et systèmes (3AC).",
    extensions:
      "- Généralités sur les fonctions et régionnement du plan (TC Lettres).\n- Polynômes et équations (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver le 1er degré et le tableau de signe de $ax + b$, puis présenter la méthode du discriminant $\\Delta$ pour le 2nd degré.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Rappels sur le 1er degré :")}\n${red("2) Équations du 2nd degré (discriminant $\\Delta$) :")}`,
          evalEnseignant:
            "- Proposer des résolutions d'équations quadratiques ($\\Delta > 0$, $\\Delta = 0$, $\\Delta < 0$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un terrain rectangulaire a une aire de $48\\text{ m}^2$ et sa longueur dépasse sa largeur de $2\\text{ m}$. Écrire l'équation vérifiée par la largeur $x$, puis vérifier que $x^2 + 2x - 48 = (x - 6)(x + 8)$.`,
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ : $x^2 - 5x + 6 = 0$ ; $4x^2 - 12x + 9 = 0$ ; $2x^2 + 3x + 5 = 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Signe de $ax + b$ ($a \\neq 0$) :")}`,
          "$ax + b$ s'annule en $-\\frac{b}{a}$, est du signe de $a$ pour $x > -\\frac{b}{a}$ et du signe opposé pour $x < -\\frac{b}{a}$.",
          `${red("2) Équation du 2nd degré $ax^2 + bx + c = 0$ ($a \\neq 0$) :")}`,
          "On calcule **$\\Delta = b^2 - 4ac$** :\n" +
            "• Si $\\Delta > 0$ : deux solutions $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$.\n" +
            "• Si $\\Delta = 0$ : une solution double $x_0 = -\\frac{b}{2a}$.\n" +
            "• Si $\\Delta < 0$ : aucune solution réelle ($S = \\emptyset$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir la règle du signe du trinôme et résoudre des systèmes linéaires $2\\times 2$ appliqués à des problèmes concrets.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Signe du trinôme et inéquations du 2nd degré :")}\n${red("4) Systèmes de deux équations à deux inconnues :")}`,
          evalEnseignant:
            "- Proposer des inéquations du 2nd degré et des problèmes conduisant à des systèmes $2\\times 2$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Factoriser $T(x) = x^2 - 5x + 6$, dresser son tableau de signe et en déduire les solutions de $x^2 - 5x + 6 \\le 0$.`,
          `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ : $-2x^2 + 5x - 2 > 0$.\n` +
            "2) Un théâtre a vendu $120$ billets ($30\\text{ DH}$ ou $50\\text{ DH}$) pour une recette de $4\\,400\\text{ DH}$. Combien de billets de chaque sorte ont été vendus ?",
        ].join("<br><br>"),
        cours: [
          `${red("3) Signe du trinôme $ax^2 + bx + c$ :")}`,
          "• Si $\\Delta \\le 0$, le trinôme est toujours du signe de $a$ (s'annule en $x_0$ si $\\Delta = 0$).\n" +
            "• Si $\\Delta > 0$ ($x_1 < x_2$), il est du signe de **$a$ à l'extérieur** de $[x_1; x_2]$ et du **signe contraire à l'intérieur**.",
          `${red("4) Systèmes linéaires $2\\times 2$ :")}`,
          "On résout par substitution, combinaison linéaire ou déterminant ($\\Delta = ab' - a'b$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant tableaux de signes de quotients, inéquations du 2nd degré et mises en équation/système."
      ),
    ],
  },

  // TCL-S2-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Organiser des données discrètes ou groupées en classes et tracer histogrammes et polygones des effectifs.\n- Calculer les paramètres de position (mode, moyenne, médiane) et de dispersion (étendue, écart moyen, variance, écart-type).",
    programContents:
      "- Séries statistiques discrètes et continues.\n- Représentations graphiques (bâtons, circulaire, histogramme, polygone).\n- Paramètres de position et paramètres de dispersion.",
    pedagogicalGuidelines:
      "S'appuyer sur des données géographiques, socio-économiques et scolaires. Les séries à deux variables relèvent de la 2BAC Économie.",
    prerequisites:
      "- Statistique (3AC).",
    extensions:
      "- Dénombrement et probabilités (1BAC / 2BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Construire des tableaux statistiques complets, tracer histogrammes et polygones et calculer moyenne, mode et médiane.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Représentations graphiques et séries en classes :")}\n${red("2) Mode, moyenne et médiane :")}`,
          evalEnseignant:
            "- Proposer un jeu de données socio-économiques à traiter complètement.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le nombre de livres lus en un an par $50$ lycéens est : $0$ ($5$), $1$ ($12$), $2$ ($18$), $3$ ($10$), $4$ ($5$).\n` +
            "Calculer les fréquences, les ECC, la moyenne, le mode et la médiane.",
          `${red("Application :")} Dresser le tableau d'une série regroupée en classes d'âge et déterminer la classe modale, la moyenne et la médiane.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Séries et graphiques :")}`,
          "Diagramme en bâtons (caractère discret), diagramme circulaire ($\\alpha_i = f_i \\times 360^\\circ$), histogramme et polygone des effectifs (caractère continu en classes).",
          `${red("2) Paramètres de position :")}`,
          "• **Moyenne :** $\\bar{x} = \\frac{1}{N}\\sum n_i x_i$. • **Mode :** valeur d'effectif maximal. • **Médiane :** valeur partageant la série ordonnée en deux parts de $50\\%$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire les indicateurs de dispersion (étendue, écart moyen, variance, écart-type) pour analyser l'homogénéité d'une série.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Paramètres de dispersion (variance, écart-type) :")}`,
          evalEnseignant:
            "- Proposer le calcul de $V$ et $\\sigma$ et l'interprétation sur deux classes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer la variance et l'écart-type de la série de notes : $8, 10, 12, 12, 14, 16$.`,
          `${red("Application :")} Comparer deux classes de même moyenne $11{,}5$ dont les écarts-types respectifs sont $\\sigma_1 = 1{,}4$ et $\\sigma_2 = 4{,}1$. Laquelle est la plus homogène ?`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Paramètres de dispersion :")}`,
          "• **Écart moyen :** $e_m = \\frac{1}{N}\\sum n_i |x_i - \\bar{x}|$.\n" +
            "• **Variance :** $V = \\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2 = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2$.\n" +
            "• **Écart-type :** $\\sigma = \\sqrt{V}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices complets d'analyse de données démographiques et scolaires."
      ),
    ],
  },

  // TCL-S2-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Généralités sur les fonctions numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer le domaine de définition d'une fonction simple et lire graphiquement images, antécédents, variations et extrema.\n- Étudier la parité d'une fonction et ses conséquences graphiques.\n- Représenter les fonctions de référence $x \\mapsto ax^2$ (et $ax^2+bx+c$) et $x \\mapsto \\frac{a}{x}$.",
    programContents:
      "- Notion de fonction, domaine de définition, courbe représentative.\n- Lecture graphique : images, antécédents, équations/inéquations.\n- Parité et sens de variation.\n- Fonctions usuelles : affine, parabolique $ax^2$, hyperbolique $\\frac{a}{x}$.",
    pedagogicalGuidelines:
      "Insister sur la lecture et l'interprétation graphique. Les limites et dérivées relèvent de la 1BAC.",
    prerequisites:
      "- Fonctions linéaires et affines (3AC), équations (TC Lettres).",
    extensions:
      "- Limites et dérivées (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir le domaine de définition, la lecture graphique et la parité à partir de tableaux de valeurs et courbes.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Domaine de définition et lecture graphique :")}\n${red("2) Parité et sens de variation :")}`,
          evalEnseignant:
            "- Proposer des lectures graphiques complètes et des études de parité simples.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer le domaine de définition de $f(x) = \\frac{2x}{x - 3}$ et $g(x) = \\sqrt{x + 2}$, puis vérifier si $h(x) = x^2 - 4$ est paire ou impaire.`,
          `${red("Application :")} Soit $f(x) = x^2 - 1$ sur $\\mathbb{R}$. Calculer $f(-2), f(0), f(2)$, vérifier sa parité et étudier ses variations sur $[0; +\\infty[$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Domaine de définition :")}`,
          "Pour une fraction $\\frac{A(x)}{B(x)}$, il faut $B(x) \\neq 0$. Pour $\\sqrt{A(x)}$, il faut $A(x) \\ge 0$.",
          `${red("2) Parité et variations :")}\n` +
            "• **Paire :** $f(-x) = f(x)$ (axe de symétrie $(Oy)$). **Impaire :** $f(-x) = -f(x)$ (centre $O$).\n" +
            "• **Taux de variation :** $T = \\frac{f(a) - f(b)}{a - b}$ positif $\\implies$ croissante ; négatif $\\implies$ décroissante.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Tracer les courbes de référence $y = ax^2$ et $y = \\frac{a}{x}$ et résoudre graphiquement $f(x) = k$ ou $f(x) = g(x)$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Fonctions usuelles $x \\mapsto ax^2$ et $x \\mapsto \\frac{a}{x}$ :")}`,
          evalEnseignant:
            "- Proposer des tracés de paraboles et d'hyperboles simples avec résolutions graphiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter un tableau de valeurs et tracer dans le même repère $(C_f)$ pour $f(x) = x^2$ et $(C_g)$ pour $g(x) = \\frac{2}{x}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbes de f(x) = x^2 (parabole) et g(x) = 2/x (hyperbole)",
              xMin: -3.5,
              xMax: 3.5,
              yMin: -4,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "x^2", label: "x^2", color: "#2563eb" },
                { expr: "2/x", label: "2/x", color: "#dc2626", domain: [-3.5, -0.35] },
                { expr: "2/x", color: "#dc2626", domain: [0.35, 3.5] },
              ],
            }),
          `${red("Application :")} Tracer la parabole $y = -\\frac{1}{2}x^2$ et résoudre graphiquement $-\\frac{1}{2}x^2 = -2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Parabole ($y = ax^2$) et hyperbole ($y = \\frac{a}{x}$) :")}`,
          "• $f(x) = ax^2$ ($a\\neq 0$) est paire, sa courbe est une **parabole** de sommet $O(0;0)$.\n" +
            "• $g(x) = \\frac{a}{x}$ ($a\\neq 0$) est impaire, définie sur $\\mathbb{R}^*$, sa courbe est une **hyperbole** de centre $O(0;0)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de lecture de tableaux de variations et de courbes (images, antécédents, signe, extrema, intersections)."
      ),
    ],
  },

  // TCL-S2-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La droite dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Placer des points dans un repère, déterminer une équation d'une droite et vérifier l'alignement de points.\n- Étudier le parallélisme de deux droites et interpréter graphiquement un système.\n- Représenter l'ensemble des solutions d'un système d'inéquations du 1er degré par régionnement du plan.",
    programContents:
      "- Repère du plan et coordonnées (milieu, distance).\n- Équation réduite et équation cartésienne d'une droite.\n- Parallélisme et intersection de deux droites.\n- Régionnement du plan et résolution graphique.",
    pedagogicalGuidelines:
      "Rester concret et graphique. Le produit scalaire, la projection et les transformations avancées sont hors programme pour cette filière.",
    prerequisites:
      "- Repère et équation d'une droite (3AC), systèmes (TC Lettres S1).",
    extensions:
      "- Programmation linéaire simple (économique/sociale).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver le repère, l'équation de droite passant par deux points et la forme $ax + by + c = 0$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Repère et équation d'une droite :")}\n${red("2) Parallélisme et intersection :")}`,
          evalEnseignant:
            "- Proposer des recherches d'équations de droites et des tests d'alignement.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Placer $A(-1; 1)$, $B(2; 7)$ et $C(0; 3)$. Déterminer l'équation de $(AB)$ puis vérifier si $C \\in (AB)$.`,
          `${red("Application :")} Déterminer l'équation de la droite $(D)$ parallèle à $y = 2x - 5$ et passant par $E(3; 1)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Équation d'une droite :")}`,
          "Toute droite non verticale s'écrit $y = mx + p$ avec $m = \\frac{y_B - y_A}{x_B - x_A}$, ou sous forme cartésienne $ax + by + c = 0$.",
          `${red("2) Parallélisme et intersection :")}`,
          "Deux droites $y = mx + p$ et $y = m'x + p'$ sont parallèles ssi $m = m'$. Sinon elles sont sécantes en un point dont les coordonnées sont solution du système.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le régionnement du plan pour résoudre graphiquement un système de contraintes linéaires.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Régionnement du plan :")}`,
          evalEnseignant:
            "- Proposer un problème concret de contraintes représenté dans le plan.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer $(D) : 2x + y - 4 = 0$, tester le point $O(0;0)$ et hachurer le demi-plan vérifiant $2x + y - 4 \\le 0$.` +
            ggbBlock({
              type: "plot",
              caption: "Droite frontière (D) : y = -2x + 4 partageant le plan en deux demi-plans",
              xMin: -1,
              xMax: 4,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [{ expr: "-2*x + 4", label: "2x+y=4", color: "#dc2626" }],
              points: [{ x: 0, y: 0, label: "O(0;0)", color: "#16a34a" }],
            }),
          `${red("Application :")} Résoudre graphiquement le système $\\begin{cases} x \\ge 0, \\; y \\ge 0 \\\\ x + y \\le 5 \\\\ x + 2y \\le 8 \\end{cases}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Régionnement du plan :")}`,
          "La droite $(D) : ax + by + c = 0$ délimite deux demi-plans. Pour savoir lequel correspond à $ax + by + c \\le 0$, on remplace $(x;y)$ par les coordonnées d'un point test hors de $(D)$ (souvent $O(0;0)$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant équations de droites, intersection et régionnement du plan."
      ),
    ],
  },
];
