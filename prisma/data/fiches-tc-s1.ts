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
const TEXTBOOK = "An-Najah en Mathématiques TCS";

export const FICHES_TC_S1: FicheSeedRecord[] = [
  // TC-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Arithmétique dans N",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser les notions de parité ($2k$ ou $2k+1$), de divisibilité, de diviseur et de multiple dans $\\mathbb{N}$ pour démontrer des propriétés arithmétiques.\n- Décomposer un entier naturel en produit de facteurs premiers et tester la primalité d'un entier.\n- Déterminer le $\\text{PGCD}(a;b)$ et le $\\text{PPCM}(a;b)$ de deux entiers naturels et résoudre des problèmes concrets.",
    programContents:
      "- Nombres pairs et nombres impairs dans $\\mathbb{N}$.\n- Multiples et diviseurs, critères de divisibilité.\n- Nombres premiers et théorème fondamental de décomposition.\n- Plus Grand Commun Diviseur (PGCD) et Plus Petit Commun Multiple (PPCM).",
    pedagogicalGuidelines:
      "Commencer par des situations-problèmes sur la parité (ex : parité de $n(n+1)$ ou de $n^2+n$) avant de formaliser. Les congruences modulo $n$, Bézout et Gauss sont réservés au Baccalauréat Sciences Mathématiques.",
    prerequisites:
      "- Division euclidienne, multiples, diviseurs et nombres premiers (Collège).",
    extensions:
      "- Arithmétique modulaire dans $\\mathbb{Z}$ (1BAC SM / 2BAC SM).\n- Polynômes et divisibilité.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire conjecturer et démontrer la parité de sommes et produits d'entiers consécutifs.\n- Formaliser la relation de divisibilité $b = k \\cdot a$ ($k \\in \\mathbb{N}$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Ensemble $\\mathbb{N}$ et parité :")}\n${red("2) Multiples et diviseurs dans $\\mathbb{N}$ :")}`,
          evalEnseignant:
            "- Proposer des études de parité ($n^2+n+1$, $(-1)^n$) et des recherches de diviseurs.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $n \\in \\mathbb{N}$. On pose $A = n(n + 1)$ et $B = n^2 + 3n + 5$.\n` +
            "1) Calculer $A$ et $B$ pour $n = 0, 1, 2, 3$. Que peut-on conjecturer sur la parité de $A$ et de $B$ ?\n" +
            "2) En distinguant deux cas ($n = 2k$ et $n = 2k + 1$), démontrer que $A$ est toujours pair et $B$ toujours impair.",
          `${red("Application :")} 1) Étudier la parité des entiers : $X = 6n + 4$ ; $Y = (2n + 1)^2 - 1$ ; $Z = n^2 - n + 7$.\n` +
            "2) Déterminer tous les entiers naturels $n$ tels que $n + 3$ divise $15$, puis tels que $\\frac{n + 7}{n + 1} \\in \\mathbb{N}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Nombres pairs et nombres impairs :")}`,
          `${green("Définition :")} Un entier naturel $n \\in \\mathbb{N}$ est :\n` +
            "• **pair** s'il existe $k \\in \\mathbb{N}$ tel que $n = 2k$ ;\n" +
            "• **impair** s'il existe $k \\in \\mathbb{N}$ tel que $n = 2k + 1$.",
          `${green("Propriétés :")} • La somme de deux entiers de **même parité** est paire ; de parités contraires est impaire.\n` +
            "• Le produit de deux entiers consécutifs $n(n+1)$ est toujours **pair**.\n" +
            "• $n^2$ a toujours la même parité que $n$.",
          `${red("2) Divisibilité dans $\\mathbb{N}$ :")}`,
          `${green("Définition :")} Soient $a \\in \\mathbb{N}^*$ et $b \\in \\mathbb{N}$. On dit que **$a$ divise $b$** (ou $b$ est un **multiple** de $a$) s'il existe $k \\in \\mathbb{N}$ tel que $b = k \\cdot a$.\n` +
            `${green("Propriétés :")} Si $d \\mid a$ et $d \\mid b$, alors $d \\mid (a + b)$ et $d \\mid (a - b)$ (pour $a \\ge b$).`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Rappeler le crible d'Ératosthène et la règle d'arrêt à $\\sqrt{n}$ pour tester la primalité.\n- Définir le PGCD et le PPCM via la décomposition en facteurs premiers.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Nombres premiers et décomposition :")}\n${red("4) PGCD et PPCM dans $\\mathbb{N}$ :")}`,
          evalEnseignant:
            "- Proposer des tests de primalité ($197$, $221$), des calculs de PGCD/PPCM et un problème de partage optimal.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Le nombre $137$ est-il divisible par $2, 3, 5, 7, 11$ ? Pourquoi suffit-il de s'arrêter à $11$ ($11^2 = 121 < 137 < 13^2 = 169$) ?\n` +
            "2) Décomposer $a = 360$ et $b = 540$ en facteurs premiers, puis trouver leur plus grand diviseur commun et leur plus petit multiple commun.",
          `${red("Application :")} 1) Tester si $179$ et $247$ sont premiers.\n` +
            "2) Calculer $\\text{PGCD}(840; 588)$ et $\\text{PPCM}(840; 588)$ puis simplifier $\\frac{588}{840}$ et calculer $\\sqrt{840 \\times 588}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Nombres premiers et décomposition :")}`,
          `${green("Définition :")} Un entier naturel $p \\ge 2$ est **premier** s'il admet exactement deux diviseurs positifs : $1$ et $p$ ($2, 3, 5, 7, 11, 13, \\dots$).\n` +
            `${green("Critère d'arrêt :")} Si $n \\ge 2$ n'admet aucun diviseur premier $p$ tel que $p^2 \\le n$, alors $n$ est premier.\n` +
            `${green("Théorème fondamental :")} Tout entier $n \\ge 2$ s'écrit de manière unique (à l'ordre près) comme un produit de puissances de facteurs premiers.`,
          `${red("4) PGCD et PPCM :")}\n` +
            "• **$a \\wedge b = \\text{PGCD}(a;b)$ :** Produit des facteurs premiers **communs** affectés du **plus petit** exposant.\n" +
            "• **$a \\vee b = \\text{PPCM}(a;b)$ :** Produit de **tous** les facteurs premiers présents dans $a$ ou $b$, affectés du **plus grand** exposant.\n" +
            "• **Relation fondamentale :** $\\text{PGCD}(a;b) \\times \\text{PPCM}(a;b) = a \\times b$. Deux nombres sont **premiers entre eux** si $\\text{PGCD}(a;b) = 1$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de démonstration sur la parité (ex. montrer que $n^3 - n$ est multiple de $6$), de décomposition et des problèmes concrets (engrenages, dallage rectangulaire maximal)."
      ),
    ],
  },

  // TC-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul vectoriel dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser les opérations sur les vecteurs et la multiplication par un réel $k$.\n- Caractériser la colinéarité de deux vecteurs et l'utiliser pour démontrer l'alignement de trois points ou le parallélisme de deux droites.\n- Caractériser vectoriellement le milieu d'un segment et le centre de gravité d'un triangle.",
    programContents:
      "- Égalité vectorielle, somme, opposé, relation de Chasles.\n- Multiplication d'un vecteur par un réel $k$ et propriétés algébriques.\n- Colinéarité de deux vecteurs, alignement et parallélisme.\n- Caractérisation du milieu d'un segment.",
    pedagogicalGuidelines:
      "Utiliser systématiquement la relation de Chasles pour transformer et simplifier les expressions vectorielles. Le barycentre pondéré relève de la 1BAC.",
    prerequisites:
      "- Vecteurs et translation (3AC).",
    extensions:
      "- Projection dans le plan et la droite dans le plan (TC).\n- Barycentre et produit scalaire (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Consolider l'addition et la multiplication par un réel $k$, puis démontrer les identités caractéristiques du milieu et des configurations vectorielles.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Rappels et opérations sur les vecteurs :")}\n${red("2) Caractérisation du milieu d'un segment :")}`,
          evalEnseignant:
            "- Proposer des démonstrations purement vectorielles à l'aide de la relation de Chasles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle quelconque et $I$ le milieu de $[BC]$.\n` +
            "1) Montrer que $\\overrightarrow{AB} + \\overrightarrow{AC} = 2\\overrightarrow{AI}$.\n" +
            "2) Soit $G$ le point tel que $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$. Montrer que $\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AI}$.",
          `${red("Application :")} Soit $ABCD$ un quadrilatère, $I$ le milieu de $[AB]$ et $J$ le milieu de $[CD]$. Montrer que $2\\overrightarrow{IJ} = \\overrightarrow{AD} + \\overrightarrow{BC}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Vecteurs et multiplication par un réel :")}`,
          `${green("Propriétés algébriques :")} Pour tous vecteurs $\\vec{u}, \\vec{v}$ et tous réels $\\alpha, \\beta \\in \\mathbb{R}$ :\n` +
            "• $\\alpha(\\vec{u} + \\vec{v}) = \\alpha\\vec{u} + \\alpha\\vec{v}$ ; • $(\\alpha + \\beta)\\vec{u} = \\alpha\\vec{u} + \\beta\\vec{u}$ ;\n" +
            "• $\\alpha(\\beta\\vec{u}) = (\\alpha\\beta)\\vec{u}$ ; • $\\alpha\\vec{u} = \\vec{0} \\iff \\alpha = 0 \\text{ ou } \\vec{u} = \\vec{0}$.",
          `${red("2) Caractérisation du milieu :")}`,
          `${green("Propriété :")} $I$ est le milieu de $[AB]$ $\\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0} \\iff$ pour tout point $M$ du plan, $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Formaliser la colinéarité de deux vecteurs et montrer son usage systématique pour prouver alignement et parallélisme.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Colinéarité, alignement et parallélisme :")}`,
          evalEnseignant:
            "- Proposer des exercices de constructions vectorielles et de démonstration d'alignement (ex. droite d'Euler simplifiée).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle. On place $M$ et $N$ tels que $\\overrightarrow{AM} = 3\\overrightarrow{AB} - \\overrightarrow{AC}$ et $\\overrightarrow{AN} = \\frac{3}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AC}$.\n` +
            "Exprimer les vecteurs $\\overrightarrow{BM}$ et $\\overrightarrow{BN}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, puis conclure sur $B, M, N$." +
            ggbBlock({
              type: "geometry",
              caption: "Illustration de la colinéarité et de la somme vectorielle AB + AC = 2AI",
              xRange: [-0.8, 5.8],
              yRange: [-0.6, 3.8],
              ggbCommands: [
                "A=(0.5,0.5)",
                "B=(4.5,0.5)",
                "C=(1.8,3.2)",
                "t = Polygon(A,B,C)",
                "I = Midpoint(B,C)",
                "v1 = Vector(A,B)",
                "v2 = Vector(A,C)",
                "v3 = Vector(A,I)",
                "SetColor(v3,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Soit $ABC$ un triangle, $E$ et $F$ tels que $\\overrightarrow{AE} = \\frac{1}{3}\\overrightarrow{AB}$ et $\\overrightarrow{AF} = 3\\overrightarrow{AC}$. Montrer que $(EC) // (BF)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Colinéarité de deux vecteurs :")}`,
          `${green("Définition :")} Deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** s'il existe un réel $k \\in \\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$ ou $\\vec{u} = k\\vec{v}$. (Le vecteur nul $\\vec{0}$ est colinéaire à tout vecteur).`,
          `${green("Applications fondamentales :")}\n` +
            "• **Alignement :** Trois points $A, B, C$ sont alignés $\\iff \\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.\n" +
            "• **Parallélisme :** Deux droites $(AB)$ et $(CD)$ sont parallèles $\\iff \\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont colinéaires.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de décomposition d'un vecteur sur une base $(\\overrightarrow{AB}, \\overrightarrow{AC})$, de concours de droites et d'alignement."
      ),
    ],
  },

  // TC-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "La projection dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire le projeté d'un point sur une droite $(D)$ parallèlement à une droite $(\\Delta)$ et reconnaître la projection orthogonale.\n- Utiliser la conservation du milieu et la conservation du coefficient de colinéarité ($\\overrightarrow{A'B'} = k\\overrightarrow{C'D'}$).\n- Relier la projection au théorème de Thalès (direct et réciproque).",
    programContents:
      "- Projection sur une droite parallèlement à une autre ; projection orthogonale.\n- Propriété d'invariance : $M \\in (D) \\iff p(M) = M$.\n- Conservation du coefficient de colinéarité et du milieu.\n- Théorème de Thalès direct et réciproque.",
    pedagogicalGuidelines:
      "Montrer le lien entre la projection sur deux axes sécants et le repérage cartésien dans le plan. Les projections dans l'espace relèvent de la 1BAC/2BAC.",
    prerequisites:
      "- Théorème de Thalès (3AC) et calcul vectoriel (TC).",
    extensions:
      "- La droite dans le plan (TC) et produit scalaire par projection orthogonale.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir la projection sur $(D)$ parallèlement à $(\\Delta)$ puis examiner le cas particulier où $(\\Delta) \\perp (D)$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition et cas particulier (projection orthogonale) :")}\n${red("2) Conservation du milieu :")}`,
          evalEnseignant:
            "- Proposer des constructions de projetés et des démonstrations basées sur le parallélogramme et la droite des milieux.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $(D)$ et $(\\Delta)$ deux droites sécantes, $A, B$ deux points et $I$ le milieu de $[AB]$. La parallèle à $(\\Delta)$ passant par $A$ coupe $(D)$ en $A'$, celle passant par $B$ coupe $(D)$ en $B'$, et celle passant par $I$ coupe $(D)$ en $I'$.\n` +
            "En utilisant le trapèze $ABB'A'$, montrer que $I'$ est le milieu de $[A'B']$." +
            ggbBlock({
              type: "geometry",
              caption: "Projection sur (D) parallèlement à (Δ) conservant le milieu",
              xRange: [-0.8, 6.2],
              yRange: [-0.8, 4.2],
              ggbCommands: [
                "A=(0.6,2.8)",
                "B=(4.4,3.4)",
                "I = Midpoint(A,B)",
                "D1=(0,0.4)",
                "D2=(5.8,0.4)",
                "d = Line(D1,D2)",
                "Ap=(1.2,0.4)",
                "Bp=(5.0,0.4)",
                "Ip = Midpoint(Ap,Bp)",
                "s1 = Segment(A,B)",
                "s2 = Segment(A,Ap)",
                "s3 = Segment(I,Ip)",
                "s4 = Segment(B,Bp)",
                "SetColor(s3,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Soit $ABC$ un triangle, $M$ le milieu de $[AB]$ et $N$ le projeté de $M$ sur $(AC)$ parallèlement à $(BC)$. Montrer que $N$ est le milieu de $[AC]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Projection sur une droite parallèlement à une autre :")}`,
          `${green("Définition :")} Soient $(D)$ et $(\\Delta)$ deux droites sécantes du plan. Pour tout point $M$ du plan, la droite parallèle à $(\\Delta)$ passant par $M$ coupe $(D)$ en un unique point $M'$ appelé **projeté de $M$ sur $(D)$ parallèlement à $(\\Delta)$** (on note $p(M) = M'$).\n` +
            "• Si $(\\Delta) \\perp (D)$, $M'$ est appelé **projeté orthogonal** de $M$ sur $(D)$.\n" +
            "• **Points invariants :** $p(M) = M \\iff M \\in (D)$.",
          `${red("2) Conservation du milieu :")}`,
          `${green("Théorème :")} La projection conserve le milieu d'un segment : si $I$ est le milieu de $[AB]$, alors $p(I)$ est le milieu de $[p(A)p(B)]$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir la conservation du coefficient de colinéarité via le théorème de Thalès et l'appliquer en calcul vectoriel.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Conservation du coefficient de colinéarité (Thalès) :")}`,
          evalEnseignant:
            "- Proposer des exercices vectoriels résolus par projection sur un côté d'un triangle ou parallélogramme.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A, B, C$ alignés tels que $\\overrightarrow{AB} = k\\overrightarrow{AC}$, et $A', B', C'$ leurs projetés sur $(D)$ parallèlement à $(\\Delta)$.\n` +
            "En appliquant le théorème de Thalès (si $(AB)$ et $(D)$ sont sécantes), vérifier que $\\overrightarrow{A'B'} = k\\overrightarrow{A'C'}$.",
          `${red("Application :")} Soit $ABC$ un triangle, $D$ et $E$ tels que $\\overrightarrow{AD} = \\frac{2}{5}\\overrightarrow{AB}$ et $E$ le projeté de $D$ sur $(AC)$ parallèlement à $(BC)$. Exprimer $\\overrightarrow{AE}$ en fonction de $\\overrightarrow{AC}$, puis calculer $\\frac{DE}{BC}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Conservation du coefficient de colinéarité :")}`,
          `${green("Théorème :")} Soient $A', B', C', D'$ les projetés respectifs de $A, B, C, D$ sur $(D)$ parallèlement à $(\\Delta)$.\n` +
            "Si $\\overrightarrow{AB} = k\\overrightarrow{CD}$ ($k \\in \\mathbb{R}$), alors :\n" +
            "$$\\overrightarrow{A'B'} = k\\overrightarrow{C'D'}$$\n" +
            `${green("Remarque :")} La projection permet de transporter toute relation vectorielle $\\overrightarrow{AM} = k\\overrightarrow{AB}$ sur une autre droite $(D)$ parallèlement à une direction donnée.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant projection orthogonale, théorème de Thalès vectoriel et démonstrations d'alignement ou de parallélisme."
      ),
    ],
  },

  // TC-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les ensembles de nombres",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître les ensembles $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ et classer un nombre donné.\n- Maîtriser les identités remarquables d'ordre 2 et 3 ($(a\\pm b)^3$, $a^3\\pm b^3$), les puissances et les racines carrées dans $\\mathbb{R}$.\n- Utiliser l'écriture scientifique et les propriétés des proportions.",
    programContents:
      "- Ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ et leurs inclusions.\n- Calcul algébrique dans $\\mathbb{R}$ : puissances, racines carrées, fractions.\n- Identités remarquables du 2nd et du 3ème degré.\n- Écriture scientifique et ordres de grandeur.",
    pedagogicalGuidelines:
      "Présenter la preuve classique par l'absurde (ou parité) de l'irrationalité de $\\sqrt{2}$ et distinguer nombre décimal ($\frac{a}{2^p 5^q}$) et rationnel périodique. Les nombres complexes $\\mathbb{C}$ sont hors programme (2BAC).",
    prerequisites:
      "- Nombres rationnels (2AC), racines carrées et identités remarquables (3AC).",
    extensions:
      "- L'ordre dans $\\mathbb{R}$ et polynômes (TC).\n- Ensembles et logique (1BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire classer différents nombres ($-5$, $\\frac{3}{4}$, $\\frac{1}{3}$, $\\sqrt{2}$, $\\pi$) pour introduire la chaîne d'inclusions $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Les ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ :")}\n${red("2) Caractérisation d'un nombre décimal et irrationnel :")}`,
          evalEnseignant:
            "- Proposer des exercices d'appartenance ($\\in / \\notin$) et de simplification avant classification.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter par $\\in$ ou $\\notin$ pour chacun des ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ :\n` +
            "$\\frac{-18}{3}$ ; $\\frac{7}{20}$ ; $\\frac{5}{6}$ ; $\\sqrt{25}$ ; $\\sqrt{12}$ ; $\\pi - 3{,}14$.",
          `${red("Application :")} Simplifier puis déterminer le plus petit ensemble parmi $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ auquel appartient chaque nombre :\n` +
            "$A = \\sqrt{8} - 2\\sqrt{2}$ ; $B = \\frac{12}{15}$ ; $C = (\\sqrt{5}-1)(\\sqrt{5}+1)$ ; $D = \\frac{1}{\\sqrt{2}-1} - \\sqrt{2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Chaîne des ensembles de nombres :")}`,
          "• $\\mathbb{N} = \\{0; 1; 2; 3; \\dots\\}$ : **entiers naturels**.\n" +
            "• $\\mathbb{Z} = \\{\\dots; -2; -1; 0; 1; 2; \\dots\\}$ : **entiers relatifs**.\n" +
            "• $\\mathbb{D} = \\left\\{\\frac{a}{10^n} \\;/\\; a \\in \\mathbb{Z}, n \\in \\mathbb{N}\\right\\}$ : **nombres décimaux** (développement décimal fini ; un rationnel irréductible $\\frac{p}{q}$ est décimal ssi $q = 2^\\alpha 5^\\beta$).\n" +
            "• $\\mathbb{Q} = \\left\\{\\frac{a}{b} \\;/\\; a \\in \\mathbb{Z}, b \\in \\mathbb{Z}^*\\right\\}$ : **nombres rationnels**.\n" +
            "• $\\mathbb{R}$ : **nombres réels** (rationnels + irrationnels comme $\\sqrt{2}, \\pi$).\n" +
            "$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$",
          `${red("2) Irrationalité de $\\sqrt{2}$ :")}`,
          "Si $\\sqrt{2} = \\frac{p}{q}$ irréductible, alors $p^2 = 2q^2$, donc $p$ est pair ($p=2k$), d'où $q^2=2k^2$ et $q$ pair aussi : contradiction ! Donc $\\sqrt{2} \\notin \\mathbb{Q}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Consolider les règles de calcul sur les puissances et racines, puis démontrer les quatre identités remarquables du 3ème degré.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Identités remarquables du 3ème degré :")}\n${red("4) Puissances, racines carrées et écriture scientifique :")}`,
          evalEnseignant:
            "- Proposer des développements/factorisations cubiques et des simplifications de radicaux complexes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Développer $(a + b)(a^2 - ab + b^2)$, $(a - b)(a^2 + ab + b^2)$ et $(a + b)^3 = (a + b)(a + b)^2$.`,
          `${red("Application :")} 1) Factoriser : $x^3 - 8$ ; $8x^3 + 27$ ; $x^3 + 6x^2 + 12x + 8$.\n` +
            "2) Simplifier : $E = \\frac{(a^{-2} b^3)^2 \\times a^5}{a^{-1} b^4}$ et $F = \\sqrt{3 + 2\\sqrt{2}} - \\sqrt{3 - 2\\sqrt{2}}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Identités remarquables du 3ème degré :")}`,
          `${green("Formules à connaître (pour tous $a, b \\in \\mathbb{R}$) :")}\n` +
            "• $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$\n" +
            "• $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$\n" +
            "• $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$\n" +
            "• $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$",
          `${red("4) Rappels sur les racines et puissances :")}`,
          "Pour $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{a^2} = |a|$ pour tout $a \\in \\mathbb{R}$ ; $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ ; $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ ($b>0$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de calcul algébrique de niveau lycée (expressions conjuguées avec $a^3\\pm b^3$, fractions étagées, démonstrations d'identités conditionnelles)."
      ),
    ],
  },

  // TC-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "L'ordre dans R",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux réels par l'étude de $a - b$, par comparaison des carrés ou des inverses.\n- Effectuer des opérations sur les inégalités et encadrer sommes, différences, produits et quotients.\n- Manipuler les intervalles de $\\mathbb{R}$ (bornés/non bornés, intersection, réunion).\n- Définir et utiliser la valeur absolue $|x|$, résoudre $|x - a| \\le r$ et manipuler les approximations décimales.",
    programContents:
      "- Ordre et opérations dans $\\mathbb{R}$ (addition, multiplication, carré, racine carrée, inverse).\n- Encadrement d'une somme, d'une différence, d'un produit et d'un quotient.\n- Intervalles de $\\mathbb{R}$, centre, rayon, amplitude, $I \\cap J$ et $I \\cup J$.\n- Valeur absolue et distance sur la droite réelle : $|x - a| \\le r \\iff x \\in [a-r; a+r]$.\n- Approximations décimales et valeurs approchées.",
    pedagogicalGuidelines:
      "Relier $|x - a| \\le r$ à la distance sur la droite numérique et aux intervalles $[a-r; a+r]$. La logique formelle avec quantificateurs relève de la 1BAC.",
    prerequisites:
      "- Ordre et opérations (3AC), ensembles de nombres (TC).",
    extensions:
      "- Équations, inéquations et généralités sur les fonctions (TC).\n- Limites et majoration/minoration (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Consolider les opérations sur les inégalités et traiter avec rigueur l'encadrement d'un produit (cas négatif) et d'un quotient.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Ordre et opérations dans $\\mathbb{R}$ :")}\n${red("2) Encadrement (somme, différence, produit, quotient) :")}`,
          evalEnseignant:
            "- Proposer des encadrements complets de $\\frac{2x - 1}{y + 3}$ lorsque $x$ et $y$ peuvent changer de signe.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer $\\sqrt{7} + \\sqrt{3}$ et $\\sqrt{10 + 2\\sqrt{21}}$ ; puis comparer $\\frac{a}{b}$ et $\\frac{a+1}{b+1}$ pour $0 < a < b$.`,
          `${red("Application :")} Soient $x, y \\in \\mathbb{R}$ tels que $-4 \\le x \\le -1$ et $2 \\le y \\le 5$. Encadrer $x + y$, $x - y$, $x \\cdot y$, $\\frac{x}{y}$ et $x^2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Comparaison et propriétés de l'ordre :")}`,
          "• $a \\le b \\iff a - b \\le 0$.\n" +
            "• **Carrés / Racines ($a,b \\ge 0$) :** $a \\le b \\iff a^2 \\le b^2 \\iff \\sqrt{a} \\le \\sqrt{b}$. (Si $a \\le b \\le 0$, $a^2 \\ge b^2$).\n" +
            "• **Inverses (même signe non nul) :** $0 < a \\le b \\iff \\frac{1}{a} \\ge \\frac{1}{b} > 0$.",
          `${red("2) Règles d'encadrement :")}\n` +
            "• **Produit :** Multiplier membre à membre des encadrements n'est autorisé que pour des **nombres positifs** ! Si l'un des facteurs est négatif, encadrer d'abord son opposé (positif), multiplier, puis opposer.\n" +
            "• **Quotient :** $\\frac{x}{y} = x \\times \\frac{1}{y}$ : encadrer d'abord $\\frac{1}{y}$, puis appliquer la règle du produit.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire les $9$ types d'intervalles, puis la valeur absolue $|x - a|$ comme distance sur la droite graduée.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Intervalles de $\\mathbb{R}$, intersection et réunion :")}\n${red("4) Valeur absolue et approximations décimales :")}`,
          evalEnseignant:
            "- Proposer des calculs de $I \\cap J$, $I \\cup J$, et des équations/inéquations avec valeur absolue.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Représenter sur la droite graduée $I = [-2; 5]$ et $J = ]1; +\\infty[$, puis déterminer $I \\cap J$ et $I \\cup J$.\n` +
            "Traduire à l'aide d'un intervalle et de la droite graduée la condition $|x - 2| \\le 3$." +
            ggbBlock({
              type: "numberline",
              caption: "Ensemble des réels vérifiant |x - 2| <= 3 : intervalle [-1 ; 5] de centre 2 et rayon 3",
              min: -3,
              max: 7,
              step: 1,
              intervals: [{ from: -1, to: 5, leftOpen: false, rightOpen: false, color: "#2563eb" }],
              points: [{ value: 2, label: "centre 2", color: "#dc2626" }],
            }),
          `${red("Application :")} 1) Écrire sans valeur absolue : $|\\sqrt{5} - 3|$ et $|2x - 6|$ selon les valeurs de $x$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ : $|x + 1| = 4$ ; $|x - 3| \\le 2$ ; $|2x - 1| > 5$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Intervalles de $\\mathbb{R}$ :")}`,
          "Un intervalle borné $[a; b]$ ($a < b$) a pour **amplitude** $b - a$, pour **centre** $c = \\frac{a+b}{2}$ et pour **rayon** $r = \\frac{b-a}{2}$.\n" +
            "• **Intersection :** $x \\in I \\cap J \\iff x \\in I \\text{ et } x \\in J$. • **Réunion :** $x \\in I \\cup J \\iff x \\in I \\text{ ou } x \\in J$.",
          `${red("4) Valeur absolue et distance :")}`,
          `${green("Définition :")} $|x| = x$ si $x \\ge 0$ et $|x| = -x$ si $x \\le 0$. Géométriquement, $|x - a| = AM$ sur la droite graduée.\n` +
            `${green("Propriétés :")} Pour $r > 0$ :\n` +
            "• $|x - a| \\le r \\iff a - r \\le x \\le a + r \\iff x \\in [a - r; a + r]$.\n" +
            "• $|x - a| \\ge r \\iff x \\le a - r \\text{ ou } x \\ge a + r$.\n" +
            "• **Approximation décimale :** $a$ est une valeur approchée de $x$ à $r$ près $\\iff |x - a| \\le r$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant comparaison d'expressions algébriques, encadrements fins ($\\frac{a}{b}$), valeurs approchées par défaut/excès à $10^{-2}$ près et inéquations avec valeur absolue."
      ),
    ],
  },

  // TC-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les polynômes",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître un polynôme, déterminer son degré et ses coefficients, et vérifier l'égalité de deux polynômes.\n- Effectuer des opérations sur les polynômes (somme, différence, produit).\n- Vérifier qu'un réel $\\alpha$ est racine d'un polynôme $P(x)$ et factoriser $P(x)$ par $(x - \\alpha)$ par division euclidienne ou identification.",
    programContents:
      "- Définition d'un polynôme à une indéterminée, degré, égalité de deux polynômes.\n- Somme, différence et produit de deux polynômes.\n- Racine (zéro) d'un polynôme.\n- Divisibilité par $(x - \\alpha)$ et division euclidienne d'un polynôme.",
    pedagogicalGuidelines:
      "Insister sur la méthode d'identification des coefficients et sur la technique posée de la division euclidienne par $(x - \\alpha)$. Les polynômes à coefficients complexes relèvent de la 2BAC.",
    prerequisites:
      "- Calcul littéral et identités remarquables d'ordre 2 et 3.",
    extensions:
      "- Équations, inéquations du 2nd degré et fonctions rationnelles (TC).\n- Limites des polynômes et fractions rationnelles (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir formellement un polynôme $P(x) = a_n x^n + \\dots + a_0$, son degré et l'égalité par unicité des coefficients.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition, degré et égalité de deux polynômes :")}\n${red("2) Opérations sur les polynômes :")}`,
          evalEnseignant:
            "- Proposer des exercices de détermination de degré et de recherche de paramètres par identification.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $P(x) = 2x^3 - 5x^2 + ax + b$ et $Q(x) = (x - 1)(2x^2 + cx - 4)$.\n` +
            "Développer et réduire $Q(x)$, puis déterminer les réels $a, b, c$ pour que $P(x) = Q(x)$ pour tout $x \\in \\mathbb{R}$.",
          `${red("Application :")} Déterminer les réels $a, b, c$ tels que pour tout $x \\in \\mathbb{R}$ :\n` +
            "$x^3 - 4x^2 + 5x - 2 = (x - 2)(ax^2 + bx + c)$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition, degré et égalité :")}`,
          `${green("Définition :")} On appelle **polynôme** toute expression algébrique de la forme :\n` +
            "$$P(x) = a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0$$\n" +
            "Si $a_n \\neq 0$, l'entier naturel $n$ est le **degré** de $P$, noté $\\deg(P) = n$ (le polynôme nul $P(x)=0$ n'a pas de degré).",
          `${green("Égalité de deux polynômes :")} Deux polynômes non nuls sont égaux si et seulement si ils ont **le même degré** et **les mêmes coefficients** pour chaque puissance de $x$.`,
          `${red("2) Opérations :")}`,
          "Si $P$ et $Q$ sont non nuls : $\\deg(P \\cdot Q) = \\deg(P) + \\deg(Q)$, et $\\deg(P + Q) \\le \\max(\\deg P, \\deg Q)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la notion de racine $\\alpha$ ($P(\\alpha)=0$) et démontrer le critère de divisibilité par $(x - \\alpha)$ via la division euclidienne.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Racine d'un polynôme et divisibilité par $(x - \\alpha)$ :")}\n${red("4) Division euclidienne d'un polynôme :")}`,
          evalEnseignant:
            "- Entraîner à poser la division euclidienne et à factoriser entièrement un polynôme de degré 3.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $P(x) = x^3 - 3x^2 - x + 3$.\n` +
            "1) Calculer $P(1)$.\n2) Effectuer la division euclidienne de $P(x)$ par $(x - 1)$ et factoriser totalement $P(x)$.",
          `${red("Application :")} Soit $R(x) = 2x^3 + x^2 - 5x + 2$.\n` +
            "1) Vérifier que $1$ est racine de $R(x)$.\n2) Déterminer le quotient $Q(x)$ de la division de $R(x)$ par $(x - 1)$ et en déduire les autres racines de $R(x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Racine et divisibilité par $(x - \\alpha)$ :")}`,
          `${green("Définition :")} Un réel $\\alpha$ est une **racine** (ou zéro) du polynôme $P(x)$ si $P(\\alpha) = 0$.`,
          `${green("Théorème fondamental :")} Un polynôme $P(x)$ est **divisible par $(x - \\alpha)$** (c'est-à-dire $P(x) = (x - \\alpha)Q(x)$ avec $\\deg(Q) = \\deg(P) - 1$) **si et seulement si $P(\\alpha) = 0$**.\n` +
            `${green("Reste de la division :")} Dans la division euclidienne de $P(x)$ par $(x - \\alpha)$, $P(x) = (x - \\alpha)Q(x) + P(\\alpha)$.`,
          `${red("4) Méthodes de factorisation par $(x - \\alpha)$ :")}\n` +
            "On utilise soit la **division euclidienne posée** de $P(x)$ par $(x - \\alpha)$, soit l'**identification des coefficients** (ou le schéma de Horner).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de factorisation de polynômes de degré 3 et 4 (recherche d'une racine évidente parmi $\\pm 1, \\pm 2$), d'équations de degré 3 et d'étude du signe."
      ),
    ],
  },

  // TC-S1-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre une équation du 1er ou du 2nd degré dans $\\mathbb{R}$ (forme canonique, discriminant $\\Delta$, somme $S$ et produit $P$ des racines).\n- Factoriser un trinôme $ax^2 + bx + c$, étudier son signe et résoudre des inéquations du 2nd degré et rationnelles.\n- Résoudre un système linéaire $2\\times 2$ par la méthode du déterminant (Cramer) et interpréter par régionnement du plan.",
    programContents:
      "- Équations/inéquations du 1er degré et équations avec valeur absolue ou paramètre simple.\n- Trinôme du 2nd degré : forme canonique, discriminant $\\Delta = b^2 - 4ac$, somme et produit des racines.\n- Factorisation et signe du trinôme ; inéquations du 2nd degré.\n- Systèmes linéaires $2\\times 2$ : déterminant $\\Delta = ab' - a'b$, $\\Delta_x$, $\\Delta_y$ et régionnement du plan.",
    pedagogicalGuidelines:
      "Démontrer la formule des racines à partir de la forme canonique $a\\left[(x+\\frac{b}{2a})^2 - \\frac{\\Delta}{4a^2}\\right]$. Les nombres complexes lorsque $\\Delta < 0$ relèvent de la 2BAC.",
    prerequisites:
      "- Les polynômes, ordre dans $\\mathbb{R}$ (TC), systèmes (3AC).",
    extensions:
      "- Étude de fonctions polynômes du 2nd degré et dérivées (TC / 1BAC).\n- Équations dans $\\mathbb{C}$ (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Mettre le trinôme sous forme canonique afin de démontrer l'apparition du discriminant $\\Delta = b^2 - 4ac$ et les formules des racines.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Forme canonique et discriminant du trinôme :")}\n${red("2) Somme et produit des racines :")}`,
          evalEnseignant:
            "- Proposer des résolutions d'équations du 2nd degré (y compris bicarrées $ax^4+bx^2+c=0$ ou irrationnelles simples).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Mettre sous la forme $a\\left[(x + \\alpha)^2 - \\beta\\right]$ le trinôme $T(x) = 2x^2 - 12x + 10$, puis résoudre $T(x) = 0$.\n` +
            "Généraliser à $ax^2 + bx + c$ ($a \\neq 0$) en posant $\\Delta = b^2 - 4ac$.",
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ :\n` +
            "$a)\\; 2x^2 - 5x + 2 = 0$ ; $b)\\; 9x^2 - 6x + 1 = 0$ ; $c)\\; x^2 + x + 3 = 0$ ; $d)\\; x^4 - 5x^2 + 4 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Équation du 2nd degré $ax^2 + bx + c = 0$ ($a \\neq 0$) :")}`,
          `${green("Forme canonique :")} $ax^2 + bx + c = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right]$ où **$\\Delta = b^2 - 4ac$** est le **discriminant**.\n` +
            "• Si $\\Delta < 0$ : aucune solution réelle ($S = \\emptyset$), trinôme non factorisable.\n" +
            "• Si $\\Delta = 0$ : une **racine double** $x_0 = -\\frac{b}{2a}$ et $ax^2+bx+c = a(x - x_0)^2$.\n" +
            "• Si $\\Delta > 0$ : deux racines distinctes $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$, et $ax^2+bx+c = a(x - x_1)(x - x_2)$.",
          `${red("2) Somme et produit des racines :")}\n` +
            "Si $\\Delta \\ge 0$ : $S = x_1 + x_2 = -\\frac{b}{a}$ et $P = x_1 x_2 = \\frac{c}{a}$. Réciproquement, deux réels ont pour somme $S$ et produit $P$ ssi ils sont solutions de $X^2 - SX + P = 0$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Déduire de la factorisation le tableau de signe de $ax^2 + bx + c$ et l'appliquer aux inéquations du 2nd degré.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Signe du trinôme et inéquations du 2nd degré :")}`,
          evalEnseignant:
            "- Proposer des inéquations quadratiques et des quotients avec tableau de signes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À partir de $2x^2 - 5x + 2 = 2(x - \\frac{1}{2})(x - 2)$, dresser le tableau de signe du produit puis résoudre $2x^2 - 5x + 2 \\le 0$.`,
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ les inéquations suivantes :\n` +
            "$a)\\; -x^2 + 3x + 4 > 0$ ; $b)\\; 4x^2 + 4x + 1 \\le 0$ ; $c)\\; \\frac{x^2 - 4}{x - 1} \\ge 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Signe du trinôme $P(x) = ax^2 + bx + c$ ($a \\neq 0$) :")}`,
          "• Si **$\\Delta < 0$** : $P(x)$ est **toujours du signe de $a$** sur $\\mathbb{R}$.\n" +
            "• Si **$\\Delta = 0$** : $P(x)$ est du **signe de $a$** sur $\\mathbb{R} \\setminus \\{x_0\\}$ et s'annule en $x_0 = -\\frac{b}{2a}$.\n" +
            "• Si **$\\Delta > 0$** (avec $x_1 < x_2$) : $P(x)$ est du **signe de $a$ à l'extérieur** des racines ($]-\\infty; x_1[ \\cup ]x_2; +\\infty[$) et du **signe contraire de $a$ à l'intérieur** ($]x_1; x_2[$).",
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le déterminant d'un système $2\\times 2$ (règle de Cramer) et le régionnement du plan pour les systèmes d'inéquations linéaires.",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("4) Systèmes linéaires par la méthode du déterminant :")}\n${red("5) Régionnement du plan :")}`,
          evalEnseignant:
            "- Proposer des systèmes de Cramer (y compris à paramètre) et une résolution graphique d'un système d'inéquations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} En résolvant $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$ par combinaison linéaire, faire apparaître l'expression $\\Delta = ab' - a'b$. Que se passe-t-il si $\\Delta \\neq 0$ puis si $\\Delta = 0$ ?` +
            ggbBlock({
              type: "plot",
              caption: "Régionnement du plan par la droite frontière x + y = 3",
              xMin: -2,
              xMax: 5,
              yMin: -2,
              yMax: 5,
              grid: true,
              functions: [{ expr: "3 - x", label: "x+y=3", color: "#2563eb" }],
            }),
          `${red("Application :")} 1) Résoudre par les déterminants : $\\begin{cases} 3x - 2y = 7 \\\\ 5x + 4y = -3 \\end{cases}$.\n` +
            "2) Représenter graphiquement l'ensemble des solutions de $\\begin{cases} x + y - 3 \\ge 0 \\\\ x - 2y + 2 \\le 0 \\end{cases}$.",
        ].join("<br><br>"),
        cours: [
          `${red("4) Système linéaire $2\\times 2$ et déterminant (Cramer) :")}`,
          "Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, on pose $\\Delta = \\begin{vmatrix} a & b \\\\ a' & b' \\end{vmatrix} = ab' - a'b$, $\\Delta_x = \\begin{vmatrix} c & b \\\\ c' & b' \\end{vmatrix} = cb' - c'b$ et $\\Delta_y = \\begin{vmatrix} a & c \\\\ a' & c' \\end{vmatrix} = ac' - a'c$.\n" +
            "• Si **$\\Delta \\neq 0$** : le système admet une unique solution : $x = \\frac{\\Delta_x}{\\Delta}$ et $y = \\frac{\\Delta_y}{\\Delta}$.\n" +
            "• Si **$\\Delta = 0$** : si $\\Delta_x \\neq 0$ ou $\\Delta_y \\neq 0$, $S = \\emptyset$ ; sinon les équations sont proportionnelles (infinité de solutions).",
          `${red("5) Régionnement du plan :")}`,
          "La droite $(D) : ax + by + c = 0$ partage le plan en deux demi-plans ouverts correspondant respectivement à $ax + by + c > 0$ et $ax + by + c < 0$ (vérifiés par un point test comme $O(0;0)$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de synthèse : problèmes menant au 2nd degré, systèmes à paramètre $m$, et optimisation graphique par régionnement du plan."
      ),
    ],
  },
];
