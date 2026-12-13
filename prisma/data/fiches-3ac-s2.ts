import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_COLLEGE,
  blue,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.COLLEGE_3AC;
const STREAM = "3ème Année Collège (3APIC)";
const TEXTBOOK = "Al Moufid en Mathématiques 3AC";

export const FICHES_3AC_S2: FicheSeedRecord[] = [
  // 3AC-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations et inéquations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre une équation du 1er degré à une inconnue dans $\\mathbb{R}$ et une équation se ramenant au produit nul.\n- Résoudre une inéquation du 1er degré à une inconnue dans $\\mathbb{R}$ et représenter graphiquement ses solutions sur une droite graduée.\n- Modéliser et résoudre des problèmes par une équation ou une inéquation.",
    programContents:
      "- Équations du 1er degré à une inconnue dans $\\mathbb{R}$.\n- Équations produit nul ($A \\times B = 0$) après factorisation.\n- Inéquations du 1er degré à une inconnue et représentation des solutions sur une droite graduée.\n- Résolution de problèmes.",
    pedagogicalGuidelines:
      "Insister sur le sens du crochet sur la droite graduée selon que l'inégalité est stricte ou large, et sur le changement de sens lors de la multiplication/division par un nombre négatif. Le discriminant $\\Delta$ (2nd degré) est hors programme (Tronc Commun).",
    prerequisites:
      "- Équations (2AC), calcul littéral, factorisation, racines carrées et ordre dans $\\mathbb{R}$.",
    extensions:
      "- Systèmes d'équations (3AC).\n- Équations et inéquations du 2nd degré (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver la résolution d'équations de 2AC en intégrant des racines carrées.\n- Travailler la factorisation préalable (facteur commun ou identité remarquable) pour appliquer $A \\times B = 0$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équations du premier degré dans $\\mathbb{R}$ :")}\n${red("2) Équations se ramenant au produit nul :")}`,
          evalEnseignant:
            "- Proposer des équations rationnelles et irrationnelles linéaires, puis des équations de degré 2 factorisables.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Trouver $x \\in \\mathbb{R}$ tel que $x\\sqrt{2} - 3 = x + 1$.\n` +
            "2) Factoriser $E(x) = (2x - 1)^2 - 9$ puis résoudre $E(x) = 0$.",
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ les équations suivantes :\n` +
            "$a)\\; \\frac{2x-3}{4} - \\frac{x+1}{2} = \\frac{5}{4}$ ; $b)\\; (3x-5)(x+\\sqrt{3}) = 0$ ; $c)\\; 4x^2 - 12x + 9 = 0$ ; $d)\\; x^2 - 7 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Équation du 1er degré à une inconnue :")}`,
          `${green("Définition :")} Toute égalité pouvant s'écrire sous la forme $ax + b = 0$ ($a, b \\in \\mathbb{R}$) est une équation du 1er degré d'inconnue $x$.\n` +
            "• Si $a \\neq 0$, elle admet une **unique solution** : $x = -\\frac{b}{a}$, soit $S = \\left\\{-\\frac{b}{a}\\right\\}$.\n" +
            "• Si $a = 0$ et $b \\neq 0$, $S = \\emptyset$. • Si $a = 0$ et $b = 0$, $S = \\mathbb{R}$.",
          `${red("2) Équation produit nul et équation $x^2 = a$ :")}`,
          `${green("Propriété 1 :")} $A \\times B = 0 \\iff A = 0 \\text{ ou } B = 0$.\n` +
            `${green("Propriété 2 :")} Pour $a > 0$, l'équation $x^2 = a \\iff x^2 - (\\sqrt{a})^2 = 0$ admet deux solutions : $\\sqrt{a}$ et $-\\sqrt{a}$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire les inéquations du 1er degré à l'aide d'un problème de tarification.\n- Représenter rigoureusement les solutions sur une droite graduée (orientation du crochet).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Inéquations du 1er degré et représentation graphique :")}\n${red("4) Résolution de problèmes :")}`,
          evalEnseignant:
            "- Proposer des inéquations (y compris avec dénominateurs et coefficient négatif) et un problème d'optimisation simple.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un club propose deux formules : Formule A ($25\\text{ DH}$ par séance) ; Formule B (abonnement annuel de $180\\text{ DH}$ puis $15\\text{ DH}$ par séance).\n` +
            "À partir de combien de séances $x$ la formule B devient-elle plus avantageuse que la formule A ?",
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ et représenter les solutions sur une droite graduée :\n` +
            "$a)\\; 5x - 7 \\le 2x + 5$ ; $b)\\; 3 - 4x > 11$ ; $c)\\; \\frac{x-1}{3} - \\frac{2x+1}{6} \\ge \\frac{1}{2}$." +
            ggbBlock({
              type: "numberline",
              caption: "Représentation des solutions de x < -2 (à gauche, crochet ouvert)",
              min: -6,
              max: 3,
              step: 1,
              intervals: [{ from: -6, to: -2, leftOpen: true, rightOpen: true, color: "#dc2626" }],
              points: [{ value: -2, label: "-2", color: "#dc2626" }],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("3) Inéquations du 1er degré dans $\\mathbb{R}$ :")}`,
          `${green("Définition :")} Une **inéquation** du 1er degré est une inégalité du type $ax + b < 0$ (ou $\\le, >, \\ge$).\n` +
            `${green("Règle fondamentale :")} Lorsqu'on multiplie ou divise les deux membres d'une inéquation par un nombre **strictement négatif**, on **change le sens** de l'inégalité.\n` +
            `${green("Exemple :")} $-4x + 3 > 11 \\iff -4x > 8 \\iff x < \\frac{8}{-4} \\iff x < -2$. Tous les réels strictement inférieurs à $-2$ sont solutions.`,
          `${green("Représentation sur une droite graduée :")}\n` +
            "• Si l'inégalité est **large** ($\\le$ ou $\\ge$), la borne est incluse : le crochet est tourné **vers** la partie solution.\n" +
            "• Si l'inégalité est **stricte** ($<$ ou $>$), la borne est exclue : le crochet est tourné **à l'opposé** de la partie solution.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de factorisation suivie d'équation produit nul, des inéquations à coefficients rationnels/irrationnels et des problèmes de la vie courante."
      ),
    ],
  },

  // 3AC-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Systèmes d'équations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre algébriquement un système de deux équations du 1er degré à deux inconnues (par substitution et par combinaison linéaire).\n- Interpréter et résoudre graphiquement un système comme l'intersection de deux droites.\n- Mettre en système et résoudre un problème concret à deux inconnues.",
    programContents:
      "- Équation du 1er degré à deux inconnues ($ax+by=c$).\n- Système de deux équations du 1er degré à deux inconnues.\n- Méthodes algébriques : substitution et combinaison linéaire.\n- Résolution graphique et résolution de problèmes.",
    pedagogicalGuidelines:
      "Relier l'existence et l'unicité de la solution au fait que les deux droites ont des coefficients directeurs différents. La méthode des déterminants (Cramer) est réservée au Tronc Commun.",
    prerequisites:
      "- Équations du 1er degré, repère dans le plan et équation réduite d'une droite.",
    extensions:
      "- Systèmes par déterminant (Tronc Commun), programmation linéaire (1BAC/TC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire un problème à deux inconnues (billets ou achats) et motiver les deux méthodes algébriques (substitution puis combinaison linéaire).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Système de deux équations du 1er degré :")}\n${red("2) Méthode de substitution :")}\n${red("3) Méthode de combinaison linéaire :")}`,
          evalEnseignant:
            "- Faire résoudre des systèmes en choisissant la méthode la plus adaptée selon les coefficients.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Au marché de Fès, $2\\text{ kg}$ d'oranges et $3\\text{ kg}$ de pommes coûtent $43\\text{ DH}$, tandis que $1\\text{ kg}$ d'oranges et $2\\text{ kg}$ de pommes coûtent $26\\text{ DH}$.\n` +
            "En notant $x$ le prix d'un kg d'oranges et $y$ celui d'un kg de pommes, traduire l'énoncé par deux équations et trouver $(x ; y)$.",
          `${red("Application :")} Résoudre par la méthode de votre choix :\n` +
            "$S_1 : \\begin{cases} x - 2y = 3 \\\\ 3x + 5y = 20 \\end{cases}$ ; $S_2 : \\begin{cases} 2x + 3y = 13 \\\\ 5x - 2y = 4 \\end{cases}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition :")}`,
          `${green("Définition :")} Un **système de deux équations du 1er degré à deux inconnues $x$ et $y$** est de la forme :\n` +
            "$$\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$$\n" +
            "Résoudre ce système consiste à trouver **tous les couples $(x ; y)$** qui vérifient simultanément les deux équations.",
          `${red("2) Méthode de substitution :")}`,
          `${green("Principe :")} On exprime l'une des inconnues en fonction de l'autre dans une équation (utile si un coefficient vaut $1$ ou $-1$), puis on la remplace dans la deuxième équation.\n` +
            `${green("Exemple ($S_1$) :")} $x = 2y + 3 \\implies 3(2y+3)+5y = 20 \\implies 11y = 11 \\implies y = 1$, puis $x = 5$. Solution : $S = \\{(5 ; 1)\\}$.`,
          `${red("3) Méthode de combinaison linéaire :")}`,
          `${green("Principe :")} On multiplie chaque équation par des nombres bien choisis afin que les coefficients de $x$ (ou de $y$) deviennent **opposés**, puis on additionne membre à membre pour éliminer cette inconnue.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Exprimer chaque équation sous forme réduite $y = mx + p$ et identifier la solution au point d'intersection des deux droites.\n- Traiter un problème complet en 4 étapes.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("4) Résolution graphique et cas particuliers :")}`,
          evalEnseignant:
            "- Proposer une résolution graphique sur repère et des problèmes à deux inconnues (âges, géométrie, tarifs).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère le système $\\begin{cases} 2x - y = 1 \\\\ x + y = 5 \\end{cases}$.\n` +
            "1) Écrire chaque équation sous la forme $y = mx + p$.\n" +
            "2) Tracer les deux droites dans un repère $(O; I; J)$ et lire les coordonnées de leur point d'intersection." +
            ggbBlock({
              type: "plot",
              caption: "Résolution graphique : intersection de (D1) y = 2x - 1 et (D2) y = -x + 5 en M(2;3)",
              xMin: -1,
              xMax: 6,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "2*x - 1", label: "D1", color: "#2563eb" },
                { expr: "-x + 5", label: "D2", color: "#dc2626" },
              ],
              points: [{ x: 2, y: 3, label: "M(2;3)", color: "#16a34a" }],
            }),
          `${red("Application :")} Un parking compte $45$ véhicules (voitures et motos) pour un total de $130$ roues. Combien y a-t-il de voitures et de motos ?`,
        ].join("<br><br>"),
        cours: [
          `${red("4) Résolution graphique et discussion :")}`,
          `${green("Méthode :")} On écrit les deux équations sous forme réduite $(D_1) : y = m_1 x + p_1$ et $(D_2) : y = m_2 x + p_2$ :\n` +
            "• Si $m_1 \\neq m_2$, les droites sont **sécantes** en un point $M(x_0; y_0)$ : le système admet l'**unique couple solution** $(x_0 ; y_0)$.\n" +
            "• Si $m_1 = m_2$ et $p_1 \\neq p_2$, les droites sont **strictement parallèles** : aucune solution ($S = \\emptyset$).\n" +
            "• Si $m_1 = m_2$ et $p_1 = p_2$, les droites sont **confondues** : infinité de solutions.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des systèmes nécessitant un développement préalable, des discussions graphiques et des problèmes variés (pourcentages, périmètres, vitesses)."
      ),
    ],
  },

  // 3AC-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs et translation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser l'égalité vectorielle, la somme de deux vecteurs et la relation de Chasles.\n- Construire le vecteur $k\\overrightarrow{AB}$ (produit d'un vecteur par un réel $k$) et caractériser l'alignement et le parallélisme.\n- Construire l'image d'un point, d'un segment, d'une droite, d'un angle ou d'un cercle par une translation et exploiter ses propriétés de conservation.",
    programContents:
      "- Rappels : égalité vectorielle, somme, relation de Chasles.\n- Produit d'un vecteur par un nombre réel $k$.\n- Vecteurs colinéaires, alignement et parallélisme.\n- Translation et images des figures usuelles.",
    pedagogicalGuidelines:
      "Utiliser les vecteurs pour démontrer l'alignement de trois points ($\\overrightarrow{AC} = k\\overrightarrow{AB}$) ou le parallélisme de deux droites ($\\overrightarrow{CD} = k\\overrightarrow{AB}$). Le déterminant est hors programme (Tronc Commun).",
    prerequisites:
      "- Vecteurs et translation (2AC).\n- Théorème de Thalès.",
    extensions:
      "- Repère dans le plan (3AC).\n- Calcul vectoriel dans le plan et barycentre (Tronc Commun / 1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Consolider les acquis de 2AC (parallélogramme, Chasles) puis introduire $k\\vec{u}$ et le critère vectoriel d'alignement.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Rappels sur les vecteurs et relation de Chasles :")}\n${red("2) Produit d'un vecteur par un réel :")}`,
          evalEnseignant:
            "- Proposer des constructions vectorielles et des démonstrations d'alignement à l'aide de Chasles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un segment $[AB]$ de $4\\text{ cm}$. Construire les points $M, N, P$ tels que $\\overrightarrow{AM} = \\frac{3}{2}\\overrightarrow{AB}$, $\\overrightarrow{AN} = -\\frac{1}{2}\\overrightarrow{AB}$ et $\\overrightarrow{CP} = 2\\overrightarrow{AB}$ (où $C \\notin (AB)$). Comparer les directions, sens et longueurs.`,
          `${red("Application :")} Soit $ABC$ un triangle. Construire $M$ et $N$ tels que $\\overrightarrow{AM} = 2\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{AN} = \\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{4}\\overrightarrow{AC}$. Montrer que $A, M, N$ sont alignés.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Rappels et relation de Chasles :")}`,
          "• $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD$ est un parallélogramme.\n" +
            "• **Relation de Chasles :** Pour tous points $A, B, C$ : $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.\n" +
            "• $I$ milieu de $[AB] \\iff \\overrightarrow{AI} = \\overrightarrow{IB} = \\frac{1}{2}\\overrightarrow{AB} \\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.",
          `${red("2) Multiplication d'un vecteur par un nombre réel $k$ :")}`,
          `${green("Définition :")} Soit $\\vec{u} = \\overrightarrow{AB} \\neq \\vec{0}$ et $k \\in \\mathbb{R}^*$. Le vecteur $k\\vec{u}$ a :\n` +
            "• la **même direction** que $\\vec{u}$ ;\n" +
            "• le **même sens** si $k > 0$, le **sens opposé** si $k < 0$ ;\n" +
            "• pour longueur $|k| \\times AB$. Si $k = 0$ ou $\\vec{u} = \\vec{0}$, $k\\vec{u} = \\vec{0}$.",
          `${green("Propriétés (Alignement et parallélisme) :")}\n` +
            "• Trois points $A, B, C$ ($A \\neq B$) sont **alignés** $\\iff$ il existe $k \\in \\mathbb{R}$ tel que $\\overrightarrow{AC} = k\\overrightarrow{AB}$.\n" +
            "• Deux droites $(AB)$ et $(CD)$ sont **parallèles** $\\iff$ il existe $k \\in \\mathbb{R}^*$ tel que $\\overrightarrow{CD} = k\\overrightarrow{AB}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Déterminer l'image de chacune des figures géométriques usuelles par une translation et utiliser la conservation pour prouver des propriétés.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Translation et images des figures usuelles :")}`,
          evalEnseignant:
            "- Proposer des exercices de construction d'images et de démonstrations (triangle rectangle, cercle tangent, alignement).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $t$ la translation de vecteur $\\vec{u} = \\overrightarrow{AB}$. Construire les images par $t$ d'un segment $[CD]$, d'une droite $(\\Delta)$, d'un angle $\\widehat{EFG}$ et d'un cercle $\\mathcal{C}(O; 2\\text{ cm})$. Comparer avec les figures initiales.` +
            ggbBlock({
              type: "geometry",
              caption: "Image d'un triangle EFG par la translation de vecteur AB",
              xRange: [-0.8, 6.8],
              yRange: [-0.8, 4.2],
              ggbCommands: [
                "A=(0.2,3.4)",
                "B=(2.7,3.4)",
                "v = Vector(A,B)",
                "E=(0.5,0.4)",
                "F=(2.2,0.4)",
                "G=(1.1,2.2)",
                "Ep=(3.0,0.4)",
                "Fp=(4.7,0.4)",
                "Gp=(3.6,2.2)",
                "t1 = Polygon(E,F,G)",
                "t2 = Polygon(Ep,Fp,Gp)",
                "SetColor(v,\"#dc2626\")",
                "SetColor(t2,\"#2563eb\")",
              ],
            }),
          `${red("Application :")} Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 3\\text{ cm}$ et $AC = 4\\text{ cm}$. Soit $t$ la translation transformant $B$ en $C$.\n` +
            "1) Construire $A'$ image de $A$ par $t$. 2) Déterminer la mesure de $\\widehat{CA'B'}$ où $B'$ est l'image de $C$, et calculer $A'C$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Translation et images de figures :")}`,
          `${green("Rappel :")} $M'$ est l'image de $M$ par la translation de vecteur $\\vec{u}$ signifie $\\overrightarrow{MM'} = \\vec{u}$.`,
          `${green("Propriétés des images par une translation :")}\n` +
            "• L'image d'un **segment** $[MN]$ est un segment $[M'N']$ parallèle et de **même longueur** ($M'N' = MN$).\n" +
            "• L'image d'une **droite** $(D)$ est une droite $(D')$ **parallèle** à $(D)$.\n" +
            "• L'image d'une demi-droite $[MN)$ est une demi-droite parallèle $[M'N')$ de même sens.\n" +
            "• L'image d'un **angle** $\\widehat{ABC}$ est un angle $\\widehat{A'B'C'}$ de **même mesure**.\n" +
            "• L'image d'un **cercle** $\\mathcal{C}(O; r)$ est le cercle $\\mathcal{C}'(O'; r)$ de **même rayon** dont le centre $O'$ est l'image de $O$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant simplification vectorielle, démonstration de parallélisme/alignement par colinéarité et utilisation des propriétés de conservation d'une translation."
      ),
    ],
  },

  // 3AC-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Repère dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Lire et placer un point dans un repère orthonormé.\n- Calculer les coordonnées du vecteur $\\overrightarrow{AB}(x_B-x_A ; y_B-y_A)$.\n- Utiliser l'égalité de deux vecteurs par leurs coordonnées et calculer les coordonnées de $k\\vec{u}$ ou $\\vec{u}+\\vec{v}$.\n- Calculer les coordonnées du milieu d'un segment et la distance $AB = \\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$.",
    programContents:
      "- Repère orthogonal et repère orthonormé $(O; I; J)$.\n- Coordonnées d'un point et coordonnées d'un vecteur $\\overrightarrow{AB}$.\n- Égalité de deux vecteurs, somme et produit par un réel.\n- Coordonnées du milieu d'un segment.\n- Distance entre deux points dans un repère orthonormé.",
    pedagogicalGuidelines:
      "Justifier la formule de la distance à l'aide du théorème de Pythagore dans le triangle rectangle formé par les projections sur les axes. Le produit scalaire analytique est hors programme (Tronc Commun / 1BAC).",
    prerequisites:
      "- Repère dans le plan (1AC), vecteurs (3AC), théorème de Pythagore et racines carrées.",
    extensions:
      "- Équation d'une droite et systèmes (3AC).\n- Géométrie analytique et produit scalaire (Tronc Commun / 1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver le repérage d'un point puis relier le déplacement entre $A$ et $B$ aux coordonnées du vecteur $\\overrightarrow{AB}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Coordonnées d'un vecteur :")}\n${red("2) Opérations sur les vecteurs et milieu :")}`,
          evalEnseignant:
            "- Proposer des calculs de coordonnées de vecteurs, de 4e sommet d'un parallélogramme et de milieu.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O;I;J)$, placer $A(1;2)$ et $B(4;3)$. De combien d'unités se déplace-t-on horizontalement puis verticalement pour aller de $A$ à $B$ ? Calculer $x_B - x_A$ et $y_B - y_A$.`,
          `${red("Application :")} On donne $A(-2; 3)$, $B(4; 1)$ et $C(2; -3)$.\n` +
            "1) Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$.\n" +
            "2) Calculer les coordonnées du milieu $M$ de $[BC]$, puis du point $D$ tel que $ABCD$ soit un parallélogramme.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Coordonnées d'un vecteur :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, soient $A(x_A; y_A)$ et $B(x_B; y_B)$. Les coordonnées du vecteur $\\overrightarrow{AB}$ sont :\n` +
            "$$\\overrightarrow{AB}(x_B - x_A \\;;\\; y_B - y_A)$$\n" +
            `${green("Égalité :")} Si $\\vec{u}(x; y)$ et $\\vec{v}(x'; y')$, alors $\\vec{u} = \\vec{v} \\iff x = x' \\text{ et } y = y'$.`,
          `${red("2) Opérations et milieu d'un segment :")}`,
          "• Si $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$, alors $\\vec{u}+\\vec{v}(x+x'; y+y')$ et $k\\vec{u}(kx; ky)$.\n" +
            "• Le **milieu $M$** du segment $[AB]$ a pour coordonnées :\n" +
            "$$M\\left(\\frac{x_A + x_B}{2} \\;;\\; \\frac{y_A + y_B}{2}\\right)$$",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer la formule de distance $AB$ dans un repère orthonormé en construisant un point $H(x_B; y_A)$ et en appliquant Pythagore dans $ABH$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Distance entre deux points :")}\n${green("- Démonstration par Pythagore :")}`,
          evalEnseignant:
            "- Proposer des calculs de distances et de natures de triangles / quadrilatères via le repère.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthonormé $(O; I; J)$, placer $A(1; 1)$, $B(5; 4)$ et $H(5; 1)$.\n` +
            "1) Quelle est la nature du triangle $ABH$ ? Exprimer $AH$ et $BH$.\n" +
            "2) En appliquant le théorème de Pythagore, calculer $AB$." +
            ggbBlock({
              type: "geometry",
              caption: "Calcul de la distance AB via Pythagore dans ABH",
              xRange: [-0.5, 6.2],
              yRange: [-0.5, 5.2],
              showGrid: true,
              showAxes: true,
              ggbCommands: [
                "A=(1,1)",
                "B=(5,4)",
                "H=(5,1)",
                "t = Polygon(A,H,B)",
                "a = Angle(A,H,B)",
                "SetColor(t,\"#2563eb\")",
              ],
            }),
          `${red("Application :")} Dans un repère orthonormé, on considère $E(-1; 2)$, $F(3; 5)$ et $G(2; -2)$.\n` +
            "Calculer $EF$, $EG$ et $FG$, puis en déduire la nature du triangle $EFG$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Distance dans un repère orthonormé :")}`,
          `${green("Propriété :")} Dans un **repère orthonormé** $(O; I; J)$ (axes perpendiculaires et $OI = OJ = 1$), la distance entre $A(x_A; y_A)$ et $B(x_B; y_B)$ est :\n` +
            "$$AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$\n" +
            `${green("Remarque :")} Si $\\vec{u}(x; y)$, la norme (longueur) de $\\vec{u}$ est $\\sqrt{x^2 + y^2}$. Cette formule n'est valable **que** dans un repère **orthonormé** !`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices complets de géométrie analytique : démontrer qu'un triangle est isocèle/rectangle, qu'un quadrilatère est un losange/rectangle/carré."
      ),
    ],
  },

  // 3AC-S2-14
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équation d'une droite",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et déterminer l'équation réduite $y = mx + p$ d'une droite passant par deux points donnés.\n- Représenter graphiquement une droite à partir de son équation réduite.\n- Utiliser les conditions analytiques de parallélisme ($m = m'$) et de perpendicularité ($m \\times m' = -1$).",
    programContents:
      "- Équation réduite d'une droite non parallèle à l'axe des ordonnées : $y = mx + p$ (coefficient directeur $m$, ordonnée à l'origine $p$).\n- Cas des droites parallèles aux axes ($x = a$ et $y = b$).\n- Représentation graphique et appartenance d'un point.\n- Parallélisme ($m = m'$) et perpendicularité ($m \\times m' = -1$).",
    pedagogicalGuidelines:
      "Traiter également les cas particuliers des droites parallèles aux axes ($x=a$ et $y=b$). L'équation cartésienne $ax+by+c=0$ et le vecteur directeur relèvent du Tronc Commun.",
    prerequisites:
      "- Repère dans le plan (3AC) et fonctions affines / proportionnalité.",
    extensions:
      "- Systèmes d'équations (résolution graphique) et fonctions linéaires/affines (3AC).\n- Droite dans le plan et vecteur directeur (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Relier l'alignement des points $(x; y)$ à une relation linéaire $y = mx + p$ et dégager la formule de la pente $m = \\frac{y_B - y_A}{x_B - x_A}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équation réduite d'une droite :")}\n${red("2) Déterminer l'équation passant par deux points et tracé :")}`,
          evalEnseignant:
            "- Proposer des vérifications d'appartenance d'un point à une droite, des déterminations d'équations et des tracés.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(1; 3)$ et $B(3; 7)$ deux points du plan.\n` +
            "1) Vérifier si $A$ et $B$ vérifient l'égalité $y = 2x + 1$.\n" +
            "2) Calculer $\\frac{y_B - y_A}{x_B - x_A}$. Que constate-t-on ?",
          `${red("Application :")} 1) Déterminer l'équation réduite de la droite $(AB)$ passant par $A(2; -1)$ et $B(4; 5)$.\n` +
            "2) Tracer la droite $(D) : y = -\\frac{1}{2}x + 3$ et vérifier si $C(4; 1) \\in (D)$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Équation réduite d'une droite :")}`,
          `${green("Propriété :")} Dans un repère, toute droite $(D)$ non parallèle à l'axe des ordonnées a une **équation réduite** de la forme :\n` +
            "$$y = mx + p$$\n" +
            "où $m$ est le **coefficient directeur** (ou pente) et $p$ est l'**ordonnée à l'origine** (la droite passe par $(0; p)$).\n" +
            "• **Appartenance :** $M(x_M; y_M) \\in (D) \\iff y_M = m x_M + p$.\n" +
            "• **Cas particuliers :** Droite parallèle à $(OI)$ : $y = b$. Droite parallèle à $(OJ)$ : $x = a$.",
          `${red("2) Calcul du coefficient directeur et tracé :")}`,
          `${green("Formule :")} Si $(AB)$ passe par $A(x_A; y_A)$ et $B(x_B; y_B)$ avec $x_A \\neq x_B$, alors :\n` +
            "$$m = \\frac{y_B - y_A}{x_B - x_A}$$",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire conjecturer et démontrer les conditions sur les pentes pour deux droites parallèles puis perpendiculaires dans un repère orthonormé.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Parallélisme de deux droites :")}\n${red("4) Perpendicularité dans un repère orthonormé :")}`,
          evalEnseignant:
            "- Proposer des recherches d'équations de droites parallèles ou perpendiculaires passant par un point donné (ex. médiatrice, hauteur).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer $(D_1): y = 2x + 1$, $(D_2): y = 2x - 2$ et $(D_3): y = -\\frac{1}{2}x + 2$ dans un repère orthonormé.\n` +
            "Quelle est la position relative de $(D_1)$ et $(D_2)$ ? De $(D_1)$ et $(D_3)$ ? Calculer le produit de leurs pentes." +
            ggbBlock({
              type: "plot",
              caption: "Droites parallèles (D1, D2) et perpendiculaire (D3)",
              xMin: -3,
              xMax: 5,
              yMin: -3,
              yMax: 5,
              grid: true,
              functions: [
                { expr: "2*x + 1", label: "D1: y=2x+1", color: "#2563eb" },
                { expr: "2*x - 2", label: "D2: y=2x-2", color: "#16a34a" },
                { expr: "-0.5*x + 2", label: "D3: y=-0.5x+2", color: "#dc2626" },
              ],
            }),
          `${red("Application :")} Soit $(\\Delta) : y = 3x - 4$ et $A(6; 1)$.\n` +
            "1) Déterminer l'équation de $(D)$ parallèle à $(\\Delta)$ passant par $A$.\n" +
            "2) Déterminer l'équation de $(D')$ perpendiculaire à $(\\Delta)$ passant par $A$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Parallélisme de deux droites :")}`,
          `${green("Propriété :")} Soient $(D) : y = mx + p$ et $(D') : y = m'x + p'$.\n` +
            "$$(D) // (D') \\iff m = m'$$",
          `${red("4) Perpendicularité (repère orthonormé) :")}`,
          `${green("Propriété :")} Dans un repère **orthonormé**, soient $(D) : y = mx + p$ et $(D') : y = m'x + p'$ (avec $m \\neq 0, m' \\neq 0$) :\n` +
            "$$(D) \\perp (D') \\iff m \\times m' = -1$$\n" +
            `${green("Exemple :")} Si $(\\Delta)$ a pour pente $m = 3$, toute perpendiculaire $(D')$ a pour pente $m' = -\\frac{1}{3}$ car $3 \\times \\left(-\\frac{1}{3}\\right) = -1$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant distance, milieu et équation d'une droite (équation de médiatrice, hauteur d'un triangle, alignement de points)."
      ),
    ],
  },

  // 3AC-S2-15
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions linéaires et affines",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer l'image d'un nombre et l'antécédent d'un nombre par une fonction linéaire $f(x)=ax$ ou affine $g(x)=ax+b$.\n- Déterminer le coefficient d'une fonction linéaire ($a = \\frac{f(x)}{x}$) et d'une fonction affine ($a = \\frac{g(x_1)-g(x_2)}{x_1-x_2}$).\n- Représenter graphiquement une fonction linéaire ou affine et effectuer des lectures graphiques.",
    programContents:
      "- Fonction linéaire $f(x) = ax$ et lien avec la proportionnalité.\n- Représentation graphique d'une fonction linéaire (droite passant par $O$).\n- Fonction affine $g(x) = ax + b$ et accroissement proportionnel.\n- Représentation graphique et lecture graphique.",
    pedagogicalGuidelines:
      "Lier explicitement $g(x)=ax+b$ à l'équation réduite d'une droite $y=ax+b$. Les fonctions paraboliques/hyperboliques et les limites/dérivées sont hors programme.",
    prerequisites:
      "- Proportionnalité (1AC/2AC), équations du 1er degré et équation d'une droite.",
    extensions:
      "- Généralités sur les fonctions, fonction carré et homographique (Tronc Commun / 1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Partir d'un tableau de proportionnalité (périmètre d'un carré, vitesse constante) pour définir la fonction linéaire $f(x) = ax$ et sa droite passant par $O$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonction linéaire (définition, coefficient) :")}\n${red("2) Représentation graphique d'une fonction linéaire :")}`,
          evalEnseignant:
            "- Proposer des calculs d'images, d'antécédents et la détermination de $f(x)$ à partir d'un point.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un robinet remplit un réservoir à raison de $12\\text{ L/min}$. On note $V(t)$ le volume d'eau versé après $t$ minutes.\n` +
            "1) Exprimer $V(t)$ en fonction de $t$. Calculer $V(5)$ et résoudre $V(t) = 84$.\n" +
            "2) Placer les points $(t; V(t))$ dans un repère : que remarque-t-on ?",
          `${red("Application :")} 1) Soit $f(x) = -\\frac{3}{2}x$. Calculer $f(4)$, $f(-2)$ et l'antécédent de $9$.\n` +
            "2) $h$ est une fonction linéaire telle que $h(3) = -12$. Déterminer $h(x)$ puis tracer sa représentation graphique.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Fonction linéaire :")}`,
          `${green("Définition :")} Soit $a \\in \\mathbb{R}$. La relation qui à tout nombre réel $x$ associe le nombre $ax$ s'appelle une **fonction linéaire** de coefficient $a$, notée $f : x \\mapsto ax$ ou $f(x) = ax$.\n` +
            "• $f(x)$ est l'**image** de $x$ par $f$ ; $x$ est un **antécédent** de $f(x)$.",
          `${green("Propriété du coefficient :")} Pour tout $x \\neq 0$, $a = \\frac{f(x)}{x}$.`,
          `${red("2) Représentation graphique :")}`,
          `${green("Propriété :")} Dans un repère $(O; I; J)$, la représentation graphique d'une fonction linéaire $f(x) = ax$ est une **droite passant par l'origine $O(0;0)$** et le point $A(1; a)$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire $g(x) = ax + b$ (abonnement + consommation) et démontrer la formule de proportionnalité des accroissements $a = \\frac{g(x_1) - g(x_2)}{x_1 - x_2}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Fonction affine (définition et coefficient) :")}\n${red("4) Représentation graphique et lecture :")}`,
          evalEnseignant:
            "- Proposer de déterminer $g(x)$ connaissant deux images puis de tracer et lire graphiquement.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un taxi facture $7{,}5\\text{ DH}$ de prise en charge puis $4\\text{ DH}$ par kilomètre parcouru.\n` +
            "1) Exprimer le prix $P(x)$ en fonction de la distance $x$ (en km).\n" +
            "2) Vérifier que $\\frac{P(5) - P(2)}{5 - 2} = 4$." +
            ggbBlock({
              type: "plot",
              caption: "Représentation de f(x) = 2x (linéaire) et g(x) = 2x + 1 (affine)",
              xMin: -3,
              xMax: 4,
              yMin: -4,
              yMax: 7,
              grid: true,
              functions: [
                { expr: "2*x", label: "f(x)=2x", color: "#16a34a" },
                { expr: "2*x + 1", label: "g(x)=2x+1", color: "#2563eb" },
              ],
            }),
          `${red("Application :")} $g$ est une fonction affine telle que $g(2) = 5$ et $g(-1) = -4$.\n` +
            "1) Déterminer l'expression de $g(x)$.\n2) Tracer la droite $(D_g)$ et lire l'antécédent de $3$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Fonction affine :")}`,
          `${green("Définition :")} Soient $a, b \\in \\mathbb{R}$. La fonction définie par $g(x) = ax + b$ est une **fonction affine** ($a$ est le coefficient directeur, $b$ l'ordonnée à l'origine).\n` +
            "• Si $b = 0$, $g$ est linéaire. • Si $a = 0$, $g(x) = b$ est constante.",
          `${green("Propriété des accroissements :")} Pour tous réels distincts $x_1 \\neq x_2$ :\n` +
            "$$a = \\frac{g(x_1) - g(x_2)}{x_1 - x_2}$$",
          `${red("4) Représentation graphique :")}`,
          "La représentation graphique de $g(x) = ax + b$ est la droite d'équation $y = ax + b$, passant par $(0; b)$. Pour trouver l'antécédent de $k$ graphiquement, on résout $g(x) = k$ par projection sur l'axe des abscisses.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant fonctions linéaires/affines, pourcentages (augmentation/réduction de $t\\% \\iff x \\mapsto (1\\pm \\frac{t}{100})x$) et comparaison graphique de deux tarifs."
      ),
    ],
  },

  // 3AC-S2-16
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître l'orthogonalité d'une droite et d'un plan dans des solides usuels.\n- Calculer des longueurs, aires et volumes dans l'espace à l'aide des théorèmes de Pythagore et de Thalès.\n- Appliquer l'effet d'un agrandissement ou d'une réduction de rapport $k$ sur les longueurs ($k$), les aires ($k^2$) et les volumes ($k^3$).",
    programContents:
      "- Orthogonalité d'une droite et d'un plan dans l'espace.\n- Application de Pythagore et Thalès dans des solides (pavé droit, prisme, cylindre, pyramide, cône).\n- Agrandissement et réduction (conservation des angles, facteurs $k$, $k^2$, $k^3$, sections planes).",
    pedagogicalGuidelines:
      "Insister sur la multiplication par $k^2$ pour les aires et par $k^3$ pour les volumes, notamment lors de sections de pyramides ou de cônes parallèlement à la base. Le produit scalaire et vectoriel dans l'espace sont hors programme.",
    prerequisites:
      "- Pyramide et cône (2AC), prisme et cylindre (1AC), Pythagore et Thalès (3AC S1).",
    extensions:
      "- Géométrie analytique dans l'espace (1BAC SM / 2BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Observer sur un pavé droit la condition d'orthogonalité entre une droite et un plan.\n- Mobiliser Pythagore dans l'espace pour calculer une diagonale ou une hauteur.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Orthogonalité droite-plan dans l'espace :")}\n${red("2) Calculs de longueurs et volumes dans les solides :")}`,
          evalEnseignant:
            "- Proposer des calculs dans un cube, un pavé droit et une pyramide.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCDEFGH$ un pavé droit tel que $AB = 4\\text{ cm}$, $BC = 3\\text{ cm}$ et $AE = 5\\text{ cm}$.\n` +
            "1) Quelle est la position de l'arête $(AE)$ par rapport à $(AB)$ et $(AD)$ ? Qu'en déduit-on pour $(AE)$ et le plan $(ABCD)$ ?\n" +
            "2) Calculer $AC$ dans le triangle $ABC$, puis la grande diagonale $EC$ dans le triangle $EAC$." +
            ggbBlock({
              type: "geometry",
              caption: "Pavé droit dans l'espace ABCDEFGH et grande diagonale EC",
              xRange: [-0.8, 6.2],
              yRange: [-0.6, 4.8],
              ggbCommands: [
                "A=(0.4,0.4)",
                "B=(3.6,0.4)",
                "C=(4.8,1.5)",
                "D=(1.6,1.5)",
                "E=(0.4,3.4)",
                "F=(3.6,3.4)",
                "G=(4.8,4.5)",
                "H=(1.6,4.5)",
                "s1 = Segment(A,B)",
                "s2 = Segment(B,C)",
                "s3 = Segment(C,D)",
                "s4 = Segment(D,A)",
                "s5 = Segment(E,F)",
                "s6 = Segment(F,G)",
                "s7 = Segment(G,H)",
                "s8 = Segment(H,E)",
                "s9 = Segment(A,E)",
                "s10 = Segment(B,F)",
                "s11 = Segment(C,G)",
                "s12 = Segment(D,H)",
                "d = Segment(E,C)",
                "SetColor(d,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Dans un cube $ABCDEFGH$ d'arête $6\\text{ cm}$, calculer le volume de la pyramide $EABCD$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Orthogonalité d'une droite et d'un plan :")}`,
          `${green("Propriété :")} Une droite $(D)$ est **perpendiculaire (orthogonale) à un plan $(P)$** en un point $O$ si elle est perpendiculaire à **deux droites sécantes** contenues dans $(P)$.\n` +
            `${green("Conséquence :")} Si $(D) \\perp (P)$, alors $(D)$ est orthogonale à **toute droite** contenue dans $(P)$.`,
          `${red("2) Rappel des volumes usuels :")}\n` +
            "• **Prisme droit / Cylindre :** $V = \\mathcal{B} \\times h$ ($V_{\\text{pavé}} = L \\times \\ell \\times h$, $V_{\\text{cyl}} = \\pi r^2 h$).\n" +
            "• **Pyramide / Cône :** $V = \\frac{1}{3} \\mathcal{B} \\times h$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Calculer l'effet d'un facteur $k$ sur le volume d'un cube ou d'une pyramide coupée parallèlement à sa base, afin d'établir $k$, $k^2$, $k^3$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Agrandissement et réduction ($k, k^2, k^3$) :")}\n${red("4) Section d'une pyramide ou d'un cône par un plan :")}`,
          evalEnseignant:
            "- Proposer des calculs d'aires et de volumes réduits (et volume de tronc de pyramide/cône).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On multiplie par $k = 2$ les arêtes d'un cube de côté $3\\text{ cm}$.\n` +
            "Par combien sont multipliés : le périmètre d'une face ? L'aire d'une face ? Le volume du cube ?",
          `${red("Application :")} Une pyramide $SABCD$ a une hauteur $SO = 12\\text{ cm}$ et une base d'aire $36\\text{ cm}^2$. On la coupe par un plan parallèle à sa base passant par $O' \\in [SO]$ tel que $SO' = 4\\text{ cm}$.\n` +
            "1) Calculer le coefficient de réduction $k$.\n2) Calculer l'aire de la section et le volume de la petite pyramide puis du tronc de pyramide.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Agrandissement et réduction :")}`,
          `${green("Définition :")} Lorsqu'on multiplie toutes les longueurs d'une figure ou d'un solide par un réel $k > 0$ :\n` +
            "• si $k > 1$, c'est un **agrandissement** ; • si $0 < k < 1$, c'est une **réduction**.",
          `${green("Théorème fondamental :")} Lors d'un agrandissement ou d'une réduction de rapport $k$ :\n` +
            "1) Les **longueurs** sont multipliées par **$k$** ($L' = k \\times L$).\n" +
            "2) Les **aires** sont multipliées par **$k^2$** ($\\mathcal{A}' = k^2 \\times \\mathcal{A}$).\n" +
            "3) Les **volumes** sont multipliés par **$k^3$** ($V' = k^3 \\times V$).\n" +
            "4) Les mesures des **angles** sont conservées.",
          `${red("4) Section parallèle à la base :")}\n` +
            "La section d'une pyramide (ou d'un cône) par un plan parallèle à sa base est une **réduction** de la base de rapport $k = \\frac{SO'}{SO}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant orthogonalité, théorème de Pythagore/Thalès dans l'espace et réduction d'une pyramide ou d'un cône."
      ),
    ],
  },

  // 3AC-S2-17
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les paramètres de position : moyenne arithmétique, mode (ou classe modale) et médiane d'une série statistique discrète ou regroupée en classes.\n- Utiliser les effectifs cumulés croissants et fréquences cumulées croissantes.\n- Comparer la dispersion de deux séries statistiques à partir de l'étendue ou de l'écart autour de la moyenne.",
    programContents:
      "- Rappels sur effectifs, fréquences et valeurs cumulées.\n- Paramètres de position : moyenne arithmétique, mode, médiane (cas discret et classes).\n- Approche intuitive de la dispersion (étendue).",
    pedagogicalGuidelines:
      "Expliquer soigneusement la détermination de la médiane pour un effectif total pair et impair, ainsi que par interpolation linéaire ou classe médiane pour les séries continues. La variance et l'écart-type sont réservés au Tronc Commun.",
    prerequisites:
      "- Tableaux statistiques, ECC, fréquences et moyenne pondérée (2AC).",
    extensions:
      "- Variance, écart-type et quartiles (Tronc Commun).\n- Probabilités (2BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver le calcul des effectifs cumulés croissants (ECC) et introduire la moyenne, le mode et la médiane (discrète).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Rappels et moyenne arithmétique :")}\n${red("2) Mode et médiane d'une série discrète :")}`,
          evalEnseignant:
            "- Proposer deux séries (effectif total pair et impair) pour calculer moyenne, mode et médiane.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un professeur relève les notes d'un groupe de $11$ élèves : $7 ; 9 ; 10 ; 10 ; 11 ; 12 ; 13 ; 14 ; 14 ; 14 ; 18$.\n` +
            "1) Quelle est la note la plus fréquente ?\n2) Quelle note partage ce groupe ordonné en deux groupes de même effectif ?\n3) Que fait-on si un $12^{\\text{e}}$ élève obtient $16$ ?",
          `${red("Application :")} Le nombre d'enfants par famille dans un immeuble est : $0$ ($3$ fois), $1$ ($7$ fois), $2$ ($9$ fois), $3$ ($4$ fois), $4$ ($2$ fois).\n` +
            "Dresser le tableau avec ECC, puis calculer la moyenne, le mode et la médiane.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Rappels :")}`,
          "• La **moyenne** d'une série est $m = \\frac{\\sum n_i x_i}{N}$. L'**effectif cumulé croissant** (ECC) de $x_i$ est le nombre d'individus ayant une valeur $\\le x_i$.",
          `${red("2) Mode et médiane (série discrète) :")}`,
          `${green("Définition (Mode) :")} Le **mode** d'une série statistique est toute valeur du caractère correspondant au **plus grand effectif**.`,
          `${green("Définition (Médiane $M$) :")} Dans une série ordonnée par valeurs croissantes :\n` +
            "• Si l'effectif total $N$ est **impair**, la médiane est la valeur de rang $\\frac{N+1}{2}$ (c'est-à-dire la première valeur dont l'ECC $\\ge \\frac{N+1}{2}$).\n" +
            "• Si $N$ est **pair**, la médiane est la demi-somme des valeurs de rangs $\\frac{N}{2}$ et $\\frac{N}{2}+1$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Traiter les séries regroupées en classes (classe modale et classe médiane).\n- Comparer deux séries de même moyenne pour faire émerger la notion de dispersion et l'étendue.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Série regroupée en classes :")}\n${red("4) Notion de dispersion (étendue) :")}`,
          evalEnseignant:
            "- Proposer une comparaison de deux élèves ou deux ateliers ayant même moyenne mais dispersions différentes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Deux élèves ont la même moyenne $12$ sur $5$ devoirs :\n` +
            "• Salma : $11 ; 12 ; 12 ; 12 ; 13$ ; • Karim : $4 ; 8 ; 12 ; 17 ; 19$.\n" +
            "Comparer la régularité de leurs résultats en calculant l'écart entre la plus grande et la plus petite note.",
          `${red("Application :")} Les salaires (en DH) de $40$ employés sont : $[3000;4000[$ ($10$), $[4000;5000[$ ($14$), $[5000;6000[$ ($10$), $[6000;7000[$ ($6$).\n` +
            "1) Calculer le salaire moyen. 2) Déterminer la classe modale et la classe médiane.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Série regroupée en classes :")}`,
          "• La **classe modale** est la classe d'effectif maximal (si les classes ont même amplitude).\n" +
            "• La **classe médiane** est la première classe dont l'effectif cumulé croissant est supérieur ou égal à $\\frac{N}{2}$ (ou fréquence cumulée $\\ge 50\\%$).",
          `${red("4) Dispersion d'une série statistique :")}`,
          `${green("Définition (Étendue) :")} L'**étendue** $e = x_{\\max} - x_{\\min}$ mesure l'écart maximal entre les valeurs.\n` +
            `${green("Propriété :")} Entre deux séries de même moyenne, celle dont les valeurs sont les plus regroupées autour de la moyenne (plus faible étendue) est dite **moins dispersée** (plus homogène).`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de brevet/examen régional combinant tableaux incomplets à compléter, calcul de pourcentages, moyenne, médiane et interprétation de dispersion."
      ),
    ],
  },
];
