import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S2: FicheSeedRecord[] = [
  // 2EXP-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Nombres complexes (Partie 1)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Effectuer les opérations sur les nombres complexes sous forme algébrique, utiliser le conjugué $\\bar{z}$ et le module $|z|$.\n- Interpréter géométriquement affixe d'un point/vecteur, distance $AB = |z_B - z_A|$, milieu, alignement et orthogonalité.\n- Résoudre dans $\\mathbb{C}$ les équations du second degré à coefficients réels lorsque $\\Delta < 0$.",
    programContents:
      "- Forme algébrique $z = a + ib$, opérations et égalité.\n- Conjugué $\\bar{z}$ et module $|z|$.\n- Représentation géométrique : affixe, distance, milieu, ensembles de points (cercle, médiatrice).\n- Équations du 2nd degré à coefficients réels ($\\Delta < 0 \\implies z = \\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$).",
    pedagogicalGuidelines: "En PC/SVT, les équations du 2nd degré sont à coefficients RÉELS uniquement. Les équations à coefficients complexes, racines $n$-ièmes et similitudes directes sont hors programme.",
    prerequisites: "- Trigonométrie et géométrie analytique (TC / 1BAC).",
    extensions: "- Nombres complexes (Partie 2) en 2BAC PC-SVT.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire $i^2 = -1$, la forme algébrique, le conjugué, le module et les équations du 2nd degré à coefficients réels.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Forme algébrique, conjugué et module :")}\n${red("2) Équations du 2nd degré à coefficients réels :")}`,
          evalEnseignant: "- Proposer des calculs sous forme algébrique, équations $z^2 + bz + c = 0$ ($\\Delta < 0$) et médiatrices/cercles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Mettre sous forme algébrique $\\frac{2 - i}{1 + 3i}$, puis résoudre dans $\\mathbb{C}$ : $z^2 - 4z + 13 = 0$.`,
          `${red("Application :")} Résoudre $z^2 + 2\\sqrt{3}z + 4 = 0$ et déterminer l'ensemble des points $M(z)$ tels que $|z - 2 + i| = 3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Forme algébrique, conjugué et module :")}`,
          "$z = x + iy$ ($x, y \\in \\mathbb{R}$) ; $\\bar{z} = x - iy$ ; $|z| = \\sqrt{x^2 + y^2} = \\sqrt{z\\bar{z}}$.\n" +
            "Géométrie : $AB = |z_B - z_A|$, milieu $I$ a pour affixe $\\frac{z_A + z_B}{2}$.",
          `${red("2) Équation $az^2 + bz + c = 0$ ($a,b,c \\in \\mathbb{R}, a \\neq 0$) :")}`,
          "Si $\\Delta = b^2 - 4ac < 0$, l'équation admet deux solutions **complexes conjuguées** :\n" +
            "$$z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a} \\qquad \\text{et} \\qquad z_2 = \\overline{z_1} = \\frac{-b + i\\sqrt{-\\Delta}}{2a}$$",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de géométrie analytique complexe (alignement, triangle isocèle/rectangle, parallélogramme)."),
    ],
  },

  // 2EXP-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Nombres complexes (Partie 2)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Passer de la forme algébrique à la forme trigonométrique $[r; \\theta]$ et exponentielle $re^{i\\theta}$.\n- Appliquer les formules de Moivre et d'Euler (linéarisation simple).\n- Interpréter le module et l'argument de $\\frac{z_C - z_A}{z_B - z_A}$ pour déterminer la nature d'un triangle ou la cocyclicité.\n- Utiliser l'écriture complexe de la translation ($z' = z + b$), de l'homothétie ($z' - \\omega = k(z - \\omega)$) et de la rotation ($z' - \\omega = e^{i\\theta}(z - \\omega)$).",
    programContents:
      "- Argument, forme trigonométrique et forme exponentielle $re^{i\\theta}$.\n- Formules de Moivre et d'Euler.\n- Interprétation géométrique de $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$.\n- Écritures complexes : translation, homothétie, rotation.",
    pedagogicalGuidelines: "ATTENTION : En PC/SVT, les racines n-ièmes et les similitudes directes générales sont STRICTEMENT HORS PROGRAMME (réservées aux SM).",
    prerequisites: "- Nombres complexes Partie 1 (2BAC PC-SVT), rotation (1BAC).",
    extensions: "- Équations différentielles du 2nd ordre (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter forme trigonométrique, notation exponentielle, Moivre/Euler, puis les écritures complexes de translation, homothétie et rotation.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Forme trigonométrique, exponentielle, Moivre et Euler :")}\n${red("2) Translation, homothétie et rotation :")}`,
          evalEnseignant: "- Proposer des exercices complets typés Examen National PC/SVT (rotation + nature de triangle + ensemble de points).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Écrire $z_A = 1 + i\\sqrt{3}$ sous forme trigonométrique et calculer $z_A^6$. Déterminer l'image de $A$ par la rotation de centre $O$ et d'angle $\\frac{\\pi}{2}$.`,
          `${red("Application :")} Soient $A(2), B(1+i\\sqrt{3}), C(1-i\\sqrt{3})$. Calculer $\\frac{z_B - z_A}{z_C - z_A}$ sous forme exponentielle et en déduire la nature de $ABC$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Forme trigonométrique et exponentielle :")}`,
          "$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ ; Moivre : $(e^{i\\theta})^n = e^{in\\theta}$ ; Euler : $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$, $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$.",
          `${red("2) Transformations usuelles :")}`,
          "• **Translation** de vecteur $\\vec{u}(b)$ : $z' = z + b$.\n" +
            "• **Homothétie** $h(\\Omega(\\omega), k)$ : $z' - \\omega = k(z - \\omega)$ ($k \\in \\mathbb{R}^*$).\n" +
            "• **Rotation** $r(\\Omega(\\omega), \\theta)$ : $z' - \\omega = e^{i\\theta}(z - \\omega)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer deux exercices d'annales du Bac National PC/SVT sur les nombres complexes."),
    ],
  },

  // 2EXP-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul intégral",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer une intégrale définie $\\int_a^b f(x)dx = [F(x)]_a^b$ en utilisant linéarité, Chasles, positivité et encadrement.\n- Appliquer l'intégration par parties.\n- Calculer l'aire d'un domaine plan en $\\text{cm}^2$ ($u.a.$) et le volume d'un solide de révolution autour de $(Ox)$.",
    programContents:
      "- Définition de l'intégrale et propriétés (linéarité, Chasles, positivité, valeur moyenne).\n- Intégration par parties.\n- Calcul d'aires planes et volumes de révolution ($V = \\pi \\int_a^b [f(x)]^2 dx \\cdot u.v.$).",
    pedagogicalGuidelines: "Ne pas inclure de changement de variable ni de sommes de Riemann (réservés aux Sciences Mathématiques).",
    prerequisites: "- Fonctions primitives, $\\ln$, $\\exp$ (2BAC PC-SVT).",
    extensions: "- Équations différentielles (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Relier l'intégrale aux primitives, démontrer l'intégration par parties et calculer aires planes et volumes de révolution.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition, propriétés et intégration par parties :")}\n${red("2) Calcul d'aires et de volumes :")}`,
          evalEnseignant: "- Proposer des IPP ($\\int x e^{-x} dx$, $\\int \\ln x\\,dx$) et un calcul d'aire entre courbe et asymptote.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $I = \\int_0^1 x e^x\\,dx$ et $J = \\int_1^e \\ln x\\,dx$ à l'aide d'une intégration par parties.`,
          `${red("Application :")} Calculer l'aire (en $\\text{cm}^2$, unité $2\\text{ cm}$) du domaine délimité par $(C_f)$ de $f(x) = e^x - 1$, l'axe $(Ox)$, $x = 0$ et $x = \\ln 3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Intégrale et intégration par parties :")}`,
          "• $\\int_a^b f(x)dx = [F(x)]_a^b = F(b) - F(a)$.\n" +
            "• **IPP :** $\\int_a^b u'(x)v(x)\\,dx = [u(x)v(x)]_a^b - \\int_a^b u(x)v'(x)\\,dx$.",
          `${red("2) Aires et volumes :")}`,
          "• Aire entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ sur $[a; b]$ : $\\mathcal{A} = \\left(\\int_a^b |f(x) - g(x)|\\,dx\\right) \\times u.a.$ où $u.a. = \\|\\vec{i}\\| \\cdot \\|\\vec{j}\\|$.\n" +
            "• Volume de révolution autour de $(Ox)$ : $V = \\left(\\pi \\int_a^b [f(x)]^2\\,dx\\right) \\times u.v.$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices du Bac National PC/SVT : IPP, encadrement d'intégrale et calcul d'aire/volume."),
    ],
  },

  // 2EXP-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations différentielles",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre l'équation différentielle $y' = ay + b$ et trouver la solution vérifiant $y(x_0) = y_0$.\n- Résoudre l'équation différentielle $y'' + ay' + by = 0$ ($3$ cas selon $\\Delta$) avec conditions initiales.",
    programContents:
      "- Équations différentielles du 1er ordre $y' = ay + b$.\n- Équations différentielles du 2nd ordre $y'' + ay' + by = 0$.",
    pedagogicalGuidelines: "Relier aux lois physiques (circuit RC, décroissance radioactive, oscillateur). Les équations avec second membre complexe sont hors programme.",
    prerequisites: "- Primitives, $\\exp$ et nombres complexes (2BAC PC-SVT).",
    extensions: "- Sciences physiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter les formules de résolution du 1er ordre puis du 2nd ordre via l'équation caractéristique.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équation du 1er ordre $y' = ay + b$ :")}\n${red("2) Équation du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          evalEnseignant: "- Proposer les 3 cas de $\\Delta$ et détermination des constantes par conditions initiales.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $y' + 2y = 6$ avec $y(0) = 1$, puis $y'' - 4y' + 4y = 0$ avec $y(0) = 2$ et $y'(0) = 1$.`,
          `${red("Application :")} Résoudre $y'' + 2y' + 5y = 0$ et $y'' + 16y = 0$ ($y(0)=1, y'(0)=0$).`,
        ].join("<br><br>"),
        cours: [
          `${red("1) $y' = ay + b$ ($a \\neq 0$) :")}`,
          "Solutions : $y(x) = \\lambda e^{ax} - \\frac{b}{a}$ ($\\lambda \\in \\mathbb{R}$).",
          `${red("2) $y'' + ay' + by = 0$ ($r^2 + ar + b = 0$) :")}`,
          "• $\\Delta > 0$ : $\\alpha e^{r_1 x} + \\beta e^{r_2 x}$. • $\\Delta = 0$ : $(\\alpha x + \\beta)e^{r_0 x}$. • $\\Delta < 0$ ($r = p \\pm iq$) : $e^{px}(\\alpha\\cos(qx) + \\beta\\sin(qx))$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices contextualisés (physique/chimie) et des résolutions directes du Bac."),
    ],
  },

  // 2EXP-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace (Produit scalaire)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique dans l'espace, caractériser un plan par un vecteur normal $\\vec{n}(a;b;c)$ et calculer la distance d'un point à un plan.\n- Déterminer l'équation d'une sphère et étudier l'intersection sphère-plan (cercle de section) et sphère-droite.",
    programContents:
      "- Produit scalaire analytique et norme dans l'espace.\n- Vecteur normal à un plan et distance point-plan.\n- Sphère : équation cartésienne, plan tangent, intersection avec un plan ou une droite.",
    pedagogicalGuidelines: "Prépare directement à l'exercice de géométrie dans l'espace de l'Examen National PC/SVT.",
    prerequisites: "- Géométrie analytique de l'espace (1BAC Sc. Exp).",
    extensions: "- Produit vectoriel dans l'espace (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter produit scalaire analytique, vecteur normal, distance point-plan et intersection sphère-plan.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Produit scalaire, vecteur normal et distance point-plan :")}\n${red("2) Sphère et positions relatives :")}`,
          evalEnseignant: "- Proposer un exercice complet du Bac PC/SVT (plan, sphère, cercle de section, droite orthogonale).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(S) : x^2 + y^2 + z^2 - 2x + 2y - 4z - 3 = 0$ et $(P) : x + 2y + 2z - 6 = 0$. Trouver le centre $\\Omega$ et rayon $R$ de $(S)$, puis calculer $d(\\Omega, (P))$ et caractériser $(S) \\cap (P)$.`,
          `${red("Application :")} Déterminer les coordonnées du projeté orthogonal $H$ de $\\Omega$ sur $(P)$ à l'aide de la droite $(\\Delta)$ passant par $\\Omega$ de vecteur directeur $\\vec{n}(1;2;2)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Vecteur normal et distance :")}`,
          "$\\vec{u}\\cdot\\vec{v} = xx'+yy'+zz'$. $(P) : ax+by+cz+d=0$ a pour vecteur normal $\\vec{n}(a;b;c)$ et $d(M_0,(P)) = \\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$.",
          `${red("2) Sphère et positions relatives :")}`,
          "$(x-a)^2+(y-b)^2+(z-c)^2 = R^2$. Si $d(\\Omega,(P)) < R$, $(S)\\cap(P)$ est un cercle de rayon $r = \\sqrt{R^2 - d^2}$ et de centre $H$ (projeté orthogonal de $\\Omega$ sur $(P)$).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des sujets d'annales du Bac PC/SVT sur sphère, plan tangent et droite sécante."),
    ],
  },

  // 2EXP-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace (Produit vectoriel)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ analytiquement dans un repère orthonormé direct.\n- Utiliser $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ pour obtenir un vecteur normal au plan $(ABC)$ et tester l'alignement.\n- Calculer l'aire d'un triangle ($\\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$) et la distance d'un point à une droite ($\\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$).",
    programContents:
      "- Définition et expression analytique du produit vectoriel $\\vec{u} \\wedge \\vec{v}$.\n- Colinéarité ($\\vec{u} \\wedge \\vec{v} = \\vec{0}$) et vecteur normal à $(ABC)$.\n- Aire d'un triangle et distance d'un point à une droite.",
    pedagogicalGuidelines: "Ne pas exiger la théorie formelle du produit mixte.",
    prerequisites: "- Produit scalaire dans l'espace (2BAC PC-SVT).",
    extensions: "- Exercice de géométrie spatiale du Baccalauréat National.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter la formule analytique de $\\vec{u} \\wedge \\vec{v}$ et les trois applications clés du Bac (plan $(ABC)$, aire de $ABC$, distance point-droite).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Produit vectoriel et applications métriques :")}`,
          evalEnseignant: "- Proposer des calculs complets à partir de 3 points $A, B, C$ et d'un point extérieur $M$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(1;0;1)$, $B(2;1;0)$ et $C(0;2;2)$. Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$, en déduire l'équation du plan $(ABC)$ et l'aire de $ABC$.`,
          `${red("Application :")} Calculer la distance du point $\\Omega(3;1;-1)$ à la droite $(AB)$ puis le volume du tétraèdre $\\Omega ABC$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Formule analytique et applications :")}`,
          "• $\\vec{u}\\wedge\\vec{v} = (yz'-zy')\\vec{i} - (xz'-zx')\\vec{j} + (xy'-yx')\\vec{k}$.\n" +
            "• $\\mathcal{S}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$ ; $d(M, \\mathcal{D}(A;\\vec{u})) = \\frac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer deux sujets d'annales du Bac PC/SVT combinant produit scalaire, sphère et produit vectoriel."),
    ],
  },

  // 2EXP-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "4h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître le modèle de tirage (simultané, successif sans remise, successif avec remise).\n- Calculer les combinaisons $C_n^p$, arrangements $A_n^p$ et permutations $n!$ pour déterminer le cardinal de l'univers et des événements.",
    programContents:
      "- Principe fondamental du dénombrement.\n- Tirages simultanés ($C_n^p$), tirages successifs sans remise ($A_n^p$, $n!$) et avec remise ($n^p$).",
    pedagogicalGuidelines: "Le dénombrement n'étant pas au programme de 1BAC Sc. Exp, il est introduit directement avant les probabilités en 2BAC PC/SVT.",
    prerequisites: "- Ensembles et calculs élémentaires.",
    extensions: "- Probabilités (2BAC PC-SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Clarifier les trois formules de tirages de $p$ boules parmi $n$ ($C_n^p$, $A_n^p$, $n^p$) sur des exemples d'urnes.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Les trois types de tirages :")}`,
          evalEnseignant: "- Proposer le calcul de $\\text{card}(\\Omega)$ et $\\text{card}(A)$ dans une urne tricolore.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules rouges, $3$ vertes et $2$ noires. On tire $3$ boules : 1) simultanément ; 2) successivement sans remise ; 3) avec remise. Calculer $\\text{card}(\\Omega)$ dans chaque cas.`,
          `${red("Application :")} Dans le cas simultané, dénombrer les tirages contenant : $3$ boules de même couleur ; au moins $1$ boule noire ; $3$ couleurs différentes.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Modèles de dénombrement :")}`,
          "• **Simultané :** $C_n^p = \\frac{n!}{p!(n-p)!}$ ; • **Successif sans remise :** $A_n^p = \\frac{n!}{(n-p)!}$ ; • **Successif avec remise :** $n^p$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices rapides de comptage préparant directement les exercices de probabilités du Bac."),
    ],
  },

  // 2EXP-S2-14
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la probabilité d'événements en situation d'équiprobabilité.\n- Calculer une probabilité conditionnelle $P_A(B)$, utiliser les arbres pondérés, la formule des probabilités totales et tester l'indépendance.\n- Déterminer la loi de probabilité d'une variable aléatoire discrète ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale.",
    programContents:
      "- Équiprobabilité et opérations sur les probabilités.\n- Probabilité conditionnelle et indépendance de deux événements.\n- Variable aléatoire discrète : loi, espérance, variance, écart-type.\n- Épreuves répétées et loi binomiale.",
    pedagogicalGuidelines: "Conformité totale au Cadre de Référence de l'Examen National PC/SVT. Les lois continues sont hors programme.",
    prerequisites: "- Dénombrement (2BAC PC-SVT).",
    extensions: "- Statistiques et probabilités supérieures.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Calculer $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$, puis traiter probabilité conditionnelle, indépendance et variable aléatoire + loi binomiale.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équiprobabilité, conditionnelle et indépendance :")}\n${red("2) Variable aléatoire et loi binomiale :")}`,
          evalEnseignant: "- Proposer un exercice complet d'urnes (probabilités + indépendance + loi de $X$ + Bernoulli).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $5$ boules blanches et $3$ boules noires. On tire simultanément $3$ boules. Calculer $P(A)$ (« $2$ blanches et $1$ noire »), $P(B)$ (« au moins une noire »), $P_B(A)$, et tester l'indépendance de $A$ et $B$.`,
          `${red("Application :")} Soit $X$ le nombre de boules noires obtenues lors du tirage précédent. Établir la loi de $X$, calculer $E(X)$, puis si l'on répète $4$ fois l'expérience, calculer la probabilité d'obtenir exactement $2$ fois l'événement $A$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Conditionnement et indépendance :")}`,
          "$P_A(B) = \\frac{P(A\\cap B)}{P(A)}$ ; $A, B$ indépendants $\\iff P(A\\cap B) = P(A)P(B)$.\n" +
            "Probabilités totales : $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$.",
          `${red("2) Variable aléatoire et loi binomiale :")}`,
          "$E(X) = \\sum x_i p_i$ ; $V(X) = \\sum x_i^2 p_i - (E(X))^2$. Loi binomiale $\\mathcal{B}(n;p)$ : $P(Y=k) = C_n^k p^k (1-p)^{n-k}$, $E(Y) = np$, $V(Y) = np(1-p)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer trois sujets complets de probabilités issus d'annales du Baccalauréat National PC/SVT."),
    ],
  },
];
