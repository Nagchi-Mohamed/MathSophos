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

const LEVEL = EducationalLevel.LYCEE_TC;
const STREAM = "TC_SCIENCES";
const TEXTBOOK = "An-Najah / Al Moufid en Mathématiques TCS";

export const FICHES_TC_S1: FicheSeedRecord[] = [
  // =========================================================================
  // TC-S1-01 : Arithmétique dans N (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Arithmétique dans N",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser les notions de parité ($n = 2k$ ou $n = 2k+1$), de divisibilité, de diviseur et de multiple dans $\\mathbb{N}$ pour démontrer des propriétés arithmétiques.\n- Appliquer les critères de divisibilité par $2, 3, 4, 5, 9$ et étudier la divisibilité d'expressions algébriques dépendant de $n$.\n- Tester si un entier naturel $n \\ge 2$ est premier (arrêt à $\\sqrt{n}$) et décomposer tout entier en produit de facteurs premiers.\n- Déterminer et utiliser le $\\text{PGCD}(a;b)$ et le $\\text{PPCM}(a;b)$ (via décomposition ou algorithme d'Euclide) et résoudre des problèmes concrets.",
    programContents:
      "- Ensemble $\\mathbb{N}$, nombres pairs et impairs, propriétés de parité.\n- Multiples et diviseurs dans $\\mathbb{N}$, critères de divisibilité.\n- Nombres premiers, crible d'Ératosthène, test de primalité et théorème fondamental de décomposition.\n- Plus Grand Commun Diviseur ($a \\wedge b$) et Plus Petit Commun Multiple ($a \\vee b$).",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, initier aux méthodes de démonstration arithmétique par disjonction des cas ($n = 2k$ ou $n = 2k+1$) et par recherche de diviseurs communs. Respecter impérativement la frontière : les congruences modulo $n$, les théorèmes de Bézout et de Gauss relèvent exclusivement de la 1ère et 2ème Bac Sciences Mathématiques.",
    prerequisites:
      "- Division euclidienne, critères de divisibilité, multiples et diviseurs (Collège).\n- Identités remarquables et factorisation.",
    extensions:
      "- Arithmétique dans $\\mathbb{Z}$ (1BAC SM et 2BAC SM).\n- Polynômes et divisibilité.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler l'écriture générale d'un entier pair et d'un entier impair dans $\\mathbb{N}$",
          tissageEnseignant:
            "- Faire conjecturer et démontrer par disjonction des cas la parité de $n(n+1)$ et de sommes/produits\n- Formaliser la relation de divisibilité $b = k \\cdot a$ ($k \\in \\mathbb{N}$) et la règle $d\\mid a$ et $d\\mid b \\implies d\\mid(a\\pm b)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Parité dans $\\mathbb{N}$ :")}\n${green("- Définitions et propriétés :")}\n${red("II. Divisibilité, multiples et diviseurs dans $\\mathbb{N}$ :")}`,
          evalEnseignant:
            "- Proposer des études de parité ($n^2+3n+5$, $(-1)^n$) et des recherches d'entiers $n$ tels que $(n+3)\\mid 15$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $n \\in \\mathbb{N}$. On considère $A = n(n + 1)$ et $B = n^2 + 3n + 5$.\n` +
            "1) Calculer $A$ et $B$ pour $n = 0, 1, 2, 3$. Quelle conjecture émettre sur la parité de $A$ et de $B$ ?\n" +
            "2) En distinguant les deux cas ($n = 2k$ et $n = 2k + 1$, $k \\in \\mathbb{N}$), démontrer que $A$ est toujours **pair** et $B$ toujours **impair**.",
          `${red("Application :")} 1) Étudier la parité de : $X = 6n + 4$ ; $Y = (2n + 1)^2 - 1$ ; $Z = 3n^2 - n + 7$.\n` +
            "2) Déterminer tous les entiers naturels $n$ tels que $n + 2$ divise $12$, puis tels que $\\frac{n + 7}{n + 1} \\in \\mathbb{N}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Parité dans $\\mathbb{N}$ :")}`,
          `${green("Définition :")} Un entier naturel $n \\in \\mathbb{N}$ est :\n` +
            "• **pair** s'il existe $k \\in \\mathbb{N}$ tel que $n = 2k$ ;\n" +
            "• **impair** s'il existe $k \\in \\mathbb{N}$ tel que $n = 2k + 1$.",
          `${green("Propriétés :")} • La somme de deux entiers de **même parité** est paire ; de parités contraires est impaire.\n` +
            "• Le produit de deux entiers consécutifs $n(n+1)$ est **toujours pair**.\n" +
            "• $n^2$ a toujours la même parité que $n$.",
          `${red("II. Divisibilité dans $\\mathbb{N}$ :")}`,
          `${green("Définition :")} Soient $a \\in \\mathbb{N}^*$ et $b \\in \\mathbb{N}$. On dit que **$a$ divise $b$** (noté $a \\mid b$, ou $b$ est multiple de $a$) s'il existe $k \\in \\mathbb{N}$ tel que $b = k \\cdot a$.\n` +
            `${green("Propriétés :")} • Si $d \\mid a$ et $d \\mid b$, alors $d \\mid (a + b)$ et $d \\mid (a - b)$ ($a \\ge b$).\n` +
            "• Exemple : $\\frac{n+7}{n+1} = \\frac{(n+1)+6}{n+1} = 1 + \\frac{6}{n+1} \\in \\mathbb{N} \\iff (n+1) \\mid 6 \\iff n \\in \\{0; 1; 2; 5\\}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Citer les nombres premiers inférieurs à $30$",
          tissageEnseignant:
            "- Expliquer le critère d'arrêt à $\\sqrt{n}$ pour tester la primalité d'un entier\n- Énoncer le théorème fondamental de décomposition en facteurs premiers",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Nombres premiers et décomposition en facteurs premiers :")}\n${green("- Définition et test de primalité :")}\n${green("- Théorème fondamental et exemples :")}`,
          evalEnseignant:
            "- Proposer des tests de primalité ($179$, $247$, $317$) et décompositions d'entiers",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On veut savoir si $137$ est premier.\n` +
            "1) Tester la divisibilité de $137$ par les nombres premiers $2, 3, 5, 7, 11$.\n" +
            "2) Pourquoi n'est-il pas utile de tester les nombres premiers $\\ge 13$ (remarquer que $13^2 = 169 > 137$) ?",
          `${red("Application :")} 1) Tester si les entiers $179$, $221$ et $257$ sont premiers.\n` +
            "2) Décomposer en produit de facteurs premiers $a = 360$, $b = 540$ et $c = 2520$.\n" +
            "3) En déduire le plus petit entier naturel $k$ tel que $360 \\times k$ soit le carré d'un entier.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Nombres premiers et décomposition :")}`,
          `${green("Définition :")} Un entier naturel $p \\ge 2$ est **premier** s'il admet exactement deux diviseurs positifs distincts : $1$ et $p$. *(Attention : $1$ n'est pas premier ; $2$ est le seul nombre premier pair.)*`,
          `${green("Critère de primalité :")} Pour savoir si $n \\ge 2$ est premier, on teste sa divisibilité par les nombres premiers $p$ tels que **$p^2 \\le n$**. Si aucun ne divise $n$, alors $n$ est premier.`,
          `${green("Théorème fondamental :")} Tout entier naturel $n \\ge 2$ se décompose de manière **unique** (à l'ordre près) en produit de facteurs premiers :\n` +
            "$$n = p_1^{\\alpha_1} \\times p_2^{\\alpha_2} \\times \\dots \\times p_r^{\\alpha_r}$$\n" +
            `${green("Exemple :")} $360 = 2^3 \\times 3^2 \\times 5$ et $540 = 2^2 \\times 3^3 \\times 5$. Pour que $360 \\times k = 2^3 \\times 3^2 \\times 5 \\times k$ soit un carré parfait (exposants pairs), le plus petit $k$ est $2 \\times 5 = 10$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Donner tous les diviseurs communs de $24$ et $36$",
          tissageEnseignant:
            "- Définir le PGCD ($a \\wedge b$) et le PPCM ($a \\vee b$) via la décomposition en facteurs premiers\n- Relier $\\text{PGCD}(a;b) \\times \\text{PPCM}(a;b) = a \\times b$ et définir les entiers premiers entre eux",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. PGCD et PPCM dans $\\mathbb{N}$ :")}\n${green("- Méthode par décomposition en facteurs premiers :")}\n${green("- Entiers premiers entre eux et relation $\\text{PGCD} \\times \\text{PPCM} = ab$ :")}`,
          evalEnseignant:
            "- Proposer des calculs de PGCD/PPCM et un problème concret d'engrenages ou de dallage maximal",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À partir de $360 = 2^3 \\times 3^2 \\times 5$ et $540 = 2^2 \\times 3^3 \\times 5$ :\n` +
            "1) Écrire la décomposition du plus grand diviseur commun et du plus petit multiple commun de $360$ et $540$.\n" +
            "2) Vérifier que $\\text{PGCD}(360; 540) \\times \\text{PPCM}(360; 540) = 360 \\times 540$.",
          `${red("Application :")} 1) Calculer $\\text{PGCD}(840; 588)$ et $\\text{PPCM}(840; 588)$, puis rendre irréductible la fraction $\\frac{588}{840}$.\n` +
            "2) Calculer $\\sqrt{840 \\times 588}$ à l'aide des décompositions en facteurs premiers.\n" +
            "3) Vérifier si $45$ et $28$ sont premiers entre eux.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. PGCD et PPCM dans $\\mathbb{N}$ :")}`,
          `${green("Règles par décomposition en facteurs premiers :")}\n` +
            "• **$a \\wedge b = \\text{PGCD}(a; b)$ :** produit des facteurs premiers **communs** à $a$ et $b$, affectés chacun du **plus petit** exposant.\n" +
            "• **$a \\vee b = \\text{PPCM}(a; b)$ :** produit de **tous** les facteurs premiers présents dans $a$ ou $b$, affectés chacun du **plus grand** exposant.",
          `${green("Propriétés :")}\n` +
            "• $\\text{PGCD}(a;b) \\times \\text{PPCM}(a;b) = a \\times b$.\n" +
            "• Deux entiers $a$ et $b$ sont **premiers entre eux** lorsque $\\text{PGCD}(a; b) = 1$.",
          `${green("Exemple :")} Avec $360 = 2^3 \\times 3^2 \\times 5$ et $540 = 2^2 \\times 3^3 \\times 5$ :\n` +
            "• $\\text{PGCD}(360; 540) = 2^2 \\times 3^2 \\times 5 = 180$ ;\n" +
            "• $\\text{PPCM}(360; 540) = 2^3 \\times 3^3 \\times 5 = 1080$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Tester si $239$ et $299$ sont premiers. Décomposer $1260$ et $1980$ puis trouver leur PGCD et leur PPCM.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Montrer que pour tout $n \\in \\mathbb{N}$, $n(n+1)(n+2)$ est un multiple de $6$ (utiliser parité et divisibilité par $3$ via $3k, 3k+1, 3k+2$).\n" +
            "• **Exercice 3 :** Déterminer tous les couples $(x; y) \\in \\mathbb{N}^2$ tels que $x^2 - y^2 = 21$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Un artisan souhaite carreler une terrasse rectangulaire de $4{,}20\\text{ m}$ sur $3{,}30\\text{ m}$ avec des carreaux carrés de côté entier $c$ (en $\\text{cm}$) sans aucune découpe. Quelle est la dimension maximale d'un carreau et combien en faudra-t-il ?",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S1-02 : Calcul vectoriel dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul vectoriel dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser les opérations sur les vecteurs (somme, opposé, relation de Chasles) et simplifier des expressions vectorielles.\n- Définir et utiliser la multiplication d'un vecteur par un réel $k\\vec{u}$ et ses propriétés algébriques.\n- Caractériser la colinéarité de deux vecteurs ($\\vec{v} = k\\vec{u}$) et l'appliquer pour démontrer l'alignement de trois points ou le parallélisme de deux droites.\n- Utiliser les caractérisations vectorielles du milieu d'un segment et du centre de gravité d'un triangle.",
    programContents:
      "- Égalité de deux vecteurs, somme vectorielle, opposé, relation de Chasles.\n- Multiplication d'un vecteur par un nombre réel $k$ et règles de calcul.\n- Colinéarité de deux vecteurs, alignement de trois points et parallélisme.\n- Caractérisations du milieu d'un segment et du centre de gravité.",
    pedagogicalGuidelines:
      "Entraîner systématiquement à utiliser la relation de Chasles pour transformer une égalité vectorielle donnée et en déduire la colinéarité de deux vecteurs $\\overrightarrow{AM} = k\\overrightarrow{AB}$. Respecter les limites du programme : le barycentre de points pondérés relève de la 1ère Bac.",
    prerequisites:
      "- Vecteurs et translation (2AC et 3AC).\n- Règles de calcul sur les réels et parallélogramme.",
    extensions:
      "- La projection dans le plan et la droite dans le plan (TC).\n- Barycentre et produit scalaire (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Construire $\\overrightarrow{AB} + \\overrightarrow{AD}$ et simplifier $\\overrightarrow{AB} - \\overrightarrow{CB} + \\overrightarrow{CA}$",
          tissageEnseignant:
            "- Consolider égalité, somme, relation de Chasles et vecteur opposé\n- Introduire les propriétés algébriques de $k\\vec{u}$ ($k(k'\\vec{u})=(kk')\\vec{u}$, distributivité)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Rappels et opérations sur les vecteurs :")}\n${red("II. Multiplication d'un vecteur par un réel :")}`,
          evalEnseignant:
            "- Proposer des simplifications d'expressions vectorielles et constructions de points définis vectoriellement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle quelconque.\n` +
            "1) Construire les points $M$ et $N$ tels que $\\overrightarrow{AM} = 2\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{AN} = \\frac{1}{2}\\overrightarrow{AB} - \\overrightarrow{BC}$.\n" +
            "2) Simplifier : $\\vec{u} = 2(\\vec{a} - 3\\vec{b}) - 3(2\\vec{a} + \\vec{b})$.",
          `${red("Application :")} Soit $ABCD$ un parallélogramme. Construire $E$ et $F$ tels que $\\overrightarrow{AE} = \\frac{3}{2}\\overrightarrow{AB}$ et $\\overrightarrow{AF} = 3\\overrightarrow{AD}$, puis exprimer $\\overrightarrow{CE}$ et $\\overrightarrow{CF}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AD}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Rappels vectoriels :")}`,
          "• $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD$ parallélogramme.\n" +
            "• **Relation de Chasles :** $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ ; vecteur opposé : $\\overrightarrow{BA} = -\\overrightarrow{AB}$.",
          `${red("II. Multiplication d'un vecteur par un réel :")}`,
          `${green("Définition :")} Soit $\\vec{u} \\neq \\vec{0}$ et $k \\in \\mathbb{R}^*$. Le vecteur $k\\vec{u}$ a :\n` +
            "• la **même direction** que $\\vec{u}$ ;\n" +
            "• le **même sens** que $\\vec{u}$ si $k > 0$, et le **sens contraire** si $k < 0$ ;\n" +
            "• pour norme **$|k| \\cdot \\|\\vec{u}\\|$**. *(Si $k=0$ ou $\\vec{u}=\\vec{0}$, $k\\vec{u}=\\vec{0}$.)*",
          `${green("Règles de calcul :")} Pour tous réels $k, k'$ et vecteurs $\\vec{u}, \\vec{v}$ :\n` +
            "• $k(\\vec{u} + \\vec{v}) = k\\vec{u} + k\\vec{v}$ ; $(k + k')\\vec{u} = k\\vec{u} + k'\\vec{u}$ ; $k(k'\\vec{u}) = (kk')\\vec{u}$.\n" +
            "• $k\\vec{u} = \\vec{0} \\iff k = 0 \\text{ ou } \\vec{u} = \\vec{0}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Tracer un vecteur $\\vec{u}$ puis $\\vec{v} = -\\frac{3}{2}\\vec{u}$",
          tissageEnseignant:
            "- Définir la colinéarité de deux vecteurs et l'utiliser pour caractériser alignement de 3 points et parallélisme de 2 droites\n- Traiter des démonstrations complètes par décomposition sur une base $(\\overrightarrow{AB}, \\overrightarrow{AC})$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Colinéarité de deux vecteurs :")}\n${green("- Définition :")}\n${green("- Applications (alignement et parallélisme) et exemple rédigé :")}`,
          evalEnseignant:
            "- Proposer des démonstrations d'alignement et de parallélisme dans un triangle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans le parallélogramme $ABCD$ de l'application précédente ($\\overrightarrow{AE} = \\frac{3}{2}\\overrightarrow{AB}$, $\\overrightarrow{AF} = 3\\overrightarrow{AD}$) :\n` +
            "1) Montrer que $\\overrightarrow{CE} = \\frac{1}{2}\\overrightarrow{AB} - \\overrightarrow{AD}$ et $\\overrightarrow{CF} = -\\overrightarrow{AB} + 2\\overrightarrow{AD}$.\n" +
            "2) Trouver le réel $k$ tel que $\\overrightarrow{CF} = k\\overrightarrow{CE}$. Que conclure pour les points $C, E, F$ ?" +
            ggbBlock({
              type: "geometry",
              caption: "Alignement de C, E et F par colinéarité vectorielle",
              xRange: [-0.8, 5.6],
              yRange: [-0.8, 4.2],
              ggbCommands: [
                "A=(0,0)",
                "B=(3.2,0)",
                "D=(0.8,1.2)",
                "C=(4.0,1.2)",
                "E=(4.8,0)",
                "F=(2.4,3.6)",
                "p = Polygon(A,B,C,D)",
                "l1 = Line(A,B)",
                "l2 = Line(A,D)",
                "d = Line(E,F)",
                "SetColor(d,\"#dc2626\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("III. Colinéarité de deux vecteurs :")}`,
          `${green("Définition :")} Deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** s'il existe un réel $k \\in \\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$ ou $\\vec{u} = k\\vec{v}$. *(Le vecteur nul $\\vec{0}$ est colinéaire à tout vecteur.)*`,
          `${green("Théorèmes géométriques fondamentaux :")}\n` +
            "1) **Alignement :** Trois points $A, B, C$ sont **alignés** si et seulement si les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont **colinéaires** ($\\exists k \\in \\mathbb{R},\\; \\overrightarrow{AC} = k\\overrightarrow{AB}$).\n" +
            "2) **Parallélisme :** Deux droites $(AB)$ et $(CD)$ sont **parallèles** si et seulement si les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont **colinéaires**.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Soit $ABC$ un triangle. On place $M$ et $N$ tels que $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = \\frac{1}{3}\\overrightarrow{AC}$.\n` +
              "1) Exprimer $\\overrightarrow{MN}$ en fonction de $\\overrightarrow{BC}$.\n" +
              "2) En déduire que $(MN) // (BC)$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemple résolu (Méthode de démonstration) :")} On applique Chasles :\n` +
              "$\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AN} = -\\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC} = \\frac{1}{3}(\\overrightarrow{BA} + \\overrightarrow{AC}) = \\frac{1}{3}\\overrightarrow{BC}$.\n" +
              "Les vecteurs $\\overrightarrow{MN}$ et $\\overrightarrow{BC}$ sont donc colinéaires, d'où **$(MN) // (BC)$** *(démonstration vectorielle de Thalès !)*. ",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Exprimer $I$ milieu de $[AB]$ par une égalité vectorielle",
          tissageEnseignant:
            "- Établir les 4 caractérisations du milieu d'un segment (dont $\\overrightarrow{MI} = \\frac{1}{2}(\\overrightarrow{MA} + \\overrightarrow{MB})$)\n- Démontrer la caractérisation vectorielle du centre de gravité $G$ : $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Milieu d'un segment et centre de gravité :")}\n${green("- Caractérisations du milieu :")}\n${green("- Centre de gravité d'un triangle :")}`,
          evalEnseignant:
            "- Proposer des démonstrations vectorielles mobilisant $\\overrightarrow{MA}+\\overrightarrow{MB}=2\\overrightarrow{MI}$ et $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $I$ le milieu de $[AB]$ et $M$ un point quelconque du plan.\n` +
            "1) En écrivant $\\overrightarrow{MA} = \\overrightarrow{MI} + \\overrightarrow{IA}$ et $\\overrightarrow{MB} = \\overrightarrow{MI} + \\overrightarrow{IB}$, démontrer que $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.\n" +
            "2) Soit $ABC$ un triangle, $A'$ le milieu de $[BC]$, et $G$ le point vérifiant $\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA'}$. Démontrer que $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.",
          `${red("Application :")} Soit $ABC$ un triangle, $G$ son centre de gravité et $M$ un point quelconque du plan. Démontrer que $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("IV. Milieu d'un segment et centre de gravité :")}`,
          `${green("Propriété 1 (Milieu) :")} $I$ est le milieu de $[AB]$ si et seulement si l'une des égalités suivantes est vérifiée :\n` +
            "• $\\overrightarrow{AI} = \\overrightarrow{IB} = \\frac{1}{2}\\overrightarrow{AB}$ ;\n" +
            "• $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$ ;\n" +
            "• Pour tout point $M$ du plan : **$\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$**.",
          `${green("Propriété 2 (Centre de gravité) :")} $G$ est le **centre de gravité** du triangle $ABC$ si et seulement si :\n` +
            "$$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$$\n" +
            "et pour tout point $M$ : $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = 3\\overrightarrow{MG}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle. Construire $E$ et $F$ tels que $\\overrightarrow{AE} = 2\\overrightarrow{AB} - \\overrightarrow{AC}$ et $\\overrightarrow{BF} = \\frac{1}{2}\\overrightarrow{BC} + \\overrightarrow{BA}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un parallélogramme. On place $I$ et $J$ tels que $\\overrightarrow{AI} = \\frac{1}{3}\\overrightarrow{AB}$ et $\\overrightarrow{CJ} = \\frac{2}{3}\\overrightarrow{CD}$. Montrer que $ICJA$ est un parallélogramme (calculer $\\overrightarrow{AJ}$ et $\\overrightarrow{IC}$).\n" +
            "• **Exercice 3 :** Dans un triangle $ABC$, $I$ est le milieu de $[BC]$ et $M$ vérifie $3\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} = \\vec{0}$. Montrer que $A, M, I$ sont alignés.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $ABC$ un triangle, $M$ et $N$ tels que $\\overrightarrow{AM} = \\frac{3}{2}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = 3\\overrightarrow{AC}$, et $I$ le milieu de $[BC]$. Montrer que $(MN)$ et $(AI)$ sont sécantes ou vérifier la colinéarité de $\\overrightarrow{AI}$ et $\\overrightarrow{MN}$ lorsque $\\overrightarrow{AP} = 2\\overrightarrow{AC}$... *(ou montrer avec $\\overrightarrow{BC}$ et $\\overrightarrow{MN}$ selon $P$ tel que $\\overrightarrow{BP} = \\frac{1}{2}\\overrightarrow{BC}$ que $M, N, P$ sont alignés)*. ",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S1-03 : La projection dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "La projection dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire le projeté $M'$ d'un point $M$ sur une droite $(D)$ parallèlement à une droite $(\\Delta)$ (et cas particulier de la projection orthogonale).\n- Connaître et utiliser les propriétés de conservation : milieu d'un segment et coefficient de colinéarité ($\\overrightarrow{AB} = k\\overrightarrow{CD} \\implies \\overrightarrow{A'B'} = k\\overrightarrow{C'D'}$).\n- Démontrer et appliquer le théorème de Thalès vectoriel et classique (direct et réciproque).",
    programContents:
      "- Projection sur une droite $(D)$ parallèlement à une droite $(\\Delta)$ ; projection orthogonale.\n- Conservation du milieu d'un segment et du coefficient de colinéarité.\n- Théorème de Thalès direct et réciproque (formulation vectorielle).",
    pedagogicalGuidelines:
      "Relier la projection à la construction des coordonnées d'un point dans un repère $(O; \\vec{i}; \\vec{j})$ (abscisse = projeté sur $(Ox)$ parallèlement à $(Oy)$). Exploiter la conservation du coefficient de colinéarité pour simplifier la résolution de problèmes de géométrie vectorielle.",
    prerequisites:
      "- Calcul vectoriel et colinéarité (TC).\n- Théorème de Thalès (3AC).",
    extensions:
      "- Produit scalaire par projection orthogonale (TC S2).\n- Géométrie analytique dans le plan (TC S2 / 1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Tracer la droite passant par $M$ et parallèle à $(\\Delta)$, et son intersection avec $(D)$",
          tissageEnseignant:
            "- Définir la projection sur $(D)$ parallèlement à $(\\Delta)$ et le cas particulier de la projection orthogonale\n- Montrer la conservation du milieu d'un segment",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Projection sur une droite parallèlement à une autre :")}\n${green("- Définition et cas orthogonal :")}\n${green("- Conservation du milieu :")}`,
          evalEnseignant:
            "- Proposer des constructions de projetés de sommets d'un parallélogramme ou d'un triangle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $(D)$ et $(\\Delta)$ deux droites sécantes. On considère un segment $[AB]$ et son milieu $I$, et on construit leurs projetés $A', B', I'$ sur $(D)$ parallèlement à $(\\Delta)$.` +
            ggbBlock({
              type: "geometry",
              caption: "Projection de A, I, B sur (D) parallèlement à (Δ) : I' milieu de [A'B']",
              xRange: [-1, 7],
              yRange: [-1, 4.5],
              ggbCommands: [
                "D = Line((0,0),(6,0))",
                "Delta = Line((0,0),(1.2,3))",
                "A=(1,2.2)",
                "B=(4.2,3.4)",
                "I=Midpoint(A,B)",
                "Ap=Intersect(ParallelLine(A,Delta),D)",
                "Bp=Intersect(ParallelLine(B,Delta),D)",
                "Ip=Intersect(ParallelLine(I,Delta),D)",
                "s = Segment(A,B)",
                "p1 = Segment(A,Ap)",
                "p2 = Segment(I,Ip)",
                "p3 = Segment(B,Bp)",
                "SetColor(p1,\"#dc2626\")",
                "SetColor(p2,\"#16a34a\")",
                "SetColor(p3,\"#dc2626\")",
              ],
            }) +
            "1) Quelle est la nature du quadrilatère $ABB'A'$ lorsque $A' \\neq B'$ ?\n" +
            "2) En déduire que $I'$ est le milieu du segment $[A'B']$.",
          `${red("Application :")} Soit $ABC$ un triangle, $I$ le milieu de $[BC]$ et $M$ le milieu de $[AI]$. Les droites parallèles à $(BC)$ passant par $M$ et $A$ (ou parallèles à $(AC)$) coupent $(AB)$ en $M'$ et $C'$. Préciser le projeté de $I$ puis démontrer une égalité de milieux.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Projection sur une droite parallèlement à une autre :")}`,
          `${green("Définition :")} Soient $(D)$ et $(\\Delta)$ deux droites sécantes du plan. Pour tout point $M$, la droite parallèle à $(\\Delta)$ passant par $M$ coupe $(D)$ en un unique point $M'$, appelé **projeté de $M$ sur $(D)$ parallèlement à $(\\Delta)$** (noté $p(M) = M'$).\n` +
            "• Si $M \\in (D)$, alors $p(M) = M$ (les points de $(D)$ sont invariants).\n" +
            "• Si $(D) \\perp (\\Delta)$, on parle de **projection orthogonale** sur $(D)$.",
          `${green("Propriété (Conservation du milieu) :")} Si $A', B', I'$ sont les projetés respectifs de $A, B, I$ sur $(D)$ parallèlement à $(\\Delta)$ et si $I$ est le **milieu** de $[AB]$, alors **$I'$ est le milieu de $[A'B']$** (soit $\\overrightarrow{A'I'} = \\overrightarrow{I'B'}$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Dans $ABC$, exprimer $\\overrightarrow{AM} = k\\overrightarrow{AB}$ puis projeter sur $(AC)$ parallèlement à $(BC)$",
          tissageEnseignant:
            "- Établir le théorème de conservation du coefficient de colinéarité par projection\n- Faire le lien avec le théorème de Thalès direct et réciproque sous forme vectorielle",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Conservation du coefficient de colinéarité et Théorème de Thalès :")}\n${green("- Théorème de conservation :")}\n${green("- Application au théorème de Thalès vectoriel :")}`,
          evalEnseignant:
            "- Proposer des démonstrations vectorielles de colinéarité et de parallélisme utilisant la projection",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle, $M \\in (AB)$ tel que $\\overrightarrow{AM} = \\frac{2}{5}\\overrightarrow{AB}$, et $N$ le projeté de $M$ sur $(AC)$ parallèlement à $(BC)$.\n` +
            "1) Quel est le projeté de $A$ sur $(AC)$ parallèlement à $(BC)$ ? Et celui de $B$ ?\n" +
            "2) En déduire que $\\overrightarrow{AN} = \\frac{2}{5}\\overrightarrow{AC}$.",
          `${red("Application :")} Soit $ABCD$ un trapèze tel que $\\overrightarrow{DC} = \\frac{1}{3}\\overrightarrow{AB}$, et $I$ l'intersection des diagonales $[AC]$ et $[BD]$.\n` +
            "En utilisant la projection sur $(AC)$ parallèlement à $(AD)$ (ou $(BC)$), montrer que $\\overrightarrow{IA} = -3\\overrightarrow{IC}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Conservation du coefficient de colinéarité et Thalès :")}`,
          `${green("Théorème fondamental :")} La projection $p$ sur $(D)$ parallèlement à $(\\Delta)$ **conserve le coefficient de colinéarité** :\n` +
            "Si $\\overrightarrow{AB} = k\\overrightarrow{CD}$ ($k \\in \\mathbb{R}$), alors leurs projetés $A'=p(A), B'=p(B), C'=p(C), D'=p(D)$ vérifient :\n" +
            "$$\\overrightarrow{A'B'} = k\\overrightarrow{C'D'}$$",
          `${green("Conséquence (Thalès vectoriel) :")} Soient $(D)$ et $(D')$ deux droites sécantes en $A$, $M \\in (D)$, $B \\in (D)$ ($B \\neq A$), $N \\in (D')$ et $C \\in (D')$ ($C \\neq A$).\n` +
            "• $(MN) // (BC) \\iff \\exists k \\in \\mathbb{R},\\; \\overrightarrow{AM} = k\\overrightarrow{AB} \\text{ et } \\overrightarrow{AN} = k\\overrightarrow{AC}$.",
          `${green("Exemple résolu (sur l'application) :")} Soit $p$ la projection sur $(AC)$ parallèlement à $(BC)$. On a $p(A)=A, p(B)=C, p(C)=C$. Et comme $(DC)//(AB)$, les projetés vérifient aussi la proportion $\\frac{IC}{IA} = \\frac{DC}{AB} = \\frac{1}{3}$ avec $I \\in [AC]$, d'où $\\overrightarrow{IA} = -3\\overrightarrow{IC}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle, $M \\in [AB]$ tel que $\\overrightarrow{AM} = \\frac{1}{4}\\overrightarrow{AB}$. La parallèle à $(BC)$ passant par $M$ coupe $(AC)$ en $N$, et la parallèle à $(AB)$ passant par $N$ coupe $(BC)$ en $P$. Exprimer $\\overrightarrow{AN}$ en fonction de $\\overrightarrow{AC}$ et $\\overrightarrow{BP}$ en fonction de $\\overrightarrow{BC}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABC$ un triangle, $I$ le milieu de $[BC]$, et $G$ tel que $\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AI}$. On note $A'$ et $G'$ les projetés de $A$ et $G$ sur $(BC)$ parallèlement à $(AC)$... Montrer que $\\overrightarrow{BG'} = \\frac{2}{3}\\overrightarrow{BI}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $ABCD$ un parallélogramme, $E$ tel que $\\overrightarrow{AE} = \\frac{1}{3}\\overrightarrow{AC}$. La parallèle à $(BC)$ passant par $E$ coupe $(AB)$ en $F$, et la parallèle à $(AB)$ passant par $E$ coupe $(AD)$ en $G$. Montrer que $\\overrightarrow{AF} = \\frac{1}{3}\\overrightarrow{AB}$, $\\overrightarrow{AG} = \\frac{1}{3}\\overrightarrow{AD}$ et que $(FG) // (BD)$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S1-04 : Les ensembles de nombres (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les ensembles de nombres",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et distinguer les ensembles $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{D}$, $\\mathbb{Q}$ et $\\mathbb{R}$ ainsi que leurs inclusions ($\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$).\n- Déterminer la nature d'un nombre réel donné (et justifier qu'un rationnel est décimal ssi sa forme irréductible a un dénominateur de la forme $2^p \\cdot 5^q$).\n- Maîtriser les identités remarquables d'ordre 2 et d'ordre 3 : $(a\\pm b)^3$ et $a^3 \\pm b^3$.\n- Simplifier des expressions avec puissances, écriture scientifique, racines carrées et proportions.",
    programContents:
      "- Ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ et inclusions strictes.\n- Critère de reconnaissance d'un nombre décimal et irrationnel ($\\sqrt{2} \\notin \\mathbb{Q}$).\n- Calcul dans $\\mathbb{R}$ : fractions, racines carrées, puissances et écriture scientifique.\n- Identités remarquables du 2nd et du 3e degré.",
    pedagogicalGuidelines:
      "Présenter des exemples concrets différenciant chaque ensemble (ex : $\\frac{1}{3} \\in \\mathbb{Q} \\setminus \\mathbb{D}$ ; $\\sqrt{2} \\in \\mathbb{R} \\setminus \\mathbb{Q}$). Entraîner aux identités de degré 3 très utilisées au lycée. Les nombres complexes $\\mathbb{C}$ sont réservés à la 2BAC.",
    prerequisites:
      "- Fractions, rationnels, puissances et racines carrées (Collège).",
    extensions:
      "- Ordre dans $\\mathbb{R}$ et polynômes (TC S1).\n- Fonctions et analyse (TC S2 / 1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Classer $-5$ ; $\\frac{3}{4}$ ; $\\frac{2}{3}$ ; $\\sqrt{9}$ ; $\\sqrt{2}$",
          tissageEnseignant:
            "- Construire progressivement la chaîne d'inclusions $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$\n- Donner le critère d'appartenance à $\\mathbb{D}$ ($\\frac{a}{2^p 5^q}$) et illustrer l'irrationalité de $\\sqrt{2}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Les ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ :")}\n${green("- Définitions et inclusions :")}\n${green("- Critère de nombre décimal et nombres irrationnels :")}`,
          evalEnseignant:
            "- Proposer des exercices d'appartenance ($\\in$ / $\\notin$) et de simplification préalable avant classification",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Simplifier d'abord les nombres suivants, puis placer chacun dans le plus petit ensemble parmi $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ :\n` +
            "$a = \\frac{-24}{6}$ ; $b = \\frac{21}{28}$ ; $c = \\frac{15}{9}$ ; $d = \\sqrt{16} - 9$ ; $e = \\sqrt{12} - 2\\sqrt{3}$ ; $f = \\frac{\\pi}{2}$.",
          `${red("Application :")} 1) Compléter par $\\in$ ou $\\notin$ : $-\\sqrt{49} \\dots \\mathbb{Z}$ ; $\\frac{7}{20} \\dots \\mathbb{D}$ ; $\\frac{7}{15} \\dots \\mathbb{D}$ ; $0{,}333\\dots \\dots \\mathbb{Q}$ ; $\\sqrt{5} \\dots \\mathbb{Q}$.\n` +
            "2) Montrer que $A = \\left(\\sqrt{3} - \\sqrt{2}\\right)^2 + 2\\sqrt{6}$ est un entier naturel.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Les ensembles de nombres :")}`,
          `${green("Définitions :")} On distingue cinq ensembles emboîtés :\n` +
            "• $\\mathbb{N} = \\{0; 1; 2; 3; \\dots\\}$ (**entiers naturels**).\n" +
            "• $\\mathbb{Z} = \\{\\dots; -2; -1; 0; 1; 2; \\dots\\}$ (**entiers relatifs**).\n" +
            "• $\\mathbb{D} = \\left\\{\\frac{a}{10^n} \\mid a \\in \\mathbb{Z}, n \\in \\mathbb{N}\\right\\}$ (**nombres décimaux** : partie décimale finie, ex : $\\frac{3}{4} = 0{,}75$).\n" +
            "• $\\mathbb{Q} = \\left\\{\\frac{a}{b} \\mid a \\in \\mathbb{Z}, b \\in \\mathbb{Z}^*\\right\\}$ (**nombres rationnels** : développement décimal fini ou infini périodique, ex : $\\frac{1}{3} = 0{,}333\\dots$).\n" +
            "• $\\mathbb{R}$ (**nombres réels**) : tous les rationnels et les **irrationnels** ($\\sqrt{2}, \\sqrt{3}, \\pi, \\dots$).",
          `${green("Inclusions :")} $$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$` +
            `${green("Critère pratique ($\\mathbb{D}$) :")} Une fraction irréductible $\\frac{a}{b}$ appartient à $\\mathbb{D}$ ssi $b = 2^p \\times 5^q$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Développer $(a + b)(a^2 + 2ab + b^2)$",
          tissageEnseignant:
            "- Consolider les opérations sur racines carrées, fractions composées et puissances dans $\\mathbb{R}$\n- Établir les 4 identités remarquables du 3e degré : $(a \\pm b)^3$ et $a^3 \\pm b^3$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Calcul algébrique et identités remarquables du 3e degré :")}\n${green("- Les 4 identités cubiques :")}\n${green("- Exemples de développement et factorisation :")}`,
          evalEnseignant:
            "- Proposer des développements et factorisations cubiques et des expressions mixtes avec radicaux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) En écrivant $(a + b)^3 = (a + b)(a + b)^2$, développer $(a + b)^3$ puis remplacer $b$ par $-b$ pour obtenir $(a - b)^3$.\n` +
            "2) Développer $(a - b)(a^2 + ab + b^2)$ et $(a + b)(a^2 - ab + b^2)$.",
          `${red("Application :")} 1) Développer : $(x + 2)^3$ ; $(2x - 1)^3$.\n` +
            "2) Factoriser : $x^3 - 8$ ; $8x^3 + 27$ ; $x^3 - 1 + (x - 1)(x + 4)$.\n" +
            "3) Simplifier : $E = \\frac{1}{\\sqrt{5} - 2} - \\frac{1}{\\sqrt{5} + 2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Identités remarquables du 3e degré :")}`,
          `${green("Propriétés fondamentales :")} Pour tous nombres réels $a$ et $b$ :\n` +
            "• $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$\n" +
            "• $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$\n" +
            "• $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$\n" +
            "• $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
          `${green("Exemples résolus :")}\n` +
            "• $(2x - 1)^3 = (2x)^3 - 3(2x)^2(1) + 3(2x)(1)^2 - 1^3 = 8x^3 - 12x^2 + 6x - 1$.\n" +
            "• $8x^3 + 27 = (2x)^3 + 3^3 = (2x + 3)(4x^2 - 6x + 9)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Simplifier $\\frac{10^{-4} \\times (10^2)^3}{10^{-1}}$",
          tissageEnseignant:
            "- Consolider les propriétés des puissances réelles, écriture scientifique et proportions ($\\frac{a}{b}=\\frac{c}{d} \\implies \\frac{a}{b}=\\frac{a+c}{b+d}$)\n- Montrer une preuve par l'absurde simple ($\\sqrt{2} \\notin \\mathbb{Q}$)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Puissances, proportions et irrationalité :")}\n${green("- Propriétés des puissances et écriture scientifique :")}\n${green("- Preuve de $\\sqrt{2} \\notin \\mathbb{Q}$ :")}`,
          evalEnseignant:
            "- Proposer des simplifications de puissances avec bases composées ($6^n, 12^n$) et proportions",
        }),
        tissageEvaluation: [
          `${red("Activité (Preuve par l'absurde) :")} Supposons $\\sqrt{2} = \\frac{p}{q}$ sous forme irréductible ($p, q \\in \\mathbb{N}^*$, $\\text{PGCD}(p;q)=1$).\n` +
            "1) Montrer que $p^2 = 2q^2$, en déduire que $p$ est pair ($p = 2k$).\n" +
            "2) En déduire que $q^2 = 2k^2$, donc $q$ est pair. Où est la contradiction ?",
          `${red("Application :")} Simplifier : $F = \\frac{6^5 \\times 9^{-2} \\times 4^3}{12^4 \\times 3^{-1}}$ et calculer $G = \\sqrt{7 + 4\\sqrt{3}} + \\sqrt{7 - 4\\sqrt{3}}$ *(reconnaître $7 \\pm 4\\sqrt{3} = (2 \\pm \\sqrt{3})^2$)*.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Puissances, proportions et irrationalité :")}`,
          `${green("Propriété des proportions :")} Si $\\frac{a}{b} = \\frac{c}{d}$ ($b, d, b+d \\neq 0$), alors $\\frac{a}{b} = \\frac{c}{d} = \\frac{a + c}{b + d} = \\frac{ka + mc}{kb + md}$.`,
          `${green("Rappel puissances et écriture scientifique :")} Tout décimal non nul s'écrit $a \\times 10^p$ avec $1 \\le |a| < 10$ et $p \\in \\mathbb{Z}$.`,
          `${green("Résultat classique :")} **$\\sqrt{2}$ est un nombre irrationnel** ($\\sqrt{2} \\in \\mathbb{R} \\setminus \\mathbb{Q}$) : s'il valait $\\frac{p}{q}$ irréductible, $p$ et $q$ seraient tous deux pairs, ce qui contredit l'irréductibilité.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Simplifier puis préciser le plus petit ensemble contenant : $A = \\frac{\\sqrt{18} - \\sqrt{8}}{\\sqrt{2}}$ ; $B = \\left(\\frac{1}{2} - \\frac{1}{3}\\right) \\div \\frac{5}{6}$ ; $C = (1 + \\sqrt{5})^2 - 2\\sqrt{5}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Factoriser : $x^3 + 1$ ; $27x^3 - 8$ ; $a^3 + 3a^2 + 3a + 1 - b^3$.\n" +
            "• **Exercice 3 :** Soient $x, y \\in \\mathbb{R}^*$. Simplifier $E = \\frac{(x^2 y^{-1})^3 \\times (x^{-1} y)^2}{x^4 y^{-2}}$ et calculer $F = \\frac{2^{n+2} + 2^n}{2^{n+1} - 2^n}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Montrer que si $x + y = 3$ et $xy = 1$, alors $x^2 + y^2 = 7$ et $x^3 + y^3 = 18$ (utiliser $x^3+y^3 = (x+y)^3 - 3xy(x+y)$).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S1-05 : L'ordre dans R (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "L'ordre dans R",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux réels par étude du signe de $a - b$, par comparaison des carrés ou via les inégalités.\n- Maîtriser les opérations sur les inégalités (somme, produit, inverse, carré, racine carrée).\n- Utiliser et noter les intervalles de $\\mathbb{R}$ (ouverts, fermés, semi-ouverts, bornés et non bornés), calculer leur intersection $I \\cap J$ et leur réunion $I \\cup J$.\n- Définir et utiliser la valeur absolue $|x|$, résoudre $|x - a| = r$, $|x - a| \\le r$, $|x - a| \\ge r$ sur la droite réelle.\n- Déterminer des encadrements (somme, différence, produit, quotient) et des approximations décimales ($\\text{amplitude}$, valeur approchée à $\\varepsilon$ près).",
    programContents:
      "- Ordre et opérations dans $\\mathbb{R}$ (addition, multiplication, inverse, carré, racine).\n- Intervalles de $\\mathbb{R}$, centre, rayon, amplitude, intersection et réunion.\n- Valeur absolue d'un réel, distance entre deux réels, inéquations $|x-a| \\le r$.\n- Encadrements et approximations décimales.",
    pedagogicalGuidelines:
      "Relier systématiquement $|x - a| \\le r$, la distance $d(x; a) \\le r$ sur la droite numérique et l'appartenance à l'intervalle $[a-r ; a+r]$. Insister sur les cas d'inversion d'ordre (passage à l'inverse pour $a,b$ de même signe, carré pour négatifs) et l'interdiction de soustraire ou diviser directement deux encadrements. Pas de quantificateurs formels (1BAC).",
    prerequisites:
      "- Ordre et opérations (3AC).\n- Ensembles de nombres et racines carrées.",
    extensions:
      "- Les polynômes et inéquations du 2nd degré (TC S1).\n- Domaine de définition et variations des fonctions (TC S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comparer $2\\sqrt{3}$ et $3\\sqrt{2}$ puis $\\frac{1}{\\sqrt{5}}$ et $\\frac{1}{\\sqrt{7}}$",
          tissageEnseignant:
            "- Consolider comparaison par différence, par carrés ($0 \\le a \\le b \\iff a^2 \\le b^2$), par inverses ($ab > 0$)\n- Traiter l'encadrement complet ($x+y, x-y, x\\cdot y, \\frac{x}{y}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ordre et opérations dans $\\mathbb{R}$ :")}\n${green("- Comparaison et compatibilité avec $+$, $\\times$, inverse, carré, racine :")}\n${green("- Règles d'encadrement (produit et quotient) :")}`,
          evalEnseignant:
            "- Proposer des encadrements complets incluant des nombres négatifs et un quotient $\\frac{x}{y}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $x \\in [2; 5]$ et $y \\in [-4; -1]$.\n` +
            "1) Expliquer comment encadrer $x \\times y$ en passant d'abord par $-y \\in [1; 4]$.\n" +
            "2) Comment encadrer $\\frac{x}{y} = x \\times \\frac{1}{y}$ ?",
          `${red("Application :")} 1) Comparer $A = \\sqrt{7} + \\sqrt{3}$ et $B = \\sqrt{10} + 2$ (élever au carré).\n` +
            "2) Soient $1 \\le x \\le 3$ et $-5 \\le y \\le -2$. Encadrer : $2x - y$ ; $x \\times y$ ; $\\frac{x}{y}$ ; $x^2 + y^2$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ordre et opérations dans $\\mathbb{R}$ :")}`,
          `${green("Propriétés fondamentales :")}\n` +
            "• **Addition / Multiplication :** $a \\le b \\implies a+c \\le b+c$ ; et $a \\le b, k > 0 \\implies ka \\le kb$ (sens inversé si $k < 0$).\n" +
            "• **Inverse (même signe) :** Si $0 < a \\le b$ (ou $a \\le b < 0$), alors **$\\frac{1}{a} \\ge \\frac{1}{b}$**.\n" +
            "• **Carré / Racine :** Si $0 \\le a \\le b$, alors $a^2 \\le b^2$ et $\\sqrt{a} \\le \\sqrt{b}$. *(Si $a \\le b \\le 0$, alors $a^2 \\ge b^2$.)*",
          `${green("Méthode d'encadrement (Produit et Quotient) :")} On ne multiplie et on n'inverse **que des bornes positives** ! Si un facteur est négatif, on encadre d'abord son opposé.\n` +
            `${green("Exemple :")} Si $-5 \\le y \\le -2$, alors $2 \\le -y \\le 5$, donc $\\frac{1}{5} \\le -\\frac{1}{y} \\le \\frac{1}{2}$ ; avec $1 \\le x \\le 3$, on obtient $\\frac{1}{5} \\le -\\frac{x}{y} \\le \\frac{3}{2}$, soit **$-\\frac{3}{2} \\le \\frac{x}{y} \\le -\\frac{1}{5}$**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Représenter $x \\ge -2$ et $-1 < x \\le 3$ sur la droite graduée",
          tissageEnseignant:
            "- Définir tous les types d'intervalles de $\\mathbb{R}$, centre, rayon et amplitude\n- Expliquer graphiquement comment trouver $I \\cap J$ et $I \\cup J$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Les intervalles de $\\mathbb{R}$ :")}\n${green("- Tableau des intervalles, centre, rayon et amplitude :")}\n${green("- Intersection ($\\cap$) et réunion ($\\cup$) :")}`,
          evalEnseignant:
            "- Proposer des recherches de $I \\cap J$ et $I \\cup J$ représentées sur la droite numérique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne les intervalles $I = [-2; 4]$ et $J = ]1; 6[$.` +
            ggbBlock({
              type: "numberline",
              caption: "Intersection I ∩ J = ]1; 4] et réunion I ∪ J = [-2; 6[",
              min: -4,
              max: 7,
              step: 1,
              intervals: [
                { from: -2, to: 4, leftOpen: false, rightOpen: false, color: "#2563eb" },
                { from: 1, to: 6, leftOpen: true, rightOpen: true, color: "#16a34a" },
              ],
            }) +
            "1) Traduire $x \\in I$ et $x \\in J$ par des inégalités.\n" +
            "2) Déterminer l'ensemble des réels appartenant **à la fois** à $I$ et à $J$ ($I \\cap J$), puis appartenant **au moins à l'un** des deux ($I \\cup J$).",
          `${red("Application :")} Déterminer $I \\cap J$ et $I \\cup J$ dans les cas suivants :\n` +
            "1) $I = [-3; 5[$ et $J = [0; 7]$ ; 2) $I = ]-\\infty; 2]$ et $J = ]-1; +\\infty[$ ; 3) $I = [-4; 0]$ et $J = ]1; 5]$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Les intervalles de $\\mathbb{R}$ :")}`,
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Inégalité</th><th>Intervalle</th><th>Type</th></tr>' +
            "<tr><td>$a \\le x \\le b$</td><td>$[a; b]$</td><td>Fermé (centre $\\frac{a+b}{2}$, rayon $\\frac{b-a}{2}$, amplitude $b-a$)</td></tr>" +
            "<tr><td>$a < x < b$</td><td>$]a; b[$</td><td>Ouvert</td></tr>" +
            "<tr><td>$a \\le x < b$</td><td>$[a; b[$</td><td>Semi-ouvert à droite</td></tr>" +
            "<tr><td>$x \\ge a$ / $x < b$</td><td>$[a; +\\infty[$ / $]-\\infty; b[$</td><td>Non bornés ($+\\infty$ et $-\\infty$ toujours ouverts)</td></tr>" +
            "</table>",
          `${green("Intersection et réunion :")}\n` +
            "• $x \\in I \\cap J \\iff x \\in I$ **et** $x \\in J$ (partie commune).\n" +
            "• $x \\in I \\cup J \\iff x \\in I$ **ou** $x \\in J$ (tout ce qui est couvert).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Donner la distance sur la droite graduée entre $0$ et $-5$, puis entre $-2$ et $4$",
          tissageEnseignant:
            "- Définir $|x| = \\max(x, -x)$ et ses propriétés ($|xy|=|x||y|$, $\\sqrt{x^2}=|x|$, inégalité triangulaire)\n- Relier $|x - a| \\le r$ à l'intervalle $[a-r; a+r]$ et introduire les valeurs approchées",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Valeur absolue et distance :")}\n${green("- Définition et propriétés :")}\n${green("- Équations/inéquations $|x-a|=r$, $|x-a|\\le r$, $|x-a|\\ge r$ :")}\n${red("IV. Valeurs approchées :")}`,
          evalEnseignant:
            "- Proposer des résolutions d'équations et inéquations avec valeur absolue et recherches d'approximations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur la droite réelle, soient $A(a)$ et $M(x)$. La distance $AM$ vaut $|x - a|$.` +
            ggbBlock({
              type: "numberline",
              caption: "Interprétation graphique de |x - 3| <= 2 : x ∈ [1; 5]",
              min: -1,
              max: 7,
              step: 1,
              intervals: [{ from: 1, to: 5, leftOpen: false, rightOpen: false, color: "#dc2626" }],
              points: [
                { value: 1, label: "a-r=1", color: "#dc2626" },
                { value: 3, label: "a=3", color: "#2563eb" },
                { value: 5, label: "a+r=5", color: "#dc2626" },
              ],
            }) +
            "1) Traduire par un intervalle ou une réunion d'intervalles : $|x - 3| \\le 2$ et $|x - 3| > 2$.\n" +
            "2) Simplifier $\\sqrt{(2 - \\sqrt{5})^2}$ et vérifier que $\\sqrt{x^2} = |x|$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Valeur absolue et approximations :")}`,
          `${green("Définition et propriétés :")} Pour tout réel $x$ : $|x| = x$ si $x \\ge 0$, et $|x| = -x$ si $x \\le 0$.\n` +
            "• $|x| \\ge 0$ ; $|-x| = |x|$ ; $\\sqrt{x^2} = |x|$ ; $|xy| = |x|\\cdot|y|$ ; $|x + y| \\le |x| + |y|$.\n" +
            "• **Distance :** $AB = |x_B - x_A|$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ :\n` +
              "$|2x - 3| = 5$ ; $|x - 4| \\le 3$ ; $|x + 2| > 1{,}5$.\n" +
              "2) Écrire $x \\in [-1; 7]$ à l'aide d'une valeur absolue ($|x - a| \\le r$).\n" +
              "3) Sachant que $|x - 2| < 0{,}3$, encadrer $x$ et trouver une approximation de $3x - 1$.",
          ].join("<br><br>"),
          cours: [
            `${green("Équations et inéquations ($r > 0$) :")}\n` +
              "• $|x - a| = r \\iff x = a + r$ ou $x = a - r$.\n" +
              "• $|x - a| \\le r \\iff a - r \\le x \\le a + r \\iff x \\in [a - r ; a + r]$.\n" +
              "• $|x - a| \\ge r \\iff x \\in ]-\\infty; a - r] \\cup [a + r; +\\infty[$.",
            `${red("IV. Approximation décimale :")} $a$ est une **valeur approchée de $x$ à $\\varepsilon$ près** ($\\varepsilon > 0$) si $|x - a| \\le \\varepsilon$ (soit $a - \\varepsilon \\le x \\le a + \\varepsilon$).`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Simplifier sans barres de valeur absolue : $|\\pi - 4|$ ; $|2 - \\sqrt{5}| + \\sqrt{(1 - \\sqrt{5})^2}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $x \\in [-2; 4]$. Encadrer $A = \\frac{2x + 1}{x + 4}$ (montrer d'abord que $A = 2 - \\frac{7}{x + 4}$).\n" +
            "• **Exercice 3 :** Résoudre dans $\\mathbb{R}$ : $|x - 2| = |2x + 1|$ et $1 \\le |x - 3| \\le 4$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $x \\in \\mathbb{R}$ tel que $|x - 1| \\le \\frac{1}{2}$. Montrer que $|x^2 - 1| \\le \\frac{5}{2}|x - 1|$ puis que $\\left|\\frac{1}{x+2} - \\frac{1}{3}\\right| \\le \\frac{2}{15}|x-1|$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S1-06 : Les polynômes (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les polynômes",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître un polynôme $P(x)$, déterminer son degré $\\deg(P)$ et ses coefficients, et utiliser le théorème d'égalité de deux polynômes.\n- Effectuer des opérations sur les polynômes (addition, soustraction, multiplication) et déterminer le degré du produit.\n- Vérifier qu'un réel $\\alpha$ est racine d'un polynôme $P(x)$.\n- Factoriser un polynôme par $(x - \\alpha)$ à l'aide de la division euclidienne ou de la méthode d'identification des coefficients / schéma de Horner.",
    programContents:
      "- Définition d'un polynôme, monôme, degré, polynôme nul et égalité de deux polynômes.\n- Opérations sur les polynômes (+, −, ×).\n- Racine d'un polynôme et divisibilité par $(x - \\alpha)$.\n- Division euclidienne d'un polynôme par $(x - \\alpha)$ et factorisation.",
    pedagogicalGuidelines:
      "Maîtriser les deux méthodes de détermination du quotient $Q(x)$ tel que $P(x) = (x - \\alpha)Q(x)$ : l'identification des coefficients et la division euclidienne posée. Les polynômes à coefficients complexes relèvent de la 2BAC.",
    prerequisites:
      "- Calcul littéral, développement et identités remarquables d'ordre 2 et 3.",
    extensions:
      "- Équations, inéquations et factorisation du 3e degré (TC S1).\n- Calcul de limites et formes indéterminées $\\frac{0}{0}$ (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Identifier les puissances de $x$ et le coefficient dominant de $4x^3 - 5x + 2$",
          tissageEnseignant:
            "- Définir polynôme, monôme, degré et égalité de deux polynômes\n- Montrer l'égalité de deux polynômes par identification des coefficients et traiter les opérations",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définitions et opérations sur les polynômes :")}\n${green("- Définition, degré et égalité de deux polynômes :")}\n${green("- Opérations (+, −, ×) et degré d'un produit :")}`,
          evalEnseignant:
            "- Proposer des recherches de coefficients réels $a, b, c$ par identification",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $P(x) = (x - 2)(ax^2 + bx + c)$ et $R(x) = 2x^3 - 3x^2 - 5x + 6$.\n` +
            "1) Développer, réduire et ordonner $P(x)$ selon les puissances décroissantes de $x$.\n" +
            "2) Déterminer $a, b, c$ pour que $P(x) = R(x)$ pour tout $x \\in \\mathbb{R}$.",
          `${red("Application :")} 1) Soit $P(x) = (m - 2)x^3 + 4x^2 + (p + 1)x - 3$. Pour quelle valeur de $m$ a-t-on $\\deg(P) = 2$ ?\n` +
            "2) Déterminer $a, b, c$ pour que $2x^3 - 5x^2 + 4x - 1 = (2x - 1)(ax^2 + bx + c)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définitions et opérations sur les polynômes :")}`,
          `${green("Définition :")} Un **polynôme** $P(x)$ de degré $n \\in \\mathbb{N}$ est une expression de la forme :\n` +
            "$$P(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0 \\quad (a_n \\neq 0)$$\n" +
            "Les réels $a_0, \\dots, a_n$ sont les **coefficients** ; le plus grand exposant $n$ à coefficient non nul est le **degré** de $P$, noté $\\deg(P)$.",
          `${green("Théorème (Égalité de deux polynômes) :")} Deux polynômes non nuls sont égaux ssi ils ont le **même degré** et **les mêmes coefficients** des termes de même degré.`,
          `${green("Opérations et degrés :")} • $\\deg(P \\times Q) = \\deg(P) + \\deg(Q)$ ;\n` +
            "• $\\deg(P + Q) \\le \\max(\\deg(P), \\deg(Q))$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Calculer $P(1)$ et $P(2)$ pour $P(x) = x^3 - 3x^2 + 2$",
          tissageEnseignant:
            "- Définir une racine $\\alpha$ d'un polynôme et énoncer le théorème de factorisation par $(x - \\alpha)$\n- Enseigner la division euclidienne posée d'un polynôme par $(x - \\alpha)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Racine d'un polynôme et divisibilité par $(x - \\alpha)$ :")}\n${green("- Définition et théorème de factorisation :")}\n${green("- Division euclidienne d'un polynôme par $(x - \\alpha)$ :")}`,
          evalEnseignant:
            "- Proposer des divisions euclidiennes par $(x - \\alpha)$ suivies de factorisations complètes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $P(x) = x^3 - 4x^2 + x + 6$.\n` +
            "1) Calculer $P(-1)$, $P(1)$ et $P(2)$. Que constate-t-on pour $-1$ et $2$ ?\n" +
            "2) Poser la division euclidienne de $P(x)$ par $(x - 2)$ pour trouver $Q(x)$ tel que $P(x) = (x - 2)Q(x)$.",
          `${red("Application :")} Soit $P(x) = 2x^3 - x^2 - 5x - 2$.\n` +
            "1) Vérifier que $2$ est une racine de $P(x)$.\n" +
            "2) Effectuer la division euclidienne de $P(x)$ par $(x - 2)$ et factoriser complètement $P(x)$ en produit de facteurs du 1er degré.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Racine et division euclidienne par $(x - \\alpha)$ :")}`,
          `${green("Définition :")} Un réel $\\alpha$ est une **racine** (ou zéro) du polynôme $P(x)$ lorsque **$P(\\alpha) = 0$**.`,
          `${green("Théorème fondamental :")} Un polynôme $P(x)$ de degré $n \\ge 1$ est **divisible par $(x - \\alpha)$** si et seulement si **$P(\\alpha) = 0$**. Dans ce cas, il existe un unique polynôme $Q(x)$ de degré $n - 1$ tel que :\n` +
            "$$P(x) = (x - \\alpha) Q(x)$$",
          `${green("Division euclidienne (Exemple sur $P(x) = x^3 - 4x^2 + x + 6$ par $x - 2$) :")}\n` +
            "• En divisant $x^3$ par $x$ $\\to x^2$, reste $-2x^2 + x + 6$ ;\n" +
            "• En divisant $-2x^2$ par $x$ $\\to -2x$, reste $-3x + 6$ ;\n" +
            "• En divisant $-3x$ par $x$ $\\to -3$, reste **$0$**.\n" +
            "Donc $P(x) = (x - 2)(x^2 - 2x - 3) = (x - 2)(x + 1)(x - 3)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $P(x) = x^3 - 7x + 6$. Vérifier que $1$ est racine de $P$, puis diviser $P(x)$ par $(x - 1)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer $a$ et $b$ pour que $P(x) = x^3 + ax^2 + bx - 6$ soit divisible par $(x - 1)$ et par $(x + 2)$.\n" +
            "• **Exercice 3 :** Effectuer la division euclidienne de $A(x) = 3x^3 - 2x^2 + 4x - 5$ par $(x + 1)$ et préciser le quotient $Q(x)$ et le reste $r = A(-1)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $P(x) = x^3 - 6x^2 + 11x - 6$. Vérifier que $1$ est racine, factoriser $P(x)$ en 3 facteurs du 1er degré, puis résoudre l'équation $P(x) = 0$ et l'inéquation $P(x) \\ge 0$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TC-S1-07 : Équations, inéquations et systèmes (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre une équation du 1er degré, dresser le tableau de signe d'un binôme $ax + b$ ($a \\neq 0$) et résoudre des inéquations produits ou quotients.\n- Mettre un trinôme $ax^2 + bx + c$ sous forme canonique et démontrer les formules du discriminant $\\Delta = b^2 - 4ac$.\n- Résoudre toute équation du 2nd degré, factoriser un trinôme, et utiliser la somme $S = -\\frac{b}{a}$ et le produit $P = \\frac{c}{a}$ des racines.\n- Établir le tableau de signe d'un trinôme et résoudre des inéquations du 2nd degré.\n- Résoudre un système de deux équations à deux inconnues par la méthode du déterminant (Cramer) et résoudre graphiquement un système d'inéquations (régionnement du plan).",
    programContents:
      "- Équations et inéquations du 1er degré ; signe de $ax + b$ et inéquations quotients.\n- Équation du 2nd degré $ax^2 + bx + c = 0$ : forme canonique, discriminant $\\Delta$, somme et produit des racines.\n- Factorisation et signe du trinôme $ax^2 + bx + c$ ; inéquations du 2nd degré.\n- Systèmes linéaires $2 \\times 2$ : déterminant $\\Delta$, $\\Delta_x$, $\\Delta_y$ et régionnement du plan.",
    pedagogicalGuidelines:
      "Démontrer la formule du discriminant à partir de la forme canonique et relier géométriquement le signe de $\\Delta$ à l'intersection avec l'axe des abscisses. Respecter la frontière : si $\\Delta < 0$, conclure $S_{\\mathbb{R}} = \\emptyset$ sans aborder les nombres complexes (2BAC), et ne pas traiter les systèmes $3 \\times 3$ (1BAC Éco).",
    prerequisites:
      "- Les polynômes et l'ordre dans $\\mathbb{R}$ (TC S1).\n- Équations, inéquations et systèmes (3AC).",
    extensions:
      "- Programmation linéaire (1BAC Éco).\n- Généralités sur les fonctions, parabole et limites (TC S2 / 1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Résoudre $3x - 6 \\ge 0$ et rappeler pour quelles valeurs $3x - 6$ est positif ou négatif",
          tissageEnseignant:
            "- Formaliser le tableau de signe du binôme $ax + b$ et son utilisation pour les produits et quotients\n- Établir la forme canonique de $ax^2 + bx + c$ et démontrer les trois cas du discriminant $\\Delta$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Signe de $ax+b$ et inéquations quotients :")}\n${red("II. Équation du 2nd degré (Forme canonique et discriminant $\\Delta$) :")}`,
          evalEnseignant:
            "- Proposer des inéquations produits/quotients et des équations du 2nd degré pour $\\Delta > 0, = 0, < 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $P(x) = ax^2 + bx + c$ ($a \\neq 0$).\n` +
            "1) En factorisant par $a$, vérifier que $P(x) = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a^2}\\right]$.\n" +
            "2) Poser $\\Delta = b^2 - 4ac$ et discuter les solutions de $P(x) = 0$ suivant le signe de $\\Delta$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Signe d'un binôme $ax + b$ ($a \\neq 0$) :")}`,
          "• $ax + b = 0 \\iff x = -\\frac{b}{a}$. À droite de $-\\frac{b}{a}$, $ax+b$ est du **signe de $a$** ; à gauche, du **signe contraire de $a$**.",
          `${red("II. Équation du 2nd degré $ax^2 + bx + c = 0$ ($a \\neq 0$) :")}`,
          `${green("Théorème du discriminant :")} On pose **$\\Delta = b^2 - 4ac$** :\n` +
            "• **Si $\\Delta < 0$ :** Aucune solution réelle ($S = \\emptyset$) et $P(x)$ ne se factorise pas dans $\\mathbb{R}$.\n" +
            "• **Si $\\Delta = 0$ :** Une racine double $x_0 = -\\frac{b}{2a}$, $S = \\left\\{-\\frac{b}{2a}\\right\\}$, et $P(x) = a(x - x_0)^2$.\n" +
            "• **Si $\\Delta > 0$ :** Deux racines distinctes $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$, et $P(x) = a(x - x_1)(x - x_2)$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ : $\\frac{2x - 4}{x + 1} \\le 0$.\n` +
              "2) Résoudre et factoriser si possible : $2x^2 - 5x + 2 = 0$ ; $x^2 - 6x + 9 = 0$ ; $x^2 + x + 1 = 0$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples résolus :")}\n` +
              "• Pour $2x^2 - 5x + 2 = 0$ : $\\Delta = (-5)^2 - 4(2)(2) = 9 > 0$. Racines : $x_1 = \\frac{5-3}{4} = \\frac{1}{2}$ et $x_2 = \\frac{5+3}{4} = 2$. Factorisation : $2\\left(x - \\frac{1}{2}\\right)(x - 2)$.\n" +
              "• **Somme et produit des racines (si $\\Delta \\ge 0$) :** $S = x_1 + x_2 = -\\frac{b}{a}$ et $P = x_1 x_2 = \\frac{c}{a}$. *(Réciproquement, $x_1$ et $x_2$ sont racines de $x^2 - Sx + P = 0$.)*",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Tracer le tableau de signe de $(x - 1)(x - 4)$",
          tissageEnseignant:
            "- Généraliser le signe du trinôme $ax^2 + bx + c$ dans les 3 cas ($\\Delta > 0, = 0, < 0$)\n- Résoudre des inéquations du 2nd degré et des inéquations rationnelles du 2nd degré",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Signe du trinôme et inéquations du 2nd degré :")}\n${green("- Les 3 tableaux de signe :")}\n${green("- Exemples d'inéquations :")}`,
          evalEnseignant:
            "- Proposer des inéquations du 2nd degré et des équations bicarrées simples $x^4 - 5x^2 + 4 = 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À partir de $2x^2 - 5x + 2 = 2\\left(x - \\frac{1}{2}\\right)(x - 2)$, dresser le tableau de signe de $2x^2 - 5x + 2$ et résoudre $2x^2 - 5x + 2 > 0$.\n` +
            "Que vaut le signe de $x^2 + x + 1$ ($\\Delta = -3 < 0$) pour tout réel $x$ ?",
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ :\n` +
            "1) $-3x^2 + 5x + 2 \\ge 0$ ; 2) $x^2 - 4x + 5 > 0$ ; 3) $\\frac{x^2 - 5x + 4}{2 - x} \\le 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Signe du trinôme $P(x) = ax^2 + bx + c$ :")}`,
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10.5px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Cas</th><th>Signe de $P(x)$ sur $\\mathbb{R}$</th></tr>' +
            "<tr><td>$\\Delta < 0$</td><td><b>Toujours du signe de $a$</b> sur tout $\\mathbb{R}$ (ne s'annule jamais)</td></tr>" +
            "<tr><td>$\\Delta = 0$</td><td><b>Du signe de $a$</b> partout, sauf en $x_0 = -\\frac{b}{2a}$ où $P(x_0) = 0$</td></tr>" +
            "<tr><td>$\\Delta > 0$ ($x_1 < x_2$)</td><td><b>Signe de $a$</b> à l'extérieur des racines ($]-\\infty;x_1[ \\cup ]x_2;+\\infty[$) ; <b>signe de $(-a)$</b> entre les racines ($]x_1; x_2[$)</td></tr>" +
            "</table>",
          `${green("Exemple résolu :")} Pour $-3x^2 + 5x + 2 \\ge 0$, $\\Delta = 25 + 24 = 49$, racines $x_1 = -\\frac{1}{3}$ et $x_2 = 2$. Comme $a = -3 < 0$, le trinôme est positif **entre** les racines : $S = \\left[-\\frac{1}{3} ; 2\\right]$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Résoudre le système $\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}$",
          tissageEnseignant:
            "- Introduire le déterminant $\\Delta = \\begin{vmatrix} a & b \\\\ a' & b' \\end{vmatrix} = ab' - a'b$ et les formules de Cramer\n- Traiter l'interprétation géométrique (droites sécantes, parallèles, confondues) et le régionnement du plan",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Systèmes linéaires et régionnement du plan :")}\n${green("- Méthode du déterminant (Cramer) :")}\n${green("- Régionnement graphique pour les inéquations à 2 inconnues :")}`,
          evalEnseignant:
            "- Proposer des systèmes (y compris paramétriques) et un système d'inéquations du 1er degré à 2 inconnues",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère le système $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$.\n` +
            "1) Éliminer $y$ en multipliant la 1re ligne par $b'$ et la 2e par $-b$. Exprimer $(ab' - a'b)x$.\n" +
            "2) Que se passe-t-il si $ab' - a'b \\neq 0$ ? Et si $ab' - a'b = 0$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Systèmes linéaires $2 \\times 2$ et régionnement :")}`,
          `${green("Méthode du déterminant (Cramer) :")} Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, on pose :\n` +
            "$$D = \\begin{vmatrix} a & b \\\\ a' & b' \\end{vmatrix} = ab' - a'b \\quad ; \\quad D_x = \\begin{vmatrix} c & b \\\\ c' & b' \\end{vmatrix} = cb' - c'b \\quad ; \\quad D_y = \\begin{vmatrix} a & c \\\\ a' & c' \\end{vmatrix} = ac' - a'c$$\n" +
            "• **Si $D \\neq 0$ :** Solution unique $(x ; y) = \\left(\\frac{D_x}{D} ; \\frac{D_y}{D}\\right)$ (droites sécantes).\n" +
            "• **Si $D = 0$ :** Si $D_x \\neq 0$ ou $D_y \\neq 0$, aucune solution ($S = \\emptyset$, parallèles strictes) ; si $D_x = D_y = 0$, infinité de solutions (droites confondues).",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Résoudre par les déterminants : $\\begin{cases} 3x - 2y = 7 \\\\ 5x + 4y = 1 \\end{cases}$.\n` +
              "2) Discuter selon le paramètre $m \\in \\mathbb{R}$ le système $\\begin{cases} mx + 2y = 4 \\\\ 2x + my = m + 2 \\end{cases}$.\n" +
              "3) Représenter graphiquement l'ensemble des points $M(x;y)$ vérifiant $x + y - 2 \\ge 0$ et $2x - y < 4$.",
          ].join("<br><br>"),
          cours: [
            `${green("Régionnement du plan :")} La droite $(D) : ax + by + c = 0$ partage le plan en deux demi-plans ouverts où $ax + by + c$ garde un **signe constant**. Pour savoir lequel correspond à $ax + by + c > 0$, on teste un point hors de $(D)$ (souvent l'origine $O(0;0)$).` +
              ggbBlock({
                type: "plot",
                caption: "Droite frontière y = 2 - x et régionnement du plan",
                xMin: -2,
                xMax: 5,
                yMin: -2,
                yMax: 5,
                grid: true,
                functions: [{ expr: "2 - x", label: "x+y=2", color: "#2563eb" }],
              }),
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{R}$ : $3x^2 - 7x + 2 = 0$ ; $-x^2 + 4x - 4 = 0$ ; $x^2 - 3x - 10 \\le 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre l'équation bicarrée $x^4 - 5x^2 + 4 = 0$ (poser $X = x^2 \\ge 0$) et l'équation $\\sqrt{x + 3} = x + 1$.\n" +
            "• **Exercice 3 :** Trouver deux nombres réels dont la somme est $11$ et le produit $28$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Déterminer les valeurs du paramètre $m$ pour lesquelles l'équation $x^2 - (m+1)x + m = 0$ admet deux racines distinctes $x_1, x_2$ vérifiant $x_1^2 + x_2^2 = 5$.",
        ].join("<br><br>")
      ),
    ],
  },
];
