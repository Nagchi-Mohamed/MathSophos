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

export const FICHES_1BAC_SM_S1A: FicheSeedRecord[] = [
  // =========================================================================
  // 1SM-S1-01 : Notions de logique (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Distinguer une proposition mathématique d'une fonction propositionnelle et déterminer sa valeur de vérité.\n- Utiliser avec rigueur les quantificateurs universel ($\\forall$) et existentiel ($\\exists$, $\\exists !$) et formuler correctement la négation d'une proposition quantifiée.\n- Maîtriser les connecteurs logiques (négation, conjonction, disjonction, implication, équivalence), leurs tables de vérité et les lois logiques (Morgan, distributivité, contraposée).\n- Pratiquer tous les types de raisonnements mathématiques : contre-exemple, contraposition, disjonction des cas, absurde et récurrence.",
    programContents:
      "- Propositions, fonctions propositionnelles, quantificateurs ($\\forall, \\exists, \\exists !$) et ordre des quantificateurs.\n- Opérations logiques ($\\neg P$, $P\\wedge Q$, $P\\vee Q$, $P\\implies Q$, $P\\iff Q$), tables de vérité et lois de Morgan.\n- Raisonnements mathématiques : déduction directe, équivalences successives, contre-exemple, contraposition, disjonction des cas, absurde et principe de récurrence.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de la 1ère Bac SM, illustrer chaque connecteur et chaque mode de raisonnement par des énoncés mathématiques réels (arithmétique, ordre, géométrie) afin de réinvestir immédiatement la logique dans les chapitres suivants. Ne pas verser dans la logique formelle pure du premier ordre (réservée au supérieur).",
    prerequisites:
      "- Calcul algébrique, ordre dans $\\mathbb{R}$, parité et divisibilité dans $\\mathbb{N}$ (TC).",
    extensions:
      "- Ensembles et applications, suites numériques (récurrence), arithmétique dans $\\mathbb{Z}$ et toute démonstration au lycée.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Dire si les phrases suivantes sont vraies ou fausses : « $2+3=5$ », « $x^2 - 1 = 0$ », « $\\sqrt{2} \\in \\mathbb{Q}$ »",
          tissageEnseignant:
            "- Introduire la distinction entre proposition et fonction propositionnelle\n- Introduire les quantificateurs $\\forall$, $\\exists$ et $\\exists !$, puis analyser l'effet de l'ordre des quantificateurs sur des exemples réels\n- Établir les règles de négation d'une proposition à 1, 2 ou 3 quantificateurs",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions, fonctions propositionnelles et quantificateurs :")}\n${green("- Définitions et notations ($\\forall$, $\\exists$, $\\exists !$) :")}\n${green("- Négation et ordre des quantificateurs :")}`,
          evalEnseignant:
            "- Proposer des traductions français $\\leftrightarrow$ écriture quantifiée, valeur de vérité et négations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Parmi les énoncés suivants, lesquels ont une valeur de vérité sans ambiguïté ?\n` +
            "$A :$ « $17$ est premier » ; $B(x) :$ « $x \\in \\mathbb{R},\\; x^2 - 4 \\ge 0$ » ; $C :$ « $2n+1$ est pair ».\n" +
            "2) Comparer le sens et la valeur de vérité des deux propositions :\n" +
            "$P_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; y > x$ $\\quad$ et $\\quad$ $P_2 : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}),\\; y > x$.",
          `${red("Application 1 :")} Écrire à l'aide des quantificateurs, puis donner la négation et la valeur de vérité de :\n` +
            "• $Q_1$ : « Tout entier naturel est somme de deux carrés » ;\n" +
            "• $Q_2$ : « Pour tout réel $x > 0$, il existe un unique réel $y$ tel que $y^3 = x$ » ;\n" +
            "• $Q_3$ : « Il existe un réel $M > 0$ tel que pour tout $x \\in \\mathbb{R}$, $|\\sin x| \\le M$ ».",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions et quantificateurs :")}`,
          `${green("Définition 1 (Proposition) :")} Une **proposition** $P$ est un énoncé mathématique auquel on peut attribuer une valeur de vérité : Vrai ($V$ ou $1$) ou Faux ($F$ ou $0$), et qui ne peut être à la fois vrai et faux (tiers exclu).`,
          `${green("Définition 2 (Fonction propositionnelle) :")} Une **fonction propositionnelle** $P(x)$ sur un ensemble $E$ contient une variable $x \\in E$ et devient une proposition pour chaque valeur donnée à $x$.`,
          `${green("Quantificateurs :")} • **Universel ($\\forall$) :** $(\\forall x \\in E),\\; P(x)$ (« pour tout $x$ de $E$, $P(x)$ »).\n` +
            "• **Existentiel ($\\exists$) :** $(\\exists x \\in E),\\; P(x)$ (« il existe au moins un $x$ de $E$ tel que $P(x)$ »).\n" +
            "• **Unicité ($\\exists !$) :** $(\\exists ! x \\in E),\\; P(x)$ (« il existe un unique $x$ de $E$ tel que $P(x)$ »).",
          `${green("Propriétés (Négation et permutation) :")} • $\\overline{(\\forall x \\in E),\\; P(x)} \\iff (\\exists x \\in E),\\; \\overline{P(x)}$ et $\\overline{(\\exists x \\in E),\\; P(x)} \\iff (\\forall x \\in E),\\; \\overline{P(x)}$.\n` +
            "• On peut permuter $\\forall x\\,\\forall y$ ou $\\exists x\\,\\exists y$, mais **jamais** $\\forall x\\,\\exists y$ avec $\\exists y\\,\\forall x$ ($P_1$ est vraie en prenant $y = x+1$, $P_2$ est fausse).",
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 2 :")} Déterminer la valeur de vérité et la négation des propositions :\n` +
                "$R_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 + x + 1 > 0$ ;\n" +
                "$R_2 : (\\exists x \\in \\mathbb{Q}),\\; x^2 = 3$ ;\n" +
                "$R_3 : (\\forall x \\in \\mathbb{R}^+)(\\exists ! y \\in \\mathbb{R}^+),\\; y^2 = x$.",
            ].join("<br><br>"),
            cours: [
              `${green("Exemples détaillés :")}\n` +
                "• Pour $R_1$ : $x^2 + x + 1 = \\left(x + \\frac{1}{2}\\right)^2 + \\frac{3}{4} > 0$, donc $R_1$ est **vraie**. Sa négation est $\\overline{R_1} : (\\exists x \\in \\mathbb{R}),\\; x^2 + x + 1 \\le 0$.\n" +
                "• **Négation à 2 quantificateurs :** La négation de $(\\forall x \\in E)(\\exists y \\in F),\\; P(x;y)$ est $(\\exists x \\in E)(\\forall y \\in F),\\; \\overline{P(x;y)}$.",
              `${green("Remarque :")} Pour justifier $(\\forall x \\in E),\\; P(x)$, on fixe un élément **quelconque** $x \\in E$ (ne jamais prendre un exemple numérique !). Pour prouver $(\\exists x \\in E),\\; P(x)$, il suffit d'**exhiber** un $x_0 \\in E$ précis.`,
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Donner la négation de « $x \\ge 2$ et $x < 5$ »",
          tissageEnseignant:
            "- Définir les connecteurs $\\neg, \\wedge, \\vee, \\implies, \\iff$ et construire leurs tables de vérité\n- Distinguer implication $P\\implies Q$, réciproque $Q\\implies P$ et contraposée $\\overline{Q}\\implies\\overline{P}$\n- Établir les lois logiques (Morgan, distributivité, négation de $P\\implies Q$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Opérations logiques et lois logiques :")}\n${green("- Tables de vérité et connecteurs :")}\n${green("- Réciproque, contraposée et lois de Morgan :")}`,
          evalEnseignant:
            "- Faire vérifier des tautologies par tables de vérité et traduire des conditions nécessaires / suffisantes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Dresser la table de vérité de $\\overline{P} \\vee Q$ et la comparer à celle de $P \\implies Q$.\n` +
            "2) En déduire la négation de l'implication $P \\implies Q$, puis comparer $P \\implies Q$ avec $\\overline{Q} \\implies \\overline{P}$.",
          `${red("Application 3 :")} 1) Écrire la négation de : $\\forall x \\in \\mathbb{R},\\; (x > 2 \\implies x^2 > 4)$.\n` +
            "2) Parmi les implications suivantes, donner la réciproque et la contraposée : « $(ABCD \\text{ carré}) \\implies (AC = BD)$ ».",
        ].join("<br><br>"),
        cours: [
          `${red("II. Opérations et lois logiques :")}`,
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>$P$</th><th>$Q$</th><th>$\\overline{P}$</th><th>$P \\wedge Q$</th><th>$P \\vee Q$</th><th>$P \\implies Q$</th><th>$P \\iff Q$</th></tr>' +
            "<tr><td>$V$</td><td>$V$</td><td>$F$</td><td>$V$</td><td>$V$</td><td>$V$</td><td>$V$</td></tr>" +
            "<tr><td>$V$</td><td>$F$</td><td>$F$</td><td>$F$</td><td>$V$</td><td>$F$</td><td>$F$</td></tr>" +
            "<tr><td>$F$</td><td>$V$</td><td>$V$</td><td>$F$</td><td>$V$</td><td>$V$</td><td>$F$</td></tr>" +
            "<tr><td>$F$</td><td>$F$</td><td>$V$</td><td>$F$</td><td>$F$</td><td>$V$</td><td>$V$</td></tr>" +
            "</table>",
          `${green("Propriétés (Lois logiques / Tautologies) :")}\n` +
            "• **Lois de Morgan :** $\\overline{P \\wedge Q} \\iff \\overline{P} \\vee \\overline{Q}$ et $\\overline{P \\vee Q} \\iff \\overline{P} \\wedge \\overline{Q}$.\n" +
            "• **Distributivité :** $P \\wedge (Q \\vee R) \\iff (P \\wedge Q) \\vee (P \\wedge R)$ et $P \\vee (Q \\wedge R) \\iff (P \\vee Q) \\wedge (P \\vee R)$.\n" +
            "• **Implication et contraposée :** $(P \\implies Q) \\iff (\\overline{P} \\vee Q) \\iff (\\overline{Q} \\implies \\overline{P})$.\n" +
            "• **Négation d'une implication :** $\\overline{(P \\implies Q)} \\iff P \\wedge \\overline{Q}$. *(Piège : ce n'est jamais $P \\implies \\overline{Q}$ !)*",
          `${green("Remarque (Vocabulaire) :")} Quand $P \\implies Q$ est vraie, $P$ est une **condition suffisante** pour $Q$, et $Q$ est une **condition nécessaire** pour $P$. Quand $P \\iff Q$, on parle de condition nécessaire et suffisante (CNS).`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Permuter $\\forall x\\,\\exists y$ et $\\exists y\\,\\forall x$ (le sens change !).\n" +
          "• Pour nier $P \\implies Q$, écrire $P \\implies \\overline{Q}$ au lieu de $P \\land \\overline{Q}$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle méthode permet de montrer que $(\\forall n \\in \\mathbb{N}),\\; n^2+n+41$ est premier est fausse ?",
          tissageEnseignant:
            "- Exposer et rédiger complètement les 6 modes de raisonnement : déduction/équivalences, contre-exemple, contraposition, disjonction des cas, absurde et récurrence\n- Insister sur les 3 étapes obligatoires de la récurrence",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Les raisonnements mathématiques :")}\n${green("- Contre-exemple, contraposition, absurde, disjonction des cas :")}\n${green("- Raisonnement par récurrence et démonstrations types :")}`,
          evalEnseignant:
            "- Faire rédiger une preuve complète pour chaque type de raisonnement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Démontrer en choisissant la méthode la plus adaptée :\n` +
            "1) Montrer que $\\forall n \\in \\mathbb{N}$, $n^2$ pair $\\implies n$ pair.\n" +
            "2) En déduire que $\\sqrt{2} \\notin \\mathbb{Q}$ *(indication : supposer $\\sqrt{2} = \\frac{p}{q}$ irréductible)*.",
          `${red("Application 4 :")} 1) *(Contre-exemple)* Réfuter : « Tout entier impair supérieur à $3$ est premier » et « $\\forall x \\in \\mathbb{R},\\; x^2 \\ge x$ ».\n` +
            "2) *(Disjonction des cas)* Résoudre dans $\\mathbb{R}$ : $|x - 2| + |x + 1| = 5$, et montrer que $\\forall n \\in \\mathbb{N}$, $n(n+1)$ est pair.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Les méthodes de raisonnement mathématique :")}`,
          `${green("1) Contre-exemple :")} Pour prouver que $\\forall x \\in E, P(x)$ est fausse, on exhibe un $x_0 \\in E$ vérifiant $\\overline{P(x_0)}$.\n` +
            `${green("2) Contraposition :")} Pour montrer $P \\implies Q$, il équivaut de montrer $\\overline{Q} \\implies \\overline{P}$.\n` +
            `*Démonstration (Activité 1) :* Supposons $n$ impair, alors $\\exists k \\in \\mathbb{N},\\; n = 2k+1$, d'où $n^2 = 4k^2 + 4k + 1 = 2(2k^2+2k) + 1$ qui est impair. Par contraposition, $n^2$ pair $\\implies n$ pair.`,
          `${green("3) Raisonnement par l'absurde :")} Pour prouver $P$, on suppose $\\overline{P}$ vraie et on aboutit à une contradiction.\n` +
            `*Démonstration (Activité 2 : $\\sqrt{2} \\notin \\mathbb{Q}$) :* Supposons $\\sqrt{2} = \\frac{p}{q}$ avec $p,q \\in \\mathbb{N}^*$ premiers entre eux. Alors $p^2 = 2q^2$, donc $p^2$ est pair, d'où $p$ pair ($p = 2k$). Ainsi $4k^2 = 2q^2 \\implies q^2 = 2k^2$, donc $q$ est aussi pair : contradiction avec $\\text{PGCD}(p,q)=1$. Donc $\\sqrt{2} \\notin \\mathbb{Q}$.`,
          `${green("4) Disjonction des cas :")} On partitionne $E = E_1 \\cup E_2 \\cup \\dots \\cup E_k$ (ex : $n = 2k$ ou $n = 2k+1$, ou intervalles de signes pour valeurs absolues) et on prouve $P(x)$ sur chaque partie.`,
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 5 :")} 1) *(Équivalences successives)* Montrer que $\\forall x, y \\in \\mathbb{R},\\; \\sqrt{x^2 + 1} + \\sqrt{y^2 + 1} \\ge 2$ et $|x + y| \\le |x| + |y|$.\n` +
                "2) *(Récurrence)* Démontrer par récurrence que :\n" +
                "  a) $\\forall n \\in \\mathbb{N}^*,\\; 1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ ;\n" +
                "  b) $\\forall n \\in \\mathbb{N},\\; 7^n - 1$ est divisible par $6$.",
            ].join("<br><br>"),
            cours: [
              `${green("5) Raisonnement par équivalences successives :")} Pour établir $P \\iff Q$, on écrit une chaîne $P \\iff P_1 \\iff \\dots \\iff Q$ (ou $P \\implies Q$ puis $Q \\implies P$ séparément).\n` +
                `*Attention :* En élevant au carré, $a = b \\implies a^2 = b^2$ n'est une équivalence que si $a$ et $b$ sont de **même signe** !`,
              `${green("6) Principe de récurrence :")} Soit $P(n)$ une propriété portant sur $n \\ge n_0$ :\n` +
                "• **Initialisation :** Vérifier que $P(n_0)$ est vraie.\n" +
                "• **Hérédité :** Soit $n \\ge n_0$ fixé. Supposons $P(n)$ vraie (**H.R.**) et prouvons $P(n+1)$.\n" +
                "• **Conclusion :** D'après le principe de récurrence, $\\forall n \\ge n_0,\\; P(n)$.",
              `${green("Démonstration rédigée (Application 5-b) :")} • Pour $n=0$ : $7^0 - 1 = 0 = 6 \\times 0$ (divisible par $6$).\n` +
                "• Soit $n \\in \\mathbb{N}$. Supposons $6 \\mid (7^n - 1)$, soit $\\exists k \\in \\mathbb{N},\\; 7^n = 6k + 1$. Alors $7^{n+1} - 1 = 7 \\cdot 7^n - 1 = 7(6k+1) - 1 = 42k + 6 = 6(7k + 1)$, multiple de $6$. Donc $\\forall n \\in \\mathbb{N},\\; 6 \\mid (7^n - 1)$.",
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 1 : « Notions de logique »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Notions de logique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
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
            "• **Exercice 1 :** Donner la valeur de vérité et la négation de :\n" +
            "  $P_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; x + y = 0$ ; $P_2 : (\\exists x \\in \\mathbb{R})(\\forall y \\in \\mathbb{R}),\\; y^2 \\ge x$ ; $P_3 : (\\forall n \\in \\mathbb{N}),\\; (n \\text{ premier } \\implies n \\text{ impair})$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 (Contraposition) :** Soient $x, y \\in \\mathbb{R}$. Montrer que $(x \\neq 2 \\text{ et } y \\neq 2) \\implies xy - 2x - 2y + 4 \\neq 0$.\n" +
            "• **Exercice 3 (Absurde & Équivalences) :** 1) Montrer par l'absurde que $\\forall a, b \\in \\mathbb{R}^+,\\; \\frac{a}{1+b} = \\frac{b}{1+a} \\implies a = b$.\n" +
            "  2) Montrer que $\\forall x, y \\in [1; +\\infty[,\\; \\sqrt{x-1} + \\sqrt{y-1} \\le xy$.\n" +
            "• **Exercice 4 (Disjonction des cas) :** Montrer que $\\forall n \\in \\mathbb{N}$, $n(n+1)(n+2)$ est divisible par $3$, puis résoudre $|x^2 - 4x + 3| = x - 1$.",
          `${red("3. Problèmes de synthèse (Récurrence & Sommes) :")}\n` +
            "• **Exercice 5 :** Démontrer par récurrence que :\n" +
            "  1) $\\forall n \\in \\mathbb{N}^*,\\; \\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$ et $\\sum_{k=1}^n k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$.\n" +
            "  2) $\\forall n \\ge 4,\\; 2^n \\ge n^2$, et $\\forall n \\in \\mathbb{N},\\; 3^{2n+1} + 2^{n+2}$ est divisible par $7$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-02 : Ensembles et applications (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Ensembles et applications",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Écrire un ensemble en extension ou en compréhension, maîtriser l'inclusion ($A \\subset B$), l'égalité ($A = B$) et l'ensemble des parties $\\mathcal{P}(E)$.\n- Effectuer les opérations sur les parties d'un ensemble ($A \\cap B$, $A \\cup B$, complémentaire $\\bar{A}$, différence $A \\setminus B$, différence symétrique $A \\Delta B$, produit cartésien $E \\times F$) et démontrer les lois de Morgan et la distributivité.\n- Déterminer l'image directe $f(A)$ et l'image réciproque $f^{-1}(B)$ d'une partie par une application.\n- Étudier l'injectivité, la surjectivité et la bijectivité d'une application, déterminer la bijection réciproque $f^{-1}$ et manipuler la composée $g \\circ f$.",
    programContents:
      "- Ensembles : compréhension/extension, inclusion, $\\mathcal{P}(E)$, opérations ($\\cap, \\cup, \\bar{A}, \\setminus, \\Delta, \\times$) et propriétés.\n- Applications : définition, restriction, prolongement, image directe $f(A)$ et image réciproque $f^{-1}(B)$.\n- Injection, surjection, bijection ; composée $g \\circ f$ et bijection réciproque $f^{-1}$.",
    pedagogicalGuidelines:
      "Habituer les élèves à démontrer rigoureusement une inclusion ($x \\in A \\implies x \\in B$) et une égalité d'ensembles par double inclusion. Démontrer les théorèmes clés sur la composition (injectivité/surjectivité/bijectivité de $g \\circ f$ et $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$). Le cardinal infini / Cantor-Bernstein est hors programme.",
    prerequisites:
      "- Notions de logique (1BAC SM) et fonctions (TC).",
    extensions:
      "- Dénombrement et arithmétique dans $\\mathbb{Z}$ (1BAC SM).\n- Structures algébriques et bijection réciproque en analyse (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Écrire en extension $E = \\{n \\in \\mathbb{Z} \\mid n^2 \\le 4\\}$ et comparer $\\in$ et $\\subset$",
          tissageEnseignant:
            "- Définir extension, compréhension, $\\subset$, $=$ (double inclusion) et $\\mathcal{P}(E)$\n- Introduire les opérations sur $\\mathcal{P}(E)$ ($\\cap$, $\\cup$, $\\bar{A}$, $\\setminus$, $\\Delta$, $\\times$)\n- Démontrer distributivité et lois de Morgan ensemblistes par équivalences",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ensembles et parties d'un ensemble :")}\n${red("II. Opérations dans $\\mathcal{P}(E)$ et propriétés :")}`,
          evalEnseignant:
            "- Proposer des preuves d'égalité d'ensembles par double inclusion et des manipulations d'intervalles/compréhension",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On pose $E = \\{1; 2; 3\\}$, $A = \\{x \\in \\mathbb{R} \\mid |x - 1| \\le 2\\}$ et $B = \\{x \\in \\mathbb{R} \\mid x^2 - 4x + 3 \\le 0\\}$.\n` +
            "1) Écrire tous les éléments de $\\mathcal{P}(E)$. Combien y en a-t-il ?\n" +
            "2) Écrire $A$, $B$, $A \\cap B$, $A \\cup B$, $A \\setminus B$ et $A \\Delta B$ sous forme d'intervalles.",
          `${red("Application 1 :")} 1) Montrer par double inclusion que $\\{x \\in \\mathbb{R} \\mid |2x - 1| < 3\\} = ]-1; 2[$.\n` +
            "2) Soit $A = \\left\\{\\frac{2n + 1}{n + 1} \\mid n \\in \\mathbb{N}\\right\\}$ et $B = [1; 2[$. Montrer que $A \\subset B$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ensembles, inclusion et parties :")}`,
          `${green("Définitions :")} • Un ensemble est défini en **extension** (liste : $E = \\{a, b, c\\}$) ou en **compréhension** ($\\{x \\in E \\mid P(x)\\}$).\n` +
            "• **Inclusion :** $A \\subset B \\iff (\\forall x,\\; x \\in A \\implies x \\in B)$. **Égalité :** $A = B \\iff (A \\subset B \\wedge B \\subset A)$.\n" +
            "• **Ensemble des parties $\\mathcal{P}(E)$ :** $A \\in \\mathcal{P}(E) \\iff A \\subset E$. *(Ex : $\\emptyset \\in \\mathcal{P}(E)$ et $E \\in \\mathcal{P}(E)$ ; si $\\text{card}(E)=n$, alors $\\text{card}(\\mathcal{P}(E))=2^n$.)*",
          `${red("II. Opérations dans $\\mathcal{P}(E)$ :")}`,
          "• **Intersection et réunion :** $A \\cap B = \\{x \\in E \\mid x \\in A \\wedge x \\in B\\}$ ; $A \\cup B = \\{x \\in E \\mid x \\in A \\vee x \\in B\\}$.\n" +
            "• **Complémentaire :** $\\bar{A} = C_E^A = \\{x \\in E \\mid x \\notin A\\}$. **Différence :** $A \\setminus B = A \\cap \\bar{B}$.\n" +
            "• **Différence symétrique :** $A \\Delta B = (A \\setminus B) \\cup (B \\setminus A) = (A \\cup B) \\setminus (A \\cap B)$.\n" +
            "• **Produit cartésien :** $E \\times F = \\{(x; y) \\mid x \\in E \\text{ et } y \\in F\\}$ (couples ordonnés ; $E \\times F \\neq F \\times E$ en général).",
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 2 :")} Soient $A, B, C \\in \\mathcal{P}(E)$. Démontrer que :\n` +
                "1) $A \\cap B = A \\cup B \\implies A = B$ ;\n" +
                "2) $(A \\setminus B) \\setminus C = A \\setminus (B \\cup C)$ ;\n" +
                "3) $A \\cap C = B \\cap C$ et $A \\cup C = B \\cup C \\implies A = B$.",
            ].join("<br><br>"),
            cours: [
              `${green("Propriétés fondamentales dans $\\mathcal{P}(E)$ :")}\n` +
                "• **Lois de Morgan :** $\\overline{A \\cap B} = \\bar{A} \\cup \\bar{B}$ et $\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}$ ; $\\overline{\\bar{A}} = A$.\n" +
                "• **Distributivité :** $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$ et $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$.\n" +
                "• **Équivalence utile :** $A \\subset B \\iff A \\cap B = A \\iff A \\cup B = B \\iff \\bar{B} \\subset \\bar{A}$.",
              `${green("Démonstration (Distributivité $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$) :")} Pour tout $x \\in E$ :\n` +
                "$x \\in A \\cap (B \\cup C) \\iff (x \\in A) \\wedge (x \\in B \\vee x \\in C) \\iff (x \\in A \\wedge x \\in B) \\vee (x \\in A \\wedge x \\in C) \\iff x \\in (A \\cap B) \\cup (A \\cap C)$.",
              `${green("Remarque :")} Ne pas confondre $\\emptyset$ et $\\{\\emptyset\\}$ : $\\emptyset$ n'a aucun élément, tandis que $\\{\\emptyset\\}$ contient un élément qui est l'ensemble vide !`,
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la différence entre une fonction $f : \\mathbb{R} \\to \\mathbb{R}$ et une application ?",
          tissageEnseignant:
            "- Définir application, égalité de deux applications, restriction et prolongement\n- Introduire image directe $f(A)$ et image réciproque $f^{-1}(B)$ avec leurs propriétés vis-à-vis de $\\cap$ et $\\cup$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Applications : image directe et image réciproque :")}\n${green("- Définitions (application, restriction, prolongement) :")}\n${green("- Propriétés de $f(A)$ et $f^{-1}(B)$ :")}`,
          evalEnseignant:
            "- Proposer des calculs de $f(A)$ et $f^{-1}(B)$ pour des fonctions polynômes/homographiques et preuves d'inclusion",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2$.` +
            ggbBlock({
              type: "plot",
              title: "Image directe f(A) et image réciproque f^{-1}(B)",
              caption: "Pour $f(x)=x^2$ : $f([-2;1[) = [0;4]$ et $f^{-1}([1;4]) = [-2;-1]\\cup[1;2]$",
              xMin: -2.8,
              xMax: 2.8,
              yMin: -0.5,
              yMax: 4.8,
              grid: true,
              functions: [{ expr: "x^2", label: "x^2", color: "#2563eb", domain: [-2.2, 2.2] }],
              points: [
                { x: -2, y: 4, label: "(-2;4)", color: "#dc2626" },
                { x: 1, y: 1, label: "(1;1)", color: "#059669" },
                { x: 2, y: 4, label: "(2;4)", color: "#dc2626" },
              ],
            }) +
            "1) Déterminer l'ensemble des images des réels de $A = [-2; 1[$ (noté $f(A)$).\n" +
            "2) Déterminer l'ensemble des $x \\in \\mathbb{R}$ dont l'image appartient à $B = [1; 4]$ (noté $f^{-1}(B)$), puis à $C = [-3; -1]$.",
          `${red("Application 3 :")} Soit $g : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$ définie par $g(x) = \\frac{2x + 1}{x - 1}$.\n` +
            "Déterminer $g(]1; 3])$ et $g^{-1}([3; +\\infty[)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Applications — Image directe et image réciproque :")}`,
          `${green("Définitions :")} • Une **application** $f : E \\to F$ associe à **tout** $x \\in E$ un **unique** élément $f(x) \\in F$ ($D_f = E$).\n` +
            "• Deux applications $f : E \\to F$ et $g : E' \\to F'$ sont égales ssi $E=E'$, $F=F'$ et $\\forall x \\in E, f(x)=g(x)$.\n" +
            "• **Restriction / Prolongement :** Si $A \\subset E$, la restriction $f_{|A} : A \\to F$ vérifie $f_{|A}(x)=f(x)$.",
          `${green("Définitions ($f(A)$ et $f^{-1}(B)$) :")} Soient $A \\subset E$ et $B \\subset F$ :\n` +
            "• **Image directe :** $f(A) = \\{f(x) \\mid x \\in A\\} = \\{y \\in F \\mid \\exists x \\in A,\\; y = f(x)\\}$.\n" +
            "• **Image réciproque :** $f^{-1}(B) = \\{x \\in E \\mid f(x) \\in B\\}$. *(Attention : $f^{-1}(B)$ existe toujours, même si $f$ n'est pas bijective !)*",
          `${green("Propriétés :")} • $f(A \\cup A') = f(A) \\cup f(A')$ mais seulement **$f(A \\cap A') \\subset f(A) \\cap f(A')$**.\n` +
            "• Pour l'image réciproque, on a **toujours** l'égalité : $f^{-1}(B \\cup B') = f^{-1}(B) \\cup f^{-1}(B')$ et $f^{-1}(B \\cap B') = f^{-1}(B) \\cap f^{-1}(B')$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- L'équation $x^2 = 4$ a-t-elle une unique solution dans $\\mathbb{R}$ ? Et dans $\\mathbb{R}^+$ ?",
          tissageEnseignant:
            "- Définir injection, surjection et bijection à l'aide des quantificateurs et du nombre d'antécédents de $y \\in F$\n- Définir la composée $g \\circ f$ et démontrer les théorèmes sur la bijectivité et $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Injection, surjection, bijection et composition :")}\n${green("- Caractérisations et méthodes d'étude :")}\n${green("- Bijection réciproque $f^{-1}$ et composée $g \\circ f$ :")}`,
          evalEnseignant:
            "- Faire étudier l'injectivité/surjectivité/bijectivité de diverses applications et calculer $f^{-1}$ et $g \\circ f$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère $f_1 : \\mathbb{R} \\to \\mathbb{R},\\; x \\mapsto x^2$ ; $f_2 : \\mathbb{R}^+ \\to \\mathbb{R},\\; x \\mapsto x^2$ et $f_3 : \\mathbb{R}^+ \\to \\mathbb{R}^+,\\; x \\mapsto x^2$.\n` +
            "Pour chaque application, combien d'antécédents possède un élément $y$ de l'ensemble d'arrivée ? Conclure.",
          `${red("Application 4 :")} 1) Montrer que $f : \\mathbb{R} \\to \\mathbb{R},\\; x \\mapsto x^2 - 2x$ n'est ni injective ni surjective.\n` +
            "2) Montrer que $g : [1; +\\infty[ \\to [-1; +\\infty[,\\; x \\mapsto x^2 - 2x$ est bijective et déterminer $g^{-1}(y)$.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Injection, surjection, bijection :")}`,
          `${green("Définitions (Soit $f : E \\to F$) :")}\n` +
            "• **$f$ est injective** si tout $y \\in F$ a **au plus un** antécédent : $(\\forall x_1, x_2 \\in E),\\; f(x_1)=f(x_2) \\implies x_1=x_2$.\n" +
            "• **$f$ est surjective** si tout $y \\in F$ a **au moins un** antécédent : $(\\forall y \\in F)(\\exists x \\in E),\\; f(x)=y$ (c.-à-d. $f(E)=F$).\n" +
            "• **$f$ est bijective** si elle est **à la fois injective et surjective** : $(\\forall y \\in F)(\\exists ! x \\in E),\\; f(x)=y$.",
          `${green("Bijection réciproque :")} Si $f : E \\to F$ est bijective, il existe une unique bijection $f^{-1} : F \\to E$ telle que :\n` +
            "$$y = f(x) \\iff x = f^{-1}(y) \\qquad \\text{et} \\qquad f^{-1} \\circ f = \\text{id}_E,\\quad f \\circ f^{-1} = \\text{id}_F$$",
          `${green("Exemple résolu (App. 4-2) :")} Pour $y \\in [-1; +\\infty[$ et $x \\in [1; +\\infty[$ :\n` +
            "$x^2 - 2x = y \\iff (x-1)^2 = y + 1 \\iff x - 1 = \\sqrt{y+1}$ (car $x \\ge 1$) $\\iff x = 1 + \\sqrt{y+1}$. Donc $g$ est bijective et $g^{-1}(y) = 1 + \\sqrt{y+1}$.",
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 5 :")} Soient $f : E \\to F$ et $g : F \\to G$ deux applications.\n` +
                "1) Démontrer que si $g \\circ f$ est injective, alors $f$ est injective.\n" +
                "2) Démontrer que si $g \\circ f$ est surjective, alors $g$ est surjective.\n" +
                "3) Application : calculer $g \\circ f$ et $f \\circ g$ pour $f(x) = \\frac{x}{x+1}$ et $g(x) = 2x - 1$.",
            ].join("<br><br>"),
            cours: [
              `${green("Composition d'applications ($g \\circ f$) :")} Si $f : E \\to F$ et $g : F \\to G$, alors $(g \\circ f)(x) = g(f(x))$ de $E$ dans $G$.\n` +
                "• Associativité : $(h \\circ g) \\circ f = h \\circ (g \\circ f)$ (mais en général $g \\circ f \\neq f \\circ g$).",
              `${green("Théorèmes sur la composition :")}\n` +
                "• Si $f$ et $g$ sont injectives (resp. surjectives), alors $g \\circ f$ est injective (resp. surjective).\n" +
                "• Si $f$ et $g$ sont bijectives, alors $g \\circ f$ est bijective et **$(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$** *(inversion de l'ordre)*.",
              `${green("Démonstration (Injectivité de $f$ si $g \\circ f$ injective) :")} Soient $x_1, x_2 \\in E$ tels que $f(x_1) = f(x_2)$. En appliquant $g$, $g(f(x_1)) = g(f(x_2))$, soit $(g \\circ f)(x_1) = (g \\circ f)(x_2)$. Comme $g \\circ f$ est injective, $x_1 = x_2$. Donc $f$ est injective.`,
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 2 : « Ensembles et applications »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Ensembles et applications »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Ensembles et applications »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soient $A = \\{x \\in \\mathbb{R} \\mid x^2 - 5x + 6 \\le 0\\}$ et $B = \\{x \\in \\mathbb{R} \\mid |x - 2| < 2\\}$. Déterminer $A \\cap B$, $A \\cup B$, $A \\setminus B$, $B \\setminus A$ et $A \\Delta B$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f : \\mathbb{R} \\to \\mathbb{R},\\; x \\mapsto \\frac{2x}{1 + x^2}$.\n" +
            "  1) Montrer que $f(\\mathbb{R}) = [-1; 1]$ ($f$ n'est ni injective ni surjective de $\\mathbb{R}$ dans $\\mathbb{R}$).\n" +
            "  2) Montrer que la restriction $g : [-1; 1] \\to [-1; 1]$ est bijective et déterminer $g^{-1}(y)$.\n" +
            "• **Exercice 3 :** Soient $A, B, C \\in \\mathcal{P}(E)$. Montrer que $A \\Delta B = A \\Delta C \\implies B = C$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $f : E \\to F$. Montrer les équivalences :\n" +
            "  1) $f$ est injective $\\iff \\forall A, B \\subset E,\\; f(A \\cap B) = f(A) \\cap f(B) \\iff \\forall A \\subset E,\\; f^{-1}(f(A)) = A$.\n" +
            "  2) $f$ est surjective $\\iff \\forall B \\subset F,\\; f(f^{-1}(B)) = B$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-03 : Généralités sur les fonctions (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Généralités sur les fonctions",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier si une fonction est majorée, minorée ou bornée sur un intervalle $I$ et comparer deux fonctions ($f \\le g$).\n- Déterminer et exploiter la périodicité ($f(x+T)=f(x)$), un axe de symétrie ($x=a$) et un centre de symétrie ($\\Omega(a; b)$) de $\\mathcal{C}_f$.\n- Déterminer la composée $g \\circ f$ de deux fonctions et établir son sens de variation à partir des monotonies de $f$ et $g$.\n- Étudier et représenter les fonctions $x \\mapsto \\sqrt{ax+b}$, $x \\mapsto ax^3$ et la fonction partie entière $x \\mapsto E(x) = \\lfloor x \\rfloor$.",
    programContents:
      "- Fonctions majorées, minorées, bornées et comparaison de deux fonctions.\n- Périodicité et éléments de symétrie de $\\mathcal{C}_f$ : axe $x=a$, centre $\\Omega(a;b)$.\n- Composée de deux fonctions $g \\circ f$ et théorèmes de monotonie.\n- Fonction partie entière $E(x)$ et fonctions $x \\mapsto \\sqrt{ax+b}$, $x \\mapsto ax^3$.",
    pedagogicalGuidelines:
      "Démontrer les formules analytiques de symétrie ($f(2a-x)=f(x)$ et $f(2a-x)+f(x)=2b$) et travailler la réduction du domaine d'étude grâce à la périodicité et aux symétries. Les limites et dérivées ne sont vues qu'au semestre 2 : utiliser exclusivement le taux de variation et les inégalités.",
    prerequisites:
      "- Généralités sur les fonctions (TC) et applications/composition (1BAC SM).",
    extensions:
      "- Limites, dérivabilité et étude complète des fonctions (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la définition du maximum et du minimum d'une fonction sur $I$",
          tissageEnseignant:
            "- Définir fonction majorée, minorée, bornée et comparer deux fonctions par $f(x)-g(x)$\n- Distinguer majorant et maximum ; relier fonction bornée à $|f(x)| \\le M$\n- Introduire les extrema absolus et relatifs",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Comparaison de deux fonctions et fonctions bornées :")}\n${green("- Fonctions majorée, minorée, bornée :")}\n${green("- Extrema et position relative de deux courbes :")}`,
          evalEnseignant:
            "- Proposer des preuves de bornage par encadrement / identités remarquables et position relative $\\mathcal{C}_f / \\mathcal{C}_g$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{2x^2}{x^2 + 1}$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              title: "Minimum atteint vs majorant strict (2x^2 / (x^2 + 1))",
              caption: "$0 = f(0)$ est un minimum atteint ; $y = 2$ est un majorant strict (asymptote horizontale)",
              xMin: -5,
              xMax: 5,
              yMin: -0.3,
              yMax: 2.5,
              grid: true,
              functions: [{ expr: "(2*x^2)/(x^2 + 1)", label: "f(x)", color: "#2563eb" }],
              asymptotes: [{ axis: "y", value: 2, label: "Majorant y=2", color: "#dc2626" }],
              points: [{ x: 0, y: 0, label: "Min (0;0)", color: "#059669" }],
            }) +
            "1) Montrer que $\\forall x \\in \\mathbb{R},\\; 0 \\le f(x) < 2$.\n" +
            "2) $0$ est-il un minimum de $f$ sur $\\mathbb{R}$ ? $2$ est-il un maximum de $f$ sur $\\mathbb{R}$ ? Justifier.",
          `${red("Application 1 :")} 1) Montrer que $g(x) = \\frac{2x}{x^2+1}$ est bornée par $-1$ et $1$ sur $\\mathbb{R}$ (étudier $1-g(x)$ et $1+g(x)$).\n` +
            "2) Étudier la position relative des courbes de $u(x) = x^3$ et $v(x) = x$ sur $\\mathbb{R}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonctions majorées, minorées, bornées et comparaison :")}`,
          `${green("Définitions (Soit $f$ définie sur $I \\subset D_f$) :")}\n` +
            "• **$f$ est majorée sur $I$** s'il existe $M \\in \\mathbb{R}$ tel que $\\forall x \\in I,\\; f(x) \\le M$.\n" +
            "• **$f$ est minorée sur $I$** s'il existe $m \\in \\mathbb{R}$ tel que $\\forall x \\in I,\\; f(x) \\ge m$.\n" +
            "• **$f$ est bornée sur $I$** si elle est à la fois majorée et minorée : $\\exists K \\ge 0,\\; \\forall x \\in I,\\; |f(x)| \\le K$.",
          `${green("Propriété (Maximum / Minimum) :")} $M$ est le **maximum** de $f$ sur $I$ si $\\forall x \\in I, f(x) \\le M$ **et** $\\exists x_0 \\in I, f(x_0) = M$. *(Dans l'activité, $0 = f(0)$ est minimum mais $2$ n'est jamais atteint car $\\frac{2x^2}{x^2+1}=2 \\implies 0 = 2$, faux !)*`,
          `${green("Comparaison :")} Pour comparer $f$ et $g$ sur $I$, on étudie le **signe de $f(x) - g(x)$** :\n` +
            "• Si $f(x) - g(x) \\ge 0$ sur $I$, alors $\\mathcal{C}_f$ est **au-dessus** de $\\mathcal{C}_g$ sur $I$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler l'axe et le centre de symétrie d'une fonction paire / impaire",
          tissageEnseignant:
            "- Démontrer les caractérisations d'un axe de symétrie $x = a$ et d'un centre de symétrie $\\Omega(a; b)$\n- Définir fonction $T$-périodique et expliquer la réduction du domaine d'étude\n- Établir les théorèmes sur la monotonie de $g \\circ f$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Périodicité et éléments de symétrie de $\\mathcal{C}_f$ :")}\n${red("III. Monotonie et composition de fonctions :")}`,
          evalEnseignant:
            "- Proposer des recherches d'axe/centre de symétrie et d'étude de monotonie de composées",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $M(x ; f(x)) \\in \\mathcal{C}_f$ et $\\Delta : x = a$ une droite verticale.\n` +
            "1) Quelles sont les coordonnées du symétrique $M'$ de $M$ par rapport à $\\Delta : x = a$ ?\n" +
            "2) En déduire une condition nécessaire et suffisante sur $D_f$ et $f(2a - x)$ pour que $\\Delta$ soit axe de symétrie.\n" +
            "3) Même question avec le symétrique $M''$ de $M$ par rapport au point $\\Omega(a; b)$.",
          `${red("Application 2 :")} 1) Montrer que la courbe de $f(x) = x^2 - 4x + 7$ admet $x = 2$ comme axe de symétrie.\n` +
            "2) Montrer que la courbe de $g(x) = \\frac{2x + 1}{x - 1}$ admet $\\Omega(1; 2)$ comme centre de symétrie.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Périodicité et éléments de symétrie :")}`,
          `${green("Propriétés (Démontrées géométriquement) :")}\n` +
            "• **Axe de symétrie $x = a$ :** $\\forall x \\in D_f$, $(2a - x) \\in D_f$ et **$f(2a - x) = f(x)$**.\n" +
            "• **Centre de symétrie $\\Omega(a; b)$ :** $\\forall x \\in D_f$, $(2a - x) \\in D_f$ et **$f(2a - x) + f(x) = 2b$**.\n" +
            "• **Fonction $T$-périodique ($T > 0$) :** $\\forall x \\in D_f$, $(x \\pm T) \\in D_f$ et **$f(x + T) = f(x)$** *(ex : $\\sin$ et $\\cos$ sont $2\\pi$-périodiques ; $\\tan$ est $\\pi$-périodique)*.",
          `${green("Démonstration (Centre $\\Omega(a;b)$) :")} $\\Omega(a;b)$ est le milieu de $[MM']$ où $M(x;f(x))$ et $M'(x';f(x'))$ ssi $\\frac{x+x'}{2}=a$ et $\\frac{f(x)+f(x')}{2}=b$, soit $x' = 2a - x$ et $f(2a-x) + f(x) = 2b$.`,
          `${red("III. Composée $g \\circ f$ et monotonie :")}`,
          `${green("Théorème (Monotonie de $g \\circ f$) :")} Soient $f$ définie sur $I$ avec $f(I) \\subset J$, et $g$ définie sur $J$ :\n` +
            "• Si $f$ et $g$ ont le **même sens de variation** (toutes deux croissantes ou toutes deux décroissantes), alors **$g \\circ f$ est croissante sur $I$**.\n" +
            "• Si $f$ et $g$ ont des **sens de variation contraires**, alors **$g \\circ f$ est décroissante sur $I$**.",
        ].join("<br><br>"),
        notes: "",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 3 :")} 1) Soient $f(x) = \\sqrt{x+1}$ et $g(x) = x^2 - 2$. Déterminer $D_{g \\circ f}$ et $D_{f \\circ g}$, puis $(g\\circ f)(x)$ et $(f\\circ g)(x)$.\n` +
                "2) En décomposant $h(x) = \\sqrt{x^2 - 4x + 5}$, étudier les variations de $h$ sur $]-\\infty; 2]$ et $[2; +\\infty[$.",
            ].join("<br><br>"),
            cours: [
              `${green("Domaine de la composée :")} $D_{g \\circ f} = \\{x \\in D_f \\mid f(x) \\in D_g\\}$.`,
              `${green("Démonstration (Cas $f$ décroissante sur $I$, $g$ décroissante sur $J$) :")} Soient $a, b \\in I$ avec $a < b$. Comme $f$ est décroissante, $f(a) \\ge f(b)$ dans $J$. Comme $g$ est décroissante sur $J$, l'inégalité change à nouveau de sens : $g(f(a)) \\le g(f(b))$, soit $(g\\circ f)(a) \\le (g\\circ f)(b)$. Donc $g \\circ f$ est croissante sur $I$.`,
              `${green("Remarque (Réduction de domaine) :")} Si $f$ est $T$-périodique et paire, on réduit l'étude à $[0; T/2] \\cap D_f$, on complète par symétrie par rapport à $(Oy)$ sur $[-T/2; T/2]$, puis par translations de vecteurs $kT\\vec{i}$.`,
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Donner le domaine de $\\sqrt{2x - 6}$ et les variations de $x \\mapsto x^3$",
          tissageEnseignant:
            "- Étudier et représenter graphiquement $x \\mapsto \\sqrt{x+a}$, $x \\mapsto ax^3$ et la partie entière $E(x)$\n- Établir les propriétés fondamentales de $E(x)$ et la fonction en escalier associée",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Étude des fonctions usuelles de référence :")}\n${green("- $x \\mapsto \\sqrt{ax+b}$ et $x \\mapsto ax^3$ :")}\n${green("- La fonction partie entière $x \\mapsto E(x)$ :")}`,
          evalEnseignant:
            "- Proposer résolution d'équations avec $E(x)$ et tracés de courbes par translations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour tout réel $x$, on note $E(x)$ (ou $\\lfloor x \\rfloor$) le plus grand entier relatif inférieur ou égal à $x$.` +
            ggbBlock({
              type: "plot",
              caption: "Représentation en escalier de la fonction partie entière E(x)",
              xMin: -2.5,
              xMax: 3.5,
              yMin: -2.5,
              yMax: 3.5,
              grid: true,
              functions: [{ expr: "floor(x)", label: "E(x)", color: "#2563eb" }],
            }) +
            "1) Calculer $E(2{,}7)$, $E(4)$, $E(-1{,}2)$ et $E(-0{,}01)$.\n" +
            "2) Vérifier sur ces valeurs l'encadrement $E(x) \\le x < E(x) + 1$.",
          `${red("Application 4 :")} 1) Résoudre dans $\\mathbb{R}$ : $E(2x - 1) = 3$ et $E\\left(\\frac{x}{2}\\right) = -2$.\n` +
            "2) Représenter graphiquement $f(x) = \\sqrt{x + 2}$ puis $g(x) = -\\frac{1}{2}x^3$.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Fonctions de référence ($\\sqrt{x+a}$, $ax^3$, $E(x)$) :")}`,
          `${green("1) $f(x) = \\sqrt{x + a}$ :")} Définie et **strictement croissante** sur $[-a; +\\infty[$, positive ($f(x) \\ge 0$). Sa courbe se déduit de celle de $\\sqrt{x}$ par translation de vecteur $-a\\vec{i}$.`,
          `${green("2) $g(x) = ax^3$ ($a \\neq 0$) :")} Définie sur $\\mathbb{R}$, **impaire** ($g(-x) = -g(x)$, donc $\\mathcal{C}_g$ symétrique par rapport à $O$). Elle est strictement croissante si $a > 0$, et strictement décroissante si $a < 0$.`,
          `${green("3) Fonction partie entière $E$ :")} $\\forall x \\in \\mathbb{R},\\; n = E(x) \\iff n \\in \\mathbb{Z} \\text{ et } n \\le x < n + 1$.\n` +
            "• **Propriétés :** $E$ est **croissante** sur $\\mathbb{R}$ (constante par morceaux sur $[n; n+1[$), $x - 1 < E(x) \\le x$, $E(x) = x \\iff x \\in \\mathbb{Z}$, et $\\forall k \\in \\mathbb{Z},\\; E(x + k) = E(x) + k$.\n" +
            "• **Piège :** En général $E(x+y) \\neq E(x) + E(y)$ *(ex : $E(0{,}6+0{,}6)=1 \\neq 0+0$)* et $E(-x) \\neq -E(x)$ si $x \\notin \\mathbb{Z}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 3 : « Généralités sur les fonctions »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Généralités sur les fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Généralités sur les fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $f(x) = \\frac{x^2 + x + 1}{x^2 + 1}$. Montrer que $\\forall x \\in \\mathbb{R},\\; \\frac{1}{2} \\le f(x) \\le \\frac{3}{2}$ et préciser ses extrema.\n" +
            "• **Exercice 2 :** Résoudre dans $\\mathbb{R}$ : $E(3x - 2) = 4$ et $E(x)^2 - 3E(x) + 2 = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Soit $f(x) = \\sqrt{x^2 - 2x + 5}$.\n" +
            "  1) Déterminer $D_f$ et montrer que la droite $x = 1$ est un axe de symétrie de $\\mathcal{C}_f$.\n" +
            "  2) Étudier les variations de $f$ via $u(x) = x^2 - 2x + 5$ et $v(t) = \\sqrt{t}$ sur $[1; +\\infty[$, puis sur $]-\\infty; 1]$.\n" +
            "• **Exercice 4 :** Montrer que $g(x) = \\sin(2x) + \\cos(4x)$ est $\\pi$-périodique et étudier sa parité.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $f(x) = x - E(x)$ définie sur $\\mathbb{R}$.\n" +
            "  1) Montrer que $f$ est $1$-périodique et bornée ($0 \\le f(x) < 1$).\n" +
            "  2) Tracer $\\mathcal{C}_f$ sur $[-2; 3]$, puis résoudre l'équation $x - 2E(x) = \\frac{1}{2}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
