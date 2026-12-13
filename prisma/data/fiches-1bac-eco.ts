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
const STREAM = "SC_ECONOMIE";
const TEXTBOOK = "Manuel officiel 1BAC Sc. Économiques";

export const FICHES_1BAC_ECO: FicheSeedRecord[] = [
  // 1ECO-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Identifier propositions, quantificateurs ($\\forall, \\exists$) et principaux connecteurs logiques.\n- Utiliser les raisonnements directs, par contre-exemple, par contraposition et par récurrence sur des exemples algébriques et économiques.",
    programContents:
      "- Propositions et quantificateurs.\n- Connecteurs logiques (négation, conjonction, disjonction, implication, équivalence).\n- Raisonnements usuels et récurrence simple.",
    pedagogicalGuidelines: "Illustrer par des énoncés algébriques et économiques sans théorie abstraite des ensembles (réservée à SM).",
    prerequisites: "- Ordre et équations (TC).",
    extensions: "- Suites, calcul matriciel et analyse économique (1BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter propositions, quantificateurs et connecteurs avec leur négation.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Quantificateurs et connecteurs logiques :")}`,
          evalEnseignant: "- Proposer des négations d'énoncés et vérifications de vérité.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Donner la valeur de vérité et la négation de : « $\\forall x \\in \\mathbb{R}^+,\\; C(x) \\ge 100$ » et « $\\exists q > 0,\\; R(q) > C(q)$ ».`,
          `${red("Application :")} Nier : $(P \\implies Q)$ et $(\\forall n \\in \\mathbb{N},\\; u_n > 0)$ et donner un contre-exemple à $(\\forall x \\in \\mathbb{R},\\; x^2 \\ge x)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Propositions, quantificateurs et connecteurs :")}`,
          "• $\\neg(\\forall x \\in E, P(x)) \\iff (\\exists x \\in E, \\overline{P(x)})$ et $\\neg(\\exists x \\in E, P(x)) \\iff (\\forall x \\in E, \\overline{P(x)})$.\n" +
            "• $(P \\implies Q) \\iff (\\overline{Q} \\implies \\overline{P})$ (contraposée) ; $\\neg(P \\implies Q) \\iff P \\land \\overline{Q}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Entraîner au raisonnement par contraposition, absurde et récurrence simple.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Modes de raisonnement et récurrence :")}`,
          evalEnseignant: "- Proposer des démonstrations par récurrence sur les suites économiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 1000$ et $u_{n+1} = 1{,}05 u_n$. Démontrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n = 1000 \\times (1{,}05)^n$.`,
          `${red("Application :")} Démontrer par récurrence que $\\forall n \\in \\mathbb{N},\\; \\sum_{k=0}^n 2^k = 2^{n+1} - 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Principaux raisonnements :")}`,
          "Contre-exemple, contraposition, absurde, disjonction des cas et **récurrence** (initialisation + hérédité + conclusion).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de logique appliqués aux suites et inéquations économiques."),
    ],
  },

  // 1ECO-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre équations/inéquations du 2nd degré et systèmes linéaires à 2 ou 3 inconnues.\n- Modéliser et résoudre graphiquement un problème de programmation linéaire à 2 variables (optimisation d'un coût ou d'un profit sous contraintes).",
    programContents:
      "- Rappels sur le 1er et le 2nd degré.\n- Systèmes linéaires à 2 ou 3 inconnues (substitution / pivot de Gauss).\n- Programmation linéaire : polygone des contraintes et fonction objectif.",
    pedagogicalGuidelines: "Mettre l'accent sur les problèmes de gestion (contraintes de production, maximisation du profit, minimisation des coûts).",
    prerequisites: "- Équations du 2nd degré et systèmes (TC).",
    extensions: "- Calcul matriciel (1BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider les systèmes $2\\times 2$ et résoudre des systèmes $3\\times 3$ par élimination (pivot de Gauss).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Rappels 2nd degré et systèmes $3\\times 3$ :")}`,
          evalEnseignant: "- Proposer des systèmes $3\\times 3$ issus de mélanges ou budgets.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre par la méthode du pivot le système $\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}$.`,
          `${red("Application :")} Résoudre $2x^2 - 14x + 20 \\le 0$ (seuil de rentabilité d'une entreprise).`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Méthode du pivot de Gauss ($3\\times 3$) :")}`,
          "On élimine successivement une inconnue entre les lignes par combinaisons linéaires ($L_i \\leftarrow L_i - \\lambda L_1$) pour obtenir un système triangulaire facile à remonter.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Traiter un problème complet de programmation linéaire : contrainte, polygone des solutions admissibles et déplacement de la droite objectif $Z = ax + by$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Programmation linéaire à deux variables :")}`,
          evalEnseignant: "- Proposer un problème de maximisation de profit d'une usine produisant deux biens A et B.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une entreprise fabrique $x$ tables et $y$ chaises sous les contraintes $x \\ge 0, y \\ge 0$, $x + y \\le 50$ et $2x + y \\le 80$. Elle souhaite maximiser son profit $B = 300x + 200y$. Tracer le domaine des contraintes et calculer $B$ aux sommets.` +
            ggbBlock({
              type: "plot",
              caption: "Domaine des contraintes : x + y <= 50 et 2x + y <= 80",
              xMin: -5,
              xMax: 60,
              yMin: -5,
              yMax: 90,
              grid: true,
              functions: [
                { expr: "50 - x", label: "x+y=50", color: "#2563eb", domain: [0, 50] },
                { expr: "80 - 2*x", label: "2x+y=80", color: "#dc2626", domain: [0, 40] },
              ],
              points: [{ x: 30, y: 20, label: "S(30;20)", color: "#16a34a" }],
            }),
          `${red("Application :")} Déterminer le couple optimal $(x;y)$ maximisant $Z = 5x + 3y$ sous $x, y \\ge 0$, $x + 2y \\le 10$ et $x + y \\le 6$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Programmation linéaire :")}`,
          "1) Tracer les droites frontières et identifier le **polygone des contraintes** (solutions réalisables).\n" +
            "2) L'optimum (maximum ou minimum) d'une fonction objectif linéaire $Z = ax + by$ est toujours atteint en **un des sommets** du polygone des contraintes (droite parallèle glissante).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes de gestion avec programmation linéaire et seuils de rentabilité."),
    ],
  },

  // 1ECO-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Généralités sur les fonctions",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier le domaine de définition, la parité, la monotonie et les extrema d'une fonction.\n- Tracer des courbes usuelles et modéliser des fonctions économiques (coût total $C(q)$, recette $R(q)$, bénéfice $B(q)$).",
    programContents:
      "- Ensemble de définition, parité, monotonie et extrema.\n- Fonctions bornées et représentations graphiques.\n- Modélisation économique : coût moyen, recette et bénéfice.",
    pedagogicalGuidelines: "Contextualiser systématiquement avec l'économie et la gestion. Les fonctions trigonométriques sont hors programme.",
    prerequisites: "- Généralités sur les fonctions (TC).",
    extensions: "- Limites, continuité et dérivabilité (1BAC Éco S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider domaine, parité, taux de variation et extrema.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Domaine, parité, monotonie et extrema :")}`,
          evalEnseignant: "- Proposer des études de fonctions rationnelles et quadratiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $C(q) = q^2 - 4q + 10$ le coût (en kDH) pour $q \\in [0; 10]$ tonnes produites. Étudier le taux de variation sur $[0;2]$ puis $[2;10]$ et trouver le coût minimal.`,
          `${red("Application :")} Déterminer le domaine et étudier la parité de $f(x) = \\frac{x^3}{x^2 - 4}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Rappels et extrema :")}`,
          "Taux de variation $T = \\frac{f(a)-f(b)}{a-b}$. Minimum/maximum absolu et relatif sur un intervalle $I$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Relier les courbes de coût total $C(q)$ et de recette $R(q) = p \\cdot q$ pour lire graphiquement la zone de bénéfice.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Fonctions économiques (coût, recette, bénéfice) :")}`,
          evalEnseignant: "- Proposer une étude graphique complète de coût/recette/bénéfice.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un produit est vendu $10\\text{ kDH/t}$ ($R(q) = 10q$) pour un coût $C(q) = q^2 + 16$. Pour quelles quantités $q$ l'entreprise réalise-t-elle un bénéfice $B(q) = R(q) - C(q) > 0$ ?`,
          `${red("Application :")} Exprimer le coût moyen $C_M(q) = \\frac{C(q)}{q}$ et étudier son signe et ses variations par comparaison graphique.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Modélisation économique :")}`,
          "• **Recette :** $R(q) = p \\cdot q$ ; • **Bénéfice :** $B(q) = R(q) - C(q)$ ; • **Coût moyen :** $C_M(q) = \\frac{C(q)}{q}$.\n" +
            "Le seuil de rentabilité correspond à $B(q) = 0 \\iff R(q) = C(q)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices économiques combinant tableaux de valeurs, courbes et lecture de seuils."),
    ],
  },

  // 1ECO-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la monotonie d'une suite et maîtriser les suites arithmétiques et géométriques (terme général, somme).\n- Appliquer aux mathématiques financières : intérêts simples, intérêts composés et annuités.",
    programContents:
      "- Suites numériques et monotonie.\n- Suites arithmétiques (intérêts simples) et suites géométriques (intérêts composés).\n- Somme des termes et capitalisation (annuités constantes).",
    pedagogicalGuidelines: "Insister sur les applications financières. Les limites de suites sont vues en 2BAC.",
    prerequisites: "- Pourcentages et logique (récurrence).",
    extensions: "- Limites de suites (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Formaliser suites arithmétiques et géométriques et lier chaque modèle aux intérêts simples puis composés.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Suites arithmétiques (intérêts simples) :")}\n${red("2) Suites géométriques (intérêts composés) :")}`,
          evalEnseignant: "- Proposer des placements à intérêts simples vs composés.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On place $C_0 = 10\\,000\\text{ DH}$ au taux annuel de $5\\%$. Calculer le capital acquis après $n$ années : 1) à intérêts simples ; 2) à intérêts composés.`,
          `${red("Application :")} Soit $u_0 = 4$ et $u_{n+1} = 0{,}8 u_n + 2$. Poser $v_n = u_n - 10$, trouver $u_n$ et étudier la monotonie.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Suites arithmétiques et intérêts simples :")}`,
          "• $u_{n+1} = u_n + r \\implies u_n = u_0 + nr$ ; $\\sum_{k=0}^{n-1} u_k = n\\frac{u_0 + u_{n-1}}{2}$.\n" +
            "• **Intérêts simples :** $C_n = C_0(1 + n \\cdot t)$ (progression arithmétique de raison $C_0 t$).",
          `${red("2) Suites géométriques et intérêts composés :")}`,
          "• $v_{n+1} = q v_n \\implies v_n = v_0 q^n$ ; $\\sum_{k=0}^{n-1} v_k = v_0 \\frac{1 - q^n}{1 - q}$ ($q\\neq 1$).\n" +
            "• **Intérêts composés :** $C_n = C_0 (1 + t)^n$ (progression géométrique de raison $q = 1 + t$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Calculer la valeur acquise d'une suite d'annuités constantes grâce à la somme d'une suite géométrique.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Annuités et capitalisation :")}`,
          evalEnseignant: "- Proposer des calculs d'épargne périodique et d'actualisation.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un épargnant verse $a = 5\\,000\\text{ DH}$ à la fin de chaque année pendant $10$ ans sur un compte rémunéré à $t = 4\\%$. Exprimer la valeur acquise $V_{10}$.`,
          `${red("Application :")} Calculer la somme versée $a$ nécessaire pour constituer un capital de $100\\,000\\text{ DH}$ en $8$ versements annuels à $5\\%$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Annuités de fin de période :")}`,
          "La valeur acquise après $n$ versements annuels constants $a$ au taux $t$ est la somme d'une suite géométrique de raison $1+t$ :\n" +
            "$$V_n = a \\cdot \\frac{(1 + t)^n - 1}{t}$$",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes financiers complets et des exercices avec suite auxiliaire."),
    ],
  },

  // 1ECO-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul matriciel",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Effectuer les opérations sur les matrices (addition, multiplication par un réel, produit matriciel pour ordres compatibles $2\\times 2$ et $3\\times 3$).\n- Calculer le déterminant d'une matrice carrée d'ordre 2 ou 3 et déterminer son inverse $A^{-1}$ lorsqu'il existe.\n- Résoudre un système linéaire $AX = B$ par inversion matricielle.",
    programContents:
      "- Notion de matrice, matrices carrées d'ordre 2 et 3, matrice identité $I_n$.\n- Opérations matricielles (non-commutativité du produit $AB \\neq BA$).\n- Déterminant, matrice inverse $A^{-1}$ et résolution de systèmes $AX = B$.",
    pedagogicalGuidelines: "Relier aux tableaux d'entrées-sorties (Leontief simplifié) et aux flux économiques. La diagonalisation et les valeurs propres relèvent du supérieur.",
    prerequisites: "- Systèmes linéaires $2\\times 2$ et $3\\times 3$ (1BAC Éco S1).",
    extensions: "- Modèles économiques linéaires.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire les matrices à partir d'un tableau de stocks/prix, puis définir somme et produit matriciel en soulignant la non-commutativité.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définitions et opérations sur les matrices :")}`,
          evalEnseignant: "- Proposer des produits de matrices $2\\times 2$ et $3\\times 3$ et des vérifications de $AB \\neq BA$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$ et $B = \\begin{pmatrix} 1 & -1 \\\\ 2 & 4 \\end{pmatrix}$. Calculer $A + 2B$, $A \\times B$ et $B \\times A$.`,
          `${red("Application :")} Soit $M = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$. Calculer $M^2$ et $M^3$, puis conjecturer et prouver par récurrence $M^n$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Matrices et opérations :")}`,
          "Une matrice de taille $m \\times n$ possède $m$ lignes et $n$ colonnes.\n" +
            "• **Produit $A \\times B$ :** défini si le nombre de colonnes de $A$ égale le nombre de lignes de $B$ : $(AB)_{ij} = \\sum_k a_{ik} b_{kj}$. Attention : en général **$AB \\neq BA$**.\n" +
            "• **Matrice identité $I_n$ :** diagonale de $1$, zéros ailleurs ; $A I_n = I_n A = A$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir la formule de l'inverse d'une matrice $2\\times 2$ ($\\det(A) \\neq 0$) puis vérifier/calculer $A^{-1}$ pour l'ordre $3$ afin de résoudre $AX = B$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Déterminant, matrice inverse et systèmes :")}`,
          evalEnseignant: "- Proposer des résolutions de systèmes économiques $AX = B$ par inversion.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, calculer $A \\times \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. En déduire $A^{-1}$ lorsque $\\det(A) = ad - bc \\neq 0$.`,
          `${red("Application :")} Inverser $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$ et en déduire la solution de $\\begin{cases} 3x + 2y = 12 \\\\ 5x + 4y = 22 \\end{cases}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Inverse et résolution de systèmes :")}`,
          "Une matrice carrée $A$ est **inversible** ssi $\\det(A) \\neq 0$.\n" +
            "• Pour $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ : $A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.\n" +
            "• Le système matriciel **$AX = B$** (avec $\\det A \\neq 0$) a pour unique solution **$X = A^{-1} B$**.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices avec matrice $3\\times 3$ vérifiant une identité $A^2 - 3A + 2I = 0$ pour en déduire $A^{-1}$ et résoudre un système."),
    ],
  },

  // 1ECO-S2-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites et continuité",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites de fonctions polynômes, rationnelles et irrationnelles simples en $x_0$ et en $\\pm\\infty$.\n- Identifier les asymptotes horizontales et verticales.\n- Reconnaître la continuité d'une fonction en un point et sur un intervalle.",
    programContents:
      "- Limites usuelles et opérations algébriques sur les limites.\n- Formes indéterminées simples.\n- Asymptotes horizontales et verticales.\n- Continuité en un point (à droite/à gauche) et sur un intervalle.",
    pedagogicalGuidelines: "Approche opérationnelle orientée vers l'étude de fonctions. Les fonctions trigonométriques, $\\ln$ et $\\exp$ relèvent d'autres filières ou de la 2BAC.",
    prerequisites: "- Généralités sur les fonctions (1BAC Éco S1).",
    extensions: "- Dérivabilité (1BAC Éco S2) et étude complète (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter les règles de calcul des limites de polynômes et fonctions rationnelles et interpréter asymptotes verticales et horizontales.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limites usuelles et asymptotes :")}`,
          evalEnseignant: "- Proposer des calculs de limites en $\\infty$ et aux bornes interdites.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer les limites de $f(x) = \\frac{4x + 1}{x - 2}$ aux bornes de $D_f = \\mathbb{R} \\setminus \\{2\\}$ et interpréter graphiquement.`,
          `${red("Application :")} Calculer $\\lim_{x\\to 1}\\frac{x^2-1}{x^2-3x+2}$ et $\\lim_{x\\to +\\infty}\\frac{2x^3 - x}{5x^3 + 4}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limites et asymptotes :")}`,
          "• Si $\\lim_{x\\to\\pm\\infty} f(x) = b$, la droite $y = b$ est **asymptote horizontale**.\n" +
            "• Si $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty$, la droite $x = a$ est **asymptote verticale**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir la continuité en $x_0$ ($\\lim_{x\\to x_0} f(x) = f(x_0)$) et sur un intervalle (fonctions usuelles continues, raccords de fonctions par morceaux).",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Continuité en un point et sur un intervalle :")}`,
          evalEnseignant: "- Proposer des recherches de paramètres assurant la continuité d'une fonction définie par morceaux (tarif par tranches).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer le réel $a$ pour que $f(x) = \\begin{cases} x^2 + 1 & \\text{si } x \\le 1 \\\\ 3x + a & \\text{si } x > 1 \\end{cases}$ soit continue en $x_0 = 1$.`,
          `${red("Application :")} Étudier la continuité en $2$ de $g(x) = \\frac{x^2 - 4}{x - 2}$ si $x \\neq 2$ et $g(2) = 4$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Continuité :")}`,
          "• $f$ est **continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ (soit $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$).\n" +
            "• Tout polynôme est continu sur $\\mathbb{R}$ ; toute fonction rationnelle est continue sur chaque intervalle de son domaine.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de limites avec forme $\\frac{0}{0}$ et d'étude de continuité de fonctions de coût par paliers."),
    ],
  },

  // 1ECO-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivabilité",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé, la tangente et la dérivée des fonctions polynômes, rationnelles et irrationnelles simples.\n- Utiliser le signe de $f'$ pour étudier les variations et déterminer les extrema.\n- Appliquer la dérivation en économie : coût marginal $C_m(q) \\approx C'(q)$, coût moyen minimal et élasticité ponctuelle.",
    programContents:
      "- Nombre dérivé et tangente.\n- Fonctions dérivées usuelles et opérations.\n- Dérivée, variations et extrema.\n- Applications économiques : coût marginal, recette marginale, profit maximal et élasticité.",
    pedagogicalGuidelines: "Relier systématiquement $C'(q)$ au coût marginal et montrer que le coût moyen est minimal lorsqu'il égale le coût marginal. Les dérivées de $\\ln$ et $\\exp$ relèvent de la 2BAC.",
    prerequisites: "- Limites et continuité (1BAC Éco S2).",
    extensions: "- Étude de fonctions $\\ln/\\exp$ et intégrales (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir nombre dérivé, tangente et formulaire de dérivation (somme, produit, quotient, $\\sqrt{u}$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Nombre dérivé, tangente et calcul des dérivées :")}`,
          evalEnseignant: "- Proposer des calculs de dérivées et équations de tangentes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $f'(x)$ pour $f(x) = \\frac{x^2 + 3}{x + 1}$ et écrire l'équation de la tangente au point d'abscisse $0$.`,
          `${red("Application :")} Dériver $g(x) = (2x - 1)^3$ et $h(x) = \\sqrt{4x + 5}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Dérivées et tangente :")}`,
          "Tangente en $a$ : $y = f'(a)(x - a) + f(a)$. Règles : $(uv)' = u'v + uv'$, $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$, $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Appliquer $f'$ aux variations et modéliser coût marginal, profit maximal et élasticité $e(p) = \\frac{p D'(p)}{D(p)}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Variations et optima économiques :")}\n${red("3) Coût marginal et élasticité :")}`,
          evalEnseignant: "- Proposer un problème complet d'optimisation de profit et de coût moyen minimal.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $C(q) = q^3 - 6q^2 + 15q + 32$ ($q \\in [1; 10]$). Calculer le coût marginal $C_m(q) = C'(q)$, le coût moyen $C_M(q) = \\frac{C(q)}{q}$ et vérifier pour quelle quantité $q_0$ le coût moyen est minimal.`,
          `${red("Application :")} La demande d'un bien est $D(p) = 200 - 4p$ ($p \\in [10; 45]$). Calculer l'élasticité $e(p) = \\frac{p \\cdot D'(p)}{D(p)}$ pour $p = 20$ et interpréter.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Variations et extrema :")}`,
          "$f' \\ge 0 \\implies f$ croissante ; $f' \\le 0 \\implies f$ décroissante. Si $f'$ s'annule en changeant de signe en $q_0$, $f(q_0)$ est un extremum.",
          `${red("3) Coût marginal et élasticité :")}`,
          "• **Coût marginal :** $C_m(q) = C'(q)$ (coût supplémentaire d'une unité produite). Le coût moyen $C_M(q)$ est minimal lorsque $C_M(q) = C'(q)$.\n" +
            "• **Élasticité de la demande par rapport au prix :** $e(p) = \\frac{p \\cdot D'(p)}{D(p)}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes économiques complets (tracé de $C_M$, lecture du profit maximal, élasticité)."),
    ],
  },

  // 1ECO-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire des arbres de choix et appliquer le principe multiplicatif.\n- Calculer et utiliser $p$-listes ($n^p$), arrangements $A_n^p$, permutations $n!$ et combinaisons $C_n^p$ pour modéliser des situations concrètes.",
    programContents:
      "- Arbres de choix et principe fondamental du dénombrement.\n- Tirages successifs avec remise ($n^p$) et sans remise ($A_n^p$, $n!$), tirages simultanés ($C_n^p$).",
    pedagogicalGuidelines: "Prépare directement au calcul des probabilités de 2BAC Sciences Économiques.",
    prerequisites: "- Ensembles (logique).",
    extensions: "- Probabilités conditionnelles et loi binomiale (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Distinguer ordre / absence d'ordre et répétition / non-répétition pour choisir la bonne formule ($n^p$, $A_n^p$, $n!$, $C_n^p$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Principe multiplicatif, arrangements et combinaisons :")}`,
          evalEnseignant: "- Proposer des tirages de dossiers, comités et jetons.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un service compte $7$ femmes et $5$ hommes. On veut former un comité de $3$ personnes.\n` +
            "1) Combien de comités possibles au total ?\n2) Si les rôles sont distincts (président, trésorier, secrétaire), combien de bureaux possibles ?",
          `${red("Application :")} Dans un lot de $12$ pièces dont $3$ défectueuses, on en prélève simultanément $4$. Combien de prélèvements contiennent exactement $1$ pièce défectueuse ? Au moins $1$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Tableau récapitulatif des tirages de $p$ objets parmi $n$ :")}`,
          "• **Successif avec remise** (ordre + répétition) : $n^p$.\n" +
            "• **Successif sans remise** (ordre, sans répétition) : $A_n^p = \\frac{n!}{(n-p)!}$ (et $n!$ si $p = n$).\n" +
            "• **Simultané** (sans ordre, sans répétition) : $C_n^p = \\frac{n!}{p!(n-p)!}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices économiques/commerciaux de contrôle qualité et choix d'équipes."),
    ],
  },

  // 1ECO-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer et interpréter les paramètres de position (moyenne, médiane, quartiles $Q_1, Q_2, Q_3$).\n- Calculer variance, écart-type, écart interquartile et coefficient de variation $CV = \\frac{\\sigma}{\\bar{x}}$.",
    programContents:
      "- Indicateurs de tendance centrale (mode, moyenne, médiane, quartiles).\n- Indicateurs de dispersion : étendue, écart interquartile ($Q_3 - Q_1$), variance, écart-type et coefficient de variation.",
    pedagogicalGuidelines: "Travailler sur des séries économiques réelles (salaires, chiffre d'affaires). La méthode des moindres carrés relève de la 2BAC Éco.",
    prerequisites: "- Statistiques (TC).",
    extensions: "- Statistiques à deux variables et régression linéaire (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider moyenne et variance, puis introduire quartiles, diagramme en boîte et coefficient de variation pour comparer des séries d'unités ou d'ordres de grandeur différents.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Quartiles et dispersion relative (coefficient de variation) :")}`,
          evalEnseignant: "- Proposer le calcul des quartiles, de $\\sigma$ et du coefficient de variation sur des salaires.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour la série des salaires hebdomadaires (en DH) : $800, 850, 900, 950, 1000, 1100, 1400, 2000$, déterminer la médiane $M$, $Q_1$, $Q_3$ et l'écart interquartile $Q_3 - Q_1$.`,
          `${red("Application :")} Deux actions boursières ont respectivement $(\\bar{x}_1 = 120, \\sigma_1 = 12)$ et $(\\bar{x}_2 = 40, \\sigma_2 = 6)$. Comparer leur risque relatif via $CV = \\frac{\\sigma}{\\bar{x}}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Quartiles, variance et coefficient de variation :")}`,
          "• **Quartiles :** $Q_1$ (au moins $25\\%$ des valeurs $\\le Q_1$), $Q_2 = M$ ($50\\%$), $Q_3$ ($75\\%$). Écart interquartile : $Q_3 - Q_1$.\n" +
            "• **Variance et écart-type :** $V = \\overline{x^2} - \\bar{x}^2$ et $\\sigma = \\sqrt{V}$.\n" +
            "• **Coefficient de variation :** $CV = \\frac{\\sigma}{\\bar{x}}$ (sans unité, mesure la dispersion relative).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des analyses comparatives de séries salariales et rendements financiers."),
    ],
  },
];
