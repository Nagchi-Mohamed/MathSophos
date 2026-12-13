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

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2B: FicheSeedRecord[] = [
  // 1SM-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Arithmétique dans Z",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la divisibilité dans $\\mathbb{Z}$ et le théorème de la division euclidienne ($a = bq + r$, $0 \\le r < |b|$).\n- Utiliser l'algorithme d'Euclide pour déterminer le PGCD et le PPCM dans $\\mathbb{Z}$.\n- Utiliser la congruence modulo $n$ ($a \\equiv b \\,[n]$), ses propriétés de compatibilité ($+, -, \\times$, puissance) et la structure de $\\mathbb{Z}/n\\mathbb{Z}$ pour résoudre des équations de congruence simples.",
    programContents:
      "- Divisibilité dans $\\mathbb{Z}$ et division euclidienne.\n- Nombres premiers dans $\\mathbb{Z}$, PGCD, PPCM, algorithme d'Euclide.\n- Relation de congruence modulo $n$ et compatibilité opératoire.\n- Classes d'équivalence et ensemble $\\mathbb{Z}/n\\mathbb{Z}$ (addition et multiplication).",
    pedagogicalGuidelines:
      "Les théorèmes de Bézout et de Gauss complets, le petit théorème de Fermat et la structure de corps de $\\mathbb{Z}/p\\mathbb{Z}$ sont approfondis en 2ème Baccalauréat SM.",
    prerequisites:
      "- Arithmétique dans $\\mathbb{N}$ (TC), notions de logique (1BAC SM).",
    extensions:
      "- Arithmétique avancée (Bézout, Gauss, Fermat, diophantiennes en 2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Étendre la divisibilité et la division euclidienne aux entiers relatifs, puis démontrer l'invariance $\\text{PGCD}(a;b) = \\text{PGCD}(b;r)$ à la base de l'algorithme d'Euclide.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Divisibilité et division euclidienne dans $\\mathbb{Z}$ :")}\n${red("2) PGCD, PPCM et algorithme d'Euclide :")}`,
          evalEnseignant:
            "- Proposer des divisions euclidiennes avec $a < 0$, des calculs de PGCD par Euclide et des exercices de combinaisons linéaires $d \\mid (ua + vb)$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Effectuer la division euclidienne de $-47$ par $6$ puis de $a = 1234$ par $b = 56$.\n` +
            "Montrer que tout diviseur commun à $a$ et $b$ divise le reste $r$ de $a$ par $b$, et réciproquement.",
          `${red("Application :")} 1) Déterminer par l'algorithme d'Euclide $d = \\text{PGCD}(1078; 322)$.\n` +
            "2) Déterminer les entiers $n \\in \\mathbb{Z}$ tels que $(n + 2) \\mid (n^2 + 7)$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Divisibilité et division euclidienne dans $\\mathbb{Z}$ :")}`,
          "• $a \\mid b \\iff \\exists k \\in \\mathbb{Z},\\; b = ka$. Si $d\\mid a$ et $d\\mid b$, alors $\\forall u, v \\in \\mathbb{Z},\\; d \\mid (ua + vb)$.\n" +
            "• **Division euclidienne :** Pour $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$, il existe un unique couple $(q; r) \\in \\mathbb{Z} \\times \\mathbb{N}$ tel que $a = bq + r$ avec $0 \\le r < |b|$.",
          `${red("2) PGCD, PPCM et algorithme d'Euclide :")}`,
          "$a \\wedge b = \\text{PGCD}(|a|; |b|)$ est le dernier reste non nul de l'algorithme d'Euclide (divisions successives). De plus, $(a \\wedge b) \\cdot (a \\vee b) = |ab|$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la congruence modulo $n$ ($n \\mid (a - b)$), démontrer sa compatibilité avec $+, \\times$ et l'exposant, puis présenter les classes $\\bar{x}$ dans $\\mathbb{Z}/n\\mathbb{Z}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Congruence modulo $n$ :")}\n${red("4) Ensemble $\\mathbb{Z}/n\\mathbb{Z}$ et résolution de congruences :")}`,
          evalEnseignant:
            "- Proposer des recherches de restes de grandes puissances ($7^{2026} \\,[5]$), critères de divisibilité et équations dans $\\mathbb{Z}/n\\mathbb{Z}$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Quel est le reste de $3^1, 3^2, 3^3, 3^4$ modulo $5$ ? En déduire le reste de la division euclidienne de $3^{2026}$ par $5$.`,
          `${red("Application :")} 1) Montrer par congruence que $\\forall n \\in \\mathbb{N},\\; 7 \\mid (3^{2n+1} + 2^{n+2})$.\n` +
            "2) Résoudre dans $\\mathbb{Z}/6\\mathbb{Z}$ l'équation $\\bar{5}x = \\bar{2}$ et dresser la table de $\\times$ dans $\\mathbb{Z}/4\\mathbb{Z}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Congruence modulo $n$ ($n \\in \\mathbb{N}^*$) :")}`,
          "$a \\equiv b \\,[n] \\iff n \\mid (a - b) \\iff a$ et $b$ ont le **même reste** dans la division par $n$.\n" +
            "• **Compatibilité :** Si $a \\equiv b \\,[n]$ et $c \\equiv d \\,[n]$, alors $a + c \\equiv b + d \\,[n]$, $a \\times c \\equiv b \\times d \\,[n]$ et $\\forall k \\in \\mathbb{N},\\; a^k \\equiv b^k \\,[n]$.",
          `${red("4) Classes d'équivalence et $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          "La classe d'un entier $x$ modulo $n$ est $\\bar{x} = \\{x + kn / k \\in \\mathbb{Z}\\}$. On a $\\mathbb{Z}/n\\mathbb{Z} = \\{\\bar{0}, \\bar{1}, \\dots, \\overline{n-1}\\}$ muni de $\\bar{x} + \\bar{y} = \\overline{x+y}$ et $\\bar{x} \\cdot \\bar{y} = \\overline{xy}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices sur les restes de puissances, les systèmes de numération en base $b$ et les équations dans $\\mathbb{Z}/n\\mathbb{Z}$."
      ),
    ],
  },

  // 1SM-S2-14
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs de l'espace",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Étendre le calcul vectoriel (égalité, somme, Chasles, multiplication par un réel) et la colinéarité à l'espace.\n- Caractériser vectoriellement une droite et un plan dans l'espace.\n- Définir et démontrer la coplanarité de trois vecteurs ($\\vec{w} = x\\vec{u} + y\\vec{v}$) et de quatre points.",
    programContents:
      "- Vecteurs de l'espace et opérations.\n- Vecteurs colinéaires et caractérisation d'une droite dans l'espace.\n- Vecteurs coplanaires : définition, théorème du repérage dans un plan ($\\vec{w} = x\\vec{u} + y\\vec{v}$).\n- Caractérisation de la coplanarité de quatre points et parallélisme vectoriel.",
    pedagogicalGuidelines:
      "Utiliser le calcul vectoriel sans coordonnées pour démontrer alignement, coplanarité et parallélisme droite-plan dans des solides. Les espaces vectoriels abstraits relèvent du supérieur.",
    prerequisites:
      "- Géométrie dans l'espace (TC), calcul vectoriel dans le plan (TC).",
    extensions:
      "- Géométrie analytique de l'espace (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Transposer le calcul vectoriel du plan à l'espace et formaliser les caractéristiques d'une droite $\\mathcal{D}(A; \\vec{u})$ et d'un plan $\\mathcal{P}(A; \\vec{u}, \\vec{v})$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Vecteurs de l'espace et colinéarité :")}\n${red("2) Coplanarité de vecteurs et de points :")}`,
          evalEnseignant:
            "- Proposer des exercices d'alignement et de décomposition vectorielle dans un tétraèdre ou un cube.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un tétraèdre, $I$ le milieu de $[AB]$, $J$ le milieu de $[CD]$ et $G$ l'isobarycentre de $A, B, C, D$. Exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$.`,
          `${red("Application :")} Dans un parallélépipède $ABCDEFGH$, exprimer $\\overrightarrow{EC}$ en fonction de $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE}$. Les vecteurs $\\overrightarrow{AF}, \\overrightarrow{CH}, \\overrightarrow{EG}$ sont-ils coplanaires ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Vecteurs de l'espace et droite :")}`,
          "Les règles de calcul (Chasles, commutativité, multiplication par $k \\in \\mathbb{R}$) sont identiques à celles du plan. Un point $M$ appartient à la droite $\\mathcal{D}(A; \\vec{u})$ ($\\vec{u} \\neq \\vec{0}$) ssi $\\exists t \\in \\mathbb{R},\\; \\overrightarrow{AM} = t\\vec{u}$.",
          `${red("2) Vecteurs coplanaires :")}`,
          "• Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs **non colinéaires**. Les vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** ssi il existe un unique couple $(x; y) \\in \\mathbb{R}^2$ tel que :\n" +
            "$$\\vec{w} = x\\vec{u} + y\\vec{v}$$\n" +
            "• Quatre points $A, B, C, D$ sont coplanaires ssi $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ sont coplanaires.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Relier la coplanarité vectorielle au parallélisme droite-plan et plan-plan dans des configurations spatiales.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Parallélisme vectoriel dans l'espace :")}`,
          evalEnseignant:
            "- Proposer des démonstrations vectorielles de coplanarité et de parallélisme dans un tétraèdre ou prisme.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un tétraèdre, $I, J, K, L$ les milieux respectifs de $[AB], [BC], [CD], [DA]$. Montrer vectoriellement que $IJKL$ est un parallélogramme et que $I, J, K, L$ sont coplanaires.`,
          `${red("Application :")} Soit $ABCD$ un tétraèdre, $M, N, P$ définis par $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$, $\\overrightarrow{AN} = \\frac{1}{3}\\overrightarrow{AC}$ et $\\overrightarrow{AP} = \\frac{1}{2}\\overrightarrow{AD}$. Montrer que $(MN) // (BCD)$ et étudier la coplanarité avec $(BD)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Parallélisme vectoriel :")}`,
          "• La droite $\\mathcal{D}(A; \\vec{w})$ est parallèle au plan $\\mathcal{P}(B; \\vec{u}, \\vec{v})$ ssi les vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires**.\n" +
            "• Deux plans dirigés respectivement par $(\\vec{u}, \\vec{v})$ et $(\\vec{u}', \\vec{v}')$ sont parallèles ssi $\\vec{u}', \\vec{v}'$ s'expriment en fonction de $\\vec{u}$ et $\\vec{v}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de décomposition sur une base $(\\vec{i}, \\vec{j}, \\vec{k})$ de l'espace et de preuves de concours/alignement."
      ),
    ],
  },

  // 1SM-S2-15
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie analytique de l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les coordonnées d'un vecteur, d'un barycentre et le déterminant de trois vecteurs pour tester la coplanarité.\n- Déterminer une représentation paramétrique d'une droite et d'un plan.\n- Déterminer une équation cartésienne d'un plan $ax + by + cz + d = 0$.\n- Étudier analytiquement les positions relatives (droite-droite, droite-plan, plan-plan).",
    programContents:
      "- Repère de l'espace $(O; \\vec{i}, \\vec{j}, \\vec{k})$, coordonnées et déterminant $\\det(\\vec{u}, \\vec{v}, \\vec{w})$.\n- Représentation paramétrique et équations cartésiennes d'une droite.\n- Représentation paramétrique et équation cartésienne d'un plan.\n- Positions relatives et systèmes d'intersection.",
    pedagogicalGuidelines:
      "Inclure le calcul du déterminant $3\\times 3$ par développement suivant une ligne/colonne ou par la règle de Sarrus. Le produit scalaire et la sphère sont traités au chapitre suivant.",
    prerequisites:
      "- Vecteurs de l'espace (1BAC SM S2).",
    extensions:
      "- Produit scalaire dans l'espace et sphère, produit vectoriel (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le déterminant de trois vecteurs comme critère de coplanarité et l'utiliser pour obtenir $ax + by + cz + d = 0$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Repère et déterminant de trois vecteurs :")}\n${red("2) Représentation paramétrique et équation cartésienne d'un plan :")}`,
          evalEnseignant:
            "- Proposer des tests de coplanarité par déterminant et des recherches d'équations de plans.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(1; 0; 2)$, $B(2; 1; 0)$ et $C(0; 3; 1)$. Traduire la coplanarité de $\\overrightarrow{AM}, \\overrightarrow{AB}, \\overrightarrow{AC}$ par la nullité du déterminant $3\\times 3$ pour obtenir l'équation cartésienne du plan $(ABC)$.`,
          `${red("Application :")} 1) Les vecteurs $\\vec{u}(1; 2; -1)$, $\\vec{v}(2; 1; 3)$ et $\\vec{w}(4; 5; 1)$ sont-ils coplanaires ?\n` +
            "2) Déterminer une représentation paramétrique puis une équation cartésienne du plan passant par $A(1; -1; 2)$ et dirigé par $\\vec{u}(1; 0; 2)$ et $\\vec{v}(0; 1; -1)$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Déterminant et coplanarité :")}`,
          "Trois vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** ssi **$\\det(\\vec{u}, \\vec{v}, \\vec{w}) = 0$** (développé selon une colonne : $x\\Delta_1 - y\\Delta_2 + z\\Delta_3$).",
          `${red("2) Droite et plan dans l'espace :")}`,
          "• **Droite $\\mathcal{D}(A; \\vec{u}(\\alpha;\\beta;\\gamma))$ :** $\\begin{cases} x = x_A + \\alpha t \\\\ y = y_A + \\beta t \\\\ z = z_A + \\gamma t \\end{cases}$ ($t \\in \\mathbb{R}$).\n" +
            "• **Plan $\\mathcal{P}(A; \\vec{u}, \\vec{v})$ :** $\\begin{cases} x = x_A + \\alpha t + \\alpha' s \\\\ y = y_A + \\beta t + \\beta' s \\\\ z = z_A + \\gamma t + \\gamma' s \\end{cases}$ ($(t;s) \\in \\mathbb{R}^2$), et par élimination de $t, s$ (ou $\\det = 0$) : **$ax + by + cz + d = 0$** avec $(a;b;c) \\neq (0;0;0)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Systématiser l'étude analytique de l'intersection droite-plan, plan-plan (droite d'intersection) et droite-droite (sécantes, parallèles ou non coplanaires).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Positions relatives analytiques :")}`,
          evalEnseignant:
            "- Proposer des calculs d'intersection droite-plan et de représentation paramétrique de l'intersection de deux plans.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer l'intersection du plan $(P) : 2x - y + z - 5 = 0$ et de la droite $(D) : \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 + 2t \\end{cases}$ ($t \\in \\mathbb{R}$).`,
          `${red("Application :")} Déterminer une représentation paramétrique de la droite d'intersection des plans $(P) : x + 2y - z + 1 = 0$ et $(Q) : 2x - y + z - 3 = 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Positions relatives dans l'espace :")}`,
          "• **Droite $(D)$ et plan $(P)$ :** On injecte le paramétrage de $(D)$ dans $ax+by+cz+d=0$ : une équation du 1er degré en $t$ apparaît ($1$ point sécant, $D \\subset P$, ou $D \\cap P = \\emptyset$).\n" +
            "• **Deux plans $(P)$ et $(Q)$ :** Si $(a;b;c)$ et $(a';b';c')$ ne sont pas proportionnels, les plans sont **sécants** suivant une droite dont on trouve le paramétrage en choisissant une inconnue comme paramètre $t$.\n" +
            "• **Deux droites $(D)$ et $(D')$ :** Elles sont **coplanaires** (sécantes ou parallèles) ssi $\\det(\\vec{u}, \\vec{v}, \\overrightarrow{AB}) = 0$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des problèmes analytiques complets dans un repère lié à un cube ou un pavé droit."
      ),
    ],
  },

  // 1SM-S2-16
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Produit scalaire dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire $\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz'$ et la norme dans un repère orthonormé de l'espace.\n- Déterminer un vecteur normal $\\vec{n}(a;b;c)$ à un plan et calculer la distance d'un point à un plan.\n- Déterminer l'équation cartésienne d'une sphère, étudier l'intersection sphère-plan (critère $d(\\Omega, P) \\le R$) et sphère-droite, ainsi que le plan tangent.",
    programContents:
      "- Produit scalaire dans l'espace : définition, bilinéarité, expression analytique.\n- Vecteur normal à un plan, orthogonalité droite-plan et plan-plan.\n- Distance d'un point à un plan.\n- Étude analytique de la sphère, plan tangent, intersection sphère-plan et sphère-droite.",
    pedagogicalGuidelines:
      "Insister sur le critère $d(\\Omega, (P)) < R$ donnant un cercle de rayon $r = \\sqrt{R^2 - d^2}$ et de centre $H$ (projeté orthogonal de $\\Omega$ sur $(P)$).",
    prerequisites:
      "- Géométrie analytique de l'espace, produit scalaire plan (1BAC SM).",
    extensions:
      "- Produit vectoriel (1BAC SM S2), géométrie dans l'espace au Baccalauréat (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Étendre le produit scalaire analytique à trois coordonnées, caractériser le plan $\\mathcal{P}(A; \\vec{n})$ par $\\overrightarrow{AM}\\cdot\\vec{n}=0$ et établir la distance d'un point à un plan.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Produit scalaire dans l'espace et vecteur normal :")}\n${red("2) Distance d'un point à un plan :")}`,
          evalEnseignant:
            "- Proposer des déterminations d'équations de plans orthogonaux et des calculs de distances.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(P) : ax + by + cz + d = 0$ avec $\\vec{n}(a;b;c) \\neq \\vec{0}$, $A \\in (P)$ et $M_0(x_0; y_0; z_0)$. Montrer que le projeté orthogonal $H$ de $M_0$ sur $(P)$ vérifie $\\overrightarrow{HM_0} = t\\vec{n}$ et calculer $M_0 H = |t|\\|\\vec{n}\\|$.`,
          `${red("Application :")} 1) Déterminer l'équation cartésienne du plan $(P)$ passant par $A(1; 2; -1)$ de vecteur normal $\\vec{n}(2; -1; 3)$.\n` +
            "2) Calculer la distance du point $B(3; 0; 2)$ au plan $(P)$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Expression analytique et vecteur normal :")}`,
          "Dans un repère orthonormé, pour $\\vec{u}(x; y; z)$ et $\\vec{v}(x'; y'; z')$ :\n" +
            "$$\\vec{u} \\cdot \\vec{v} = xx' + yy' + zz' \\qquad ; \\qquad \\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$$\n" +
            "• Le vecteur $\\vec{n}(a; b; c)$ est **normal** au plan $(P) : ax + by + cz + d = 0$.\n" +
            "• $(P) \\perp (Q) \\iff \\vec{n}_P \\cdot \\vec{n}_Q = 0$.",
          `${red("2) Distance d'un point $M_0(x_0; y_0; z_0)$ à $(P)$ :")}`,
          "$$d(M_0, (P)) = \\frac{|a x_0 + b y_0 + c z_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$$",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir l'équation de la sphère (centre-rayon et diamètre $[AB]$), puis analyser ses intersections avec un plan et avec une droite.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Étude analytique de la sphère :")}\n${red("4) Intersections sphère-plan et sphère-droite :")}`,
          evalEnseignant:
            "- Proposer des recherches de centre/rayon d'une sphère, de cercle d'intersection et de plan tangent.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer le centre $\\Omega$ et le rayon $R$ de la sphère $(S) : x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$, puis calculer $d(\\Omega, (P))$ avec $(P) : x + 2y + 2z - 1 = 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Sphère dans l'espace de centre Ω coupée par un plan (P) suivant un cercle",
              xRange: [-1, 5.5],
              yRange: [-0.8, 5.2],
              ggbCommands: [
                "O=(2.5,2.5)",
                "c = Circle(O, 2.0)",
                "A=(0.2,1.2)",
                "B=(4.8,1.2)",
                "d = Line(A,B)",
                "H=(2.5,1.2)",
                "s = Segment(O,H)",
                "SetColor(c,\"#2563eb\")",
                "SetColor(s,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Montrer que $(P)$ coupe $(S)$ suivant un cercle $\\mathcal{C}$ dont on déterminera le centre $H$ et le rayon $r$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Équation d'une sphère :")}`,
          "• Sphère $\\mathcal{S}(\\Omega(a; b; c), R)$ : **$(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$**.\n" +
            "• Sphère de diamètre $[AB]$ : $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.",
          `${red("4) Position relative sphère-plan :")}`,
          "Soit $d = d(\\Omega, (P))$ :\n" +
            "• Si $d > R$ : $(S) \\cap (P) = \\emptyset$.\n" +
            "• Si $d = R$ : $(P)$ est **tangent** à $(S)$ en $H$ (projeté orthogonal de $\\Omega$ sur $(P)$).\n" +
            "• Si $d < R$ : $(S) \\cap (P)$ est le **cercle** de centre $H$ et de rayon **$r = \\sqrt{R^2 - d^2}$**.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices complets combinant sphère, plan tangent en un point $A \\in (S)$ et intersection sphère-droite par système paramétrique."
      ),
    ],
  },

  // 1SM-S2-17
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Produit vectoriel",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ dans un repère orthonormé direct de l'espace.\n- Utiliser ses propriétés (antisymétrie, bilinéarité, colinéarité $\\iff \\vec{u}\\wedge\\vec{v}=\\vec{0}$).\n- Calculer l'aire d'un triangle ($\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$) et la distance d'un point à une droite ($\\frac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$), ainsi qu'un vecteur normal à un plan.",
    programContents:
      "- Orientation de l'espace et repère orthonormé direct.\n- Définition géométrique et expression analytique du produit vectoriel $\\vec{u} \\wedge \\vec{v}$.\n- Propriétés algébriques et critère de colinéarité.\n- Applications métriques : vecteur normal à $(ABC)$, aire d'un triangle/parallélogramme, distance d'un point à une droite.",
    pedagogicalGuidelines:
      "Préciser la convention d'orientation (règle des trois doigts de la main droite / tire-bouchon) et la formule en déterminants $2\\times 2$.",
    prerequisites:
      "- Produit scalaire dans l'espace (1BAC SM S2).",
    extensions:
      "- Géométrie analytique dans l'espace (2BAC SM / PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir le produit vectoriel géométriquement (direction orthogonale, sens direct, norme $= \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$) puis établir son expression analytique dans une base orthonormée directe.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition géométrique et propriétés :")}\n${red("2) Expression analytique de $\\vec{u} \\wedge \\vec{v}$ :")}`,
          evalEnseignant:
            "- Proposer des calculs analytiques de $\\vec{u} \\wedge \\vec{v}$ et des tests de colinéarité / alignement.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans une base orthonormée directe $(\\vec{i}, \\vec{j}, \\vec{k})$, utiliser $\\vec{i}\\wedge\\vec{j}=\\vec{k}$, $\\vec{j}\\wedge\\vec{k}=\\vec{i}$, $\\vec{k}\\wedge\\vec{i}=\\vec{j}$ et la bilinéarité pour calculer $(x\\vec{i}+y\\vec{j}+z\\vec{k}) \\wedge (x'\\vec{i}+y'\\vec{j}+z'\\vec{k})$.`,
          `${red("Application :")} Soient $A(1; 2; 0)$, $B(2; 0; 1)$ et $C(0; 3; 2)$. Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et vérifier qu'il est orthogonal à $\\overrightarrow{AB}$ et à $\\overrightarrow{AC}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et propriétés :")}`,
          "Si $\\vec{u}, \\vec{v}$ sont non colinéaires, $\\vec{w} = \\vec{u} \\wedge \\vec{v}$ est l'unique vecteur tel que : $(\\vec{u}, \\vec{v}, \\vec{w})$ soit une base directe, $\\vec{w} \\perp \\vec{u}$, $\\vec{w} \\perp \\vec{v}$ et $\\|\\vec{w}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin(\\widehat{\\vec{u},\\vec{v}})$.\n" +
            "• **Antisymétrie :** $\\vec{v} \\wedge \\vec{u} = -(\\vec{u} \\wedge \\vec{v})$ ; • **Colinéarité :** $\\vec{u} \\wedge \\vec{v} = \\vec{0} \\iff \\vec{u}, \\vec{v}$ colinéaires.",
          `${red("2) Expression analytique :")}`,
          "Pour $\\vec{u}(x; y; z)$ et $\\vec{v}(x'; y'; z')$ dans une R.O.N.D. :\n" +
            "$$\\vec{u} \\wedge \\vec{v} = \\begin{vmatrix} y & y' \\\\ z & z' \\end{vmatrix}\\vec{i} - \\begin{vmatrix} x & x' \\\\ z & z' \\end{vmatrix}\\vec{j} + \\begin{vmatrix} x & x' \\\\ y & y' \\end{vmatrix}\\vec{k}$$",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer les formules d'aire d'un triangle, de distance d'un point à une droite et de volume d'un tétraèdre (produit mixte).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Applications géométriques du produit vectoriel :")}`,
          evalEnseignant:
            "- Proposer des calculs d'aires de triangles, d'équations de plans $(ABC)$ et de distances point-droite.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(D) = \\mathcal{D}(A; \\vec{u})$ et $M$ un point de l'espace de projeté orthogonal $H$ sur $(D)$. En écrivant $\\overrightarrow{AM} = \\overrightarrow{AH} + \\overrightarrow{HM}$, calculer $\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|$ et en déduire $MH = d(M, (D))$.`,
          `${red("Application :")} Pour $A(1; 0; 2)$, $B(2; 1; 1)$, $C(0; 2; 3)$ et $M(3; 1; 0)$, calculer : 1) L'aire du triangle $ABC$ ; 2) Une équation du plan $(ABC)$ ; 3) La distance $d(M, (AB))$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Applications métriques :")}`,
          "• **Vecteur normal à $(ABC)$ :** Si $A, B, C$ ne sont pas alignés, $\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ est normal au plan $(ABC)$.\n" +
            "• **Aire du triangle $ABC$ :** $\\mathcal{S}_{ABC} = \\frac{1}{2} \\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n" +
            "• **Distance de $M$ à $\\mathcal{D}(A; \\vec{u})$ :** $d(M, (D)) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de synthèse de géométrie dans l'espace mobilisant simultanément produit scalaire, sphère, plan tangent et produit vectoriel."
      ),
    ],
  },
];
