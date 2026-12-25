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
const TEXTBOOK = "Al Moufid / Dimamaths en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2B1: FicheSeedRecord[] = [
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Effectuer la division euclidienne de $147$ par $11$, puis de $-147$ par $11$",
          tissageEnseignant:
            "- Étendre la divisibilité et la division euclidienne à $\\mathbb{Z}$ (en veillant à $0 \\le r < |b|$)\n- Rappeler et approfondir l'algorithme d'Euclide, $\\text{PGCD}(a;b)$ et $\\text{PPCM}(a;b)$ dans $\\mathbb{Z}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Divisibilité et division euclidienne dans $\\mathbb{Z}$ :")}\n${red("II. PGCD, PPCM et algorithme d'Euclide dans $\\mathbb{Z}$ :")}`,
          evalEnseignant:
            "- Faire déterminer les diviseurs communs, PGCD et PPCM dans $\\mathbb{Z}$ et démontrer la stabilité par combinaison linéaire",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Écrire l'égalité $a = bq + r$ avec $0 \\le r < |b|$ pour $(a=-37, b=5)$ puis $(a=-37, b=-5)$.\n` +
            "2) Soit $n \\in \\mathbb{Z}$ et $d \\in \\mathbb{Z}^*$. Si $d \\mid (3n+4)$ et $d \\mid (2n+1)$, en formant une combinaison linéaire sans $n$, quels sont les diviseurs possibles $d$ ?"].join("<br><br>"),
        cours: [`${red("I. Divisibilité et division euclidienne dans $\\mathbb{Z}$ :")}`,
          `${green("Définition & Propriétés :")} Pour $a, b \\in \\mathbb{Z}$ ($b \\neq 0$), $b \\mid a$ ssi $\\exists k \\in \\mathbb{Z},\\; a = kb$.\n` +
            "• **Transitivité :** $(a \\mid b \\text{ et } b \\mid c) \\implies a \\mid c$.\n" +
            "• **Combinaison linéaire :** Si $d \\mid a$ et $d \\mid b$, alors $\\forall u, v \\in \\mathbb{Z},\\; d \\mid (ua + vb)$.\n" +
            "• **Symétrie :** $(a \\mid b \\text{ et } b \\mid a) \\iff |a| = |b|$ *(d'où $a \\mid 1 \\iff a \\in \\{-1; 1\\}$)*.",
          `${green("Théorème (Division euclidienne dans $\\mathbb{Z}$) :")} Pour tous $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$, il existe un **unique** couple $(q; r) \\in \\mathbb{Z} \\times \\mathbb{N}$ tel que :\n` +
            "$$a = bq + r \\qquad \\text{et} \\qquad 0 \\le r < |b|$$"].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 1 :")} 1) Déterminer tous les entiers relatifs $n$ tels que $(n - 2)$ divise $(3n + 4)$.\n` +
            "2) Utiliser l'algorithme d'Euclide pour calculer $\\text{PGCD}(462; 168)$ puis en déduire $\\text{PPCM}(462; 168)$."].join("<br><br>"),
        cours: [`${red("II. PGCD, PPCM et algorithme d'Euclide :")}`,
          `${green("Propriétés ($a, b \\in \\mathbb{Z}^*$) :")} On note $a \\wedge b = \\text{PGCD}(|a|; |b|)$ et $a \\vee b = \\text{PPCM}(|a|; |b|)$.\n` +
            "• Si $a = bq + r$, alors **$a \\wedge b = b \\wedge r$** *(le PGCD est le dernier reste non nul de l'algorithme d'Euclide)*.\n" +
            "• **Identité fondamentale :** $(a \\wedge b) \\times (a \\vee b) = |ab|$, et $(ka) \\wedge (kb) = |k|(a \\wedge b)$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quel est le reste de $2026$ dans la division euclidienne par $5$ ?",
          tissageEnseignant:
            "- Définir la relation de congruence modulo $n$ ($n \\in \\mathbb{N}^*$) et démontrer que c'est une relation d'équivalence compatible avec $+$, $-$ et $\\times$\n- Construire les classes d'équivalence $\\bar{x}$ et les tables de $\\mathbb{Z}/n\\mathbb{Z}$ pour résoudre des équations modulaires",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Congruences modulo $n$ :")}\n${red("IV. L'ensemble quotient $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          evalEnseignant:
            "- Faire résoudre des congruences, trouver des chiffres des unités / restes de $a^k$ mod $n$ et remplir une table dans $\\mathbb{Z}/n\\mathbb{Z}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $n \\in \\mathbb{N}^*$. On dit que $a \\equiv b\\;[n]$ si $n \\mid (a - b)$.` +
            ggbBlock({
              type: "numberline",
              title: "Classe d'équivalence 3̄ modulo 4 dans Z",
              caption: "Les entiers $\\dots, -5, -1, 3, 7, 11, \\dots$ ont tous le même reste $3$ dans la division par $4$",
              min: -6,
              max: 12,
              step: 1,
              points: [
                { value: -5, label: "-5", filled: true, color: "#2563eb" },
                { value: -1, label: "-1", filled: true, color: "#2563eb" },
                { value: 3, label: "3", filled: true, color: "#dc2626" },
                { value: 7, label: "7", filled: true, color: "#2563eb" },
                { value: 11, label: "11", filled: true, color: "#2563eb" },
              ],
            }) +
            "1) Vérifier que $27 \\equiv 3\\;[4]$ et $-5 \\equiv 3\\;[4]$, puis comparer les restes de $27$, $-5$ et $3$ par $4$.\n" +
            "2) Démontrer que si $a \\equiv b\\;[n]$ et $c \\equiv d\\;[n]$, alors $ac \\equiv bd\\;[n]$.",
          `${red("Application 2 :")} 1) Déterminer le reste de la division euclidienne de $3^{2026}$ par $7$ (étudier les premières puissances de $3$ modulo $7$).\n` +
            "2) Dresser les tables d'addition et de multiplication dans $\\mathbb{Z}/4\\mathbb{Z}$ et résoudre $\\bar{3}x = \\bar{2}$ puis $\\bar{2}x = \\bar{1}$ dans $\\mathbb{Z}/4\\mathbb{Z}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Congruences modulo $n$ ($n \\ge 1$) :")}`,
          `${green("Définition & Caractérisation :")} $a \\equiv b\\;[n] \\iff n \\mid (a - b) \\iff a \\text{ et } b \\text{ ont le même reste modulo } n$.`,
          `${green("Propriétés (Compatibilité) :")} La congruence modulo $n$ est réflexive, symétrique et transitive. De plus, si $a \\equiv b\\;[n]$ et $c \\equiv d\\;[n]$, alors :\n` +
            "• $a + c \\equiv b + d\\;[n]$ $\\quad$;$\\quad$ $a - c \\equiv b - d\\;[n]$ $\\quad$;$\\quad$ $ac \\equiv bd\\;[n]$ ;\n" +
            "• Pour tout $k \\in \\mathbb{N}^*$ : **$a^k \\equiv b^k\\;[n]$**.\n" +
            "• **Mise en garde :** On ne **simplifie pas** $ka \\equiv kb\\;[n]$ par $k$ en général *(ex : $2\\times 1 \\equiv 2\\times 3\\;[4]$ mais $1 \\not\\equiv 3\\;[4]$ !)*.",
          `${green("Démonstration (Compatibilité produit) :")} $a - b = k_1 n$ et $c - d = k_2 n$, donc $ac - bd = c(a-b) + b(c-d) = n(c k_1 + b k_2)$, multiple de $n$.`,
          `${red("IV. Ensemble $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          `${green("Définition :")} La **classe d'équivalence** de $x$ modulo $n$ est $\\bar{x} = \\{x + kn \\mid k \\in \\mathbb{Z}\\}$. Il y a exactement $n$ classes distinctes : $\\mathbb{Z}/n\\mathbb{Z} = \\{\\bar{0}, \\bar{1}, \\dots, \\overline{n-1}\\}$, muni de $\\bar{x} + \\bar{y} = \\overline{x+y}$ et $\\bar{x}\\cdot\\bar{y} = \\overline{xy}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 13 : « Arithmétique dans Z »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 13 : « Arithmétique dans Z »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 13 : « Arithmétique dans Z »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer le reste modulo $9$ de $2^{100}$ et modulo $5$ de $7^{2025}$.\n" +
            "• **Exercice 2 :** Montrer que pour tout $n \\in \\mathbb{Z}$, $n(n^2 + 5)$ est divisible par $6$ (par disjonction des cas dans $\\mathbb{Z}/6\\mathbb{Z}$).",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Résoudre dans $\\mathbb{Z}$ l'équation $x^2 - 3x + 2 \\equiv 0\\;[6]$ (dresser le tableau modulo $6$).\n" +
            "• **Exercice 4 :** Pour tout $n \\in \\mathbb{N}^*$, déterminer $\\text{PGCD}(5n + 3; 2n + 1)$ selon les valeurs de $n$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** On pose $A_n = 3^{2n} + 2^{6n - 5}$ pour $n \\in \\mathbb{N}^*$.\n" +
            "  1) Vérifier que $3^2 \\equiv -2\\;[11]$ et $2^6 \\equiv -2\\;[11]$ (ou calculer $3^2$ et $2^5$ modulo $11$).\n" +
            "  2) Démontrer par congruence (et vérifier par récurrence) que $\\forall n \\in \\mathbb{N}^*$, $11$ divise $A_n$.",
        ].join("<br><br>"),
          }
        ]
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Dans un cube $ABCDEFGH$, citer trois vecteurs égaux à $\\overrightarrow{AB}$",
          tissageEnseignant:
            "- Étendre la relation de Chasles et la colinéarité à l'espace ; caractériser une droite $D(A;\\vec{u})$ et le parallélisme de deux droites\n- Définir vecteurs coplanaires ($\\vec{w} = x\\vec{u} + y\\vec{v}$) et caractériser vectoriellement un plan $P(A; \\vec{u}, \\vec{v})$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Calcul vectoriel et colinéarité dans l'espace :")}\n${red("II. Vecteurs coplanaires et plan de l'espace :")}`,
          evalEnseignant:
            "- Faire démontrer alignement, parallélisme droite–plan et coplanarité dans un tétraèdre / parallélépipède",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un tétraèdre, $I$ le milieu de $[AB]$, $J$ celui de $[AC]$ et $K$ tel que $\\overrightarrow{BK} = \\frac{1}{3}\\overrightarrow{BD}$ et $\\overrightarrow{CL} = \\frac{1}{3}\\overrightarrow{CD}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Perspective cavalière d'un tétraèdre ABCD et plan (IJK)",
              xRange: [-0.8, 5.8],
              yRange: [-0.6, 4.6],
              points: {
                B: { x: 0.4, y: 0.6, offset: [-12, -10] },
                C: { x: 2.6, y: 0.1, offset: [-4, -14] },
                D: { x: 4.8, y: 1.2, offset: [8, -8] },
                A: { x: 2.4, y: 4.1, offset: [-4, 8] },
              },
              segments: [
                { from: "A", to: "B" },
                { from: "A", to: "C" },
                { from: "A", to: "D" },
                { from: "B", to: "C" },
                { from: "C", to: "D" },
                { from: "B", to: "D", dashed: true, color: "#64748b" },
              ],
            }) +
            "1) Exprimer $\\overrightarrow{IJ}$ et $\\overrightarrow{KL}$ en fonction de $\\overrightarrow{BC}$.\n" +
            "2) En déduire que les points $I, J, K, L$ sont coplanaires.",
          `${red("Application 1 :")} Dans un cube $ABCDEFGH$, on place $M, N$ tels que $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB}$ et $\\overrightarrow{EN} = \\frac{2}{3}\\overrightarrow{EH}$. Exprimer $\\overrightarrow{MN}$ en fonction de $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE}$. La droite $(MN)$ est-elle parallèle au plan $(BDC)$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Calcul vectoriel, colinéarité et droite de l'espace :")}`,
          `${green("Définitions & Propriétés :")} • Les lois vectorielles (Chasles, parallélogramme) s'étendent identiquement à l'espace $\\mathcal{E}$.\n` +
            "• Deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** s'il existe $k \\in \\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$ (ou $\\vec{u} = k\\vec{v}$).\n" +
            "• **Droite $D(A;\\vec{u})$ ($\\vec{u}\\neq\\vec{0}$) :** $M \\in D(A;\\vec{u}) \\iff \\exists t \\in \\mathbb{R},\\; \\overrightarrow{AM} = t\\vec{u}$.",
          `${red("II. Vecteurs coplanaires et plan vectoriel :")}`,
          `${green("Théorème (Coplanarité) :")} Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs **non colinéaires** de l'espace. Un vecteur $\\vec{w}$ est coplanaire avec $\\vec{u}$ et $\\vec{v}$ **si et seulement si** il existe un unique couple $(x; y) \\in \\mathbb{R}^2$ tel que :\n` +
            "$$\\vec{w} = x\\vec{u} + y\\vec{v}$$",
          `${green("Caractérisation d'un plan $P(A; \\vec{u}, \\vec{v})$ :")} $M \\in P(A; \\vec{u}, \\vec{v}) \\iff \\exists (x; y) \\in \\mathbb{R}^2,\\; \\overrightarrow{AM} = x\\vec{u} + y\\vec{v}$.\n` +
            "• **Parallélisme droite–plan :** $(D)$ de vecteur directeur $\\vec{w}$ est parallèle à $P(A; \\vec{u}, \\vec{v})$ ssi $\\vec{w}, \\vec{u}, \\vec{v}$ sont coplanaires.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la condition d'existence du barycentre de 4 points pondérés ?",
          tissageEnseignant:
            "- Étendre le barycentre à l'espace (réduction vectorielle, associativité, isobarycentre d'un tétraèdre)\n- Mobiliser décomposition dans une base $(\\vec{u}, \\vec{v}, \\vec{w})$ et barycentre pour prouver alignement et coplanarité",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Barycentre dans l'espace et alignement / coplanarité :")}\n${green("- Définition, réduction et associativité :")}\n${green("- Applications aux tétraèdres et parallélépipèdes :")}`,
          evalEnseignant:
            "- Faire prouver un concours de droites (médianes/bimédianes d'un tétraèdre) et une intersection droite–plan",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un tétraèdre $ABCD$, soit $G = \\text{Bar}\\{(A;1), (B;1), (C;1), (D;1)\\}$ (centre de gravité du tétraèdre).\n` +
            "Soit $G_A$ le centre de gravité de la face $BCD$ et $I, J$ les milieux des arêtes opposées $[AB]$ et $[CD]$.\n" +
            "1) Par associativité, montrer que $G \\in (AG_A)$ et préciser la position de $G$ sur $[AG_A]$.\n" +
            "2) Montrer que $G$ est aussi le milieu de la bimédiane $[IJ]$.",
          `${red("Application 2 :")} Soit $ABCDEFGH$ un cube et $P, Q, R$ définis par $\\overrightarrow{AP} = \\frac{1}{2}\\overrightarrow{AB}$, $\\overrightarrow{AQ} = \\frac{1}{2}\\overrightarrow{AD}$ et $\\overrightarrow{CR} = \\frac{1}{3}\\overrightarrow{CG}$. Montrer que $G$, le milieu de $[PQ]$ et $R$ (ou vecteurs associés) vérifient la coplanarité cherchée en décomposant dans $(\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Barycentre dans l'espace :")}`,
          `${green("Théorème (Extension à l'espace) :")} Toutes les propriétés du barycentre du plan restent valables dans l'espace ($\\sum_{i=1}^n \\alpha_i \\neq 0$) :\n` +
            "• **Réduction :** $\\forall M \\in \\mathcal{E},\\; \\sum \\alpha_i \\overrightarrow{MA_i} = \\left(\\sum \\alpha_i\\right)\\overrightarrow{MG}$.\n" +
            "• **Associativité :** On peut remplacer un sous-système de somme non nulle par son barycentre partiel.\n" +
            "• **Ensembles de points dans l'espace :** $\\|S\\overrightarrow{MG}\\| = R$ définit une **sphère** ; $\\|\\overrightarrow{MA}\\| = \\|\\overrightarrow{MB}\\|$ définit le **plan médiateur** de $[AB]$.",
          `${green("Démonstration (Activité : $\\overrightarrow{AG} = \\frac{3}{4}\\overrightarrow{AG_A}$) :")} $G_A = \\text{Bar}\\{(B;1),(C;1),(D;1)\\}$. Par associativité, $G = \\text{Bar}\\{(A;1), (G_A; 3)\\}$, donc $\\overrightarrow{GA} + 3\\overrightarrow{GG_A} = \\vec{0} \\implies \\overrightarrow{AG} = \\frac{3}{4}\\overrightarrow{AG_A}$.`,
          `${green("Remarque :")} Trois points $A, B, C$ sont alignés ssi $\\exists \\alpha, \\beta, \\gamma$ non tous nuls de somme nulle tels que $\\alpha\\overrightarrow{OA} + \\beta\\overrightarrow{OB} + \\gamma\\overrightarrow{OC} = \\vec{0}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 14 : « Vecteurs de l'espace »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 14 : « Vecteurs de l'espace » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 14 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABCDEFGH$ un parallélépipède. Montrer que le centre $O$ du cube est l'isobarycentre de $A, G$ ainsi que des $8$ sommets, et que $(AG)$ perce le plan $(BDE)$ au centre de gravité de $BDE$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un tétraèdre, $I, J, K, L$ les milieux respectifs de $[AB], [BC], [CD], [DA]$. Montrer que $IJKL$ est un parallélogramme et que ses diagonales se coupent au centre de gravité $G$ de $ABCD$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un tétraèdre $ABCD$, on définit $E, F, G, H$ tels que $\\overrightarrow{AE} = \\frac{1}{3}\\overrightarrow{AB}$, $\\overrightarrow{AF} = \\frac{1}{3}\\overrightarrow{AC}$, $\\overrightarrow{DG} = \\frac{2}{3}\\overrightarrow{DC}$ et $\\overrightarrow{DH} = \\frac{2}{3}\\overrightarrow{DB}$.\n" +
            "  1) Montrer que $\\overrightarrow{EF}$, $\\overrightarrow{GH}$ et $\\overrightarrow{BC}$ sont colinéaires.\n" +
            "  2) En déduire que les droites $(EG)$, $(FH)$ et $(AD)$ sont concourantes ou parallèles (expliciter via le barycentre).",
        ].join("<br><br>"),
          }
        ]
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la condition analytique de colinéarité dans le plan via le déterminant $2\\times 2$",
          tissageEnseignant:
            "- Introduire les bases et repères de l'espace, la condition de colinéarité de deux vecteurs (déterminants $2\\times 2$ extraits)\n- Définir le déterminant $3\\times 3$ $\\det(\\vec{u},\\vec{v},\\vec{w})$ (développement / Sarrus) et le relier à la coplanarité",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Coordonnées, colinéarité et déterminant $\\det(\\vec{u},\\vec{v},\\vec{w})$ :")}\n${green("- Bases de l'espace et extraction de déterminants :")}\n${green("- Critère analytique de coplanarité :")}`,
          evalEnseignant:
            "- Faire tester si 3 vecteurs forment une base ou si 4 points sont coplanaires",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $\\vec{u}(1; 2; -1)$, $\\vec{v}(3; 0; 2)$ et $\\vec{w}(5; 4; 0)$.\n` +
            "1) Écrire le système $\\vec{w} = x\\vec{u} + y\\vec{v}$ et vérifier s'il admet une solution.\n" +
            "2) Calculer le déterminant $\\det(\\vec{u}, \\vec{v}, \\vec{w})$ par développement suivant la première colonne. Quel lien observe-t-on ?",
          `${red("Application 1 :")} 1) Montrer que $\\vec{u}(1; -1; 2)$, $\\vec{v}(2; 1; -1)$ et $\\vec{w}(0; 3; 1)$ forment une base de l'espace.\n` +
            "2) Déterminer $m$ pour que $A(1;0;1), B(2;1;0), C(0;2;1), D(m; 1; 2)$ soient coplanaires.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Bases, colinéarité et déterminant dans l'espace :")}`,
          `${green("Propriété 1 (Base et repère) :")} Trois vecteurs non coplanaires $(\\vec{i}, \\vec{j}, \\vec{k})$ forment une **base** de l'espace : tout vecteur s'écrit de manière unique $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$, noté $\\vec{u}(x; y; z)$.\n` +
            "• $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ sont **colinéaires** ssi leurs trois déterminants $2\\times 2$ extraits sont nuls : $xy'-x'y = 0$, $yz'-y'z = 0$ et $xz'-x'z = 0$.",
          `${green("Définition (Déterminant $3\\times 3$) :")} Pour $\\vec{u}(x;y;z)$, $\\vec{v}(x';y';z')$, $\\vec{w}(x'';y'';z'')$ :\n` +
            "$$\\det(\\vec{u}, \\vec{v}, \\vec{w}) = x\\begin{vmatrix} y' & y'' \\\\ z' & z'' \\end{vmatrix} - y\\begin{vmatrix} x' & x'' \\\\ z' & z'' \\end{vmatrix} + z\\begin{vmatrix} x' & x'' \\\\ y' & y'' \\end{vmatrix}$$",
          `${green("Théorème (Coplanarité) :")} $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** $\\iff \\det(\\vec{u}, \\vec{v}, \\vec{w}) = 0$.\n` +
            "*(Par conséquent, $(\\vec{u},\\vec{v},\\vec{w})$ est une base de l'espace $\\iff \\det(\\vec{u},\\vec{v},\\vec{w}) \\neq 0$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Donner deux vecteurs directeurs non colinéaires d'un plan $(ABC)$",
          tissageEnseignant:
            "- Écrire la représentation paramétrique d'une droite $(D)$ et d'un plan $(P)$, ainsi que l'équation cartésienne $ax+by+cz+d=0$ d'un plan via $\\det(\\overrightarrow{AM},\\vec{u},\\vec{v})=0$\n- Résoudre analytiquement les positions relatives : intersection droite–plan, plan–plan (système), droite–droite (coplanaires vs non coplanaires)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Représentations paramétriques et équation cartésienne :")}\n${red("III. Positions relatives de droites et de plans :")}`,
          evalEnseignant:
            "- Faire déterminer une droite d'intersection de deux plans et vérifier si deux droites sont coplanaires ou non",
        }),
        tissageEvaluation: [`${red("Activité :")} On donne $A(1; 0; 2)$, $\\vec{u}(2; -1; 1)$ et $\\vec{v}(0; 1; 3)$.` +
            ggbBlock({
              type: "geometry",
              title: "Plan P(A ; u, v) et droite sécante (D)",
              caption: "Tout point $M \\in P(A;\\vec{u},\\vec{v})$ vérifie $\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$",
              xRange: [-0.5, 5],
              yRange: [-0.5, 4.2],
              points: {
                P1: { x: 0, y: 0.8, label: "", color: "#64748b" },
                P2: { x: 3.4, y: 0.8, label: "", color: "#64748b" },
                P3: { x: 4.6, y: 2.2, label: "", color: "#64748b" },
                P4: { x: 1.2, y: 2.2, label: "", color: "#64748b" },
                A: { x: 2.1, y: 1.5, label: "A", color: "#dc2626" },
                Top: { x: 2.5, y: 3.8, label: "D", color: "#2563eb" },
                Bot: { x: 1.7, y: 0.0, label: "", color: "#2563eb" },
              },
              polygons: [{ points: ["P1", "P2", "P3", "P4"], fill: "#dbeafe", fillOpacity: 0.45, stroke: "#2563eb" }],
              segments: [
                { from: "A", to: "Top", color: "#dc2626" },
                { from: "Bot", to: "A", dashed: true, color: "#dc2626" },
              ],
            }) +
            "1) Écrire la représentation paramétrique du plan $P(A; \\vec{u}, \\vec{v})$.\n" +
            "2) En écrivant $\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$ (ou en éliminant les paramètres $t, t'$), trouver une équation cartésienne de $(P)$."].join("<br><br>"),
        cours: [`${red("II. Droite et plan dans l'espace :")}`,
          `${green("1) Représentation paramétrique de $D(A;\\vec{u})$ et $P(A;\\vec{u},\\vec{v})$ :")}\n` +
            "• **Droite $D(A; \\vec{u}(a;b;c))$ :** $\\begin{cases} x = x_A + at \\\\ y = y_A + bt \\\\ z = z_A + ct \\end{cases} \\;(t \\in \\mathbb{R})$ *(ou système cartésien de deux plans sécants)*.\n" +
            "• **Plan $P(A; \\vec{u}(a;b;c), \\vec{v}(a';b';c'))$ :** $\\begin{cases} x = x_A + at + a't' \\\\ y = y_A + bt + b't' \\\\ z = z_A + ct + c't' \\end{cases} \\;((t,t') \\in \\mathbb{R}^2)$.",
          `${green("2) Équation cartésienne d'un plan :")}\n` +
            "Tout plan $(P)$ a une équation **$ax + by + cz + d = 0$** avec $(a; b; c) \\neq (0; 0; 0)$, obtenue par **$\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$**."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 2 :")} 1) Déterminer l'intersection de $(D) : \\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3 - t \\end{cases}$ avec $(P) : 2x - y + 3z - 8 = 0$.\n` +
            "2) Déterminer une représentation paramétrique de la droite $(\\Delta)$ intersection de $(P_1) : x + y - z + 1 = 0$ et $(P_2) : 2x - y + z - 4 = 0$."].join("<br><br>"),
        cours: [`${red("III. Positions relatives :")}`,
          "• **Deux plans $(P)$ et $(P')$** d'équations $ax+by+cz+d=0$ et $a'x+b'y+c'z+d'=0$ sont **parallèles** ssi $(a;b;c)$ et $(a';b';c')$ sont proportionnels *(sinon ils sont **sécants** selon une droite obtenue en posant un paramètre $z = t$ ou $x = t$)*.\n" +
            "• **Deux droites $D(A;\\vec{u})$ et $D'(B;\\vec{v})$ :** coplanaires $\\iff \\det(\\overrightarrow{AB}, \\vec{u}, \\vec{v}) = 0$ *(sinon elles sont **non coplanaires**, ni sécantes ni parallèles)*.\n" +
            "• **Droite $D(A;\\vec{u}(\\alpha;\\beta;\\gamma))$ et plan $(P) : ax+by+cz+d=0$ :** $(D) // (P) \\iff a\\alpha + b\\beta + c\\gamma = 0$."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 15 : « Géométrie analytique de l'espace »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 15 : « Géométrie analytique de l'espace »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 15 : « Géométrie analytique de l'espace »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 15 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Trouver une équation cartésienne du plan $(ABC)$ avec $A(1;1;0), B(2;-1;1), C(0;3;2)$ via $\\det(\\overrightarrow{AM}, \\overrightarrow{AB}, \\overrightarrow{AC}) = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** On considère $D_1(A;\\vec{u})$ avec $A(1;0;-1), \\vec{u}(1;2;1)$ et $D_2(B;\\vec{v})$ avec $B(0;1;2), \\vec{v}(-1;1;2)$. Étudier si $D_1$ et $D_2$ sont coplanaires, parallèles ou sécantes.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans le repère $(O;\\vec{i};\\vec{j};\\vec{k})$, soit $(P_m) : (m+1)x - (m-2)y + 3z - 2m = 0$.\n" +
            "  1) Montrer que tous les plans $(P_m)$ contiennent une droite fixe $(\\Delta)$ indépendante de $m$ dont on donnera une représentation paramétrique.\n" +
            "  2) Déterminer $m$ pour que $(P_m)$ soit parallèle à la droite $(D)$ dirigée par $\\vec{u}(1; 2; -1)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
