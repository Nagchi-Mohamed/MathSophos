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

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid / Dimamaths en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2B: FicheSeedRecord[] = [
  // =========================================================================
  // 1SM-S2-13 : Arithmétique dans Z (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Arithmétique dans Z",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la divisibilité dans $\\mathbb{Z}$ et le théorème de la division euclidienne ($a = bq + r$, $0 \\le r < |b|$).\n- Utiliser l'algorithme d'Euclide pour déterminer le $\\text{PGCD}(a; b)$ et le $\\text{PPCM}(a; b)$ et décomposer en facteurs premiers.\n- Connaître la définition de la congruence modulo $n$ ($a \\equiv b\\;[n]$) et sa compatibilité avec l'addition, la soustraction, la multiplication et les puissances.\n- Utiliser l'ensemble quotient $\\mathbb{Z}/n\\mathbb{Z}$ et résoudre des équations de congruence et des problèmes de divisibilité.",
    programContents:
      "- Divisibilité dans $\\mathbb{Z}$ et division euclidienne dans $\\mathbb{Z}$.\n- PGCD, PPCM, algorithme d'Euclide et nombres premiers.\n- Congruence modulo $n$ ($n \\in \\mathbb{N}^*$) et propriétés de compatibilité.\n- Classes d'équivalence modulo $n$ et anneau $\\mathbb{Z}/n\\mathbb{Z}$.",
    pedagogicalGuidelines:
      "Consolider les preuves arithmétiques vues en TC (disjonction des cas) grâce à la congruence modulo $n$. Respecter la progression officielle : les théorèmes de Bézout, de Gauss, de Fermat et la résolution complète des équations diophantiennes $ax + by = c$ relèvent de la 2ème Bac SM.",
    prerequisites:
      "- Arithmétique dans $\\mathbb{N}$ (TC) et logique (1BAC SM).",
    extensions:
      "- Arithmétique approfondie : Bézout, Gauss, Fermat (2BAC SM).\n- Structures algébriques $\\mathbb{Z}/n\\mathbb{Z}$ (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Effectuer la division euclidienne de $157$ par $13$ puis de $-157$ par $13$",
          tissageEnseignant:
            "- Étendre divisibilité et division euclidienne à $\\mathbb{Z}$ ($0 \\le r < |b|$ !)\n- Énoncer l'algorithme d'Euclide pour le PGCD et ses propriétés ($d\\mid a$ et $d\\mid b \\implies d\\mid(au+bv)$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Divisibilité et division euclidienne dans $\\mathbb{Z}$ :")}\n${red("II. PGCD, PPCM et algorithme d'Euclide :")}`,
          evalEnseignant:
            "- Proposer des recherches de PGCD par l'algorithme d'Euclide et des déterminations de $n \\in \\mathbb{Z}$ tels que $(n-2) \\mid (n+5)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Trouver le quotient $q$ et le reste $r \\in [0; 6]$ de la division de $-39$ par $7$.\n` +
            "2) Appliquer les divisions successives d'Euclide à $a = 840$ et $b = 315$ pour trouver $840 \\wedge 315$, puis montrer pourquoi $a \\wedge b = b \\wedge r$.",
          `${red("Application :")} 1) Déterminer tous les entiers relatifs $n$ tels que $n - 3$ divise $2n + 1$.\n` +
            "2) Déterminer $\\text{PGCD}(1071; 462)$ par l'algorithme d'Euclide et en déduire $\\text{PPCM}(1071; 462)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Divisibilité et division euclidienne dans $\\mathbb{Z}$ :")}`,
          "• $a \\mid b \\iff \\exists k \\in \\mathbb{Z}, b = ka$. Si $d \\mid a$ et $d \\mid b$, alors $\\forall u, v \\in \\mathbb{Z},\\; d \\mid (au + bv)$.\n" +
            "• **Division euclidienne :** Pour $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$, $\\exists ! (q; r) \\in \\mathbb{Z}^2$ tel que **$a = bq + r$ avec $0 \\le r < |b|$**.\n" +
            "*(Exemple : $-39 = 7 \\times (-6) + 3$, reste $r = 3$.)*",
          `${red("II. PGCD et algorithme d'Euclide :")}`,
          "• Si $a = bq + r$, alors $a \\wedge b = b \\wedge r$ : le PGCD de deux entiers est le **dernier reste non nul** dans les divisions successives d'Euclide.\n" +
            "• $|a \\cdot b| = (a \\wedge b) \\cdot (a \\vee b)$ ; et si $d = a \\wedge b$, alors $a = d a'$ et $b = d b'$ avec $a' \\wedge b' = 1$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quel est le reste de $2025$ et $2026$ dans la division par $7$ ?",
          tissageEnseignant:
            "- Définir la congruence $a \\equiv b\\;[n] \\iff n \\mid (a - b)$ et démontrer la compatibilité avec $+$, $\\times$ et les puissances $a^k \\equiv b^k\\;[n]$\n- Construire les tables d'addition et de multiplication dans $\\mathbb{Z}/n\\mathbb{Z}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Congruence modulo $n$ ($n \\in \\mathbb{N}^*$) :")}\n${red("IV. Ensemble quotient $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          evalEnseignant:
            "- Proposer des recherches de restes de grandes puissances ($7^{2025} \\pmod 5$) et résolutions dans $\\mathbb{Z}/n\\mathbb{Z}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $n = 5$. On étudie les restes de $3^k$ modulo $5$ pour $k = 0, 1, 2, 3, 4$.\n` +
            "1) Calculer $3^k \\pmod 5$ pour $k = 0, 1, 2, 3, 4$. Que remarque-t-on à partir de $k = 4$ ?\n" +
            "2) En écrivant $2026 = 4q + r$, trouver le reste de la division euclidienne de $3^{2026}$ par $5$.",
          `${red("Application :")} 1) Trouver le reste de la division de $5^{2025} + 2^{2026}$ par $7$.\n` +
            "2) Dresser la table de multiplication de $\\mathbb{Z}/6\\mathbb{Z}$ et résoudre $\\bar{2}x = \\bar{4}$ dans $\\mathbb{Z}/6\\mathbb{Z}$ puis $\\bar{3}x = \\bar{1}$ dans $\\mathbb{Z}/5\\mathbb{Z}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Congruence modulo $n$ :")}`,
          `${green("Définition :")} Soient $n \\in \\mathbb{N}^*$ et $a, b \\in \\mathbb{Z}$. On dit que $a$ est **congru à $b$ modulo $n$** (noté **$a \\equiv b\\;[n]$**) ssi $n \\mid (a - b)$ (i.e. $a$ et $b$ ont le **même reste** modulo $n$).\n` +
            `${green("Propriétés :")} La relation $\\equiv [n]$ est réflexive, symétrique et transitive (relation d'équivalence). Si $a \\equiv b\\;[n]$ et $c \\equiv d\\;[n]$, alors :\n` +
            "• $a + c \\equiv b + d\\;[n]$ $\\quad$ • $a \\times c \\equiv b \\times d\\;[n]$ $\\quad$ • $\\forall k \\in \\mathbb{N},\\; a^k \\equiv b^k\\;[n]$.",
          `${red("IV. Ensemble $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          "La classe d'équivalence de $x$ modulo $n$ est $\\bar{x} = \\{x + kn \\mid k \\in \\mathbb{Z}\\}$. On a $\\mathbb{Z}/n\\mathbb{Z} = \\{\\bar{0}, \\bar{1}, \\dots, \\overline{n-1}\\}$ muni des opérations $\\bar{x} + \\bar{y} = \\overline{x+y}$ et $\\bar{x} \\times \\bar{y} = \\overline{x \\times y}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer le reste de $2025^{100}$ modulo $7$, puis vérifier si $19 \\mid (2^{3n+1} + 3 \\times 5^{n+1})$ ou trouver le chiffre des unités de $7^{2026}$ (modulo $10$).",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Montrer par disjonction des cas modulo $7$ que pour tout $n \\in \\mathbb{Z}$, $n^7 \\equiv n\\;[7]$, et déterminer tous les entiers $n$ tels que $n^2 + n + 1 \\equiv 0\\;[7]$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Résoudre dans $\\mathbb{Z}$ le système de congruences $\\begin{cases} x \\equiv 2\\;[3] \\\\ x \\equiv 3\\;[5] \\end{cases}$, puis résoudre dans $\\mathbb{Z}/6\\mathbb{Z}$ l'équation $x^2 + \\bar{3}x + \\bar{2} = \\bar{0}$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-14 : Vecteurs de l'espace (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs de l'espace",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Étendre à l'espace les opérations vectorielles, la relation de Chasles et la colinéarité de deux vecteurs.\n- Caractériser vectoriellement une droite $D(A; \\vec{u})$ et un plan $P(A; \\vec{u}, \\vec{v})$ de l'espace.\n- Définir et démontrer la coplanarité de trois vecteurs ($\\vec{w} = x\\vec{u} + y\\vec{v}$) et de quatre points de l'espace.\n- Utiliser le barycentre dans l'espace et les vecteurs coplanaires pour prouver alignement, parallélisme et coplanarité.",
    programContents:
      "- Vecteurs de l'espace, égalité, somme, produit par un réel et colinéarité.\n- Vecteurs coplanaires ($\\vec{u}, \\vec{v}, \\vec{w}$).\n- Caractérisation vectorielle d'une droite et d'un plan dans l'espace.\n- Barycentre de points pondérés dans l'espace.",
    pedagogicalGuidelines:
      "Travailler d'abord sans coordonnées (dans un cube, un tétraèdre ou un parallélépipède) afin d'ancrer la maîtrise de la colinéarité et de la coplanarité par combinaisons linéaires. Les espaces vectoriels abstraits relèvent de la 2ème Bac SM.",
    prerequisites:
      "- Calcul vectoriel, barycentre et géométrie dans l'espace (TC / 1BAC SM).",
    extensions:
      "- Géométrie analytique de l'espace, produit scalaire et produit vectoriel (1BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Dans un cube $ABCDEFGH$, exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE}$",
          tissageEnseignant:
            "- Étendre la relation de Chasles, la colinéarité et le barycentre à l'espace\n- Définir trois vecteurs coplanaires et démontrer que $\\vec{w} = \\alpha\\vec{u} + \\beta\\vec{v}$ caractérise la coplanarité",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Calcul vectoriel dans l'espace et alignement :")}\n${red("II. Vecteurs coplanaires et caractérisation d'un plan :")}`,
          evalEnseignant:
            "- Proposer des démonstrations de coplanarité de 4 points ou parallélisme droite–plan dans un tétraèdre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un tétraèdre, $I, J, K, L$ les milieux respectifs de $[AB], [BC], [CD]$ et $[DA]$.\n` +
            "1) Montrer que $\\overrightarrow{IJ} = \\frac{1}{2}\\overrightarrow{AC}$ et $\\overrightarrow{LK} = \\frac{1}{2}\\overrightarrow{AC}$.\n" +
            "2) En déduire que les quatre points $I, J, K, L$ sont coplanaires et précisent la nature de $IJKL$." +
            ggbBlock({
              type: "geometry",
              caption: "Coplanarité des milieux I, J, K, L dans un tétraèdre ABCD",
              xRange: [-0.6, 5.6],
              yRange: [-0.6, 4.6],
              ggbCommands: [
                "A=(2.5,4.1)",
                "B=(0.4,0.4)",
                "C=(4.8,0.6)",
                "D=(3.1,1.9)",
                "Segment(A,B)",
                "Segment(B,C)",
                "Segment(C,A)",
                "Segment(A,D)",
                "Segment(B,D)",
                "Segment(C,D)",
                "I=Midpoint(A,B)",
                "J=Midpoint(B,C)",
                "K=Midpoint(C,D)",
                "L=Midpoint(D,A)",
                "p = Polygon(I,J,K,L)",
                "SetColor(p,\"#2563eb\")",
              ],
            }),
          `${red("Application :")} Dans un parallélépipède $ABCDEFGH$, soient $I$ le centre de $EFGH$ et $J$ tel que $\\overrightarrow{AJ} = \\frac{1}{3}\\overrightarrow{AG}$. Exprimer $\\overrightarrow{EI}$ et $\\overrightarrow{EJ}$ en fonction de $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE}$ et en déduire que $E, J, C$ sont alignés (ou vérifier coplanarité).`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Calcul vectoriel dans l'espace :")}`,
          "Les règles de Chasles, la multiplication par un réel $k$, la colinéarité (alignement / parallélisme) et le barycentre s'étendent à l'identique dans l'espace.\n" +
            "• **Droite $D(A; \\vec{u})$ :** $M \\in D(A; \\vec{u}) \\iff \\exists t \\in \\mathbb{R},\\; \\overrightarrow{AM} = t\\vec{u}$.",
          `${red("II. Vecteurs coplanaires :")}`,
          `${green("Définition :")} Trois vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** si leurs représentants issus d'un même point $O$ appartiennent à un même plan.\n` +
            `${green("Théorème fondamental :")} Si $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires, alors $\\vec{u}, \\vec{v}, \\vec{w}$ sont coplanaires **ssi** il existe $(x; y) \\in \\mathbb{R}^2$ tel que :\n` +
            "$$\\vec{w} = x\\vec{u} + y\\vec{v}$$\n" +
            "• **Quatre points $A, B, C, D$ sont coplanaires** ssi $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ sont coplanaires.\n" +
            "• **Parallélisme droite–plan :** $D(A; \\vec{w}) // P(B; \\vec{u}, \\vec{v}) \\iff \\vec{u}, \\vec{v}, \\vec{w}$ sont coplanaires.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABCDEFGH$ un cube. Montrer que $\\overrightarrow{AC}$, $\\overrightarrow{AF}$ et $\\overrightarrow{DG}$ sont coplanaires.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un tétraèdre. On définit $E$ et $F$ par $\\overrightarrow{AE} = \\overrightarrow{AB} + 2\\overrightarrow{AC}$ et $\\overrightarrow{AF} = 2\\overrightarrow{AB} + \\overrightarrow{AD}$. Exprimer $\\overrightarrow{EF}$ et étudier si la droite $(EF)$ est parallèle au plan $(BCD)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un tétraèdre $ABCD$, $G$ est le centre de gravité de la face $BCD$ et $I$ le milieu de $[AB]$. Trouver la valeur de $k$ pour que $M$ défini par $\\overrightarrow{AM} = k\\overrightarrow{AG}$ appartienne au plan $(ICD)$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-15 : Géométrie analytique de l'espace (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie analytique de l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Exprimer les coordonnées d'un point et d'un vecteur dans un repère $(O; \\vec{i}; \\vec{j}; \\vec{k})$ de l'espace.\n- Calculer le déterminant de trois vecteurs $\\det(\\vec{u}, \\vec{v}, \\vec{w})$ (règle de Sarrus ou développement) et caractériser la coplanarité par $\\det(\\vec{u}, \\vec{v}, \\vec{w}) = 0$.\n- Déterminer une représentation paramétrique d'une droite et d'un plan, et une équation cartésienne d'un plan $ax + by + cz + d = 0$.\n- Étudier analytiquement les positions relatives (droite–droite, droite–plan, plan–plan) et résoudre des systèmes d'intersection.",
    programContents:
      "- Base et repère de l'espace ; coordonnées et déterminant $\\det(\\vec{u}, \\vec{v}, \\vec{w})$.\n- Représentation paramétrique d'une droite et d'un plan.\n- Équation cartésienne d'un plan ($ax + by + cz + d = 0$).\n- Positions relatives de droites et de plans (parallélisme, intersection).",
    pedagogicalGuidelines:
      "Entraîner au calcul sûr du déterminant $3\\times 3$ (développement suivant une colonne ou Sarrus) pour caractériser la coplanarité et trouver l'équation d'un plan passant par 3 points sans encore disposer du vecteur normal (vu au chapitre suivant).",
    prerequisites:
      "- Vecteurs de l'espace (1BAC SM) et droite dans le plan (TC).",
    extensions:
      "- Produit scalaire dans l'espace et produit vectoriel (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Exprimer la condition pour qu'un vecteur $\\vec{w}$ soit combinaison linéaire de $\\vec{u}$ et $\\vec{v}$",
          tissageEnseignant:
            "- Définir le déterminant de 3 vecteurs (méthode de développement sur la 1re colonne) et énoncer le critère $\\det(\\vec{u},\\vec{v},\\vec{w}) = 0$\n- Établir représentation paramétrique d'une droite, d'un plan, puis équation cartésienne $ax+by+cz+d=0$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Repère et déterminant de 3 vecteurs :")}\n${red("II. Représentations paramétriques et équation cartésienne d'un plan :")}`,
          evalEnseignant:
            "- Proposer des calculs de déterminants $3\\times 3$ et recherches d'équations de plans",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(1; 0; 2)$, $\\vec{u}(1; 2; -1)$ et $\\vec{v}(2; -1; 3)$.\n` +
            "1) Pour $M(x; y; z) \\in P(A; \\vec{u}, \\vec{v})$, écrire la représentation paramétrique de $(P)$ via $\\overrightarrow{AM} = t\\vec{u} + s\\vec{v}$.\n" +
            "2) Calculer $\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$ pour obtenir l'équation cartésienne de $(P)$.",
          `${red("Application :")} 1) Tester si $\\vec{a}(1;2;3)$, $\\vec{b}(2;-1;1)$ et $\\vec{c}(0;5;5)$ sont coplanaires.\n` +
            "2) Déterminer l'équation cartésienne du plan $(ABC)$ avec $A(1;0;0)$, $B(0;2;0)$ et $C(0;0;3)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Déterminant de trois vecteurs :")}`,
          "Pour $\\vec{u}(x;y;z)$, $\\vec{v}(x';y';z')$ et $\\vec{w}(x'';y'';z'')$ :\n" +
            "$$\\det(\\vec{u}, \\vec{v}, \\vec{w}) = x\\begin{vmatrix}y'&y''\\\\z'&z''\\end{vmatrix} - y\\begin{vmatrix}x'&x''\\\\z'&z''\\end{vmatrix} + z\\begin{vmatrix}x'&x''\\\\y'&y''\\end{vmatrix}$$\n" +
            "• $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** $\\iff \\det(\\vec{u}, \\vec{v}, \\vec{w}) = 0$.",
          `${red("II. Droite et plan dans un repère :")}`,
          "• **Droite $D(A; \\vec{u})$ :** $\\begin{cases} x = x_A + at \\\\ y = y_A + bt \\\\ z = z_A + ct \\end{cases}$ ($t \\in \\mathbb{R}$).\n" +
            "• **Plan $P(A; \\vec{u}, \\vec{v})$ :** $\\begin{cases} x = x_A + at + a's \\\\ y = y_A + bt + b's \\\\ z = z_A + ct + c's \\end{cases}$ ($t, s \\in \\mathbb{R}$).\n" +
            "• **Équation cartésienne de $(P)$ :** $ax + by + cz + d = 0$ avec $(a; b; c) \\neq (0; 0; 0)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment tester si $(D) : x=1+t, y=2-t, z=3t$ coupe le plan $x + y + z - 5 = 0$ ?",
          tissageEnseignant:
            "- Étudier systématiquement les positions relatives (droite–plan en injectant les équations paramétriques dans $ax+by+cz+d=0$, plan–plan, droite–droite : coplanaires sécantes, parallèles, ou non coplanaires)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Positions relatives analytiques dans l'espace :")}\n${green("- Droite et plan :")}\n${green("- Deux plans et deux droites :")}`,
          evalEnseignant:
            "- Proposer des recherches de points d'intersection droite–plan et de représentation paramétrique de l'intersection de 2 plans",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $(P) : 2x - y + 3z - 7 = 0$ et $(D) : \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 1 + 2t \\end{cases}$.\n` +
            "1) En remplaçant $x, y, z$ dans $(P)$, déterminer la valeur de $t$ et le point d'intersection $I$.\n" +
            "2) Trouver la droite d'intersection de $(P_1) : x + y - z = 2$ et $(P_2) : 2x - y + z = 1$.",
          `${red("Application :")} Étudier la position relative des droites $(D_1) : \\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3t \\end{cases}$ et $(D_2) : \\begin{cases} x = 3 - s \\\\ y = s \\\\ z = 2 + s \\end{cases}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Positions relatives dans l'espace :")}`,
          "• **Droite $D(A;\\vec{u})$ et plan $P : ax+by+cz+d=0$ :** On injecte $x(t), y(t), z(t)$ dans l'équation du plan pour obtenir $\\alpha t + \\beta = 0$ :\n" +
            "  – $\\alpha \\neq 0 \\implies$ sécants en 1 point ($t = -\\beta/\\alpha$) ;\n" +
            "  – $\\alpha = 0, \\beta \\neq 0 \\implies (D) // (P)$ strictement ; $\\alpha = \\beta = 0 \\implies (D) \\subset (P)$.\n" +
            "• **Deux droites $(D_1)$ et $(D_2)$ :** Si leurs vecteurs directeurs sont colinéaires : parallèles ou confondues. Sinon, on résout le système $x_1(t) = x_2(s), y_1(t) = y_2(s), z_1(t) = z_2(s)$ : s'il a une solution, elles sont **sécantes** ; sinon elles sont **non coplanaires**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Vérifier que les points $A(1;2;1), B(2;0;3), C(0;3;2)$ ne sont pas alignés et donner une équation cartésienne de $(ABC)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $(P_m) : mx + (1-m)y + 2z - 4 = 0$. Étudier selon $m$ le parallélisme avec $(D) : \\frac{x-1}{2} = \\frac{y+1}{1} = \\frac{z}{-1}$ *(ou forme paramétrique)*.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un cube $ABCDEFGH$ de côté $1$ muni du repère $(A; \\overrightarrow{AB}; \\overrightarrow{AD}; \\overrightarrow{AE})$, écrire l'équation du plan $(BDE)$ et l'intersection de la diagonale $(AG)$ avec $(BDE)$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-16 : Produit scalaire dans l'espace (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Produit scalaire dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique $\\vec{u}\\cdot\\vec{v} = xx'+yy'+zz'$ et la norme $\\|\\vec{u}\\|$ dans un repère orthonormé de l'espace.\n- Utiliser le vecteur normal $\\vec{n}(a; b; c)$ pour déterminer l'équation d'un plan, l'orthogonalité et la distance d'un point à un plan $d(A, (P)) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$.\n- Déterminer l'équation cartésienne d'une sphère $(x-a)^2+(y-b)^2+(z-c)^2=R^2$ (ou $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$) et reconnaître $x^2+y^2+z^2+ax+by+cz+d=0$.\n- Étudier les positions relatives d'une sphère avec un plan (plan tangent, cercle d'intersection avec rayon $r = \\sqrt{R^2 - d^2}$) et avec une droite.",
    programContents:
      "- Produit scalaire dans l'espace, expression analytique et norme.\n- Vecteur normal à un plan et distance d'un point à un plan.\n- Étude analytique de la sphère.\n- Positions relatives sphère–plan et sphère–droite.",
    pedagogicalGuidelines:
      "Faire le parallèle complet avec le chapitre « Produit scalaire dans le plan » (S1) : remplacement du cercle par la sphère et de la droite par le plan. Insister sur le calcul du centre $H$ et du rayon $r = \\sqrt{R^2 - d^2}$ du cercle d'intersection d'une sphère et d'un plan sécant.",
    prerequisites:
      "- Produit scalaire dans le plan et géométrie analytique de l'espace (1BAC SM).",
    extensions:
      "- Produit vectoriel (1BAC SM) et géométrie analytique au Baccalauréat (2BAC SM / PC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Généraliser $xx' + yy'$ et $\\frac{|ax_A+by_A+c|}{\\sqrt{a^2+b^2}}$ à la 3e dimension $z$",
          tissageEnseignant:
            "- Définir le produit scalaire dans l'espace et son expression analytique en repère orthonormé\n- Utiliser le vecteur normal $\\vec{n}(a; b; c)$ et démontrer la formule de distance point–plan",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit scalaire et vecteur normal à un plan :")}\n${green("- Expression analytique, orthogonalité et distance point–plan :")}`,
          evalEnseignant:
            "- Proposer des recherches de plans orthogonaux à une droite et des calculs de distance point–plan",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(P): ax + by + cz + d = 0$ un plan, $A(x_A; y_A; z_A)$ un point et $H$ son projeté orthogonal sur $(P)$.\n` +
            "En utilisant $\\vec{n}(a; b; c)$ colinéaire à $\\overrightarrow{HA}$ et $H \\in (P)$, démontrer que $d(A, (P)) = AH = \\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$.",
          `${red("Application :")} 1) Déterminer l'équation cartésienne du plan $(P)$ passant par $A(1; -2; 3)$ et normal à $\\vec{n}(2; -1; 4)$.\n` +
            "2) Calculer la distance de $B(3; 1; -1)$ au plan $(P)$, puis montrer que $(P)$ est perpendiculaire à $(Q) : x + 6y + z - 5 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit scalaire et vecteur normal :")}`,
          "Dans un repère orthonormé $(O;\\vec{i};\\vec{j};\\vec{k})$ :\n" +
            "• $\\vec{u}(x;y;z) \\cdot \\vec{v}(x';y';z') = xx' + yy' + zz'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$ ; $\\vec{u}\\perp\\vec{v} \\iff \\vec{u}\\cdot\\vec{v}=0$.\n" +
            "• **Vecteur normal :** Tout plan $(P) : ax + by + cz + d = 0$ admet $\\vec{n}(a; b; c)$ pour **vecteur normal** ($M \\in (P) \\iff \\overrightarrow{AM}\\cdot\\vec{n} = 0$).\n" +
            "• **Plans perpendiculaires :** $(P) \\perp (Q) \\iff \\vec{n}_P \\cdot \\vec{n}_Q = 0$.\n" +
            "• **Distance point–plan :** $d(A, (P)) = \\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Compléter le carré : $x^2 - 2x + y^2 + 4y + z^2 - 6z + 5 = 0$",
          tissageEnseignant:
            "- Établir les équations cartésiennes d'une sphère (centre/rayon et diamètre $[AB]$)\n- Étudier l'intersection sphère–plan ($d < R \\implies$ cercle de rayon $\\sqrt{R^2-d^2}$ et centre $H$) et sphère–droite",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Étude analytique de la sphère :")}\n${red("III. Positions relatives sphère–plan et sphère–droite :")}`,
          evalEnseignant:
            "- Proposer des calculs complets du centre $H$ et rayon $r$ du cercle section sphère–plan",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(S)$ la sphère d'équation $x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0$ et le plan $(P) : 2x - y + 2z - 1 = 0$.\n` +
            "1) Déterminer le centre $\\Omega$ et le rayon $R$ de $(S)$.\n" +
            "2) Calculer $d = d(\\Omega, (P))$ et comparer à $R$.\n" +
            "3) Déterminer le rayon $r = \\sqrt{R^2 - d^2}$ et les coordonnées du centre $H$ (projeté orthogonal de $\\Omega$ sur $(P)$) du cercle d'intersection.",
          `${red("Application :")} 1) Écrire l'équation de la sphère de diamètre $[AB]$ avec $A(1;0;2)$ et $B(3;4;-2)$.\n` +
            "2) Montrer que $(Q) : x + 2y - 2z + 8 = 0$ est tangent à la sphère $x^2 + y^2 + z^2 = 9$ et trouver le point de contact.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Étude analytique de la sphère :")}`,
          "• **Centre $\\Omega(a;b;c)$, rayon $R > 0$ :** $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.\n" +
            "• **Diamètre $[AB]$ :** $M \\in S \\iff \\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$.",
          `${red("III. Positions relatives sphère–plan :")}`,
          "Soit $d = d(\\Omega, (P))$ :\n" +
            "• $d > R \\implies (S) \\cap (P) = \\emptyset$ ;\n" +
            "• $d = R \\implies (P)$ est **tangent** à $(S)$ en $H$ (projeté orthogonal de $\\Omega$ sur $(P)$) ;\n" +
            "• $d < R \\implies (S) \\cap (P)$ est le **cercle** de centre $H$ (intersection de $(P)$ avec $D(\\Omega; \\vec{n})$) et de rayon **$r = \\sqrt{R^2 - d^2}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Reconnaître l'ensemble $x^2+y^2+z^2-4x+2z-4=0$ et vérifier si $(P): x+2y+2z-1=0$ le coupe.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Étudier la position relative de $(S) : (x-1)^2+(y+1)^2+z^2=6$ et la droite $(D): x=t, y=1+t, z=2-t$ (résoudre l'équation du 2nd degré en $t$).",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Déterminer le plan tangent à $(S): x^2+y^2+z^2-2x+4y-4z=0$ au point $A(3;0;2)$, et trouver les coordonnées du centre et le rayon de la section par $(P): 2x+2y-z-1=0$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-17 : Produit vectoriel (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Produit vectoriel",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître l'orientation de l'espace (règle de la main droite, repère orthonormé direct $(O;\\vec{i};\\vec{j};\\vec{k})$).\n- Définir le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ (direction, sens, norme $\\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$) et maîtriser ses propriétés (antisymétrie $\\vec{v}\\wedge\\vec{u} = -\\vec{u}\\wedge\\vec{v}$, bilinéarité).\n- Calculer $\\vec{u} \\wedge \\vec{v}$ analytiquement dans un repère orthonormé direct.\n- Utiliser le produit vectoriel pour caractériser la colinéarité, déterminer un vecteur normal à $(ABC)$, calculer l'aire d'un triangle/parallélogramme et la distance d'un point à une droite $d(M, D(A; \\vec{u})) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$.",
    programContents:
      "- Orientation de l'espace et repère orthonormé direct.\n- Définition géométrique et propriétés du produit vectoriel $\\vec{u} \\wedge \\vec{v}$.\n- Expression analytique de $\\vec{u} \\wedge \\vec{v}$.\n- Applications : colinéarité, vecteur normal à $(ABC)$, aire d'un triangle et distance point–droite.",
    pedagogicalGuidelines:
      "Préciser soigneusement la convention d'orientation de la base orthonormée directe ($\\vec{i} \\wedge \\vec{j} = \\vec{k}$, permutation circulaire). Insister sur le double avantage du produit vectoriel : obtenir en un seul calcul un vecteur normal à $(ABC)$ et calculer $d(M, (AB)) = \\frac{\\|\\overrightarrow{AM} \\wedge \\overrightarrow{AB}\\|}{AB}$ sans chercher le projeté orthogonal $H$.",
    prerequisites:
      "- Géométrie analytique et produit scalaire dans l'espace (1BAC SM).",
    extensions:
      "- Géométrie dans l'espace au Baccalauréat (2BAC SM et PC/SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler $\\vec{i}\\wedge\\vec{j} = \\vec{k}$, $\\vec{j}\\wedge\\vec{k} = \\vec{i}$, $\\vec{k}\\wedge\\vec{i} = \\vec{j}$",
          tissageEnseignant:
            "- Définir le trièdre orthonormé direct et le produit vectoriel géométrique $\\vec{u} \\wedge \\vec{v}$\n- Établir l'antisymétrie, la bilinéarité et la formule analytique en repère orthonormé direct",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit vectoriel : définition et propriétés :")}\n${red("II. Expression analytique dans un repère orthonormé direct :")}`,
          evalEnseignant:
            "- Proposer des calculs analytiques de $\\vec{u}\\wedge\\vec{v}$ et des vérifications d'orthogonalité par produit scalaire",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans une base orthonormée directe $(\\vec{i}, \\vec{j}, \\vec{k})$, on donne $\\vec{u} = x\\vec{i}+y\\vec{j}+z\\vec{k}$ et $\\vec{v} = x'\\vec{i}+y'\\vec{j}+z'\\vec{k}$.\n` +
            "En développant par bilinéarité à l'aide de $\\vec{i}\\wedge\\vec{i}=\\vec{0}$ et $\\vec{i}\\wedge\\vec{j}=\\vec{k}, \\vec{j}\\wedge\\vec{i}=-\\vec{k}$, retrouver les trois composantes de $\\vec{u} \\wedge \\vec{v}$.",
          `${red("Application :")} Soient $A(1; 2; 0)$, $B(3; 1; -1)$ et $C(2; 0; 2)$.\n` +
            "1) Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et vérifier que ce vecteur est orthogonal à $\\overrightarrow{AB}$ et à $\\overrightarrow{AC}$.\n" +
            "2) En déduire une équation cartésienne du plan $(ABC)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition et propriétés :")}`,
          "Dans l'espace orienté, $\\vec{u} \\wedge \\vec{v}$ vaut $\\vec{0}$ si $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** ; sinon c'est l'unique vecteur tel que :\n" +
            "• $\\vec{u} \\wedge \\vec{v} \\perp \\vec{u}$ et $\\vec{u} \\wedge \\vec{v} \\perp \\vec{v}$ ;\n" +
            "• $(\\vec{u}, \\vec{v}, \\vec{u} \\wedge \\vec{v})$ est une **base directe** ;\n" +
            "• $\\|\\vec{u} \\wedge \\vec{v}\\| = \\|\\vec{u}\\| \\cdot \\|\\vec{v}\\| \\sin(\\widehat{\\vec{u}; \\vec{v}})$.\n" +
            "**Propriétés :** $\\vec{v} \\wedge \\vec{u} = -(\\vec{u} \\wedge \\vec{v})$ *(antisymétrie)* et bilinéarité.",
          `${red("II. Formule analytique :")}`,
          "$$\\vec{u}\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix} \\wedge \\vec{v}\\begin{pmatrix}x'\\\\y'\\\\z'\\end{pmatrix} = \\begin{pmatrix} yz' - zy' \\\\ zx' - xz' \\\\ xy' - yx' \\end{pmatrix} = \\begin{vmatrix}y&y'\\\\z&z'\\end{vmatrix}\\vec{i} - \\begin{vmatrix}x&x'\\\\z&z'\\end{vmatrix}\\vec{j} + \\begin{vmatrix}x&x'\\\\y&y'\\end{vmatrix}\\vec{k}$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Que vaut $\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$ par rapport à la hauteur $h = CH$ de $ABC$ ?",
          tissageEnseignant:
            "- Démontrer la formule de l'aire d'un triangle $\\mathcal{S}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$ et la distance d'un point $M$ à une droite $D(A;\\vec{u})$\n- Relier $\\det(\\vec{u},\\vec{v},\\vec{w}) = (\\vec{u} \\wedge \\vec{v}) \\cdot \\vec{w}$ au volume d'un tétraèdre",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Applications géométriques du produit vectoriel :")}\n${green("- Aire d'un triangle, alignement et vecteur normal à un plan :")}\n${green("- Distance d'un point à une droite :")}`,
          evalEnseignant:
            "- Proposer un exercice complet (plan $(ABC)$, aire de $ABC$, distance de $D$ à $(AB)$ et intersection sphère)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $D(A; \\vec{u})$ une droite et $M$ un point de l'espace, $H$ son projeté orthogonal sur $(D)$.\n` +
            "En décomposant $\\overrightarrow{AM} = \\overrightarrow{AH} + \\overrightarrow{HM}$ et sachant que $\\overrightarrow{AH} \\wedge \\vec{u} = \\vec{0}$, montrer que $MH = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$.",
          `${red("Application :")} Avec $A(1; 2; 0)$, $B(3; 1; -1)$, $C(2; 0; 2)$ et $M(0; 1; 1)$ :\n` +
            "1) Calculer l'aire du triangle $ABC$.\n" +
            "2) Calculer la distance du point $M$ à la droite $(AB)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Applications géométriques :")}`,
          "• **Colinéarité / Alignement :** $A, B, C$ alignés $\\iff \\overrightarrow{AB} \\wedge \\overrightarrow{AC} = \\vec{0}$.\n" +
            "• **Vecteur normal à $(ABC)$ :** Si $A, B, C$ ne sont pas alignés, **$\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$** est un vecteur normal au plan $(ABC)$.\n" +
            "• **Aire :** $\\mathcal{S}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$ *(et $\\mathcal{S}_{ABCD} = \\|\\overrightarrow{AB} \\wedge \\overrightarrow{AD}\\|$ pour un parallélogramme)*.\n" +
            "• **Distance d'un point $M$ à une droite $D(A; \\vec{u})$ :** $$d(M, D) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soient $A(2;0;1)$, $B(1;2;3)$ et $C(0;-1;2)$. Calculer $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$, l'aire de $ABC$ et l'équation de $(ABC)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $(S)$ la sphère de centre $\\Omega(1;-1;2)$ et de rayon $R = 3$, et $(D)$ la droite passant par $A(2;1;0)$ dirigée par $\\vec{u}(1;0;-1)$. Calculer $d(\\Omega, (D))$ via le produit vectoriel et en déduire la position relative de $(D)$ et $(S)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un repère orthonormé direct, calculer le volume du tétraèdre $ABCD$ via $V = \\frac{1}{6}|(\\overrightarrow{AB}\\wedge\\overrightarrow{AC})\\cdot\\overrightarrow{AD}|$ avec $A(1;0;1), B(2;2;0), C(0;1;3), D(3;2;2)$.",
        ].join("<br><br>")
      ),
    ],
  },
];
