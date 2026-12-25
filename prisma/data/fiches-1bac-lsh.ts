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
const STREAM = "LETTRES_HUMAINES";
const TEXTBOOK = "Manuel officiel 1BAC Lettres";

export const FICHES_1BAC_LSH: FicheSeedRecord[] = [
  // =========================================================================
  // 1LSH-S1-01 : Notions de logique (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître une proposition et déterminer sa valeur de vérité.\n- Utiliser la négation, la conjonction (« et »), la disjonction (« ou »), l'implication (« $\\implies$ »), l'équivalence (« $\\iff$ ») et les quantificateurs simples ($\\forall, \\exists$).",
    programContents:
      "- Propositions et fonctions propositionnelles.\n- Quantificateurs simples ($\\forall, \\exists$) et négation.\n- Connecteurs logiques de base : négation, conjonction ($\\land$), disjonction ($\\lor$), implication ($\\implies$) et équivalence ($\\iff$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Lettres et Sciences Humaines, rester strictement accessible : privilégier la compréhension linguistique et mathématique des connecteurs et de la négation sur des phrases simples et des calculs élémentaires, sans tables de vérité théoriques ni raisonnements abstraits complexes (pas d'absurde ni de récurrence difficile).",
    prerequisites: "- Calcul numérique et comparaisons (TC Lettres).",
    extensions: "- Équations/systèmes et raisonnement rigoureux dans les autres chapitres de 1BAC et 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle phrase a une valeur de vérité claire : « Rabat est au Maroc » ou « $x + 2 = 5$ » ?",
          tissageEnseignant:
            "- Distinguer proposition et fonction propositionnelle\n- Introduire les quantificateurs « pour tout » ($\\forall$) et « il existe » ($\\exists$) et leur négation",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions et quantificateurs simples :")}\n${green("- Définitions ($\\forall, \\exists$) :")}\n${green("- Négation d'une proposition :")}`,
          evalEnseignant:
            "- Faire déterminer la valeur de vérité et la négation de phrases simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter par « Vraie » ou « Fausse » :\n` +
            "$P_1$ : « Tout nombre réel au carré est positif ou nul » ;\n" +
            "$P_2$ : « Il existe un entier naturel $n$ tel que $n + 5 = 3$ » ;\n" +
            "$P_3$ : « $15$ est un nombre premier ».",
          `${red("Application 1 :")} Écrire avec $\\forall$ ou $\\exists$, puis donner la négation :\n` +
            "1) « Pour tout réel $x$, $x^2 + 1 > 0$ » ; 2) « Il existe un réel $x$ tel que $2x - 6 = 0$ ».",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions et quantificateurs :")}`,
          "• Une **proposition** est une phrase mathématique qui est soit **vraie**, soit **fausse**.\n" +
            "• **Quantificateur universel ($\\forall$) :** « pour tout $x \\in E$, $P(x)$ » (il suffit d'un **contre-exemple** pour qu'elle soit fausse).\n" +
            "• **Quantificateur existentiel ($\\exists$) :** « il existe au moins un $x \\in E$ tel que $P(x)$ ».\n" +
            "• **Négation :** la négation de $\\forall x \\in E, P(x)$ est $\\exists x \\in E, \\overline{P(x)}$ (et inversement).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la différence entre « $x > 2$ et $x < 5$ » et « $x = 1$ ou $x = 3$ » ?",
          tissageEnseignant:
            "- Définir négation, « et » ($\\land$), « ou » ($\\lor$), implication ($\\implies$) et équivalence ($\\iff$)\n- Savoir utiliser la négation de « $P$ et $Q$ », « $P$ ou $Q$ » et vérifier une implication",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Les connecteurs logiques de base :")}\n${green("- Conjonction, disjonction et négation :")}\n${green("- Implication et équivalence :")}`,
          evalEnseignant:
            "- Faire résoudre de courtes équations par équivalences et vérifier la valeur de vérité d'implications",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dire si chacune des phrases est vraie ou fausse :\n` +
            "1) « $3 \\le 5$ et $4$ est impair » ; 2) « $3 \\le 5$ ou $4$ est impair » ; 3) « $x = 3 \\implies x^2 = 9$ » (et la réciproque est-elle vraie ?).",
          `${red("Application 2 :")} Donner la négation de : « $x \\ge 1$ et $x < 4$ », puis compléter par $\\implies$, $\\Longleftarrow$ ou $\\iff$ :\n` +
            "• $(x - 2)(x + 1) = 0 \\;\\dots\\; x = 2 \\text{ ou } x = -1$ ; $\\quad$ • $x = 5 \\;\\dots\\; x^2 = 25$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Les connecteurs logiques :")}`,
          "• **$P \\land Q$ (« $P$ et $Q$ ») :** vraie ssi **les deux** sont vraies. Négation : $\\overline{P} \\lor \\overline{Q}$.\n" +
            "• **$P \\lor Q$ (« $P$ ou $Q$ ») :** vraie ssi **au moins une** est vraie. Négation : $\\overline{P} \\land \\overline{Q}$.\n" +
            "• **$P \\implies Q$ (« si $P$, alors $Q$ ») :** si $P$ est vraie, alors $Q$ est obligatoirement vraie.\n" +
            "• **$P \\iff Q$ (« $P$ si et seulement si $Q$ ») :** les deux implications $P \\implies Q$ et $Q \\implies P$ sont vraies.",
          `${green("Exemple résolu :")} $x = 5 \\implies x^2 = 25$ est vraie, mais la réciproque $x^2 = 25 \\implies x = 5$ est **fausse** (car $x = -5$ convient aussi).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 1 : « Notions de logique »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 3 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Notions de logique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Notions de logique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner la négation et la valeur de vérité de : « $\\forall x \\in \\mathbb{R},\\; x^2 + 3 \\ge 3$ » et « $\\exists x \\in \\mathbb{N},\\; 2x = 7$ ».",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Compléter par $\\implies$ ou $\\iff$ : 1) $x + 3 = 7 \\;\\dots\\; x = 4$ ; 2) $x > 4 \\;\\dots\\; x > 1$ ; 3) $AB = AC \\;\\dots\\; ABC$ isocèle en $A$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S1-02 : Calcul numérique et pourcentages (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul numérique et pourcentages",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre des problèmes de proportionnalité directe et inverse et des problèmes d'échelles.\n- Calculer des pourcentages, taux d'évolution et pourcentages successifs à l'aide des coefficients multiplicateurs.",
    programContents:
      "- Proportionnalité directe et proportionnalité inverse ; règle de trois et partage proportionnel.\n- Échelles des cartes et plans.\n- Pourcentages : fraction d'une quantité, augmentation/diminution de $t\\%$ (coefficient multiplicateur $1 \\pm \\frac{t}{100}$), évolutions successives et évolution réciproque.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, ancrer ce chapitre dans des situations de la vie quotidienne, de l'histoire-géographie (échelles, démographie) et de la gestion (remises, TVA, évolutions).",
    prerequisites: "- Calcul numérique dans $\\mathbb{R}$ (TC Lettres).",
    extensions: "- Suites numériques (intérêts/évolutions répétées) et statistiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Si $4$ livres coûtent $180\\text{ DH}$, combien coûtent $7$ livres ?",
          tissageEnseignant:
            "- Distinguer proportionnalité directe ($y = kx$), inverse ($xy = k$) et partage proportionnel\n- Résoudre des problèmes d'échelles cartographiques ($E = \\frac{\\text{carte}}{\\text{réel}}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Proportionnalité directe, inverse et partages :")}\n${red("II. Échelles des cartes et des plans :")}`,
          evalEnseignant:
            "- Faire résoudre un partage proportionnel et un calcul d'échelle / distance réelle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) $3$ ouvriers peignent un mur en $12\\text{ h}$. Combien d'heures faut-il à $6$ ouvriers (au même rythme) ?\n` +
            "2) Sur une carte au $\\frac{1}{250\\,000}$, deux villes sont distantes de $18\\text{ cm}$. Quelle est la distance réelle en km ?",
          `${red("Application 1 :")} Partager une prime de $6300\\text{ DH}$ entre trois employés proportionnellement à leur ancienneté : $2$ ans, $5$ ans et $7$ ans.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Proportionnalité et partage proportionnel :")}`,
          "• **Proportionnalité directe :** $\\frac{y}{x} = k$ (produit en croix).\n" +
            "• **Proportionnalité inverse :** $x \\times y = k$ (plus d'ouvriers $\\implies$ moins de temps).\n" +
            "• **Partage proportionnel :** Partager $S$ proportionnellement à $a, b, c$ revient à poser $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{S}{a+b+c}$.",
          `${red("II. Échelles :")}`,
          "• **$E = \\frac{\\text{Longueur sur le plan}}{\\text{Longueur réelle}}$** *(dans la même unité !)*.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Un prix de $200\\text{ DH}$ baisse de $10\\%$, puis augmente de $10\\%$ : revient-il à $200\\text{ DH}$ ?",
          tissageEnseignant:
            "- Introduire le coefficient multiplicateur $C = 1 \\pm \\frac{t}{100}$ et le taux d'évolution $\\frac{V_1-V_0}{V_0}\\times 100\\%$\n- Calculer évolutions successives ($C = C_1 \\times C_2$) et évolution réciproque",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Pourcentages et évolutions :")}\n${green("- Coefficient multiplicateur et taux d'évolution :")}\n${green("- Évolutions successives et évolution réciproque :")}`,
          evalEnseignant:
            "- Faire résoudre des problèmes de soldes, TVA et taux d'évolution démographique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un ordinateur coûte $5000\\text{ DH}$ HT. On applique une TVA de $20\\%$, puis une remise de $15\\%$ sur le prix TTC.` +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Évolution d'un prix HT -> TTC -> Soldé (DH)",
              caption: "TVA $+20\\%$ puis remise $-15\\%$ : $1{,}20 \\times 0{,}85 = 1{,}02$ (soit $+2\\%$ global et non $+5\\%$ !)",
              labels: ["Prix HT", "Prix TTC (+20%)", "Prix final (-15%)"],
              values: [5000, 6000, 5100],
              xLabel: "Étape",
              yLabel: "Prix (DH)",
              color: "#059669",
            }) +
            "1) Calculer le prix final à l'aide des coefficients multiplicateurs $1{,}20$ et $0{,}85$.\n" +
            "2) Quel est le pourcentage global d'évolution ?",
          `${red("Application 2 :")} Un loyer augmente de $25\\%$. De quel pourcentage doit-il baisser ensuite pour retrouver son niveau initial ?`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Pourcentages et évolutions :")}`,
          "• **Prendre $t\\%$ d'une quantité $Q$ :** $\\frac{t}{100} \\times Q$.\n" +
            "• **Augmenter de $t\\%$ :** multiplier par $C = 1 + \\frac{t}{100}$. **Diminuer de $t\\%$ :** multiplier par $C = 1 - \\frac{t}{100}$.\n" +
            "• **Taux d'évolution entre $V_0$ et $V_1$ :** $t = \\frac{V_1 - V_0}{V_0}$ (en $\%$ : $\\times 100$).\n" +
            "• **Évolutions successives :** $C_{\\text{global}} = C_1 \\times C_2$ (on **multiplie** les coefficients, on n'additionne jamais les pourcentages !).\n" +
            "• **Évolution réciproque :** $C_{\\text{réciproque}} = \\frac{1}{C}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 2 : « Calcul numérique et pourcentages »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 3 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Calcul numérique et pourcentages »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Calcul numérique et pourcentages »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Un village passe de $4000$ à $4600$ habitants. Calculer le taux d'augmentation en $\\%$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Un article subit deux hausses successives de $10\\%$ et $20\\%$, et coûte finalement $396\\text{ DH}$. Quel était son prix initial ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S1-03 : Équations, inéquations et systèmes (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre des équations et inéquations du 1er et du 2nd degré dans $\\mathbb{R}$ (discriminant $\\Delta$, signe du trinôme).\n- Résoudre un système de 2 équations du 1er degré à 2 inconnues et résoudre un problème concret par mise en équation ou en système.",
    programContents:
      "- Équations et inéquations du 1er degré à une inconnue ; tableau de signes de $ax + b$.\n- Équations du 2nd degré $ax^2 + bx + c = 0$ (discriminant $\\Delta$), factorisation et signe du trinôme.\n- Systèmes de 2 équations à 2 inconnues (substitution, combinaison linéaire, déterminant) et mise en équation de problèmes.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, consolider les techniques du 1er et 2nd degré et des systèmes $2\\times 2$ en les appliquant à des problèmes concrets (tarifs, âges, billetterie, géométrie simple). Pas de systèmes $3\\times 3$ ni de paramètres complexes.",
    prerequisites: "- Équations et systèmes du 1er degré (TC Lettres).",
    extensions: "- Étude du signe de $f'(x)$ en S2 et mathématiques du BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Dresser le tableau de signes de $2x - 6$",
          tissageEnseignant:
            "- Rappeler 1er degré et tableau de signes d'un produit/quotient\n- Résoudre $ax^2+bx+c=0$ par le discriminant $\\Delta$, factoriser et dresser le tableau de signes du trinôme pour résoudre des inéquations",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations et inéquations du 1er et 2nd degré :")}\n${green("- Discriminant $\\Delta$ et factorisation :")}\n${green("- Tableau de signes du trinôme et inéquations :")}`,
          evalEnseignant:
            "- Faire résoudre des équations et inéquations du 2nd degré (y compris tableau de signes)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Pour $P(x) = x^2 - 5x + 6$, calculer $\\Delta = b^2 - 4ac$, trouver $x_1, x_2$ et vérifier que $P(x) = (x - 2)(x - 3)$.` +
            ggbBlock({
              type: "plot",
              title: "Signe du trinôme P(x) = x^2 - 5x + 6",
              caption: "Négatif entre les racines $2$ et $3$, positif à l'extérieur",
              xMin: 0,
              xMax: 5,
              yMin: -1.5,
              yMax: 4,
              grid: true,
              functions: [{ expr: "x^2 - 5*x + 6", label: "P(x)", color: "#2563eb", domain: [0, 5] }],
              points: [
                { x: 2, y: 0, label: "x1=2", color: "#dc2626" },
                { x: 3, y: 0, label: "x2=3", color: "#dc2626" },
              ],
            }) +
            "2) En déduire le tableau de signes de $P(x)$ et résoudre $x^2 - 5x + 6 \\le 0$.",
          `${red("Application 1 :")} Résoudre : $a)\\; 2x^2 - 3x - 2 = 0$ ; $b)\\; x^2 - 6x + 9 = 0$ ; $c)\\; -x^2 + 4x - 5 > 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Second degré : $\\Delta$, factorisation et signe :")}`,
          "Pour $ax^2 + bx + c = 0$ ($a \\neq 0$), $\\Delta = b^2 - 4ac$ :\n" +
            "• **$\\Delta > 0$ :** 2 solutions $x_1 = \\frac{-b-\\sqrt{\\Delta}}{2a}$, $x_2 = \\frac{-b+\\sqrt{\\Delta}}{2a}$ ; $ax^2+bx+c = a(x-x_1)(x-x_2)$ ; signe de **$a$** à l'extérieur des racines et **$-a$** entre.\n" +
            "• **$\\Delta = 0$ :** 1 solution double $x_0 = -\\frac{b}{2a}$ ; toujours du signe de $a$ (nul en $x_0$).\n" +
            "• **$\\Delta < 0$ :** aucune solution réelle ($S = \\emptyset$) ; toujours du **signe de $a$** sur $\\mathbb{R}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Trouver $(x, y)$ tel que $x + y = 10$ et $x - y = 2$",
          tissageEnseignant:
            "- Résoudre un système $2\\times 2$ par substitution, combinaison linéaire et déterminant $D = ab' - a'b$\n- Traduire des problèmes concrets (billetterie, âges, géométrie) en systèmes $2\\times 2$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Systèmes de 2 équations à 2 inconnues et problèmes :")}\n${green("- Méthodes de résolution (déterminant, combinaison) :")}\n${green("- Mise en système d'un problème concret :")}`,
          evalEnseignant:
            "- Faire résoudre des systèmes $2\\times 2$ et un problème de billetterie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un théâtre vend $120$ billets : des billets adultes à $50\\text{ DH}$ et des billets enfants à $30\\text{ DH}$, pour une recette totale de $4800\\text{ DH}$.\n` +
            "Mettre en système et déterminer le nombre d'adultes et d'enfants.",
          `${red("Application 2 :")} Résoudre par la méthode du déterminant : $\\begin{cases} 3x + 2y = 12 \\\\ 5x - y = 7 \\end{cases}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Systèmes $2\\times 2$ :")}`,
          "Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, on calcule $D = ab' - a'b$, $D_x = cb' - c'b$ et $D_y = ac' - a'c$ :\n" +
            "• Si $D \\neq 0$, solution unique : **$x = \\frac{D_x}{D}$** et **$y = \\frac{D_y}{D}$**.\n" +
            "• On peut aussi utiliser la **substitution** ou la **combinaison linéaire**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 3 : « Équations, inéquations et systèmes »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Équations, inéquations et systèmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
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
            "• **Exercice 1 :** Résoudre $3x^2 + 5x - 2 \\ge 0$ et $\\begin{cases} 2x + 3y = 13 \\\\ x - 2y = -4 \\end{cases}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Un rectangle a un périmètre de $30\\text{ cm}$ et une aire de $54\\text{ cm}^2$. Trouver ses dimensions $L$ et $\\ell$ (montrer que $L(15 - L) = 54$).",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S1-04 : Les suites numériques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les premiers termes d'une suite.\n- Reconnaître et caractériser une suite arithmétique ($u_{n+1} - u_n = r$) ou géométrique ($v_{n+1} = q v_n$).\n- Calculer le terme général et la somme de $n$ termes consécutifs.",
    programContents:
      "- Notion de suite numérique, calcul des premiers termes ($u_0, u_1, u_2$).\n- Suites arithmétiques : définition, raison $r$, terme général $u_n = u_0 + nr$ (ou $u_p + (n-p)r$) et somme.\n- Suites géométriques : définition, raison $q$, terme général $v_n = v_0\\, q^n$ et somme ; applications concrètes (démographie, intérêts).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, pas de raisonnement par récurrence formel ni de limites de suites (vues en 2BAC LSH). Se concentrer sur le calcul des termes, l'identification de la nature d'une suite, le terme général et la somme.",
    prerequisites: "- Calcul numérique et pourcentages (1BAC LSH).",
    extensions: "- Limites de suites en 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Compléter la liste logique : $3 ; 7 ; 11 ; 15 ; \\dots$ puis $2 ; 6 ; 18 ; 54 ; \\dots$",
          tissageEnseignant:
            "- Introduire la notation $u_n$ et le calcul des premiers termes\n- Étudier les suites arithmétiques : définition ($u_{n+1}-u_n=r$), terme général et somme",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Notion de suite et suites arithmétiques :")}\n${green("- Calcul des termes et raison $r$ :")}\n${green("- Terme général et somme :")}`,
          evalEnseignant:
            "- Faire vérifier qu'une suite est arithmétique, calculer $u_{20}$ et une somme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un abonnement coûte $120\\text{ DH}$ le 1er mois puis augmente de $15\\text{ DH}$ chaque mois ($u_1 = 120$, $u_{n+1} = u_n + 15$).\n` +
            "Calculer $u_2, u_3$, exprimer $u_n$ en fonction de $n$ et calculer le total payé sur $12$ mois.",
          `${red("Application 1 :")} $(u_n)$ est définie par $u_n = 4n - 7$. Calculer $u_0, u_1, u_2$, montrer qu'elle est arithmétique de raison $4$, et calculer $S = u_0 + u_1 + \\dots + u_{15}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Suites arithmétiques :")}`,
          "• $(u_n)$ est **arithmétique** de raison $r$ ssi $\\forall n,\\; u_{n+1} - u_n = r$.\n" +
            "• **Terme général :** $u_n = u_0 + nr$, ou plus généralement **$u_n = u_p + (n - p)r$**.\n" +
            "• **Somme :** $S = u_p + u_{p+1} + \\dots + u_n = (n - p + 1) \\times \\frac{u_p + u_n}{2}$ *(nombre de termes $\\times$ moyenne des extrêmes)*.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Une ville de $50\\,000$ hab. croît de $4\\%$ par an : par quel nombre multiplie-t-on chaque année ?",
          tissageEnseignant:
            "- Définir les suites géométriques ($v_{n+1} = q\\,v_n$)\n- Appliquer terme général et somme géométrique à la démographie et aux intérêts",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Suites géométriques et applications :")}\n${green("- Définition et terme général ($v_n = v_0 q^n$) :")}\n${green("- Somme géométrique et évolution en pourcentage :")}`,
          evalEnseignant:
            "- Faire déterminer la raison $q$, le terme général et appliquer à un problème de population",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $v_n = 3 \\times 2^n$ ($n \\in \\mathbb{N}$). Calculer $v_0, v_1, v_2$, vérifier que $\\frac{v_{n+1}}{v_n} = 2$ et calculer $1 + 2 + 4 + \\dots + 2^9$.`,
          `${red("Application 2 :")} Une entreprise produit $1000$ unités en 2020 et augmente sa production de $5\\%$ par an ($P_0 = 1000, P_{n+1} = 1{,}05\\,P_n$). Calculer $P_4$ et la production cumulée sur 5 ans ($P_0 + \\dots + P_4$).`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites géométriques :")}`,
          "• $(v_n)$ est **géométrique** de raison $q$ ssi $\\forall n,\\; v_{n+1} = q\\,v_n$.\n" +
            "• **Terme général :** $v_n = v_0\\,q^n$, ou **$v_n = v_p\\,q^{n-p}$**.\n" +
            "• **Somme ($q \\neq 1$) :** $S = v_p + \\dots + v_n = v_p\\,\\frac{1 - q^{n - p + 1}}{1 - q}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Les suites numériques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $(u_n)$ est arithmétique avec $u_2 = 9$ et $u_6 = 25$. Trouver $r$, $u_0$ et $u_{20}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $(v_n)$ géométrique de premier terme $v_0 = 5$ et de raison $q = 3$. Calculer $v_4$ et $S = v_0 + v_1 + \\dots + v_5$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S2-05 : Dénombrement (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser un arbre de choix pour dénombrer des situations simples.\n- Calculer $n!$, $A_n^p$ et $C_n^p$ et les appliquer aux tirages successifs (avec/sans remise) et aux tirages simultanés.",
    programContents:
      "- Arbres de choix et principe multiplicatif.\n- Factorielle $n!$, arrangements $A_n^p$ et combinaisons $C_n^p$.\n- Modélisation concrète des trois types de tirages (successif avec remise, successif sans remise, simultané).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, privilégier les exemples concrets (codes, tirages de boules ou de cartes, constitution d'une délégation) et guider les élèves dans l'identification du modèle adapté ($n^p$, $A_n^p$ ou $C_n^p$).",
    prerequisites: "- Calcul numérique (1BAC LSH).",
    extensions: "- Calcul des probabilités en 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Combien de menus (entrée + plat) avec $3$ entrées et $4$ plats ?",
          tissageEnseignant:
            "- Utiliser l'arbre de choix et le principe multiplicatif\n- Définir $n^p$, $n!$ et $A_n^p$ sur des exemples concrets",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Arbre de choix, principe multiplicatif et arrangements :")}\n${green("- Arbre et factorielle $n!$ :")}\n${green("- $p$-listes ($n^p$) et arrangements ($A_n^p$) :")}`,
          evalEnseignant:
            "- Faire dénombrer des codes, mots sans répétition et podiums",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On veut former un code de $3$ chiffres choisis parmi $\\{1; 2; 3; 4; 5\\}$.\n` +
            "Combien de codes peut-on former : 1) Si les répétitions sont autorisées ? 2) Si les $3$ chiffres doivent être distincts ?",
          `${red("Application 1 :")} Calculer $5!$, $A_6^3$ et le nombre de podiums (1er, 2e, 3e) possibles dans une course de $8$ athlètes.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Principe multiplicatif et arrangements :")}`,
          "• **Principe multiplicatif :** Si une expérience a $k$ étapes avec $n_1, n_2, \\dots, n_k$ choix, le nombre total est $n_1 \\times n_2 \\times \\dots \\times n_k$.\n" +
            "• **Avec ordre et répétition ($p$-liste) :** $n^p$ (tirage successif **avec remise**).\n" +
            "• **Avec ordre, sans répétition (arrangement) :** $A_n^p = n(n-1)\\cdots(n-p+1) = \\frac{n!}{(n-p)!}$ (tirage successif **sans remise**).\n" +
            "• **Permutation :** $n! = n \\times (n-1) \\times \\dots \\times 1$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Choisir $2$ délégués parmi $5$ élèves : l'ordre compte-t-il ?",
          tissageEnseignant:
            "- Introduire les combinaisons $C_n^p$ (tirage simultané, sans ordre)\n- Dresser le tableau comparatif des 3 modèles de tirages ($n^p, A_n^p, C_n^p$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Combinaisons $C_n^p$ et les 3 types de tirages :")}\n${green("- Formule de $C_n^p$ :")}\n${green("- Tableau de synthèse des tirages :")}`,
          evalEnseignant:
            "- Faire résoudre des tirages simultanés dans une urne (unicolores, bicolores, « au moins un »)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules rouges et $3$ boules vertes. On tire **simultanément** $2$ boules.` +
            ggbBlock({
              type: "tree",
              title: "Arbre de choix — Tirage de 2 boules (4R, 3V)",
              caption: "En tirage successif sans remise, on tient compte de l'ordre ($RV \\neq VR$)",
              root: {
                label: "Urne",
                children: [
                  { label: "R", prob: "4", color: "#dc2626", children: [{ label: "RR", prob: "3", color: "#dc2626" }, { label: "RV", prob: "3", color: "#059669" }] },
                  { label: "V", prob: "3", color: "#059669", children: [{ label: "VR", prob: "4", color: "#059669" }, { label: "VV", prob: "2", color: "#2563eb" }] },
                ],
              },
            }) +
            "1) Quel est le nombre total de tirages ? 2) Combien donnent $2$ boules de même couleur ? $2$ couleurs différentes ?",
          `${red("Application 2 :")} Calculer $C_7^3$ et $C_8^2$. Combien d'équipes de $3$ élèves peut-on former dans un club de $9$ élèves ?`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Combinaisons et modèles de tirages :")}`,
          "• **Combinaison (sans ordre, sans répétition) :** $C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$ *(tirage **simultané**)*.\n" +
            '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Tirage</th><th>Ordre ?</th><th>Remise ?</th><th>Formule</th></tr>' +
            "<tr><td>Successif avec remise</td><td>Oui</td><td>Oui</td><td>$n^p$</td></tr>" +
            "<tr><td>Successif sans remise</td><td>Oui</td><td>Non</td><td>$A_n^p$</td></tr>" +
            "<tr><td>Simultané</td><td>Non</td><td>Non</td><td>$C_n^p$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 5 : « Dénombrement »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 3 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Dénombrement »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Dénombrement »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Une urne contient $5$ boules blanches et $4$ noires. On tire $3$ boules. Calculer le nombre de tirages contenant $2$ blanches et $1$ noire : a) simultanément ; b) successivement sans remise ; c) successivement avec remise.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S2-06 : Limites des fonctions (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites des fonctions",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites en $\\pm\\infty$ et en un réel $x_0$ des fonctions polynômes (degré $\\le 3$) et des fonctions homographiques $\\frac{ax+b}{cx+d}$.\n- Déterminer les asymptotes horizontales et verticales d'une courbe.",
    programContents:
      "- Limites en $\\pm\\infty$ et en $x_0$ des fonctions polynômes de degré $\\le 3$.\n- Limites en $\\pm\\infty$ et à droite/gauche du pôle $-\\frac{d}{c}$ des fonctions homographiques $x \\mapsto \\frac{ax+b}{cx+d}$.\n- Interprétation géométrique : asymptotes horizontale ($y = \\frac{a}{c}$) et verticale ($x = -\\frac{d}{c}$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, se limiter strictement aux fonctions polynômes de degré $\\le 3$ et aux fonctions homographiques (aucune fonction irrationnelle ni trigonométrique ni quotient de degré $\\ge 2$).",
    prerequisites: "- Généralités sur les fonctions (TC Lettres).",
    extensions: "- Dérivabilité et étude de fonctions (1BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Que vaut $\\frac{1}{1000}$, $\\frac{1}{0{,}001}$ ?",
          tissageEnseignant:
            "- Expliquer la limite d'un polynôme en $x_0$ (remplacement) et en $\\pm\\infty$ (terme de plus haut degré)\n- Étudier les limites des fonctions homographiques $\\frac{ax+b}{cx+d}$ en $\\pm\\infty$ et au voisinage de $-\\frac{d}{c}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites des fonctions polynômes (degré $\\le 3$) :")}\n${red("II. Limites des fonctions homographiques et asymptotes :")}`,
          evalEnseignant:
            "- Faire calculer les limites aux bornes du domaine de polynômes et de fonctions homographiques",
        }),
        tissageEvaluation: [`${red("Activité :")} Soit $f(x) = \\frac{2x + 1}{x - 3}$ définie sur $\\mathbb{R}\\setminus\\{3\\}$.` +
            ggbBlock({
              type: "plot",
              title: "Hyperbole f(x) = (2x + 1)/(x - 3) et asymptotes",
              caption: "Asymptote verticale $x = 3$ et asymptote horizontale $y = 2$",
              xMin: -4,
              xMax: 10,
              yMin: -6,
              yMax: 10,
              grid: true,
              functions: [
                { expr: "(2*x + 1)/(x - 3)", label: "f(x)", color: "#2563eb", domain: [-4, 2.2] },
                { expr: "(2*x + 1)/(x - 3)", label: "", color: "#2563eb", domain: [3.8, 10] },
              ],
              asymptotes: [
                { axis: "x", value: 3, label: "x = 3", color: "#dc2626" },
                { axis: "y", value: 2, label: "y = 2", color: "#059669" },
              ],
            }) +
            "1) Calculer $f(x)$ pour $x = 3{,}01$ et $x = 2{,}99$, puis pour $x = 1000$ et $x = -1000$.\n" +
            "2) En déduire $\\lim_{x\\to 3^+} f(x)$, $\\lim_{x\\to 3^-} f(x)$ et $\\lim_{x\\to \\pm\\infty} f(x)$."].join("<br><br>"),
        cours: [`${red("I. Limites des polynômes ($\\deg \\le 3$) :")}`,
          "• En $x_0 \\in \\mathbb{R}$ : $\\lim_{x\\to x_0} P(x) = P(x_0)$.\n" +
            "• En $+\\infty$ et $-\\infty$ : la limite d'un polynôme est égale à celle de son **terme de plus haut degré** *(ex : $\\lim_{x\\to -\\infty}(-2x^3+5x) = \\lim_{x\\to -\\infty}(-2x^3) = +\\infty$)*. "].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer les limites aux bornes de : $P(x) = -2x^3 + 5x^2 - 1$ ; $g(x) = \\frac{4x - 5}{2x + 6}$. Préciser les asymptotes de $\\mathcal{C}_g$.`].join("<br><br>"),
        cours: [`${red("II. Fonctions homographiques $f(x) = \\frac{ax+b}{cx+d}$ ($c \\neq 0$) :")}`,
          "• **Asymptote horizontale :** $\\lim_{x\\to +\\infty} f(x) = \\lim_{x\\to -\\infty} f(x) = \\frac{a}{c}$ (droite $y = \\frac{a}{c}$).\n" +
            "• **Asymptote verticale ($x_0 = -\\frac{d}{c}$) :** $\\lim_{x\\to x_0^+} f(x) = \\pm\\infty$ et $\\lim_{x\\to x_0^-} f(x) = \\mp\\infty$ selon le signe du numérateur en $x_0$ et le signe de $cx+d$ à droite/gauche de $x_0$ *(droite $x = -\\frac{d}{c}$)*."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 6 : « Limites des fonctions »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 3 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Limites des fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Limites des fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer les limites en $+\\infty$ et $-\\infty$ de $f(x) = x^3 - 4x + 7$, $g(x) = -x^2 + 3x + 2$ et $h(x) = \\frac{3x - 2}{x + 1}$.\n" +
            "• **Exercice 2 :** Déterminer les asymptotes de $u(x) = \\frac{5 - 2x}{x - 2}$ après calcul des $4$ limites aux bornes.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S2-07 : Dérivabilité et étude de fonctions (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivabilité et étude de fonctions",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée d'un polynôme de degré $\\le 3$ et d'une fonction homographique $\\frac{ax+b}{cx+d}$.\n- Déterminer l'équation de la tangente en un point $x_0$.\n- Étudier le signe de $f'(x)$, dresser le tableau de variations, déterminer les extrema et tracer la courbe représentative.",
    programContents:
      "- Nombre dérivé en $x_0$ et équation de la tangente $y = f'(x_0)(x - x_0) + f(x_0)$.\n- Dérivée des fonctions polynômes ($\\deg \\le 3$) et homographiques $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad-bc}{(cx+d)^2}$.\n- Signe de $f'(x)$, tableau de variations, extrema et tracé complet de la courbe.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, l'étude complète porte uniquement sur les polynômes de degré $\\le 3$ et les fonctions homographiques (aucune racine carrée, pas de trigonométrie ni de fonction rationnelle de degré $\\ge 2$). Mettre l'accent sur le passage tableau de variations $\\to$ tracé.",
    prerequisites: "- Limites des fonctions (1BAC LSH S2) et trinôme du 2nd degré.",
    extensions: "- Étude de fonctions $x\\mapsto \\ln x$ et $x\\mapsto e^x$ en 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la formule du coefficient directeur d'une droite",
          tissageEnseignant:
            "- Introduire le nombre dérivé $f'(x_0)$ et l'équation de la tangente\n- Donner les formules de dérivation des polynômes ($\\deg \\le 3$) et des fonctions homographiques $\\frac{ad-bc}{(cx+d)^2}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nombre dérivé, tangente et calcul des dérivées :")}\n${green("- Dérivées des polynômes de degré $\\le 3$ :")}\n${green("- Dérivée d'une fonction homographique :")}`,
          evalEnseignant:
            "- Faire calculer $f'(x)$ et l'équation de la tangente en un point",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^2 - 4x + 5$.\n` +
            "1) Calculer $\\lim_{x\\to 3} \\frac{f(x) - f(3)}{x - 3} = f'(3)$.\n" +
            "2) Comparer avec la formule $f'(x) = 2x - 4$ en $x = 3$, puis écrire l'équation de la tangente en $x_0 = 3$.",
          `${red("Application 1 :")} Calculer $f'(x)$ pour : $a)\\; x^3 - 6x^2 + 9x + 1$ ; $b)\\; \\frac{2x + 1}{x - 3}$. Donner la tangente en $x_0 = 1$ pour $a)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivabilité et fonctions dérivées :")}`,
          "• **Nombre dérivé :** $f'(x_0) = \\lim_{x\\to x_0} \\frac{f(x)-f(x_0)}{x-x_0}$. **Tangente en $x_0$ :** $y = f'(x_0)(x - x_0) + f(x_0)$.\n" +
            "• **Polynômes ($\\deg \\le 3$) :** $(ax^3 + bx^2 + cx + d)' = 3ax^2 + 2bx + c$.\n" +
            "• **Homographique :** $\\left(\\frac{ax + b}{cx + d}\\right)' = \\frac{ad - bc}{(cx + d)^2}$ *(le signe de $f'$ dépend uniquement de $ad - bc$ !)*. ",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Que déduit-on sur $f$ quand $f'(x) > 0$ sur $[1; 4]$ ?",
          tissageEnseignant:
            "- Relier le signe de $f'$ aux variations et extrema locaux\n- Conduire le plan d'étude complet et le tracé d'un polynôme de degré 3 et d'une fonction homographique",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Variations, extrema et tracé complet de courbes :")}\n${green("- Étude d'un polynôme de degré 3 :")}\n${green("- Étude d'une fonction homographique :")}`,
          evalEnseignant:
            "- Faire réaliser l'étude et le tracé complet d'un polynôme de degré 3 et d'une fonction homographique",
        }),
        tissageEvaluation: [
          `${red("Activité (Étude guidée) :")} Soit $f(x) = x^3 - 3x + 2$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x^3 - 3x + 2 : maximum en (-1, 4) et minimum en (1, 0)",
              xMin: -3,
              xMax: 3,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [{ expr: "x^3 - 3*x + 2", label: "Cf", color: "#2563eb" }],
            }) +
            "1) Calculer les limites en $\\pm\\infty$, puis $f'(x) = 3(x^2 - 1)$.\n" +
            "2) Dresser le tableau de variations, préciser les extrema et tracer $\\mathcal{C}_f$.",
          `${red("Application 2 :")} Étudier et tracer la fonction homographique $g(x) = \\frac{2x - 1}{x - 2}$ (domaine, limites, asymptotes, signe de $g'$, tableau et courbe).`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Variations et tracé :")}`,
          "• Si $f'(x) \\ge 0$ sur $I$, $f$ est **croissante** sur $I$ ; si $f'(x) \\le 0$, $f$ est **décroissante**.\n" +
            "• Si $f'$ s'annule en $x_0$ en changeant de signe, $f(x_0)$ est un **extremum** (tangente horizontale $y = f(x_0)$).\n" +
            "• **Pour une homographique :** dresser les 2 asymptotes $x = -\\frac{d}{c}$ et $y = \\frac{a}{c}$ en pointillés, placer 2 ou 3 points, puis tracer les deux branches d'hyperbole.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 7 : « Dérivabilité et étude de fonctions »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Dérivabilité et étude de fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 7 : « Dérivabilité et étude de fonctions »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Dérivabilité et étude de fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Étudier les variations de $f(x) = -x^3 + 3x^2 - 1$ et tracer $\\mathcal{C}_f$ dans un repère orthonormé.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $g(x) = \\frac{x + 3}{x - 1}$ sur $\\mathbb{R}\\setminus\\{1\\}$.\n" +
            "  1) Calculer les 4 limites aux bornes et en déduire les asymptotes.\n" +
            "  2) Calculer $g'(x)$, dresser le tableau de variations, trouver les intersections avec les axes et tracer $\\mathcal{C}_g$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
