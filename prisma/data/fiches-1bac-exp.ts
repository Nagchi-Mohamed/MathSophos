import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_EXPERIMENTAL";
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC Sc. Exp";

export const FICHES_1BAC_EXP: FicheSeedRecord[] = [
  // 1EXP-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser les quantificateurs ($\\forall, \\exists$) et les connecteurs logiques ($\\neg, \\land, \\lor, \\implies, \\iff$) et déterminer la négation d'une proposition.\n- Pratiquer les modes de raisonnement usuels : déduction directe, contre-exemple, contraposition, disjonction des cas, absurde et récurrence.",
    programContents:
      "- Propositions, fonctions propositionnelles et quantificateurs.\n- Connecteurs logiques, négation et équivalence.\n- Modes de raisonnement mathématique (dont le principe de récurrence).",
    pedagogicalGuidelines:
      "Rester pragmatique et s'appuyer sur des exemples algébriques et géométriques sans théorie ensembliste abstraite (réservée à 1BAC SM).",
    prerequisites: "- Calcul algébrique, équations et ordre dans $\\mathbb{R}$ (TC).",
    extensions: "- Suites numériques, analyse et géométrie (1BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire propositions, quantificateurs et règles de négation des connecteurs.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Propositions, quantificateurs et négation :")}\n${red("2) Connecteurs logiques :")}`,
          evalEnseignant: "- Proposer des négations d'énoncés quantifiés et valeurs de vérité.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Donner la valeur de vérité puis la négation de : $P : (\\forall x \\in \\mathbb{R}),\\; x^2 + 1 \\ge 0$ et $Q : (\\exists x \\in \\mathbb{R}),\\; x^2 - 3x + 2 = 0$.`,
          `${red("Application :")} Nier : $R : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R})\\; y > x$ et $S : (x > 1 \\implies x^2 > 1)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Quantificateurs et négation :")}`,
          "• La négation de $(\\forall x \\in E, P(x))$ est $(\\exists x \\in E, \\overline{P(x)})$.\n" +
            "• La négation de $(\\exists x \\in E, P(x))$ est $(\\forall x \\in E, \\overline{P(x)})$.",
          `${red("2) Connecteurs :")}`,
          "• $\\overline{P \\land Q} \\iff \\overline{P} \\lor \\overline{Q}$ ; $\\overline{P \\lor Q} \\iff \\overline{P} \\land \\overline{Q}$.\n" +
            "• Implication : $(P \\implies Q) \\iff (\\overline{P} \\lor Q) \\iff (\\overline{Q} \\implies \\overline{P})$ (contraposée) ; négation : $P \\land \\overline{Q}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Pratiquer chaque type de raisonnement (contraposition, absurde, disjonction des cas, récurrence).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Modes de raisonnement mathématique :")}`,
          evalEnseignant: "- Proposer des démonstrations par récurrence et par contraposition.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Démontrer par contraposition : $(n^2 \\text{ pair} \\implies n \\text{ pair})$ ; et par récurrence : $\\forall n \\ge 1,\\; \\sum_{k=1}^n 2k = n(n+1)$.`,
          `${red("Application :")} 1) Montrer par l'absurde que $\\sqrt{2} \\notin \\mathbb{Q}$. 2) Résoudre $|x - 2| + |x + 1| = 5$ par disjonction des cas.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Modes de raisonnement :")}`,
          "• **Contre-exemple** (infirmer un « $\\forall$ »). • **Contraposition** ($\\overline{Q} \\implies \\overline{P}$). • **Absurde** (supposer $\\overline{P}$ et obtenir une contradiction).\n" +
            "• **Récurrence :** Initialisation en $n_0$, hérédité ($P(n) \\implies P(n+1)$) puis conclusion.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices gradués de logique et de récurrence sur les inégalités et sommes."),
    ],
  },

  // 1EXP-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Généralités sur les fonctions",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier si une fonction est majorée, minorée ou bornée et comparer deux fonctions.\n- Déterminer la composée $g \\circ f$ de deux fonctions et étudier sa monotonie.\n- Étudier la périodicité et représenter les fonctions $x \\mapsto \\sqrt{x + a}$ et $x \\mapsto ax^3$.",
    programContents:
      "- Fonctions majorées, minorées, bornées et extrema.\n- Composée de deux fonctions et sens de variation.\n- Fonctions périodiques et comparaison graphique.\n- Fonctions de référence : $\\sqrt{x + a}$ et $ax^3$.",
    pedagogicalGuidelines:
      "La fonction partie entière $E(x)$ est réservée à 1BAC SM ; limites et dérivées sont vues au second semestre.",
    prerequisites: "- Généralités sur les fonctions (TC).",
    extensions: "- Suites, limites, dérivation et représentation graphique (1BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider comparaison, extrema et fonctions bornées, puis introduire la périodicité et les axes de symétrie.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonctions majorées, minorées, bornées :")}\n${red("2) Comparaison de fonctions et périodicité :")}`,
          evalEnseignant: "- Proposer des encadrements de fonctions rationnelles et comparaisons.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{2x^2 + 1}{x^2 + 1}$. Montrer que $\\forall x \\in \\mathbb{R},\\; 1 \\le f(x) < 2$.`,
          `${red("Application :")} Comparer graphiquement et algébriquement $f(x) = x^2$ et $g(x) = x$ sur $\\mathbb{R}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Bornitude et extrema :")}`,
          "$f$ est majorée par $M$ si $f(x) \\le M$, minorée par $m$ si $f(x) \\ge m$, et bornée si $m \\le f(x) \\le M$.",
          `${red("2) Périodicité et symétries :")}`,
          "• $f$ est $T$-périodique si $f(x+T) = f(x)$. • Axe de symétrie $x = a$ : $f(2a-x) = f(x)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Étudier la monotonie de $g \\circ f$ et représenter $x \\mapsto \\sqrt{x+a}$ et $x \\mapsto ax^3$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Composée de deux fonctions :")}\n${red("4) Représentation de $\\sqrt{x+a}$ et $ax^3$ :")}`,
          evalEnseignant: "- Proposer des variations de fonctions composées et tracés de courbes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer les courbes de $f(x) = \\sqrt{x + 2}$ et $g(x) = \\frac{1}{2}x^3$ dans un repère.` +
            ggbBlock({
              type: "plot",
              caption: "Courbes de f(x) = sqrt(x + 2) et g(x) = 0.5 x^3",
              xMin: -3,
              xMax: 4,
              yMin: -4,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "sqrt(x + 2)", label: "sqrt(x+2)", color: "#16a34a", domain: [-2, 4] },
                { expr: "0.5 * x^3", label: "0.5 x^3", color: "#2563eb" },
              ],
            }),
          `${red("Application :")} Décomposer $h(x) = \\sqrt{3 - 2x}$ et déterminer son sens de variation sur $]-\\infty; \\frac{3}{2}]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Monotonie de $g \\circ f$ :")}`,
          "Si $f$ et $g$ ont le même sens de variation, $g \\circ f$ est croissante ; si elles ont des sens contraires, $g \\circ f$ est décroissante.",
          `${red("4) Fonctions usuelles :")}`,
          "• $x \\mapsto ax^3$ est impaire et de même monotonie que le signe de $a$. • $x \\mapsto \\sqrt{x+a}$ est croissante sur $[-a; +\\infty[$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices sur les composées, extremums et résolutions graphiques."),
    ],
  },

  // 1EXP-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les termes d'une suite explicite ou récurrente et démontrer par récurrence qu'elle est majorée, minorée ou bornée.\n- Étudier la monotonie d'une suite.\n- Maîtriser les suites arithmétiques et géométriques (terme général, somme) et utiliser une suite auxiliaire.",
    programContents:
      "- Suites explicites et récurrentes.\n- Suites majorées, minorées, bornées et monotonie.\n- Suites arithmétiques et suites géométriques.",
    pedagogicalGuidelines:
      "Ne pas introduire la notion de limite d'une suite (vue uniquement en 2BAC).",
    prerequisites: "- Notions de logique (récurrence), fonctions (1BAC Sc. Exp).",
    extensions: "- Limites de suites (2BAC PC/SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Montrer comment borner une suite et étudier $u_{n+1} - u_n$ par récurrence.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Suites bornées et monotonie :")}`,
          evalEnseignant: "- Proposer des études d'encadrement et de sens de variation de suites récurrentes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 3$ et $u_{n+1} = \\frac{1}{3}u_n + 2$. Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n \\ge 3$ (avec $u_0=1$ : montrer $u_n \\le 3$ et croissante).`,
          `${red("Application :")} Soit $v_0 = 2$ et $v_{n+1} = \\frac{4v_n - 1}{v_n + 2}$. Montrer que $v_n > 1$ pour tout $n$ et étudier la monotonie de $(v_n)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Suites bornées et monotonie :")}`,
          "• Majorée ($u_n \\le M$), minorée ($u_n \\ge m$), bornée ($m \\le u_n \\le M$).\n" +
            "• Croissante si $u_{n+1} - u_n \\ge 0$ ; décroissante si $u_{n+1} - u_n \\le 0$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Traiter les formules du terme général et des sommes pour les suites arithmétiques et géométriques, plus la méthode de la suite auxiliaire.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Suites arithmétiques et géométriques :")}`,
          evalEnseignant: "- Proposer des exercices avec suite auxiliaire géométrique $v_n = u_n - \\ell$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour $u_0 = 1$ et $u_{n+1} = \\frac{1}{3}u_n + 2$, on pose $v_n = u_n - 3$. Montrer que $(v_n)$ est géométrique, puis exprimer $u_n$ et $\\sum_{k=0}^n u_k$.`,
          `${red("Application :")} Soit $(w_n)$ arithmétique telle que $w_2 = 7$ et $w_5 = 19$. Déterminer la raison $r$, $w_n$ et $S = w_0 + \\dots + w_{20}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Suites arithmétiques et géométriques :")}`,
          "• **Arithmétique ($u_{n+1} = u_n + r$) :** $u_n = u_p + (n-p)r$ ; $\\sum_{k=p}^n u_k = (n-p+1)\\frac{u_p+u_n}{2}$.\n" +
            "• **Géométrique ($v_{n+1} = q v_n$) :** $v_n = v_p q^{n-p}$ ; $\\sum_{k=p}^n v_k = v_p \\frac{1 - q^{n-p+1}}{1 - q}$ ($q\\neq 1$).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices types d'examen avec suites homographiques et sommes."),
    ],
  },

  // 1EXP-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le barycentre dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer le barycentre de 2 ou 3 points pondérés ($\\alpha+\\beta \\neq 0$, $\\alpha+\\beta+\\gamma \\neq 0$).\n- Utiliser la propriété de réduction, l'associativité et les coordonnées du barycentre pour démontrer l'alignement, le concours ou identifier un ensemble de points simple.",
    programContents:
      "- Barycentre de 2 et 3 points pondérés ; isobarycentre.\n- Propriété caractéristique, homogénéité et associativité.\n- Coordonnées analytiques et applications géométriques.",
    pedagogicalGuidelines: "Se limiter aux configurations planes à 2 ou 3 points et lieux géométriques simples.",
    prerequisites: "- Calcul vectoriel dans le plan (TC).",
    extensions: "- Produit scalaire analytique (1BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir le barycentre de 2 puis 3 points, établir $\\overrightarrow{AG}$ et la réduction de somme.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Barycentre de 2 et 3 points pondérés :")}\n${red("2) Réduction vectorielle et homogénéité :")}`,
          evalEnseignant: "- Proposer des constructions de barycentres et réductions.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Placer $G = \\text{Bar}\\{(A; 3), (B; 1)\\}$ puis exprimer $3\\overrightarrow{MA} + \\overrightarrow{MB}$ en fonction de $\\overrightarrow{MG}$.`,
          `${red("Application :")} Construire $G = \\text{Bar}\\{(A; 1), (B; 2), (C; 1)\\}$ en utilisant le milieu $I$ de $[AC]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition :")}`,
          "$G = \\text{Bar}\\{(A;\\alpha), (B;\\beta), (C;\\gamma)\\}$ ($\\alpha+\\beta+\\gamma \\neq 0$) $\\iff \\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} + \\gamma\\overrightarrow{GC} = \\vec{0}$.",
          `${red("2) Réduction :")}`,
          "Pour tout $M$, $\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}+\\gamma\\overrightarrow{MC} = (\\alpha+\\beta+\\gamma)\\overrightarrow{MG}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Appliquer l'associativité, les coordonnées analytiques et déterminer les cercles/médiatrices comme lieux.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Associativité, coordonnées et lieux géométriques :")}`,
          evalEnseignant: "- Proposer concours de droites et lieux géométriques simples.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer l'ensemble des points $M$ du plan vérifiant $\\|2\\overrightarrow{MA} + \\overrightarrow{MB}\\| = 6$ lorsque $AB = 4$.`,
          `${red("Application :")} Soient $A(1; -2), B(3; 4), C(-1; 2)$. Calculer les coordonnées de $G = \\text{Bar}\\{(A; 1), (B; 2), (C; 1)\\}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Associativité et coordonnées :")}`,
          "• Associativité : on peut regrouper deux points (si somme des poids $\\neq 0$) en leur barycentre partiel.\n" +
            "• Coordonnées : $x_G = \\frac{\\alpha x_A + \\beta x_B + \\gamma x_C}{\\alpha+\\beta+\\gamma}$ et $y_G = \\frac{\\alpha y_A + \\beta y_B + \\gamma y_C}{\\alpha+\\beta+\\gamma}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de concours, alignement et lieux géométriques."),
    ],
  },

  // 1EXP-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le produit scalaire dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique, le cosinus et le sinus de l'angle orienté de deux vecteurs.\n- Utiliser le vecteur normal $\\vec{n}(a;b)$ et calculer la distance d'un point à une droite.\n- Déterminer l'équation d'un cercle, l'équation de la tangente et étudier l'intersection droite-cercle.",
    programContents:
      "- Expression analytique du produit scalaire et orthogonalité.\n- Vecteur normal à une droite et distance point-droite.\n- Étude analytique du cercle, tangente et positions relatives droite-cercle.",
    pedagogicalGuidelines: "Mettre l'accent sur les applications analytiques (équations de droites perpendiculaires, cercles, tangentes). Les coniques sont hors programme.",
    prerequisites: "- Produit scalaire (TC), droite dans le plan (TC).",
    extensions: "- Calcul trigonométrique (1BAC Sc. Exp), produit scalaire dans l'espace (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir $\\vec{u}\\cdot\\vec{v} = xx'+yy'$, vecteur normal et distance d'un point à une droite.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Produit scalaire analytique :")}\n${red("2) Vecteur normal et distance point-droite :")}`,
          evalEnseignant: "- Proposer des équations de hauteurs, médiatrices et distances.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $A(2; 3)$ et $(D) : 3x - 4y + 1 = 0$. Calculer $d(A, (D))$ et l'équation de la perpendiculaire à $(D)$ passant par $A$.`,
          `${red("Application :")} Calculer $\\cos(\\widehat{BAC})$ pour $A(1;1), B(4;2), C(2;4)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Expression analytique :")}`,
          "$\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2+y^2}$ ; $\\cos(\\widehat{\\vec{u},\\vec{v}}) = \\frac{xx'+yy'}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$.",
          `${red("2) Vecteur normal et distance :")}`,
          "$\vec{n}(a; b)$ est normal à $(D): ax+by+c=0$, et $d(A, (D)) = \\frac{|ax_A+by_A+c|}{\\sqrt{a^2+b^2}}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Étudier l'équation du cercle $(x-a)^2+(y-b)^2=R^2$, le diamètre $[AB]$, la tangente et l'intersection droite-cercle.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Étude analytique du cercle et tangente :")}`,
          evalEnseignant: "- Proposer reconnaissances de cercles, tangentes et intersections.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer le centre et le rayon du cercle $x^2 + y^2 - 6x + 2y + 6 = 0$, puis vérifier si la droite $3x + 4y + 5 = 0$ lui est tangente.`,
          `${red("Application :")} Écrire l'équation du cercle de diamètre $[AB]$ avec $A(1;3)$ et $B(5;-1)$, puis la tangente en $A$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Cercle et positions relatives :")}`,
          "• $(x-a)^2+(y-b)^2=R^2$ (centre $\\Omega(a;b)$, rayon $R$). • Diamètre $[AB]$ : $(x-x_A)(x-x_B)+(y-y_A)(y-y_B)=0$.\n" +
            "• $(D)$ coupe le cercle $\\iff d(\\Omega, (D)) \\le R$ (tangente si égalité).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de synthèse analytique sur triangles et cercles."),
    ],
  },

  // 1EXP-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul trigonométrique",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer les formules d'addition ($\\cos(a\\pm b), \\sin(a\\pm b), \\tan(a\\pm b)$) et de duplication ($\\cos 2a, \\sin 2a$).\n- Transformer $a\\cos x + b\\sin x$ en $r\\cos(x-\\varphi)$ et résoudre les équations et inéquations trigonométriques associées.",
    programContents:
      "- Formules d'addition et de duplication.\n- Transformation de $a\\cos x + b\\sin x$.\n- Équations et inéquations trigonométriques.",
    pedagogicalGuidelines: "Privilégier l'application pratique des formules et le repérage sur le cercle trigonométrique. Les formules d'Euler complexes relèvent de la 2BAC.",
    prerequisites: "- Trigonométrie (TC).",
    extensions: "- Limites et dérivées trigonométriques (1BAC Sc. Exp S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir $\\cos(a\\pm b), \\sin(a\\pm b)$ puis les formules de duplication et linéarisation.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Formules d'addition et de duplication :")}`,
          evalEnseignant: "- Proposer des calculs exacts ($\\frac{\\pi}{12}, \\frac{\\pi}{8}$) et simplifications.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $\\cos\\left(\\frac{\\pi}{3} - \\frac{\\pi}{4}\\right)$ à l'aide de la formule d'addition, puis calculer $\\cos^2\\frac{\\pi}{8}$ via $\\cos 2a = 2\\cos^2 a - 1$.`,
          `${red("Application :")} Simplifier $\\frac{\\sin 2x}{1 + \\cos 2x}$ et démontrer $\\cos(a+b)\\cos(a-b) = \\cos^2 a - \\sin^2 b$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Formules d'addition et de duplication :")}`,
          "• $\\cos(a\\mp b) = \\cos a\\cos b \\pm \\sin a\\sin b$ ; $\\sin(a\\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b$.\n" +
            "• $\\sin 2a = 2\\sin a\\cos a$ ; $\\cos 2a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Transformer $a\\cos x + b\\sin x$ et résoudre équations et inéquations trigonométriques sur $]-\\pi; \\pi]$ ou $[0; 2\\pi]$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Transformation $a\\cos x + b\\sin x$ et équations :")}`,
          evalEnseignant: "- Proposer des résolutions d'équations et d'inéquations trigonométriques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Écrire $\\sqrt{3}\\cos x - \\sin x$ sous la forme $r\\cos(x + \\varphi)$ puis résoudre $\\sqrt{3}\\cos x - \\sin x = 1$ dans $[0; 2\\pi]$.`,
          `${red("Application :")} Résoudre sur $]-\\pi; \\pi]$ : $\\cos x + \\sin x \\ge 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Transformation et équations :")}`,
          "Avec $r = \\sqrt{a^2+b^2}$, $a\\cos x + b\\sin x = r\\cos(x - \\varphi)$ où $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices d'équations et d'inéquations trigonométriques variées."),
    ],
  },

  // 1EXP-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La rotation dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire l'image d'un point, d'un segment, d'une droite ou d'un cercle par une rotation $r(\\Omega, \\theta)$.\n- Exploiter les propriétés de conservation (distances, angles orientés, milieux, alignement) pour résoudre des problèmes géométriques.",
    programContents:
      "- Définition de la rotation $r(\\Omega, \\theta)$.\n- Propriétés de conservation (distances, angles, milieux).\n- Images de droites, segments et cercles.",
    pedagogicalGuidelines: "Aucune notation complexe ne doit être utilisée (réservée à la 2BAC).",
    prerequisites: "- Transformations du plan (TC), trigonométrie.",
    extensions: "- Nombres complexes (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire la rotation $r(\\Omega, \\theta)$ et caractériser la conservation des longueurs et de l'angle $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta \\,[2\\pi]$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition et propriété caractéristique :")}`,
          evalEnseignant: "- Proposer des constructions d'images et preuves d'égalité de longueurs/angles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $OAB$ un triangle rectangle isocèle direct en $O$. Déterminer l'image de $[OA]$ par $r(O, \\frac{\\pi}{2})$.`,
          `${red("Application :")} Construire l'image d'un triangle $ABC$ par $r(A, \\frac{\\pi}{3})$ et déterminer $(\\overrightarrow{BC}; \\overrightarrow{B'C'})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et caractérisation :")}`,
          "$M' = r(\\Omega, \\theta)(M) \\iff \\Omega M' = \\Omega M \\text{ et } (\\overrightarrow{\\Omega M}; \\overrightarrow{\\Omega M'}) \\equiv \\theta \\,[2\\pi]$.\n" +
            "Propriété caractéristique : $M'N' = MN$ et $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta \\,[2\\pi]$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Déterminer les images de droites et cercles et résoudre un problème géométrique classique par rotation.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Conservation et images des figures :")}`,
          evalEnseignant: "- Proposer des démonstrations avec carrés/triangles équilatéraux.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Deux triangles équilatéraux directs $OAB$ et $OCD$ ont un sommet commun $O$. Montrer par la rotation $r(O, \\frac{\\pi}{3})$ que $AC = BD$ et calculer $(\\overrightarrow{AC}; \\overrightarrow{BD})$.`,
          `${red("Application :")} Déterminer l'image du cercle $\\mathcal{C}(I, 2)$ par $r(O, -\\frac{\\pi}{2})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Images de figures :")}`,
          "La rotation conserve distances, milieux, alignement, orthogonalité et aires. L'image d'un cercle $\\mathcal{C}(O,R)$ est $\\mathcal{C}'(r(O), R)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de géométrie mobilisant la rotation de centre donné."),
    ],
  },

  // 1EXP-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites d'une fonction",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites finies et infinies de fonctions polynômes, rationnelles, irrationnelles et trigonométriques en un point $x_0$ (à droite/à gauche) et en $\\pm\\infty$.\n- Lever les formes indéterminées usuelles (factorisation, expression conjuguée) et utiliser les théorèmes de comparaison et d'encadrement.",
    programContents:
      "- Limites usuelles en $0$, en $x_0$ et en $\\pm\\infty$.\n- Opérations sur les limites et formes indéterminées.\n- Limites trigonométriques ($\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$, $\\frac{\\tan x}{x}$, $\\frac{1-\\cos x}{x^2}$).\n- Théorèmes de comparaison et d'encadrement.",
    pedagogicalGuidelines:
      "Ne pas exiger la définition formelle avec $(\\varepsilon, \\alpha)$ en Sciences Expérimentales. Les fonctions $\\ln$, $\\exp$ et la règle de L'Hôpital sont hors programme.",
    prerequisites: "- Généralités sur les fonctions (1BAC Sc. Exp).",
    extensions: "- Dérivation et représentation graphique (1BAC Sc. Exp S2), continuité (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter les limites usuelles, les opérations et les techniques pour lever les indéterminations algébriques.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limites usuelles et opérations :")}\n${red("2) Levée des formes indéterminées :")}`,
          evalEnseignant: "- Proposer des limites de polynômes, rationnelles et irrationnelles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $\\lim_{x\\to 2}\\frac{x^2-4}{x-2}$ puis $\\lim_{x\\to +\\infty}(\\sqrt{x^2+2x}-x)$.`,
          `${red("Application :")} Calculer $\\lim_{x\\to -\\infty}\\frac{3x^2-x}{x^2+5}$, $\\lim_{x\\to 1^+}\\frac{x+2}{x-1}$ et $\\lim_{x\\to 3}\\frac{\\sqrt{x+1}-2}{x-3}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limites de référence :")}`,
          "En $\\pm\\infty$, un polynôme se comporte comme son terme de plus haut degré, une fraction rationnelle comme le quotient des termes dominants.",
          `${red("2) Formes indéterminées :")}`,
          "Pour $\\frac{0}{0}$ et $+\\infty - \\infty$ avec radicaux, on factorise par $(x-x_0)$ ou le terme dominant, ou on multiplie par l'expression conjuguée.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire les limites trigonométriques remarquables et les théorèmes de comparaison/encadrement.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Limites trigonométriques et théorèmes d'ordre :")}`,
          evalEnseignant: "- Proposer des limites avec $\\sin, \\cos, \\tan$ et encadrements.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $\\lim_{x\\to 0}\\frac{\\sin(3x)}{2x}$ et $\\lim_{x\\to +\\infty}\\frac{x + \\cos x}{x + 1}$.`,
          `${red("Application :")} Calculer $\\lim_{x\\to 0}\\frac{1-\\cos(2x)}{x^2}$ et $\\lim_{x\\to +\\infty}(2x + \\sin x)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Limites trigonométriques et encadrement :")}`,
          "• $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$ ; $\\lim_{x\\to 0}\\frac{\\tan x}{x} = 1$ ; $\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2} = \\frac{1}{2}$.\n" +
            "• Théorème des gendarmes et théorèmes de comparaison par majoration/minoration.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer une batterie de limites variées (rationnelles, radicaux en $\\pm\\infty$, trigonométriques)."),
    ],
  },

  // 1EXP-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé $f'(a)$ (à droite/gauche) et écrire l'équation de la tangente ou des demi-tangentes.\n- Calculer la fonction dérivée des fonctions usuelles et composées ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$, $f(ax+b)$).\n- Relier le signe de $f'$ aux variations et extrema de $f$.",
    programContents:
      "- Nombre dérivé et tangente à une courbe.\n- Dérivabilité à droite/à gauche.\n- Dérivées usuelles et opérations.\n- Signe de $f'$ et sens de variation.",
    pedagogicalGuidelines: "Approche géométrique via le taux de variation. Les théorèmes de Rolle, TAF et dérivée de $f^{-1}$ relèvent de la 2BAC.",
    prerequisites: "- Limites d'une fonction (1BAC Sc. Exp S2).",
    extensions: "- Représentation graphique (1BAC Sc. Exp S2) et primitives (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir le nombre dérivé $f'(a)$, l'équation de la tangente et la dérivabilité à droite/gauche.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Nombre dérivé et tangente :")}\n${red("2) Dérivabilité à droite et à gauche :")}`,
          evalEnseignant: "- Proposer des calculs de $f'(a)$ par la limite et équations de tangentes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $f'(2)$ pour $f(x) = x^2 - 3x$ par la limite du taux d'accroissement et en déduire la tangente au point d'abscisse $2$.`,
          `${red("Application :")} Étudier la dérivabilité de $g(x) = \\sqrt{x - 1}$ à droite en $1$ et de $h(x) = |x - 3|$ en $3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Nombre dérivé et tangente :")}`,
          "$f'(a) = \\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$. Équation de la tangente en $a$ : $y = f'(a)(x - a) + f(a)$.",
          `${red("2) Dérivabilité à droite / gauche :")}`,
          "Si $f'_d(a) \\neq f'_g(a)$, $(C_f)$ admet un point anguleux ; si la limite vaut $\\pm\\infty$, demi-tangente verticale.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter le formulaire des dérivées usuelles et les opérations, puis appliquer à la monotonie.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Fonctions dérivées et variations :")}`,
          evalEnseignant: "- Proposer des calculs de dérivées et tableaux de variations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $f'(x)$ pour $f(x) = \\frac{2x + 1}{x^2 + 1}$ et étudier son signe sur $\\mathbb{R}$.`,
          `${red("Application :")} Dériver $g(x) = \\sqrt{3x + 1}$ et $h(x) = \\sin(2x - \\frac{\\pi}{3})$, puis dresser les variations de $p(x) = x^3 - 3x + 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Dérivées et monotonie :")}`,
          "• $(uv)' = u'v + uv'$ ; $\\left(\\frac{u}{v}\\right)' = \\frac{u'v-uv'}{v^2}$ ; $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ ; $(f(ax+b))' = a f'(ax+b)$.\n" +
            "• $f' \\ge 0 \\implies f$ croissante ; $f' \\le 0 \\implies f$ décroissante.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices d'optimisation et de recherche de tangentes."),
    ],
  },

  // 1EXP-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Représentation graphique",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer toutes les branches infinies d'une courbe (asymptotes verticales, horizontales, obliques et branches paraboliques).\n- Étudier la concavité, la convexité et les points d'inflexion à l'aide de $f''$.\n- Conduire une étude complète et tracer avec soin la courbe représentative.",
    programContents:
      "- Asymptotes et branches paraboliques.\n- Concavité, convexité et points d'inflexion.\n- Plan d'étude complet et tracé de fonctions polynômes (deg 3), rationnelles et irrationnelles.",
    pedagogicalGuidelines: "S'entraîner sur des fonctions polynômes de degré 3, rationnelles et irrationnelles. Les fonctions $\\ln$ et $\\exp$ relèvent de la 2BAC.",
    prerequisites: "- Limites et dérivation (1BAC Sc. Exp S2).",
    extensions: "- Étude de fonctions en 2BAC PC/SVT.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Organiser l'étude des branches infinies et montrer comment $f''$ caractérise concavité et point d'inflexion.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Asymptotes et branches paraboliques :")}\n${red("2) Concavité et points d'inflexion :")}`,
          evalEnseignant: "- Proposer des recherches d'asymptotes obliques et points d'inflexion.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour $f(x) = x - 1 + \\frac{4}{x - 2}$, montrer que $y = x - 1$ est asymptote oblique et étudier la position relative de $(C_f)$.`,
          `${red("Application :")} Déterminer le point d'inflexion et la concavité de $g(x) = x^3 - 6x^2 + 9x + 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Branches infinies :")}`,
          "Si $\\lim_{x\\to\\infty} f(x) = \\infty$, on calcule $\\lim \\frac{f(x)}{x}$ ($0 \\implies$ dir. $(Ox)$ ; $\\infty \\implies$ dir. $(Oy)$ ; $a \\neq 0 \\implies$ étudier $\\lim[f(x)-ax]$ : si $b \\in \\mathbb{R}$, asymptote $y = ax+b$, sinon branche parabolique de direction $y = ax$).",
          `${red("2) Concavité :")}`,
          "$f'' \\ge 0 \\implies$ convexe ; $f'' \\le 0 \\implies$ concave. Changement de signe de $f''$ en $x_0 \\implies$ point d'inflexion.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Réaliser l'étude complète et le tracé précis d'une fonction rationnelle et d'une fonction irrationnelle.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Étude complète et construction graphique :")}`,
          evalEnseignant: "- Faire tracer deux courbes complètes avec asymptotes et tangentes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier et tracer $f(x) = \\frac{x^2 - 3x + 3}{x - 1}$ (asymptotes $x = 1$ et $y = x - 2$, extrema en $0$ et $2$).` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = (x^2 - 3x + 3)/(x - 1) et ses asymptotes",
              xMin: -4,
              xMax: 6,
              yMin: -6,
              yMax: 7,
              grid: true,
              functions: [
                { expr: "(x^2 - 3*x + 3)/(x - 1)", label: "Cf", color: "#2563eb", domain: [-4, 0.85] },
                { expr: "(x^2 - 3*x + 3)/(x - 1)", color: "#2563eb", domain: [1.15, 6] },
              ],
              asymptotes: [
                { axis: "x", value: 1, label: "x=1", color: "#dc2626" },
                { expr: "x - 2", label: "y=x-2", color: "#16a34a" },
              ],
            }),
          `${red("Application :")} Tracer la courbe de $g(x) = x - \\sqrt{x}$ sur $[0; +\\infty[$ (demi-tangente verticale en $0$).`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Plan d'étude :")}`,
          "1) Domaine et symétries ; 2) Limites et branches infinies ; 3) Dérivabilité, variations et extrema ; 4) Concavité/inflexions et points remarquables ; 5) Tracé soigné.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer deux études complètes de type devoir surveillé avec discussion graphique."),
    ],
  },

  // 1EXP-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs de l'espace",
    duration: "4h",
    textbook: TEXTBOOK,
    capacities:
      "- Étendre les opérations vectorielles à l'espace.\n- Reconnaître et démontrer la colinéarité et la coplanarité de vecteurs et de quatre points dans l'espace.",
    programContents:
      "- Calcul vectoriel dans l'espace et colinéarité.\n- Coplanarité de trois vecteurs ($\\vec{w} = x\\vec{u} + y\\vec{v}$) et de quatre points.",
    pedagogicalGuidelines: "Rester concis et géométrique. Le produit vectoriel relève de la 2BAC PC/SVT.",
    prerequisites: "- Géométrie dans l'espace (TC).",
    extensions: "- Géométrie analytique de l'espace (1BAC Sc. Exp S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Transposer Chasles et colinéarité à l'espace et caractériser la coplanarité.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Colinéarité et coplanarité dans l'espace :")}`,
          evalEnseignant: "- Proposer des exercices d'alignement et de coplanarité dans un tétraèdre.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un tétraèdre $ABCD$, $I, J, K$ sont milieux de $[AB], [AC], [AD]$. Montrer que $(IJK) // (BCD)$ vectoriellement.`,
          `${red("Application :")} Soit $ABCDEFGH$ un cube. Exprimer $\\overrightarrow{AG}$ dans la base $(\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$ et tester la coplanarité de $\\overrightarrow{AC}, \\overrightarrow{AH}, \\overrightarrow{CH}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Vecteurs colinéaires et coplanaires :")}`,
          "• $A, B, C$ alignés $\\iff \\overrightarrow{AC} = k\\overrightarrow{AB}$.\n" +
            "• Si $\\vec{u}, \\vec{v}$ sont non colinéaires, $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** ssi $\\exists x, y \\in \\mathbb{R},\\; \\vec{w} = x\\vec{u} + y\\vec{v}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de décomposition vectorielle et de coplanarité dans des solides usuels."),
    ],
  },

  // 1EXP-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie analytique de l'espace",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les coordonnées d'un point ou d'un vecteur dans un repère de l'espace.\n- Écrire une représentation paramétrique d'une droite et d'un plan, et déterminer l'équation cartésienne d'un plan.\n- Étudier analytiquement le parallélisme et l'intersection de droites et plans.",
    programContents:
      "- Repère de l'espace et coordonnées.\n- Représentations paramétriques d'une droite et d'un plan.\n- Équation cartésienne d'un plan $ax + by + cz + d = 0$ et positions relatives.",
    pedagogicalGuidelines: "Le produit scalaire dans l'espace, la sphère et le produit vectoriel relèvent de la 2BAC PC/SVT.",
    prerequisites: "- Vecteurs de l'espace (1BAC Sc. Exp S2).",
    extensions: "- Géométrie analytique dans l'espace : produit scalaire, sphère, produit vectoriel (2BAC PC/SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir la représentation paramétrique d'une droite et d'un plan et passer à l'équation cartésienne $ax+by+cz+d=0$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Droite et plan dans l'espace (paramétrique et cartésienne) :")}`,
          evalEnseignant: "- Proposer des équations paramétriques de droites et cartésiennes de plans.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer une représentation paramétrique du plan passant par $A(1;0;2)$ et dirigé par $\\vec{u}(1;1;0)$ et $\\vec{v}(0;1;1)$, puis éliminer les paramètres $t, s$ pour trouver son équation cartésienne.`,
          `${red("Application :")} Déterminer une équation cartésienne du plan $(ABC)$ avec $A(1;0;0), B(0;2;0), C(0;0;3)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Droite et plan dans un repère de l'espace :")}`,
          "• **Droite $\\mathcal{D}(A; \\vec{u})$ :** $x = x_A + \\alpha t,\\; y = y_A + \\beta t,\\; z = z_A + \\gamma t$ ($t\\in\\mathbb{R}$).\n" +
            "• **Plan $\\mathcal{P}$ :** équation cartésienne $ax + by + cz + d = 0$ (avec $(a;b;c) \\neq (0;0;0)$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Étudier l'intersection d'une droite et d'un plan et de deux plans sécants.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Positions relatives droite-plan et plan-plan :")}`,
          evalEnseignant: "- Proposer des calculs d'intersection droite-plan et droite d'intersection de deux plans.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Trouver le point d'intersection de $(D) : x=1+t,\\; y=2-t,\\; z=3t$ et du plan $(P) : x + 2y + z - 7 = 0$.`,
          `${red("Application :")} Déterminer la droite d'intersection des plans $x + y - z = 1$ et $2x - y + z = 2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Positions relatives :")}`,
          "On résout le système formé par le paramétrage de $(D)$ et l'équation cartésienne de $(P)$, ou les équations des deux plans.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices analytiques dans des repères attachés à un cube ou un pavé."),
    ],
  },
];
