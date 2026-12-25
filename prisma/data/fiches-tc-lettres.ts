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
const STREAM = "TC_LETTRES";
const TEXTBOOK = "Manuel officiel Tronc Commun Lettres & Sciences Humaines";

export const FICHES_TC_LETTRES: FicheSeedRecord[] = [
  // =========================================================================
  // TCL-S1-01 : Calcul numérique dans R (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul numérique dans R",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Distinguer les ensembles de nombres $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ et utiliser les symboles $\\in, \\notin, \\subset, \\not\\subset$.\n- Effectuer des calculs avec fractions, puissances de $10$, écriture scientifique et racines carrées.\n- Appliquer la proportionnalité directe et inverse et résoudre des problèmes de pourcentages et d'échelles.",
    programContents:
      "- Ensembles de nombres ($\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$).\n- Calcul fractionnaire, puissances à exposants négatifs, écriture scientifique et identités remarquables usuelles.\n- Racines carrées ($\\sqrt{a^2} = |a|$), proportionnalité, pourcentages et échelles.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun Lettres et Sciences Humaines, consolider le calcul numérique et privilégier les applications concrètes à la proportionnalité, aux pourcentages (remises, TVA, démographie) et aux échelles. Ne pas aborder l'arithmétique théorique ni les identités remarquables d'ordre 3.",
    prerequisites: "- Calcul numérique, fractions, puissances et proportionnalité (Collège 3AC).",
    extensions: "- Calcul numérique et pourcentages (1BAC LSH), statistiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Simplifier $\\frac{3}{4} + \\frac{5}{6}$ et calculer $(-3)^2$, $-3^2$, $10^{-2}$",
          tissageEnseignant:
            "- Rappeler la chaîne d'inclusion $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$\n- Réviser calcul fractionnaire, puissances entières, écriture scientifique et identités remarquables de degré 2\n- Rappeler les règles des racines carrées et la quantité conjuguée simple",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ensembles de nombres et opérations dans $\\mathbb{R}$ :")}\n${red("II. Puissances, écriture scientifique et racines carrées :")}`,
          evalEnseignant: "- Proposer les Applications 1, 2 et 3 (classement dans les ensembles, puissances, écriture scientifique et radicaux)",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Classer les nombres suivants dans les ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ :\n` +
            "$7 \\quad;\\quad -5 \\quad;\\quad \\frac{12}{4} \\quad;\\quad \\frac{3}{8} \\quad;\\quad \\frac{2}{3} \\quad;\\quad \\sqrt{16} \\quad;\\quad \\sqrt{5} \\quad;\\quad \\pi$.",
          `${red("Application 1 :")} Compléter par $\\in$ ou $\\notin$ :\n` +
            "$-8 \\dots \\mathbb{N} \\quad;\\quad \\frac{1}{4} \\dots \\mathbb{D} \\quad;\\quad \\frac{5}{3} \\dots \\mathbb{D} \\quad;\\quad \\sqrt{7} \\dots \\mathbb{Q} \\quad;\\quad \\frac{-18}{6} \\dots \\mathbb{Z}$."].join("<br><br>"),
        cours: [`${red("I. Les ensembles de nombres :")}`,
          `${green("Définitions et chaîne d'inclusion :")}\n` +
            "• **$\\mathbb{N} = \\{0; 1; 2; \\dots\\}$** (entiers naturels) ; **$\\mathbb{Z} = \\{\\dots; -2; -1; 0; 1; 2; \\dots\\}$** (entiers relatifs).\n" +
            "• **$\\mathbb{D}$** (décimaux : nombres à partie décimale finie, ex. $0{,}375 = \\frac{3}{8}$).\n" +
            "• **$\\mathbb{Q}$** (rationnels : quotients $\\frac{a}{b}$ avec $a\\in\\mathbb{Z}, b\\in\\mathbb{Z}^*$) ; **$\\mathbb{R}$** (réels : rationnels + irrationnels comme $\\sqrt{2}, \\pi$).\n" +
            "• **Inclusion :** $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 2 :")} 1) Calculer et simplifier : $A = \\frac{\\frac{2}{3} - \\frac{1}{4}}{1 + \\frac{5}{6}}$ et $B = \\frac{4 \\times 10^{-3} \\times 15 \\times 10^5}{12 \\times (10^2)^3}$ (donner l'écriture scientifique de $B$).\n` +
            "2) Simplifier $C = \\sqrt{50} - 3\\sqrt{18} + 2\\sqrt{8}$ et rendre rationnel $D = \\frac{6}{\\sqrt{5} - \\sqrt{2}}$."].join("<br><br>"),
        cours: [`${red("II. Puissances, écriture scientifique et racines carrées :")}`,
          `${green("1) Puissances et écriture scientifique :")}\n` +
            "• $a^n \\cdot a^m = a^{n+m}$ ; $\\frac{a^n}{a^m} = a^{n-m}$ ; $(a^n)^m = a^{nm}$ ; $a^{-n} = \\frac{1}{a^n}$.\n" +
            "• **Écriture scientifique :** $\\pm a \\times 10^p$ avec $1 \\le a < 10$ et $p \\in \\mathbb{Z}$ *(ex. $0{,}0045 = 4{,}5 \\times 10^{-3}$)*.\n" +
            `${green("2) Racines carrées ($a, b \\ge 0$) :")} $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ ; $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ ($b>0$) ; $\\sqrt{x^2} = |x|$.` +
            ggbBlock({
              type: "numberline",
              title: "Exemples sur la droite réelle : N ⊂ Z ⊂ D ⊂ Q ⊂ R",
              min: -3.5,
              max: 4,
              step: 1,
              points: [
                { value: -3, label: "-3 (Z)", color: "#dc2626" },
                { value: 0, label: "0 (N)", color: "#0f172a" },
                { value: 0.375, label: "3/8 (D)", color: "#15803d" },
                { value: 1.414, label: "√2 (R\\Q)", color: "#ea580c" },
                { value: 3.142, label: "π (R\\Q)", color: "#ea580c" },
              ],
            })].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Un pull de $200\\text{ DH}$ augmente de $15\\%$. Quel est son nouveau prix ?",
          tissageEnseignant:
            "- Consolider proportionnalité directe ($\\frac{y}{x}=k$), partage proportionnel et proportionnalité inverse ($xy=k$)\n- Formaliser pourcentages, taux d'évolution et calcul d'échelles cartographiques",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Proportionnalité, pourcentages et échelles :")}`,
          evalEnseignant: "- Proposer des problèmes de pourcentages, partage et échelles (Applications 3 et 4)",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Un atlas du Maroc utilise l'échelle $\\frac{1}{2\\,500\\,000}$.\n` +
            "1) Deux villes sont distantes de $6\\text{ cm}$ sur la carte. Quelle est la distance réelle en $\\text{km}$ ?\n" +
            "2) Deux autres villes sont distantes de $350\\text{ km}$. Quelle longueur les sépare sur cette carte ?",
          `${red("Application 3 :")} 1) Une population passe de $40\\,000$ à $46\\,000$ habitants. Calculer le pourcentage d'augmentation.\n` +
            "2) Après une réduction de $20\\%$, un manteau coûte $360\\text{ DH}$. Quel était son prix initial ?\n" +
            "3) Partager une prime de $6000\\text{ DH}$ entre trois employés proportionnellement à $2$, $3$ et $5$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Proportionnalité, pourcentages et échelles :")}`,
          `${green("1) Proportionnalité :")}\n` +
            "• Directe : $y = kx$ ($\\frac{y}{x} = k$). Produit en croix : $\\frac{a}{b} = \\frac{c}{d} \\iff ad = bc$.\n" +
            "• Partage proportionnel de $S$ selon $(a, b, c)$ : $x = a\\cdot k, y = b\\cdot k, z = c\\cdot k$ avec $k = \\frac{S}{a+b+c}$.\n" +
            `${green("2) Pourcentages :")}\n` +
            "• Calculer $t\\%$ de $Q$ : $Q \\times \\frac{t}{100}$ ; Augmenter (resp. diminuer) de $t\\%$ : multiplier par $1 + \\frac{t}{100}$ (resp. $1 - \\frac{t}{100}$).\n" +
            `${green("3) Échelle :")} $E = \\frac{\\text{distance sur la carte}}{\\text{distance réelle}}$ *(exprimées dans la même unité)*.`,
        ].join("<br><br>"),
        notes:
          "Piège classique : une baisse de $10\\%$ suivie d'une hausse de $10\\%$ ne redonne pas le prix initial ($0{,}9 \\times 1{,}1 = 0{,}99$, soit $-1\\%$).",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 1 : « Calcul numérique dans R »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Calcul numérique dans R »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Calcul numérique dans R »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Simplifier $(3x - 2)^2 - (x + 4)^2$ puis factoriser $9x^2 - 16$.\n" +
            "• **Exercice 2 :** Donner l'écriture scientifique de $A = 0{,}00072 \\times 5\\times 10^7$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Un article coûte $450\\text{ DH}$ HT. Avec une TVA de $20\\%$, calculer son prix TTC.\n" +
            "• **Exercice 4 :** Un vélo baisse de $10\\%$ puis encore de $10\\%$. Le prix initial était $1200\\text{ DH}$. Quel est le prix final ?",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Dans un lycée de $800$ élèves, $45\\%$ sont en Lettres et parmi eux $60\\%$ sont des filles. Combien y a-t-il de filles en section Lettres ? Quel pourcentage du lycée représentent-elles ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TCL-S1-02 : L'ordre dans R (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "L'ordre dans R",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux nombres réels à l'aide de la différence $a - b$ ou des propriétés de l'ordre.\n- Encadrer $x + y$, $x - y$ et $x\\times y$ (avec précautions sur les signes).\n- Représenter et manipuler les intervalles ($\\cap, \\cup$) et la valeur absolue $|x|$ simple.",
    programContents:
      "- Comparaison de deux réels et propriétés de l'ordre (addition, multiplication par un réel positif ou négatif).\n- Encadrement d'une somme, d'une différence et d'un produit de réels positifs.\n- Intervalles de $\\mathbb{R}$ (réunion, intersection) et notion simple de valeur absolue.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun Lettres, éviter les encadrements techniques complexes de quotients à bornes de signes contraires et privilégier les intervalles et comparaisons simples.",
    prerequisites: "- Ordre et opérations (3AC), calcul numérique dans $\\mathbb{R}$ (TC Lettres).",
    extensions: "- Inéquations et résolution graphique de domaines simples.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comparer $\\frac{5}{7}$ et $\\frac{3}{4}$",
          tissageEnseignant:
            "- Définir $a \\le b \\iff b - a \\ge 0$ et rappeler les règles sur $+$, $\\times k$ ($k>0$ vs $k<0$), carré et inverse\n- Enseigner la méthode d'encadrement d'une somme, d'une différence ($x + (-y)$) et d'un produit",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Comparaison dans $\\mathbb{R}$ et encadrements :")}`,
          evalEnseignant: "- Proposer des comparaisons et encadrements accessibles (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer $a = 3\\sqrt{2}$ et $b = 2\\sqrt{5}$, puis $\\frac{2}{3}$ et $\\frac{7}{10}$.`,
          `${red("Application 1 :")} Soient $x$ et $y$ deux réels tels que $2 \\le x \\le 5$ et $1 \\le y \\le 3$.\n` +
            "Encadrer : $x + y$ ; $-y$ ; $x - y$ ; $3x - 2y$ et $x \\times y$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ordre et opérations dans $\\mathbb{R}$ :")}`,
          `${green("1) Comparaison :")} Pour $a, b \\in \\mathbb{R}$, **$a \\le b \\iff b - a \\ge 0$**. Si $a, b \\ge 0$, alors $a \\le b \\iff a^2 \\le b^2$.\n` +
            `${green("2) Opérations sur les inégalités :")}\n` +
            "• Si $a \\le b$, alors $a + c \\le b + c$ pour tout $c \\in \\mathbb{R}$.\n" +
            "• Si $c > 0$, $a \\le b \\implies ac \\le bc$ ; si **$c < 0$**, **$a \\le b \\implies ac \\ge bc$** *(le sens s'inverse !)*.\n" +
            `${green("3) Encadrement :")} Pour encadrer $x - y$, on encadre d'abord $-y$ puis on additionne à $x$. Pour multiplier membre à membre, les bornes doivent être **positives**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Représenter les réels compris entre $-1$ inclus et $4$ exclu sur une droite graduée",
          tissageEnseignant:
            "- Définir les intervalles bornés et non bornés, leur représentation graphique et $I\\cap J$, $I\\cup J$\n- Introduire la valeur absolue $|x|$ et $|x - a| \\le r \\iff a - r \\le x \\le a + r$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Intervalles de $\\mathbb{R}$ et valeur absolue :")}`,
          evalEnseignant: "- Proposer des lectures graphiques d'intervalles ($\\cap, \\cup$) et équations simples avec $|x|$ (Application 2)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} 1) On pose $I = [-2; 5]$ et $J = ]1; 8[$. Représenter $I$ et $J$ sur une droite graduée et déterminer $I \\cap J$ et $I \\cup J$.\n` +
            ggbBlock({
              type: "numberline",
              title: "Intervalles I = [-2 ; 5] et J = ]1 ; 8[",
              min: -3,
              max: 9,
              step: 1,
              intervals: [
                { from: -2, to: 5, leftClosed: true, rightClosed: true, color: "#2563eb", label: "I" },
                { from: 1, to: 8, leftClosed: false, rightClosed: false, color: "#dc2626", label: "J" },
              ],
            }) +
            "2) Calculer $|-6|$, $|2 - \\sqrt{5}|$ et résoudre $|x - 3| = 2$ et $|x - 1| \\le 4$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Intervalles et valeur absolue :")}`,
          `${green("1) Intervalles :")} $[a; b] = \\{x \\in \\mathbb{R} \\mid a\\le x\\le b\\}$, $]a; b[ = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$, $[a; +\\infty[$, $]-\\infty; b]$.\n` +
            "• $I \\cap J$ contient les éléments communs à $I$ **et** $J$ ; $I \\cup J$ réunit les éléments dans $I$ **ou** dans $J$.\n" +
            `${green("2) Valeur absolue :")} $|x| = x$ si $x\\ge 0$, et $|x| = -x$ si $x\\le 0$.\n` +
            "• $|x - a| = r \\iff x = a + r$ ou $x = a - r$ ; $|x - a| \\le r \\iff a - r \\le x \\le a + r$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 2 : « L'ordre dans R »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 3 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « L'ordre dans R »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « L'ordre dans R »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Comparer $4\\sqrt{3}$ et $7$, puis $2x + 1$ et $2x - 3$.\n" +
            "• **Exercice 2 :** Déterminer $I \\cap J$ et $I \\cup J$ pour $I = ]-\\infty; 3]$ et $J = [-1; +\\infty[$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Sachant que $3{,}14 < \\pi < 3{,}15$, encadrer $2\\pi + 1$ et $10 - 2\\pi$.\n" +
            "• **Exercice 4 :** Écrire sous forme d'intervalle l'ensemble des réels $x$ vérifiant $|x + 2| \\le 3$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TCL-S1-03 : Équations, inéquations et systèmes (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre équations et inéquations du 1er degré et étudier le signe de $ax + b$.\n- Résoudre $ax^2 + bx + c = 0$ avec le discriminant $\\Delta$, factoriser et étudier le signe du trinôme.\n- Résoudre un système de 2 équations à 2 inconnues (substitution, combinaison, déterminant) et mettre un problème en équation.",
    programContents:
      "- Équations et inéquations du 1er degré ; signe de $ax+b$ et tableau de signes d'un produit $(ax+b)(cx+d)$.\n- Équations du 2nd degré ($\\Delta = b^2-4ac$), signe du trinôme et inéquations du 2nd degré.\n- Systèmes $2\\times 2$ (substitution, combinaison, déterminant) et problèmes concrets.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun Lettres, insister sur la méthode pratique de calcul de $\\Delta$, le tableau de signes du trinôme et les problèmes de mise en équation/système de la vie courante (achats, âges, tarifs).",
    prerequisites: "- Équations du 1er degré et systèmes $2\\times 2$ (3AC).",
    extensions: "- Chapitre Équations, inéquations et systèmes (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Résoudre $5x - 3 = 2x + 9$ et $2(x-1)(x+3) = 0$",
          tissageEnseignant:
            "- Réviser 1er degré et dresser le tableau de signes de $ax+b$ puis d'un produit/quotient simple\n- Introduire le discriminant $\\Delta = b^2 - 4ac$ pour résoudre $ax^2 + bx + c = 0$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. 1er degré et tableaux de signes :")}\n${red("II. Équations du 2nd degré ($\\Delta$) et signe du trinôme :")}`,
          evalEnseignant: "- Proposer des équations et tableaux de signes du 1er et 2nd degré (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Application 1 :")} 1) Dresser le tableau de signes de $(2x - 4)(-x + 3)$ et résoudre $(2x - 4)(-x + 3) \\ge 0$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ : $x^2 - 5x + 6 = 0$ ; $x^2 - 4x + 4 = 0$ ; $2x^2 + x + 3 = 0$.",
          `${red("Application 2 :")} Étudier le signe de $P(x) = -x^2 + 3x + 4$ et résoudre $-x^2 + 3x + 4 > 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Premier degré et tableau de signes :")}`,
          "• $ax + b$ ($a\\neq 0$) s'annule en $-\\frac{b}{a}$, prend le signe de $a$ pour $x > -\\frac{b}{a}$ et le signe contraire pour $x < -\\frac{b}{a}$.\n" +
            `${red("II. Équations et inéquations du 2nd degré :")} Pour $ax^2 + bx + c = 0$ ($a\\neq 0$), on calcule **$\\Delta = b^2 - 4ac$** :\n` +
            "• **$\\Delta < 0$ :** pas de solution ($S = \\emptyset$) ; le trinôme est toujours du **signe de $a$**.\n" +
            "• **$\\Delta = 0$ :** solution unique $x_0 = -\\frac{b}{2a}$ ; du signe de $a$ (nul en $x_0$).\n" +
            "• **$\\Delta > 0$ :** deux solutions $x_1 = \\frac{-b-\\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b+\\sqrt{\\Delta}}{2a}$ ; signe de $a$ à l'extérieur des racines et signe de $-a$ entre $x_1$ et $x_2$." +
            ggbBlock({
              type: "plot",
              caption: "Courbe de P(x) = -x² + 3x + 4 : Δ > 0, racines -1 et 4, positif entre -1 et 4",
              xMin: -2.5,
              xMax: 5.5,
              yMin: -3,
              yMax: 7.5,
              grid: true,
              functions: [{ expr: "-x^2 + 3*x + 4", label: "P(x)", color: "#2563eb" }],
              points: [
                { x: -1, y: 0, label: "-1", color: "#dc2626" },
                { x: 4, y: 0, label: "4", color: "#dc2626" },
                { x: 1.5, y: 6.25, label: "S(1,5 ; 6,25)", color: "#16a34a" },
              ],
            }),
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment résoudre $\\begin{cases} x + y = 12 \\\\ x - y = 4 \\end{cases}$ ?",
          tissageEnseignant:
            "- Enseigner les méthodes algébriques de résolution d'un système $2\\times 2$ (substitution, combinaison, déterminant)\n- Traiter des problèmes concrets par mise en équation ou système",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Systèmes linéaires $2\\times 2$ et mise en équation :")}`,
          evalEnseignant: "- Faire résoudre un système par deux méthodes et un problème concret (Application 3)",
        }),
        tissageEvaluation: [
          `${red("Application 3 :")} 1) Résoudre $\\begin{cases} 2x + 3y = 13 \\\\ 5x - y = 7 \\end{cases}$.\n` +
            "2) *Problème :* Pour acheter $3$ stylos et $2$ cahiers, Ali paie $34\\text{ DH}$. Pour $2$ stylos et $5$ cahiers, Sara paie $52\\text{ DH}$. Trouver le prix d'un stylo et d'un cahier.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Systèmes linéaires $2\\times 2$ :")}`,
          "Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, on calcule $D = ab' - a'b$.\n" +
            "• Si $D \\neq 0$, solution unique : $x = \\frac{cb' - c'b}{D}$ et $y = \\frac{ac' - a'c}{D}$. *(Ou par substitution / combinaison linéaire.)*",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 3 : « Équations, inéquations et systèmes »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Équations, inéquations et systèmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 3 : « Équations, inéquations et systèmes »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Équations, inéquations et systèmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $2x^2 - 7x + 3 = 0$ et $x^2 + 6x + 9 = 0$.\n" +
            "• **Exercice 2 :** Résoudre $\\begin{cases} 3x + 2y = 16 \\\\ x - 4y = -4 \\end{cases}$.",
          `${red("2. Exercices d'entraînement & Problème :")}\n` +
            "• **Exercice 3 :** Dresser le tableau de signes de $\\frac{x^2 - 9}{x + 1}$ et résoudre $\\frac{x^2 - 9}{x + 1} \\le 0$.\n" +
            "• **Exercice 4 :** Un cinéma vend $200$ billets (adulte $50\\text{ DH}$, enfant $30\\text{ DH}$) pour une recette de $8\\,400\\text{ DH}$. Trouver le nombre de billets de chaque type.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TCL-S2-01 : Statistiques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Organiser une série statistique en tableau (effectifs, fréquences, pourcentages, cumulés).\n- Construire et lire un diagramme (en bâtons, circulaire, histogramme).\n- Calculer et interpréter mode, moyenne arithmétique $\\bar{x}$ et médiane $Me$.",
    programContents:
      "- Population, caractère (qualitatif, quantitatif discret et continu en classes), effectifs, fréquences, effectifs/fréquences cumulés.\n- Représentations graphiques (bâtons, circulaire, histogramme).\n- Paramètres de position : mode, moyenne arithmétique et médiane.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun Lettres, privilégier les séries issues des sciences humaines, de la démographie et de la vie scolaire. La variance et l'écart-type relèvent du TC Sciences / 1BAC Éco.",
    prerequisites: "- Statistiques du Collège (3AC).",
    extensions: "- Statistiques et interprétation de données en sciences humaines.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre caractère qualitatif (mention au Bac) et quantitatif (âge) ?",
          tissageEnseignant:
            "- Rappeler le vocabulaire (population, caractère, effectif, fréquence, pourcentage, ECC, FCC)\n- Tracer les représentations graphiques adaptées (diagramme en bâtons, circulaire, histogramme)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Vocabulaire statistique, tableaux et graphiques :")}`,
          evalEnseignant: "- Faire compléter un tableau complet (ECC, fréquences, angles en degrés) (Application 1)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On relève le nombre d'absences par élève sur $25$ élèves : $0; 1; 2; 1; 0; 3; 2; 1; 0; 4; 2; 1; 1; 0; 2; 3; 1; 0; 2; 1; 3; 2; 1; 0; 2$.\n` +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Nombre d'absences par élève (N = 25)",
              caption: "Diagramme en bâtons : 0 (6), 1 (8), 2 (7), 3 (3), 4 (1)",
              labels: ["0", "1", "2", "3", "4"],
              values: [6, 8, 7, 3, 1],
              xLabel: "Absences",
              yLabel: "Effectif",
              color: "#7c3aed",
            }) +
            "Regrouper ces données en tableau avec valeurs $x_i$, effectifs $n_i$, ECC, fréquences $f_i$ et pourcentages.",
          `${red("Application 1 :")} Dans un sondage auprès de $120$ lecteurs ($45$ romans, $30$ histoire, $25$ poésie, $20$ essais), calculer l'angle de chaque secteur du diagramme circulaire.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Organisation et représentations statistiques :")}`,
          `${green("1) Tableaux et indicateurs :")}\n` +
            "• **Effectif total :** $N = \\sum n_i$ ; **Fréquence :** $f_i = \\frac{n_i}{N}$ ($\\sum f_i = 1$) ; **Pourcentage :** $f_i \\times 100\\%$.\n" +
            "• **Effectif cumulé croissant (ECC) :** somme des effectifs des valeurs $\\le x_i$.\n" +
            `${green("2) Graphiques :")} Diagramme en bâtons (caractère discret), circulaire (angle $= f_i \\times 360^\\circ$), histogramme (classes $[a_i; b_i[$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment trouve-t-on la médiane d'une liste ordonnée de 7 notes ?",
          tissageEnseignant:
            "- Calculer et interpréter les trois paramètres de position : mode / classe modale, moyenne $\\bar{x}$ et médiane $Me$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Paramètres de position (Mode, Moyenne, Médiane) :")}`,
          evalEnseignant: "- Faire calculer $\\bar{x}$, mode et $Me$ sur une série discrète et une série en classes (Application 2)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} 1) Calculer mode, moyenne et médiane de la série d'absences de la séance 1.\n` +
            "2) Calculer la moyenne d'âges de $50$ adhérents : $[15;20[$ ($12$), $[20;25[$ ($20$), $[25;30[$ ($10$), $[30;35[$ ($8$).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Paramètres de position :")}`,
          "• **Mode :** valeur (ou classe) associée au plus grand effectif.\n" +
            "• **Moyenne arithmétique :** $\\bar{x} = \\frac{\\sum n_i x_i}{N}$ *(en classes, on utilise les centres $c_i = \\frac{a_i + b_i}{2}$)*.\n" +
            "• **Médiane $Me$ :** valeur qui partage la population ordonnée en deux moitiés égales ($50\\%$ au-dessous, $50\\%$ au-dessus).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Statistiques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Statistiques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Statistiques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Compléter un tableau de $40$ notes $(8, 10, 12, 14, 17)$ avec effectifs $(4, 9, 13, 10, 4)$ et calculer $\\bar{x}$, mode et $Me$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** La moyenne de $20$ notes de français est $11{,}5$. On ajoute deux copies notées $14$ et $16$ : quelle devient la nouvelle moyenne ?\n" +
            "• **Exercice 3 :** Représenter en histogramme la répartition de $100$ familles selon la consommation d'eau et calculer la consommation moyenne.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TCL-S2-02 : Généralités sur les fonctions numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Généralités sur les fonctions numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer l'ensemble de définition $D_f$, calculer images et antécédents et étudier la parité.\n- Lire et dresser un tableau de variations, déterminer les extrema.\n- Tracer et exploiter la courbe des fonctions usuelles : $ax^2$, $ax^2+bx+c$, $\\frac{a}{x}$ et $\\frac{ax+b}{cx+d}$.",
    programContents:
      "- Notion de fonction, domaine de définition (polynômes, quotients simples), parité (symétrie $(Oy)$ et $O$).\n- Variations d'une fonction sur un intervalle et extrema.\n- Étude et représentation de $x \\mapsto ax^2$, $x \\mapsto ax^2+bx+c$ (parabole) et $x \\mapsto \\frac{a}{x}$, $x \\mapsto \\frac{ax+b}{cx+d}$ (hyperbole) ; résolution graphique d'équations.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun Lettres, éviter les fonctions irrationnelles compliquées et la dérivation (vue en 1BAC LSH). Privilégier la lecture graphique, la parité et le tracé des paraboles et hyperboles.",
    prerequisites: "- Fonctions affines (3AC), équations du 2nd degré (TC Lettres S1).",
    extensions: "- Limites et dérivation des fonctions polynômes et homographiques (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Pour quelle valeur de $x$ l'expression $\\frac{3}{x - 2}$ n'est-elle pas calculable ?",
          tissageEnseignant:
            "- Définir domaine de définition $D_f$, images/antécédents et parité (paire / impaire et symétries graphiques)\n- Introduire monotonie et tableau de variations par lecture graphique et taux de variation simple",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Domaine de définition, parité et variations :")}`,
          evalEnseignant: "- Proposer des recherches de $D_f$, tests de parité et lectures de tableaux de variations (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Application 1 :")} 1) Déterminer le domaine de définition de : $f(x) = 2x^2 - 5x + 1$ ; $g(x) = \\frac{3x + 1}{x - 4}$ ; $h(x) = \\frac{x}{x^2 - 9}$.\n` +
            "2) Étudier la parité de $u(x) = x^2 + 3$ et $v(x) = 2x^3 - x$.",
          `${red("Application 2 :")} Dresser le tableau de variations de $w(x) = \\frac{2}{x}$ sur $]0; +\\infty[$ et $]-\\infty; 0[$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Domaine, parité et sens de variation :")}`,
          `${green("1) Domaine $D_f$ :")} Polynôme : $D_f = \\mathbb{R}$ ; Fraction $\\frac{A(x)}{B(x)}$ : $D_f = \\{x \\in \\mathbb{R} \\mid B(x) \\neq 0\\}$.\n` +
            `${green("2) Parité (sur un domaine symétrique par rapport à $0$) :")}\n` +
            "• **Paire :** $f(-x) = f(x)$ *(courbe symétrique par rapport à $(Oy)$)*.\n" +
            "• **Impaire :** $f(-x) = -f(x)$ *(courbe symétrique par rapport à l'origine $O$)*.\n" +
            `${green("3) Monotonie :")} $f$ est croissante sur $I$ si $x_1 < x_2 \\implies f(x_1) \\le f(x_2)$ ; décroissante si $x_1 < x_2 \\implies f(x_1) \\ge f(x_2)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Compléter un tableau de valeurs de $f(x) = x^2 - 2x$ pour $x \\in \\{-1, 0, 1, 2, 3\\}$",
          tissageEnseignant:
            "- Étudier et tracer la parabole $ax^2 + bx + c$ (sommet $\\alpha = -\\frac{b}{2a}$ et axe de symétrie)\n- Étudier et tracer l'hyperbole $\\frac{a}{x}$ et la fonction homographique $\\frac{ax+b}{cx+d}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Fonctions usuelles : Parabole et Hyperbole :")}`,
          evalEnseignant: "- Faire dresser le tableau de variations, tracer la courbe et résoudre graphiquement $f(x) = g(x)$ (Application 3)",
        }),
        tissageEvaluation: [
          `${red("Application 3 :")} Soient $f(x) = x^2 - 4x + 3$ et $g(x) = \\frac{3}{x}$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Parabole f(x) = x^2 - 4x + 3 (sommet (2, -1)) et hyperbole g(x) = 3/x",
              xMin: -3,
              xMax: 6,
              yMin: -4,
              yMax: 7,
              grid: true,
              functions: [
                { expr: "x^2 - 4*x + 3", label: "Cf", color: "#2563eb" },
                { expr: "3/x", label: "Cg", color: "#dc2626" },
              ],
            }) +
            "1) Trouver le sommet et dresser le tableau de variations de $f$.\n" +
            "2) Tracer $\\mathcal{C}_f$ et $\\mathcal{C}_g$ puis lire les solutions de $f(x) = 0$ et $f(x) < 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Paraboles et Hyperboles :")}`,
          `${green("1) Parabole $f(x) = ax^2 + bx + c$ ($a\\neq 0$) :")} Sommet $S\\left(-\\frac{b}{2a}; f(-\\frac{b}{2a})\\right)$, axe $x = -\\frac{b}{2a}$. Si $a>0$, décroissante puis croissante ; si $a<0$, croissante puis décroissante.\n` +
            `${green("2) Hyperbole $g(x) = \\frac{a}{x}$ ($a\\neq 0$) :")} Impaire, asymptotes les deux axes $(Ox)$ et $(Oy)$ ; décroissante sur chaque branche si $a>0$, croissante si $a<0$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 5 : « Généralités sur les fonctions numériques »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Généralités sur les fonctions numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 5 : « Généralités sur les fonctions numériques »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Généralités sur les fonctions numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner le domaine et la parité de $f(x) = \\frac{x}{x^2 + 4}$ et $g(x) = -2x^2 + 5$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Étudier les variations et tracer $f(x) = -x^2 + 2x + 3$ sur $[-2; 4]$.\n" +
            "• **Exercice 3 :** Compléter un tableau de valeurs et tracer l'hyperbole $h(x) = \\frac{2x + 1}{x - 1}$ sur $\\mathbb{R}\\setminus\\{1\\}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TCL-S2-03 : La droite dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La droite dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Placer des points, calculer les coordonnées du vecteur $\\overrightarrow{AB}$ et du milieu de $[AB]$.\n- Vérifier la colinéarité et l'alignement de points.\n- Déterminer et tracer l'équation cartésienne $ax+by+c=0$ ou réduite $y=mx+p$ d'une droite et étudier parallélisme / intersection.",
    programContents:
      "- Repère du plan, coordonnées d'un point, d'un vecteur et du milieu.\n- Équation réduite $y = mx + p$ et équation cartésienne $ax + by + c = 0$ d'une droite.\n- Parallélisme ($m = m'$) et point d'intersection de deux droites sécantes (lien avec les systèmes $2\\times 2$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun Lettres, lier l'équation de droite à la résolution graphique des systèmes $2\\times 2$ et à la lecture de coefficient directeur $m$ et ordonnée à l'origine $p$. Ne pas exiger les représentations paramétriques ni le déterminant formel avancé.",
    prerequisites: "- Repère dans le plan et équation réduite (3AC), systèmes $2\\times 2$ (TC Lettres S1).",
    extensions: "- Culture analytique et représentations graphiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment calculer le coefficient directeur de la droite passant par $A(1;2)$ et $B(3;6)$ ?",
          tissageEnseignant:
            "- Réviser coordonnées de vecteur, milieu, alignement et déterminer l'équation réduite $y = mx + p$ à partir de deux points\n- Présenter l'équation cartésienne $ax + by + c = 0$ et le tracé rapide",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Repère, équation réduite et équation cartésienne :")}`,
          evalEnseignant: "- Faire trouver l'équation d'une droite et tracer plusieurs droites (Application 1)",
        }),
        tissageEvaluation: [
          `${red("Application 1 :")} Dans un repère $(O;\\vec{i};\\vec{j})$, soient $A(1; 3)$, $B(4; 9)$ et $C(-1; -1)$.\n` +
            "1) Calculer les coordonnées du milieu $I$ de $[AB]$ et celles de $\\overrightarrow{AB}$.\n" +
            "2) Déterminer l'équation réduite $y = mx + p$ de $(AB)$ puis vérifier si $C \\in (AB)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Coordonnées et équation d'une droite :")}`,
          `${green("1) Coordonnées :")} $\\overrightarrow{AB}(x_B - x_A; y_B - y_A)$ ; milieu $I\\left(\\frac{x_A+x_B}{2}; \\frac{y_A+y_B}{2}\\right)$.\n` +
            `${green("2) Équation réduite et cartésienne :")} Toute droite non parallèle à $(Oy)$ a pour équation **$y = mx + p$** avec **$m = \\frac{y_B - y_A}{x_B - x_A}$** ($p$ : ordonnée à l'origine).\n` +
            "Plus généralement, toute droite a une équation cartésienne de la forme **$ax + by + c = 0$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quand deux droites $y = mx + p$ et $y = m'x + p'$ sont-elles parallèles ?",
          tissageEnseignant:
            "- Établir le critère de parallélisme ($m = m'$) et la recherche du point d'intersection de deux droites sécantes par résolution d'un système $2\\times 2$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Positions relatives et intersection de deux droites :")}`,
          evalEnseignant: "- Faire déterminer une parallèle passant par un point et l'intersection de deux droites (Application 2)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} On donne $(D_1) : y = 2x - 1$ et $(D_2) : y = -x + 5$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Intersection de (D1) : y = 2x - 1 et (D2) : y = -x + 5 au point I(2 ; 3)",
              xMin: -2,
              xMax: 6,
              yMin: -3,
              yMax: 7,
              grid: true,
              functions: [
                { expr: "2*x - 1", label: "(D1)", color: "#2563eb" },
                { expr: "-x + 5", label: "(D2)", color: "#dc2626" },
              ],
            }) +
            "1) Montrer que $(D_1)$ et $(D_2)$ sont sécantes et calculer les coordonnées de leur point d'intersection $I$.\n" +
            "2) Trouver l'équation de la droite $(\\Delta)$ parallèle à $(D_1)$ passant par $E(3; 1)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Parallélisme et intersection :")}`,
          "Soient $(D): y = mx + p$ et $(D'): y = m'x + p'$.\n" +
            "• $(D) \\parallel (D') \\iff$ **$m = m'$** *(confondues si de plus $p = p'$)*.\n" +
            "• Si **$m \\neq m'$**, $(D)$ et $(D')$ sont **sécantes** en un unique point $I(x_I; y_I)$ solution du système $\\begin{cases} y = mx + p \\\\ y = m'x + p' \\end{cases}$.",
        ].join("<br><br>"),
        notes:
          "Vérifier systématiquement si les droites sont strictement parallèles ($m = m'$ et $p \\neq p'$) ou confondues ($m = m'$ et $p = p'$).",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 6 : « La droite dans le plan »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 3 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « La droite dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « La droite dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Tracer dans un même repère $(D_1): y = -2x + 4$, $(D_2): y = 3$ et $(D_3): x + y - 2 = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Trouver l'équation de la droite passant par $A(-2; 5)$ et parallèle à $y = 3x - 7$.\n" +
            "• **Exercice 3 :** Trouver les coordonnées d'intersection de $2x - y = 1$ et $x + 2y = 8$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
