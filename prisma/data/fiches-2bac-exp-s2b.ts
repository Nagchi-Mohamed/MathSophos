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
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S2B: FicheSeedRecord[] = [
  // =========================================================================
  // 2EXP-S2-11 : Géométrie dans l'espace (Produit scalaire) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace (Produit scalaire)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique dans l'espace et caractériser un plan par un point et un vecteur normal.\n- Calculer la distance d'un point à un plan.\n- Déterminer l'équation d'une sphère et étudier l'intersection sphère-plan (cercle de section) et sphère-droite.",
    programContents:
      "- Produit scalaire analytique dans un repère orthonormé $(O;\\vec{i};\\vec{j};\\vec{k})$, norme et orthogonalité.\n- Vecteur normal $\\vec{n}(a;b;c)$ à un plan $ax+by+cz+d=0$ et distance d'un point à un plan.\n- Équation cartésienne d'une sphère ($\\|\\overrightarrow{\\Omega M}\\| = R$ et diamètre $[AB]$) ; intersection sphère-plan et sphère-droite.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre et le suivant préparent directement l'exercice de géométrie dans l'espace de l'Examen National PC/SVT (3 points). Insister sur le projeté orthogonal du centre $\\Omega$ sur le plan/la droite et sur $r = \\sqrt{R^2 - d^2}$.",
    prerequisites: "- Géométrie analytique de l'espace (1BAC Sc. Exp S2).",
    extensions: "- Produit vectoriel dans l'espace (chapitre suivant).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Dans un R.O.N., calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(2;-1;3)$ et $\\vec{v}(1;4;-2)$",
          tissageEnseignant:
            "- Présenter produit scalaire analytique, vecteur normal à un plan $ax+by+cz+d=0$ et distance $d(A,(P))$\n- Étudier la sphère (équations centre–rayon, diamètre, forme développée) et les positions relatives sphère–plan et sphère–droite",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit scalaire, vecteur normal et distance point–plan :")}\n${red("II. Sphère et positions relatives (sphère–plan, sphère–droite) :")}`,
          evalEnseignant:
            "- Faire traiter un sujet type National PC/SVT (cercle d'intersection sphère–plan avec centre $H$ et rayon $r = \\sqrt{R^2 - d^2}$)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(\\mathcal{S}) : x^2+y^2+z^2 - 4x + 2y - 2z - 19 = 0$ et $(P) : 2x + 2y - z + 6 = 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Section d'une sphère (S) par un plan (P) : r = sqrt(R^2 - d^2)",
              xRange: [-3, 3],
              yRange: [-2.6, 3.2],
              points: {
                Omega: { x: 0, y: 0, color: "#2563eb", offset: [-14, -10] },
                H: { x: 0, y: 1.5, color: "#dc2626", offset: [-12, 8] },
                M: { x: 1.66, y: 1.5, color: "#15803d", offset: [6, 6] },
              },
              circles: [{ center: "Omega", radius: 2.24, color: "#2563eb" }],
              lines: [{ through: ["H", "M"], color: "#dc2626" }],
              segments: [
                { from: "Omega", to: "H", color: "#dc2626" },
                { from: "Omega", to: "M", dashed: true, color: "#15803d" },
              ],
            }) +
            "1) Déterminer le centre $\\Omega$ et le rayon $R$ de $(\\mathcal{S})$, puis $d(\\Omega, (P))$.\n" +
            "2) Justifier que $(P)$ coupe $(\\mathcal{S})$ selon un cercle de rayon $r = \\sqrt{R^2-d^2}$ et trouver les coordonnées de son centre $H$ (intersection de $(\\Omega H)$ dirigée par $\\vec{n}$ avec $(P)$).",
          `${red("Application 1 :")} Déterminer l'équation de la sphère de diamètre $[AB]$ avec $A(1;2;-1), B(3;0;5)$, et celle du plan tangent en $A$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit scalaire, plan normal et distance :")}`,
          "• $\\vec{u}(x;y;z)\\cdot\\vec{v}(x';y';z') = xx'+yy'+zz'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2+y^2+z^2}$ ; $\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v}=0$.\n" +
            "• $(P) : ax+by+cz+d=0$ admet pour vecteur normal $\\vec{n}(a; b; c)$.\n" +
            "• **Distance :** $d(A, (P)) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$.",
          `${red("II. La sphère et ses intersections :")}`,
          "• $(x-a)^2+(y-b)^2+(z-c)^2 = R^2$ *(ou $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ pour un diamètre $[AB]$)*.\n" +
            "• **Sphère–Plan ($d = d(\\Omega, (P))$) :** $d > R \\implies \\emptyset$ ; $d = R \\implies$ tangent en $H$ ; $d < R \\implies$ cercle de centre $H$ (projeté orthogonal de $\\Omega$ sur $(P)$) et rayon $r = \\sqrt{R^2 - d^2}$.\n" +
            "• **Sphère–Droite :** injecter la paramétrique $(x(t), y(t), z(t))$ dans $(\\mathcal{S})$ et étudier le discriminant en $t$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $(\\mathcal{S}) : (x-1)^2+(y+2)^2+(z-3)^2 = 14$ et $(P) : x - 2y + 3z - 28 = 0$. Montrer que $(P)$ est tangent à $(\\mathcal{S})$ en $H(2; -4; 6)$.",
          `${red("2. Exercices d'entraînement (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** Calculer la distance de $\\Omega(1; 0; -2)$ au plan $(P) : 2x - y + 2z - 7 = 0$, en déduire le rayon du cercle d'intersection avec la sphère de centre $\\Omega$ et rayon $R = 5$, ainsi que les coordonnées de $H$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-12 : Géométrie dans l'espace (Produit vectoriel) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace (Produit vectoriel)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ analytiquement.\n- Calculer l'aire d'un triangle ($\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$) et la distance d'un point à une droite.\n- Déterminer un vecteur normal à un plan $(ABC)$.",
    programContents:
      "- Définition géométrique du produit vectoriel $\\vec{u} \\wedge \\vec{v}$ (direction, sens direct, norme $\\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$) et antisymétrie.\n- Expression analytique dans un repère orthonormé direct (RONDi).\n- Applications : colinéarité ($\\vec{u}\\wedge\\vec{v}=\\vec{0}$), vecteur normal à un plan $(ABC)$, aire d'un triangle et distance d'un point à une droite $D(A;\\vec{u})$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, les deux formules incontournables pour l'Examen National sont le calcul de l'équation d'un plan $(ABC)$ via $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ et le calcul de la distance point-droite $\\frac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$. Pas de produit mixte théorique.",
    prerequisites: "- Produit scalaire dans l'espace (2BAC PC/SVT S2).",
    extensions: "- Mécanique en Physique (moment d'une force, force de Lorentz).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Que vaut $\\vec{i} \\wedge \\vec{j}$ et $\\vec{j} \\wedge \\vec{i}$ dans un R.O.N.D. ?",
          tissageEnseignant:
            "- Définir $\\vec{u} \\wedge \\vec{v}$ (direction, sens direct, norme $\\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$), antisymétrie et formule analytique\n- Appliquer aux 4 questions incontournables de l'Examen National : non-alignement, équation de $(ABC)$ via $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$, aire de $ABC$, distance point–droite",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition et expression analytique du produit vectoriel :")}\n${red("II. Applications (Plan $(ABC)$, aire et distance point–droite) :")}`,
          evalEnseignant:
            "- Faire traiter un problème type National PC/SVT complet réunissant produit scalaire, produit vectoriel et sphère",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $A(1; 0; 2)$, $B(3; -1; 1)$ et $C(2; 2; 0)$.\n` +
            "1) Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$. Les points $A, B, C$ sont-ils alignés ?\n" +
            "2) En déduire une équation cartésienne du plan $(ABC)$ et l'aire du triangle $ABC$.",
          `${red("Application 1 :")} Calculer la distance du point $\\Omega(1; 2; -1)$ à la droite $(AB)$ ci-dessus par $d(\\Omega, (AB)) = \\frac{\\|\\overrightarrow{A\\Omega} \\wedge \\overrightarrow{AB}\\|}{AB}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit vectoriel $\\vec{u} \\wedge \\vec{v}$ :")}`,
          "• **Définition :** $\\vec{u}\\wedge\\vec{v} = \\vec{0} \\iff \\vec{u}$ et $\\vec{v}$ colinéaires ; sinon $\\vec{u}\\wedge\\vec{v}$ est orthogonal à $\\vec{u}$ et $\\vec{v}$, $(\\vec{u},\\vec{v},\\vec{u}\\wedge\\vec{v})$ direct, et $\\|\\vec{u}\\wedge\\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$.\n" +
            "• **Formule analytique (R.O.N.D.) :** $\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\wedge \\begin{pmatrix} x' \\\\ y' \\\\ z' \\end{pmatrix} = \\begin{pmatrix} yz' - zy' \\\\ zx' - xz' \\\\ xy' - yx' \\end{pmatrix}$ *(antisymétrique : $\\vec{v}\\wedge\\vec{u} = -\\vec{u}\\wedge\\vec{v}$)*.",
          `${red("II. Les 4 applications Examen National :")}`,
          "1) **$A, B, C$ non alignés :** $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} \\neq \\vec{0}$.\n" +
            "2) **Vecteur normal à $(ABC)$ :** $\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$.\n" +
            "3) **Aire du triangle $ABC$ :** $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n" +
            "4) **Distance de $M$ à $D(A; \\vec{u})$ :** $d(M, D) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$ *(permet d'étudier l'intersection droite–sphère !)*. ",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soient $A(2;1;0), B(0;3;2), C(1;0;-1)$. Calculer $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$, l'équation de $(ABC)$ et $\\mathcal{A}_{ABC}$.",
          `${red("2. Exercices d'entraînement (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** Soit $(\\mathcal{S})$ la sphère de centre $\\Omega(2; 1; -1)$ et rayon $R = 3$, et $(D)$ la droite passant par $A(1; 0; 1)$ de vecteur directeur $\\vec{u}(2; -1; 2)$. Calculer $d(\\Omega, (D))$ via produit vectoriel et en déduire la position relative de $(D)$ et $(\\mathcal{S})$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-13 : Dénombrement (4h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "4h",
    textbook: TEXTBOOK,
    capacities:
      "- Dénombrer à l'aide des arrangements $A_n^p$, permutations $n!$ et combinaisons $C_n^p$ selon le type de tirage.",
    programContents:
      "- Principe fondamental du dénombrement (arbre de choix).\n- Arrangements avec répétition ($n^p$ : successif avec remise), arrangements sans répétition ($A_n^p$ : successif sans remise) et permutations ($n!$).\n- Combinaisons ($C_n^p$ : tirage simultané).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, le dénombrement n'étant pas au programme de 1BAC Sc. Exp, il est introduit brièvement (4h) en 2BAC juste avant les probabilités afin de modéliser sans erreur les univers d'urnes (tirages simultanés et successifs).",
    prerequisites: "- Calcul numérique et ensembles.",
    extensions: "- Calcul des probabilités en situation d'équiprobabilité (chapitre suivant).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle différence entre tirer $3$ boules d'un coup, et $3$ boules l'une après l'autre ?",
          tissageEnseignant:
            "- Présenter le principe multiplicatif, puis les 3 modèles de tirages ($n^p$, $A_n^p$ et $n!$, $C_n^p$) avec astuces de dénombrement (« exactement », « au moins »)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Principe fondamental et les 3 modèles de dénombrement :")}\n${green("- $p$-listes ($n^p$), arrangements ($A_n^p$) et combinaisons ($C_n^p$) :")}\n${green("- Tableau de synthèse pour l'urne :")}`,
          evalEnseignant:
            "- Faire dénombrer les cas d'une urne selon les 3 types de tirages avant d'aborder les probabilités",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules blanches et $3$ rouges. On tire $2$ boules. Dénombrer le nombre total de tirages et ceux donnant $2$ couleurs différentes selon le mode : 1) simultané ; 2) successif sans remise ; 3) successif avec remise.`,
          `${red("Application 1 :")} Calculer $C_8^3$, $A_8^3$, $5!$, puis dans une urne à $5$ vertes et $4$ jaunes, dénombrer les tirages simultanés de $3$ boules contenant au moins une verte.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Modèles de dénombrement ($p$ objets parmi $n$) :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Type de tirage</th><th>Ordre ?</th><th>Remise ?</th><th>Outil & Formule</th></tr>' +
            "<tr><td>Successif <b>avec remise</b></td><td>Oui</td><td>Oui</td><td>$p$-liste : <b>$n^p$</b></td></tr>" +
            "<tr><td>Successif <b>sans remise</b></td><td>Oui</td><td>Non</td><td>Arrangement : <b>$A_n^p = \\frac{n!}{(n-p)!}$</b> <i>(si $p=n$ : $n!$)</i></td></tr>" +
            "<tr><td><b>Simultané</b></td><td>Non</td><td>Non</td><td>Combinaison : <b>$C_n^p = \\frac{n!}{p!(n-p)!}$</b></td></tr>" +
            "</table>",
          `${green("Méthode importante (Ordre dans les tirages successifs) :")} Lors d'un tirage successif de $1$ blanche et $2$ rouges, multiplier par le nombre de placements possibles (ici $\\frac{3!}{2!1!} = 3$ ordres : BRR, RBR, RRB) !`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Une urne contient $6$ boules portant les numéros $1, 1, 1, 2, 2, 3$. On tire **simultanément** $3$ boules. Dénombrer les tirages dont la somme vaut $4$, puis ceux dont le produit est pair.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-14 : Probabilités (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la probabilité d'événements en situation d'équiprobabilité.\n- Calculer une probabilité conditionnelle $P_A(B)$ et utiliser l'indépendance de deux événements.\n- Déterminer la loi d'une variable aléatoire ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale.",
    programContents:
      "- Équiprobabilité, calcul des probabilités d'événements ($P(\\bar{A})$, $P(A\\cup B)$).\n- Probabilité conditionnelle $P_A(B)$, formule des probabilités composées et totales, indépendance ($P(A\\cap B) = P(A)P(B)$).\n- Variables aléatoires discrètes : loi de probabilité, $E(X)$, $V(X)$, $\\sigma(X)$.\n- Répétition d'épreuves indépendantes et **loi binomiale** $\\mathcal{B}(n; p)$.",
    pedagogicalGuidelines:
      "Conformément au Cadre de Référence de l'Examen National 2BAC PC-SVT (3 points), entraîner sur les problèmes combinant urne + conditionnement/indépendance + variable aléatoire + épreuve répétée (loi binomiale). Les lois continues sont hors programme.",
    prerequisites: "- Dénombrement (2BAC PC/SVT S2).",
    extensions: "- Statistiques inférentielles et biostatistiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la formule reliant $P_A(B)$ à $P(A \\cap B)$ et $P(A)$ ?",
          tissageEnseignant:
            "- Consolider équiprobabilité $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$, $P(\\bar{A})$, $P(A \\cup B)$\n- Introduire probabilité conditionnelle $P_A(B)$, probabilités totales (arbres) et test d'indépendance ($P(A \\cap B) = P(A)P(B)$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équiprobabilité et probabilités conditionnelles :")}\n${green("- Formules de base et équiprobabilité :")}\n${green("- Conditionnement, probabilités totales et indépendance :")}`,
          evalEnseignant:
            "- Faire traiter les questions classiques d'urne + test d'indépendance $P(A\\cap B) \\stackrel{?}{=} P(A)P(B)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules blanches (numérotées $1, 1, 2, 2$) et $3$ rouges ($1, 2, 2$). On tire simultanément $2$ boules.\n` +
            "Soit $A$ « obtenir $2$ boules de même couleur » et $B$ « la somme des numéros vaut $3$ ».\n" +
            "Calculer $P(A)$, $P(B)$, $P(A \\cap B)$, $P_A(B)$ et tester si $A$ et $B$ sont indépendants.",
          `${red("Application 1 :")} Un test médical détecte une maladie touchant $2\\%$ d'une population : s'il est malade, le test est positif à $98\\%$ ; s'il est sain, il est positif à $5\\%$. Calculer $P(T^+)$ puis $P_{T^+}(M)$ par probabilités totales.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Équiprobabilité, conditionnement et indépendance :")}`,
          "• **Équiprobabilité :** $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ ; $P(\\bar{A}) = 1 - P(A)$ ; $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$.\n" +
            "• **Probabilité conditionnelle ($P(A) > 0$) :** $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.\n" +
            "• **Probabilités totales :** $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$.\n" +
            "• **Indépendance :** $A$ et $B$ sont **indépendants** ssi **$P(A \\cap B) = P(A) \\times P(B)$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment vérifier qu'un tableau de loi de probabilité $P(X = x_i)$ est exact ?",
          tissageEnseignant:
            "- Définir variable aléatoire $X$, loi de probabilité, espérance $E(X)$, variance $V(X)$ et écart-type $\\sigma(X)$\n- Introduire le schéma de Bernoulli et la **loi binomiale** $\\mathcal{B}(n; p)$ avec $E(X)=np, V(X)=np(1-p)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Variables aléatoires discrètes et loi binomiale :")}\n${green("- Loi de $X$, $E(X)$, $V(X)$ et $\\sigma(X)$ :")}\n${green("- Loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          evalEnseignant:
            "- Faire résoudre un exercice type Examen National PC/SVT complet (urnes + variable aléatoire + loi binomiale)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On tire successivement avec remise $3$ boules d'une urne où $P(R) = \\frac{2}{5}$. Soit $X$ le nombre de rouges.\n` +
            "Justifier que $X \\sim \\mathcal{B}(3; \\frac{2}{5})$, dresser le tableau complet de sa loi et calculer $E(X)$.",
          `${red("Application 2 :")} Dans une urne ($3$ blanches, $2$ noires), on tire simultanément $2$ boules et soit $X$ le nombre de noires tirées.\n` +
            "Donner la loi de probabilité de $X$, calculer $E(X)$, $V(X)$ et $\\sigma(X)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variable aléatoire et loi binomiale :")}`,
          "• **Loi de $X$ :** $\\sum_{i=1}^m P(X = x_i) = 1$. **Espérance :** $E(X) = \\sum_{i=1}^m x_i p_i$.\n" +
            "• **Variance & Écart-type :** $V(X) = \\left(\\sum x_i^2 p_i\\right) - [E(X)]^2$ et $\\sigma(X) = \\sqrt{V(X)}$.\n" +
            "• **Loi binomiale $\\mathcal{B}(n; p)$** *(répétition de $n$ épreuves indépendantes de succès $p$)* :\n" +
            "$$P(X = k) = C_n^k\\, p^k\\,(1 - p)^{n - k} \\qquad ; \\qquad E(X) = np \\qquad ; \\qquad V(X) = np(1 - p)$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Une épreuve a une probabilité de succès $p = 0{,}2$. On la répète $5$ fois indépendamment. Calculer la probabilité d'avoir au moins $1$ succès, puis exactement $2$ succès.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** Une urne contient $4$ boules rouges et $6$ boules vertes. On tire **simultanément** $3$ boules.\n" +
            "  1) Montrer que $P(A) = \\frac{1}{6}$ ($3$ rouges ou $3$ vertes : vérifier $C_4^3 + C_6^3$ sur $C_{10}^3 = 120$, soit $\\frac{24}{120} = \\frac{1}{5}$).\n" +
            "  2) Soit $X$ le nombre de boules rouges tirées : déterminer sa loi et $E(X)$.\n" +
            "  3) On répète ce tirage $4$ fois avec remise. Quelle est la probabilité de réaliser $A$ au moins deux fois ?",
        ].join("<br><br>")
      ),
    ],
  },
];
