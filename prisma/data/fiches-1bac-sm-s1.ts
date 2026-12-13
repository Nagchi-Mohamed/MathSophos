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

export const FICHES_1BAC_SM_S1: FicheSeedRecord[] = [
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Dire si les phrases suivantes sont vraies ou fausses : « $2+3=5$ », « $x^2 > 0$ »",
          tissageEnseignant:
            "- Définir proposition et fonction propositionnelle ; introduire $\\forall$, $\\exists$, $\\exists !$ et montrer l'importance de l'ordre des quantificateurs\n- Établir la négation d'une proposition quantifiée",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions et quantificateurs :")}\n${green("- Définitions ($\\forall$, $\\exists$, $\\exists !$) et ordre :")}\n${green("- Négation d'une proposition quantifiée :")}`,
          evalEnseignant:
            "- Proposer des traductions d'énoncés français $\\leftrightarrow$ quantifiés et des négations avec 2 quantificateurs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer le sens et la valeur de vérité des deux propositions :\n` +
            "$P_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}) : y > x$ $\\quad$ et $\\quad$ $P_2 : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}) : y > x$.\n" +
            "Pourquoi ne peut-on pas permuter deux quantificateurs de natures différentes ?",
          `${red("Application :")} 1) Écrire à l'aide des quantificateurs puis donner la négation et la valeur de vérité :\n` +
            "• « Tout entier naturel est somme de deux carrés » ;\n" +
            "• « Il existe un réel $x$ tel que pour tout $y \\in \\mathbb{R}$, $x + y = y$ » ;\n" +
            "• « Pour tout réel $x \\ge 1$, $x^2 - 1 \\ge 0$ ».",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions et quantificateurs :")}`,
          `${green("Définitions :")} Une **proposition** $P$ est un énoncé mathématique auquel on peut attribuer sans ambiguïté une valeur de vérité : Vrai ($V$ ou $1$) ou Faux ($F$ ou $0$). Une **fonction propositionnelle** $P(x)$ dépend d'une variable $x \\in E$ et devient une proposition lorsqu'on quantifie $x$ :\n` +
            "• **Quantificateur universel ($\\forall$) :** $(\\forall x \\in E),\\; P(x)$ (« pour tout $x$ dans $E$, $P(x)$ »).\n" +
            "• **Quantificateur existentiel ($\\exists$, $\\exists !$) :** $(\\exists x \\in E),\\; P(x)$ (« il existe au moins un $x \\in E$... ») ; $\\exists !$ signifie « il existe un unique ».",
          `${green("Négation et ordre :")}\n` +
            "• La négation de $(\\forall x \\in E),\\; P(x)$ est **$\\left(\\exists x \\in E\\right),\\; \\overline{P(x)}$**.\n" +
            "• La négation de $(\\exists x \\in E),\\; P(x)$ est **$\\left(\\forall x \\in E\\right),\\; \\overline{P(x)}$**.\n" +
            "• **Attention :** On peut permuter $\\forall x \\forall y$ ou $\\exists x \\exists y$, mais **jamais** $\\forall x \\exists y$ avec $\\exists y \\forall x$ !",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Donner la table de vérité de $P \\text{ et } Q$ et de $P \\text{ ou } Q$",
          tissageEnseignant:
            "- Définir les connecteurs $\\wedge$, $\\vee$, $\\implies$, $\\iff$ et leurs tables de vérité\n- Établir les lois de Morgan, la distributivité et la négation de l'implication",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Opérations logiques et lois fondamentales :")}\n${green("- Tables de vérité ($\\neg, \\wedge, \\vee, \\implies, \\iff$) :")}\n${green("- Lois de Morgan et négation de $P \\implies Q$ :")}`,
          evalEnseignant:
            "- Proposer des vérifications d'équivalences par tables de vérité et des négations d'implications",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dresser la table de vérité de $\\overline{P} \\vee Q$ et la comparer à celle de $P \\implies Q$.\n` +
            "En déduire la négation de l'implication $P \\implies Q$ et comparer $P \\implies Q$ avec $\\overline{Q} \\implies \\overline{P}$.",
          `${red("Application :")} 1) Donner la négation de : $\\forall x \\in \\mathbb{R},\\; (x > 2 \\implies x^2 > 4)$.\n` +
            "2) Vérifier par table de vérité la loi de Morgan : $\\overline{P \\wedge Q} \\iff \\overline{P} \\vee \\overline{Q}$ et la distributivité $P \\wedge (Q \\vee R) \\iff (P \\wedge Q) \\vee (P \\wedge R)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Connecteurs logiques et lois :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>$P$</th><th>$Q$</th><th>$P \\wedge Q$</th><th>$P \\vee Q$</th><th>$P \\implies Q$</th><th>$P \\iff Q$</th></tr>' +
            "<tr><td>$V$</td><td>$V$</td><td>$V$</td><td>$V$</td><td>$V$</td><td>$V$</td></tr>" +
            "<tr><td>$V$</td><td>$F$</td><td>$F$</td><td>$V$</td><td>$F$</td><td>$F$</td></tr>" +
            "<tr><td>$F$</td><td>$V$</td><td>$F$</td><td>$V$</td><td>$V$</td><td>$F$</td></tr>" +
            "<tr><td>$F$</td><td>$F$</td><td>$F$</td><td>$F$</td><td>$V$</td><td>$V$</td></tr>" +
            "</table>",
          `${green("Lois logiques fondamentales :")}\n` +
            "• **Lois de Morgan :** $\\overline{P \\wedge Q} \\iff \\overline{P} \\vee \\overline{Q}$ et $\\overline{P \\vee Q} \\iff \\overline{P} \\wedge \\overline{Q}$.\n" +
            "• **Implication :** $(P \\implies Q) \\iff (\\overline{P} \\vee Q) \\iff (\\overline{Q} \\implies \\overline{P})$ *(contraposée)*.\n" +
            "• **Négation d'une implication :** $\\overline{P \\implies Q} \\iff P \\wedge \\overline{Q}$. *(Ne jamais dire : $P \\implies \\overline{Q}$ !)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Quelle méthode choisir pour montrer que $\\forall x \\in \\mathbb{R}, x^2 \\ge x$ est fausse ?",
          tissageEnseignant:
            "- Illustrer les six méthodes de raisonnement sur des exemples classiques de 1BAC SM\n- Insister sur la rédaction rigoureuse du principe de récurrence (initialisation + hérédité + conclusion)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Les modes de raisonnement mathématique :")}\n${green("- Contre-exemple, contraposition, disjonction des cas, absurde :")}\n${green("- Principe de récurrence (3 étapes) :")}`,
          evalEnseignant:
            "- Proposer un exercice mettant en œuvre chaque type de raisonnement (dont une somme par récurrence)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Démontrer les énoncés suivants en choisissant la méthode adaptée :\n` +
            "1) ($\\forall n \\in \\mathbb{N}$) : $n^2$ pair $\\implies n$ pair *(par contraposition)*.\n" +
            "2) $\\sqrt{2} \\notin \\mathbb{Q}$ ou $a + b\\sqrt{2} = 0 \\implies a = b = 0$ ($a,b \\in \\mathbb{Q}$) *(par l'absurde)*.\n" +
            "3) $\\forall n \\in \\mathbb{N}^*,\\; 1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ *(par récurrence)*.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Modes de raisonnement :")}`,
          "1) **Contre-exemple :** Pour réfuter $(\\forall x \\in E), P(x)$, il suffit d'exhiber un $x_0 \\in E$ tel que $P(x_0)$ soit fausse.\n" +
            "2) **Contraposition :** Pour prouver $P \\implies Q$, on démontre $\\overline{Q} \\implies \\overline{P}$.\n" +
            "3) **Absurde :** Pour prouver $P$, on suppose $\\overline{P}$ vraie et on aboutit à une contradiction $R \\wedge \\overline{R}$.\n" +
            "4) **Disjonction des cas :** On partitionne le domaine (ex : $x \\ge 0$ et $x < 0$, ou $n$ pair et $n$ impair).",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Montrer par disjonction des cas que $\\forall x \\in \\mathbb{R},\\; \\sqrt{x^2 + 1} - x > 0$.\n` +
              "2) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 3^{2n} - 1$ est un multiple de $8$.\n" +
              "3) Montrer par l'absurde que $\\forall a, b \\in \\mathbb{R}^+,\\; \\frac{a}{1+b} = \\frac{b}{1+a} \\implies a = b$.",
          ].join("<br><br>"),
          cours: [
            "5) **Principe de récurrence :** Pour prouver qu'une propriété $P(n)$ est vraie pour tout entier $n \\ge n_0$ :\n" +
              "• **Initialisation :** Vérifier que $P(n_0)$ est vraie.\n" +
              "• **Hérédité :** Fixer un entier $n \\ge n_0$, **supposer** $P(n)$ vraie (hypothèse de récurrence) et **démontrer** que $P(n+1)$ est vraie.\n" +
              "• **Conclusion :** Par le principe de récurrence, $\\forall n \\ge n_0, P(n)$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner la valeur de vérité et la négation de : $\\forall x \\in \\mathbb{R}, \\exists y \\in \\mathbb{R}, x + y > 0$ ; et $\\exists x \\in \\mathbb{R}, \\forall y \\in \\mathbb{R}, y^2 \\ge x$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 (Contraposition) :** Soient $x, y \\in \\mathbb{R}$. Montrer que $(x \\neq 2 \\text{ et } y \\neq 2) \\implies xy - 2x - 2y + 4 \\neq 0$.\n" +
            "• **Exercice 3 (Équivalences) :** Montrer que $\\forall x, y \\in [1; +\\infty[,\\; \\sqrt{x-1} + \\sqrt{y-1} \\le xy$ ou $\\sqrt{x^2+y^2} \\le |x|+|y|$.",
          `${red("3. Problème de synthèse (Récurrence) :")}\n` +
            "• **Exercice 4 :** Démontrer par récurrence que $\\forall n \\in \\mathbb{N}^*,\\; \\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$ et que $\\forall n \\ge 4,\\; 2^n \\ge n^2$.",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Écrire en extension $E = \\{n \\in \\mathbb{N} \\mid n^2 \\le 10\\}$",
          tissageEnseignant:
            "- Distinguer extension/compréhension, $\\in$ vs $\\subset$, et construire $\\mathcal{P}(E)$\n- Définir $\\cap$, $\\cup$, $\\bar{A}$, $A \\setminus B$, $A \\Delta B$ et $E \\times F$, et démontrer par double inclusion",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ensembles et parties d'un ensemble :")}\n${red("II. Opérations sur les ensembles :")}`,
          evalEnseignant:
            "- Proposer des preuves d'égalité d'ensembles par double inclusion et manipulations de compréhension",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On pose $E = \\{1; 2; 3\\}$, $A = \\{x \\in \\mathbb{R} \\mid |x - 1| \\le 2\\}$ et $B = \\{x \\in \\mathbb{R} \\mid x^2 - 4x + 3 \\le 0\\}$.\n` +
            "1) Écrire tous les sous-ensembles de $E$ (ensemble $\\mathcal{P}(E)$). Combien sont-ils ?\n" +
            "2) Exprimer $A$, $B$, $A \\cap B$, $A \\cup B$, $A \\setminus B$ et $A \\Delta B$ sous forme d'intervalles.",
          `${red("Application :")} 1) Montrer par double inclusion que $\\{x \\in \\mathbb{R} \\mid |2x - 1| < 3\\} = ]-1; 2[$.\n` +
            "2) Soient $A, B, C \\subset E$. Montrer que : $A \\cap B = A \\cup B \\implies A = B$, et $(A \\setminus B) \\setminus C = A \\setminus (B \\cup C)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ensembles et inclusion :")}`,
          "• $A \\subset B \\iff (\\forall x, x \\in A \\implies x \\in B)$ ; $A = B \\iff (A \\subset B \\text{ et } B \\subset A)$.\n" +
            "• $\\mathcal{P}(E)$ est l'ensemble des parties de $E$ ($A \\in \\mathcal{P}(E) \\iff A \\subset E$). Si $\\text{card}(E)=n$, $\\text{card}(\\mathcal{P}(E)) = 2^n$.",
          `${red("II. Opérations dans $\\mathcal{P}(E)$ :")}`,
          "• $A \\cap B = \\{x \\in E \\mid x \\in A \\wedge x \\in B\\}$ ; $A \\cup B = \\{x \\in E \\mid x \\in A \\vee x \\in B\\}$.\n" +
            "• **Complémentaire :** $\\bar{A} = C_E^A = \\{x \\in E \\mid x \\notin A\\}$. **Différence :** $A \\setminus B = A \\cap \\bar{B}$.\n" +
            "• **Différence symétrique :** $A \\Delta B = (A \\setminus B) \\cup (B \\setminus A) = (A \\cup B) \\setminus (A \\cap B)$.\n" +
            "• **Produit cartésien :** $E \\times F = \\{(x; y) \\mid x \\in E \\text{ et } y \\in F\\}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Pour $f(x) = x^2$ sur $\\mathbb{R}$, trouver $f([-1; 2])$ et les antécédents de $[1; 4]$",
          tissageEnseignant:
            "- Définir une application $f: E \\to F$ et la distinguer d'une fonction quelconque\n- Définir l'image directe $f(A)$ et l'image réciproque $f^{-1}(B)$ avec leurs propriétés ($f^{-1}(B_1 \\cap B_2) = f^{-1}(B_1) \\cap f^{-1}(B_2)$, etc.)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Applications : image directe et image réciproque :")}\n${green("- Définitions ($f(A)$ et $f^{-1}(B)$) :")}\n${green("- Propriétés vis-à-vis de $\\cap$ et $\\cup$ :")}`,
          evalEnseignant:
            "- Proposer des recherches d'images directes et réciproques d'intervalles et ensembles discrets",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f: \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2 - 2x$.\n` +
            "1) Déterminer $f([0; 3])$ et $f^{-1}([0; 3])$.\n" +
            "2) Vérifier sur $A_1=[-1;0]$ et $A_2=[0;1]$ si $f(A_1 \\cap A_2) = f(A_1) \\cap f(A_2)$ est toujours vraie.",
          `${red("Application :")} Soit $f: E \\to F$, $A_1, A_2 \\subset E$ et $B_1, B_2 \\subset F$. Démontrer :\n` +
            "1) $f(A_1 \\cup A_2) = f(A_1) \\cup f(A_2)$ et $f(A_1 \\cap A_2) \\subset f(A_1) \\cap f(A_2)$.\n" +
            "2) $f^{-1}(B_1 \\cap B_2) = f^{-1}(B_1) \\cap f^{-1}(B_2)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Applications : images directe et réciproque :")}`,
          `${green("Définitions :")} Soit $f: E \\to F$ une application, $A \\subset E$ et $B \\subset F$ :\n` +
            "• **Image directe :** $f(A) = \\{f(x) \\mid x \\in A\\} \\subset F$, soit $y \\in f(A) \\iff (\\exists x \\in A),\\; f(x) = y$.\n" +
            "• **Image réciproque :** $f^{-1}(B) = \\{x \\in E \\mid f(x) \\in B\\} \\subset E$, soit $x \\in f^{-1}(B) \\iff f(x) \\in B$.",
          `${green("Propriétés :")} • $f^{-1}$ préserve $\\cup$, $\\cap$ et le complémentaire : $f^{-1}(\\bar{B}) = \\overline{f^{-1}(B)}$.\n` +
            "• $f$ préserve $\\cup$, mais pour $\\cap$ on n'a en général que $f(A_1 \\cap A_2) \\subset f(A_1) \\cap f(A_2)$ *(égalité si $f$ est injective)*.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Combien de solutions a l'équation $x^2 = y$ dans $\\mathbb{R}$ selon le signe de $y$ ?",
          tissageEnseignant:
            "- Définir injection, surjection, bijection en termes d'existence et d'unicité de solution à $f(x)=y$\n- Déterminer la bijection réciproque $f^{-1}$ et démontrer $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Injection, surjection, bijection et composition :")}\n${green("- Définitions quantifiées :")}\n${green("- Composition $g \\circ f$ et bijection réciproque $f^{-1}$ :")}`,
          evalEnseignant:
            "- Proposer des études d'injectivité/surjectivité/bijectivité et des calculs explicites de $f^{-1}(y)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f: \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R}$ définie par $f(x) = \\frac{2x + 3}{x - 1}$.\n` +
            "1) Résoudre l'équation $f(x) = y$ d'inconnue $x$. Pour quel $y \\in \\mathbb{R}$ n'a-t-elle pas de solution ?\n" +
            "2) En déduire que $f$ réalise une bijection de $\\mathbb{R}\\setminus\\{1\\}$ vers $\\mathbb{R}\\setminus\\{2\\}$ et exprimer $f^{-1}(y)$.",
          `${red("Application :")} 1) Soit $g: \\mathbb{R} \\to [1; +\\infty[$, $g(x) = x^2 - 2x + 2$. $g$ est-elle injective ? surjective ? Déterminer une restriction bijective et son inverse.\n` +
            "2) Montrer que si $g \\circ f$ est injective, alors $f$ est injective ; et si $g \\circ f$ est surjective, alors $g$ est surjective.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Injection, surjection, bijection et composition :")}`,
          "Soit $f: E \\to F$ une application :\n" +
            "• **$f$ injective :** $\\forall x_1, x_2 \\in E,\\; f(x_1) = f(x_2) \\implies x_1 = x_2$ *(tout $y \\in F$ a **au plus un** antécédent)*.\n" +
            "• **$f$ surjective :** $\\forall y \\in F, \\exists x \\in E,\\; f(x) = y$ *(soit $f(E) = F$, tout $y \\in F$ a **au moins un** antécédent)*.\n" +
            "• **$f$ bijective :** $f$ est à la fois injective et surjective ($\\forall y \\in F, \\exists ! x \\in E, f(x) = y$).",
          `${green("Composée et réciproque :")} Pour $f: E \\to F$ et $g: F \\to G$, $(g \\circ f)(x) = g(f(x))$.\n` +
            "• Si $f$ est bijective, il existe une unique bijection réciproque $f^{-1}: F \\to E$ telle que $f^{-1} \\circ f = \\text{id}_E$ et $f \\circ f^{-1} = \\text{id}_F$.\n" +
            "• Si $f$ et $g$ sont bijectives, $g \\circ f$ est bijective et $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $f: \\mathbb{N} \\to \\mathbb{Z}$ définie par $f(n) = (-1)^n n$. Étudier l'injectivité et la surjectivité de $f$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $A, B, C \\subset E$. Montrer que $(A \\cap C = B \\cap C \\text{ et } A \\cup C = B \\cup C) \\implies A = B$.\n" +
            "• **Exercice 3 :** Montrer que $f: [1; +\\infty[ \\to [2; +\\infty[$ définie par $f(x) = x^2 - 2x + 3$ est bijective et expliciter $f^{-1}(x)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $f: \\mathbb{R} \\to ]-1; 1[$ définie par $f(x) = \\frac{x}{1 + |x|}$. Montrer que $f$ est bijective et déterminer $f^{-1}(y)$ pour tout $y \\in ]-1; 1[$.",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Compléter le carré de $x^2 - 4x + 7$ pour trouver un minorant sur $\\mathbb{R}$",
          tissageEnseignant:
            "- Formaliser majorant, minorant, fonction bornée ($|f(x)| \\le M$) et extrema\n- Traiter les transformations de courbes ($f(x+a)$, $f(x)+b$, $|f(x)|$) ainsi que les axes et centres de symétrie",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonctions bornées et comparaison :")}\n${red("II. Périodicité, axe et centre de symétrie :")}`,
          evalEnseignant:
            "- Proposer des majorations/minorations algébriques et vérifications d'axes/centres de symétrie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer que pour tout $x \\in \\mathbb{R}$, $0 < \\frac{1}{x^2 + 1} \\le 1$ et $\\left|\\frac{2x}{x^2 + 1}\\right| \\le 1$.\n` +
            "2) Soit $f(x) = x^2 - 4x + 5$. Calculer $f(4 - x)$ et interpréter géométriquement le résultat pour la courbe $\\mathcal{C}_f$.",
          `${red("Application :")} 1) Montrer que $g(x) = \\frac{2x + 1}{x - 1}$ admet $\\Omega(1; 2)$ comme centre de symétrie.\n` +
            "2) Montrer que $h(x) = \\cos(2x) + \\sin^2 x$ est $\\pi$-périodique.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonctions majorées, minorées, bornées :")}`,
          "• $f$ est **majorée** sur $I$ ssi $(\\exists M \\in \\mathbb{R})(\\forall x \\in I),\\; f(x) \\le M$ ; **minorée** ssi $\\exists m, f(x) \\ge m$.\n" +
            "• $f$ est **bornée** sur $I$ ssi $(\\exists K > 0)(\\forall x \\in I),\\; |f(x)| \\le K$.",
          `${red("II. Périodicité et symétries :")}`,
          "• **$T$-périodique ($T > 0$) :** $\\forall x \\in D_f, x \\pm T \\in D_f$ et $f(x + T) = f(x)$.\n" +
            "• **Axe de symétrie $x = a$ :** $\\forall x \\in D_f,\\; 2a - x \\in D_f$ et **$f(2a - x) = f(x)$** *(ou $f(a-h)=f(a+h)$)*.\n" +
            "• **Centre de symétrie $\\Omega(a; b)$ :** $\\forall x \\in D_f,\\; 2a - x \\in D_f$ et **$f(2a - x) + f(x) = 2b$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Exprimer $(g \\circ f)(x)$ pour $f(x) = x^2 - 1$ et $g(x) = \\sqrt{x}$",
          tissageEnseignant:
            "- Définir $D_{g \\circ f} = \\{x \\in D_f \\mid f(x) \\in D_g\\}$ et démontrer la règle des monotonies composées\n- Étudier la fonction partie entière $E(x)$ : définition, graphe en escalier et propriétés",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Composée de deux fonctions :")}\n${red("IV. Fonction partie entière $E(x)$ :")}`,
          evalEnseignant:
            "- Proposer des recherches de variations de fonctions composées et résolutions d'équations avec $E(x)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $h(x) = \\sqrt{x^2 - 4x + 5}$. Écrire $h = g \\circ f$ avec $f(x) = x^2 - 4x + 5$ et $g(y) = \\sqrt{y}$. En déduire les variations de $h$ sur $]-\\infty; 2]$ et $[2; +\\infty[$.\n` +
            "2) Calculer $E(3{,}7)$, $E(-2{,}3)$, $E(5)$, $E(-4)$. Quel est l'ensemble des réels $x$ tels que $E(x) = 2$ ?" +
            ggbBlock({
              type: "plot",
              caption: "Fonction partie entière E(x) sur [-3; 4]",
              xMin: -3,
              xMax: 4,
              yMin: -3.5,
              yMax: 4,
              grid: true,
              functions: [{ expr: "floor(x)", label: "E(x)", color: "#2563eb" }],
            }),
          `${red("Application :")} 1) Étudier les variations de $u(x) = \\frac{1}{x^2 + 1}$ par décomposition en $g \\circ f$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ : $E(2x - 1) = 3$ et $E(x)^2 - 3E(x) + 2 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Monotonie d'une composée $g \\circ f$ :")}`,
          "Si $f$ est monotone sur $I$ avec $f(I) \\subset J$ et $g$ monotone sur $J$ :\n" +
            "• Si $f$ et $g$ ont le **même sens de variation**, alors $g \\circ f$ est **croissante** sur $I$.\n" +
            "• Si $f$ et $g$ ont des **sens contraires**, alors $g \\circ f$ est **décroissante** sur $I$.",
          `${red("IV. Fonction partie entière $E(x)$ :")}`,
          `${green("Définition :")} Pour tout $x \\in \\mathbb{R}$, il existe un unique entier relatif $p \\in \\mathbb{Z}$ tel que **$p \\le x < p + 1$** ; on le note **$E(x)$** (ou $\\lfloor x \\rfloor$).\n` +
            "• **Propriétés :** $E(x) \\le x < E(x) + 1$ ; $x - 1 < E(x) \\le x$ ; $E(x + k) = E(x) + k$ ($\forall k \\in \\mathbb{Z}$) ; $E(x) = p \\iff x \\in [p; p + 1[$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Vérifier que la droite $x = 2$ est axe de symétrie de $\\mathcal{C}_f$ pour $f(x) = \\frac{1}{x^2 - 4x + 5}$ et déterminer son maximum sur $\\mathbb{R}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\sqrt{x^2 - 2x}$. Déterminer $D_f$, décomposer $f$ et étudier ses variations sur $[2; +\\infty[$ et $]-\\infty; 0]$.\n" +
            "• **Exercice 3 :** Montrer que $\\forall x \\in \\mathbb{R},\\; E(x) + E(-x) = \\begin{cases} 0 & \\text{si } x \\in \\mathbb{Z} \\\\ -1 & \\text{si } x \\notin \\mathbb{Z} \\end{cases}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $f(x) = x - E(x)$ (partie fractionnaire). Montrer que $f$ est $1$-périodique, bornée par $0$ et $1$, et tracer sa courbe sur $[-2; 3]$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-04 : Les suites numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les premiers termes d'une suite définie explicitement ou par récurrence.\n- Démontrer par récurrence qu'une suite est majorée, minorée ou bornée.\n- Étudier la monotonie d'une suite (par le signe de $u_{n+1} - u_n$, le quotient $\\frac{u_{n+1}}{u_n}$ ou par récurrence).\n- Maîtriser les suites arithmétiques et géométriques (terme général, somme de termes consécutifs) et utiliser une suite auxiliaire $v_n$ pour étudier une suite arithmético-géométrique ou homographique.",
    programContents:
      "- Génération d'une suite (formule explicite, relation de récurrence).\n- Suites majorées, minorées, bornées ; monotonie d'une suite.\n- Suites arithmétiques et suites géométriques (terme général et somme).\n- Étude de suites récurrentes à l'aide d'une suite auxiliaire ($u_{n+1} = au_n + b$, $u_{n+1} = \\frac{au_n+b}{cu_n+d}$).",
    pedagogicalGuidelines:
      "STRICTEMENT HORS PROGRAMME en 1ère Bac : la notion de limite et de convergence d'une suite ($\\lim u_n$) n'est introduite qu'en 2ème Bac ! Insister sur la démonstration par récurrence des majorations/minorations et sur le passage par la suite auxiliaire $v_n$ pour exprimer $u_n$ en fonction de $n$.",
    prerequisites:
      "- Raisonnement par récurrence (Notions de logique) et fonctions (1BAC SM).",
    extensions:
      "- Limites de suites numériques, théorèmes de convergence et suites adjacentes (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Calculer $u_1, u_2, u_3$ pour $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$",
          tissageEnseignant:
            "- Définir suite majorée, minorée, bornée et démontrer ces encadrements par récurrence\n- Présenter les trois méthodes d'étude de monotonie ($u_{n+1} - u_n$, $\\frac{u_{n+1}}{u_n}$ si $u_n > 0$, et récurrence)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Généralités, suites bornées et monotonie :")}\n${green("- Majoration / minoration par récurrence :")}\n${green("- Critères de monotonie :")}`,
          evalEnseignant:
            "- Proposer l'étude complète d'une suite récurrente $u_{n+1} = \\sqrt{u_n + 2}$ ou $\\frac{4u_n}{u_n+2}$ (encadrement + monotonie, sans limite !)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 2}$.\n` +
            "1) Calculer $u_1, u_2$ puis montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 1 \\le u_n < 2$.\n" +
            "2) Calculer $u_{n+1} - u_n = \\frac{(2 - u_n)(u_n + 1)}{u_n + 2}$ et en déduire la monotonie de $(u_n)$.",
          `${red("Application :")} Étudier la minoration et la monotonie de :\n` +
            "1) $v_n = \\frac{2n + 1}{n + 3}$ ($n \\in \\mathbb{N}$) ;\n" +
            "2) $w_0 = 3$ et $w_{n+1} = \\sqrt{2w_n + 3}$ (montrer $\\forall n, w_n \\ge 3$ puis que $(w_n)$ est décroissante).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Suites bornées et monotonie :")}`,
          "• **Majorée / minorée / bornée :** $\\exists M, u_n \\le M$ ; $\\exists m, u_n \\ge m$ ; $\\exists K > 0, |u_n| \\le K$ (souvent prouvé par **récurrence**).\n" +
            "• **Monotonie :**\n" +
            "  – $(u_n)$ croissante $\\iff \\forall n, u_{n+1} - u_n \\ge 0$ (si $u_n > 0$, comparer $\\frac{u_{n+1}}{u_n}$ à $1$).\n" +
            "  – $(u_n)$ décroissante $\\iff \\forall n, u_{n+1} - u_n \\le 0$.\n" +
            "  – Pour $u_{n+1} = f(u_n)$ avec $f$ croissante, on peut aussi prouver $u_{n+1} \\ge u_n$ par récurrence.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Rappeler l'expression de $u_n$ en fonction de $n$ pour une suite arithmétique puis géométrique",
          tissageEnseignant:
            "- Démontrer les formules de terme général et de somme pour suites arithmétiques et géométriques\n- Enseigner la technique de la suite auxiliaire ($v_n = u_n - \\ell$ ou $v_n = \\frac{u_n - a}{u_n - b}$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Suites arithmétiques et suites géométriques :")}\n${red("III. Technique de la suite auxiliaire :")}`,
          evalEnseignant:
            "- Proposer l'étude de $u_{n+1} = 2u_n - 3$ et d'une suite homographique via $v_n$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \\frac{1}{3}u_n + 4$.\n` +
            "1) Résoudre l'équation $\\ell = \\frac{1}{3}\\ell + 4$.\n" +
            "2) On pose $v_n = u_n - 6$. Montrer que $(v_n)$ est géométrique de raison $q = \\frac{1}{3}$.\n" +
            "3) Exprimer $v_n$ puis $u_n$ en fonction de $n$, et calculer $S_n = \\sum_{k=0}^n u_k$.",
          `${red("Application :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 2}$ (suite de l'activité 1).\n` +
            "On pose $v_n = \\frac{u_n - 2}{u_n + 1}$. Montrer que $(v_n)$ est géométrique, puis exprimer $v_n$ et $u_n$ en fonction de $n$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites arithmétiques et géométriques :")}`,
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Type</th><th>Récurrence</th><th>Terme général ($n \\ge p$)</th><th>Somme $S = u_p + \\dots + u_n$ ($N=n-p+1$ termes)</th></tr>' +
            "<tr><td><b>Arithmétique</b></td><td>$u_{n+1} = u_n + r$</td><td>$u_n = u_p + (n - p)r$</td><td>$S = N \\cdot \\frac{u_p + u_n}{2}$</td></tr>" +
            "<tr><td><b>Géométrique</b></td><td>$u_{n+1} = q \\cdot u_n$</td><td>$u_n = u_p \\cdot q^{n - p}$</td><td>$S = u_p \\cdot \\frac{1 - q^N}{1 - q}$ ($q \\neq 1$)</td></tr>" +
            "</table>",
          `${green("Propriété de 3 termes consécutifs :")}\n` +
            "• $a, b, c$ en progression arithmétique $\\iff a + c = 2b$ ;\n" +
            "• $a, b, c$ en progression géométrique $\\iff a \\cdot c = b^2$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $(u_n)$ est arithmétique avec $u_3 = 7$ et $u_{10} = 28$. Trouver $r$, $u_0$, $u_n$ et $S = u_0 + u_1 + \\dots + u_{20}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Calculer $T_n = 1 + 2 + 2^2 + \\dots + 2^n$, puis en déduire $S_n = \\sum_{k=0}^n (3k + 2^k)$.\n" +
            "• **Exercice 3 :** Soit $u_0 = 3$ et $u_{n+1} = \\frac{2u_n}{1 + u_n}$. Montrer que $u_n > 0$, puis poser $v_n = \\frac{1}{u_n}$ et prouver que $(v_n)$ est arithmétique.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $u_0 = 2$ et $u_{n+1} = \\frac{5u_n - 4}{u_n}$.\n" +
            "  $1)$ Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 2 \\le u_n < 4$ et étudier la monotonie de $(u_n)$.\n" +
            "  $2)$ Soit $v_n = \\frac{u_n - 4}{u_n - 1}$. Montrer que $(v_n)$ est géométrique de raison $\\frac{1}{4}$ et exprimer $u_n$ en fonction de $n$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-05 : Le barycentre dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le barycentre dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les conditions d'existence et construire le barycentre $G$ de 2, 3 ou 4 points pondérés.\n- Connaître et utiliser les propriétés fondamentales : invariance, homogénéité, réduction vectorielle ($\\sum \\alpha_i \\overrightarrow{MA_i} = (\\sum \\alpha_i)\\overrightarrow{MG}$), et associativité.\n- Calculer les coordonnées $(x_G ; y_G)$ du barycentre dans un repère.\n- Utiliser le barycentre pour démontrer l'alignement de points, le concours de droites et déterminer des ensembles de points du plan ($\\|\\sum \\alpha_i \\overrightarrow{MA_i}\\| = k$).",
    programContents:
      "- Barycentre de 2, puis 3 et 4 points pondérés.\n- Homogénéité et propriété de réduction vectorielle.\n- Associativité du barycentre (barycentre partiel).\n- Coordonnées analytiques du barycentre et lieux géométriques.",
    pedagogicalGuidelines:
      "Illustrer l'associativité sur les théorèmes de concours classiques (médianes, droites joignant des points divisant les côtés d'un triangle ou quadrilatère). Entraîner systématiquement à réduire $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$ pour reconnaître médiatrices et cercles.",
    prerequisites:
      "- Calcul vectoriel dans le plan et la droite dans le plan (TC).",
    extensions:
      "- Produit scalaire et lieux géométriques (1BAC SM).\n- Barycentre dans l'espace (introduit en géométrie analytique spatiale).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Exprimer $G$ centre de gravité de $ABC$ par une somme vectorielle nulle",
          tissageEnseignant:
            "- Définir le barycentre de 2 puis $n$ points pondérés (condition $\\sum \\alpha_i \\neq 0$) et démontrer son unicité + la formule de réduction\n- Construire $G$ via $\\overrightarrow{AG} = \\frac{\\beta}{\\alpha+\\beta}\\overrightarrow{AB}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Barycentre de 2, 3 ou 4 points pondérés :")}\n${green("- Définition, existence, unicité et construction :")}\n${green("- Homogénéité et propriété caractéristique de réduction :")}`,
          evalEnseignant:
            "- Proposer des constructions de barycentres et calculs de coordonnées analytiques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A$ et $B$ deux points distincts et $\\alpha, \\beta \\in \\mathbb{R}$ tels que $\\alpha + \\beta \\neq 0$.\n` +
            "1) En utilisant $\\overrightarrow{GB} = \\overrightarrow{GA} + \\overrightarrow{AB}$, transformer $\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} = \\vec{0}$ pour exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$.\n" +
            "2) Que vaut $G$ lorsque $\\alpha = \\beta \\neq 0$ (isobarycentre) ? Construire $G = \\text{bar}\\{(A; 3), (B; -1)\\}$." +
            ggbBlock({
              type: "geometry",
              caption: "Barycentre G de (A; 3) et (B; -1) : AG = -1/2 AB",
              xRange: [-2.5, 4.5],
              yRange: [-1, 1.5],
              ggbCommands: [
                "A=(0,0)",
                "B=(3,0)",
                "G=(-1.5,0)",
                "Line(G,B)",
                "v1 = Vector(A,G)",
                "SetColor(v1,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} 1) Construire $G = \\text{bar}\\{(A; 2), (B; 3)\\}$.\n` +
            "2) Dans un repère $(O;\\vec{i};\\vec{j})$, $A(1; 2)$, $B(-2; 5)$, $C(4; -1)$. Calculer les coordonnées de $G = \\text{bar}\\{(A; 2), (B; 1), (C; 3)\\}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition et propriétés de réduction :")}`,
          `${green("Théorème et définition :")} Soient $(A_i; \\alpha_i)_{1\\le i\\le n}$ ($n \\le 4$) des points pondérés tels que **$\\sum_{i=1}^n \\alpha_i \\neq 0$**. Il existe un **unique** point $G$, appelé **barycentre** du système, tel que :\n` +
            "$$\\sum_{i=1}^n \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$$\n" +
            "• **Construction ($n=2$) :** $\\overrightarrow{AG} = \\frac{\\beta}{\\alpha + \\beta}\\overrightarrow{AB}$ (si $\\alpha = \\beta$, $G$ est l'**isobarycentre**, c'est le milieu de $[AB]$).\n" +
            "• **Homogénéité :** Multiplier tous les coefficients par $k \\neq 0$ ne change pas le barycentre.",
          `${green("Propriété de réduction :")} Pour tout point $M$ du plan :\n` +
            "$$\\sum_{i=1}^n \\alpha_i \\overrightarrow{MA_i} = \\left(\\sum_{i=1}^n \\alpha_i\\right) \\overrightarrow{MG}$$\n" +
            "• **Coordonnées :** $x_G = \\frac{\\sum \\alpha_i x_{A_i}}{\\sum \\alpha_i}$ et $y_G = \\frac{\\sum \\alpha_i y_{A_i}}{\\sum \\alpha_i}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Réduire $2\\overrightarrow{MA} + 3\\overrightarrow{MB}$ en faisant apparaître $G = \\text{bar}\\{(A;2),(B;3)\\}$",
          tissageEnseignant:
            "- Démontrer le théorème d'associativité (barycentre partiel) et l'utiliser pour montrer l'alignement ou le concours de 3 droites\n- Traiter tous les ensembles de points du type $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$ ou $= \\|\\dots\\|$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Associativité et applications géométriques :")}\n${green("- Théorème d'associativité :")}\n${green("- Concours de droites et lieux géométriques :")}`,
          evalEnseignant:
            "- Proposer des preuves de concours dans un triangle / quadrilatère et des déterminations d'ensembles de points",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle. On place $I, J, K$ tels que $\\overrightarrow{AI} = \\frac{1}{3}\\overrightarrow{AB}$, $\\overrightarrow{BJ} = \\frac{1}{4}\\overrightarrow{BC}$ et $\\overrightarrow{AK} = \\frac{3}{7}\\overrightarrow{AC}$.\n` +
            "1) Écrire $I$ comme barycentre de $A$ et $B$, $J$ comme barycentre de $B$ et $C$, et $K$ de $A$ et $C$ (choisir des coefficients compatibles !).\n" +
            "2) En considérant $G = \\text{bar}\\{(A; 4), (B; 2), (C; 6)\\}$ *(ou ajuster les poids)*, montrer par associativité que $(CI), (AJ)$ et $(BK)$ sont concourantes en $G$.",
          `${red("Application :")} Soit $ABC$ un triangle tel que $AB = 6$. Déterminer l'ensemble des points $M$ du plan vérifiant :\n` +
            "1) $\\|2\\overrightarrow{MA} + \\overrightarrow{MB}\\| = 6$ ;\n" +
            "2) $\\|2\\overrightarrow{MA} + \\overrightarrow{MB}\\| = \\|3\\overrightarrow{MC}\\|$ ;\n" +
            "3) $2\\overrightarrow{MA} + \\overrightarrow{MB}$ et $\\overrightarrow{AC}$ sont colinéaires.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Associativité et lieux géométriques :")}`,
          `${green("Théorème d'associativité :")} Si $G = \\text{bar}\\{(A; \\alpha), (B; \\beta), (C; \\gamma)\\}$ ($\alpha+\\beta+\\gamma\\neq 0$) et si $\\alpha + \\beta \\neq 0$, en posant $H = \\text{bar}\\{(A; \\alpha), (B; \\beta)\\}$, alors :\n` +
            "$$G = \\text{bar}\\{(H; \\alpha + \\beta), (C; \\gamma)\\}$$\n" +
            "En particulier, $G$ appartient à la droite $(HC)$ !",
          `${green("Ensembles de points classiques :")} Si $G = \\text{bar}\\{(A;\\alpha),(B;\\beta)\\}$ ($s = \\alpha+\\beta \\neq 0$) :\n` +
            "• $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k \\iff |s| \\cdot MG = k \\iff MG = \\frac{k}{|s|}$ : **cercle** de centre $G$ et rayon $\\frac{k}{|s|}$ (si $k > 0$).\n" +
            "• $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = |s|\\cdot MC \\iff MG = MC$ : **médiatrice** du segment $[GC]$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle. Déterminer les réels $\\alpha, \\beta, \\gamma$ tels que $G$ vérifiant $2\\overrightarrow{GA} - 3\\overrightarrow{GB} + 4\\overrightarrow{AC} = \\vec{0}$ soit le barycentre de $(A;\\alpha), (B;\\beta), (C;\\gamma)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un parallélogramme et $G$ le barycentre de $(A; 1), (B; 2), (C; 1), (D; 2)$.\n" +
            "  $1)$ Montrer que $G$ est le centre $O$ du parallélogramme $ABCD$.\n" +
            "  $2)$ Soit $I = \\text{bar}\\{(A;1),(B;2)\\}$ et $J = \\text{bar}\\{(C;1),(D;2)\\}$. Montrer que $O$ est le milieu de $[IJ]$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un repère orthonormé, $A(0;2), B(4;0), C(2;4)$. Trouver les ensembles : $(E_1): \\|\\overrightarrow{MA}+2\\overrightarrow{MB}+\\overrightarrow{MC}\\| = 8$ et $(E_2): \\|\\overrightarrow{MA}+2\\overrightarrow{MB}\\| = \\|\\overrightarrow{MA}-\\overrightarrow{MB}+3\\overrightarrow{MC}\\|$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1SM-S1-06 : Produit scalaire dans le plan (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Produit scalaire dans le plan",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique $\\vec{u} \\cdot \\vec{v} = xx' + yy'$, la norme $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$, le déterminant $\\det(\\vec{u},\\vec{v})$ et mesurer un angle via $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n- Déterminer un vecteur normal à une droite, une équation de droite connaissant un point et un vecteur normal, et la distance d'un point à une droite $d(A, (D)) = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$.\n- Déterminer l'équation cartésienne et paramétrique d'un cercle, reconnaître un cercle à partir de $x^2+y^2+ax+by+c=0$, et déterminer l'équation de sa tangente en un point.\n- Étudier la position relative d'un cercle et d'une droite (et d'un point par rapport à un disque).",
    programContents:
      "- Expression analytique du produit scalaire dans un repère orthonormé direct $(O;\\vec{i};\\vec{j})$, $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n- Droite dans le plan : vecteur normal $\\vec{n}(a; b)$, orthogonalité et distance point–droite.\n- Étude analytique du cercle : équation cartésienne, représentation paramétrique, tangente, disque ($\\le R^2$) et intersection droite–cercle.",
    pedagogicalGuidelines:
      "Relier le produit scalaire géométrique (TC) aux coordonnées analytiques dans un repère orthonormé direct. Mettre en évidence l'efficacité du critère $d(\\Omega, (D)) < R / = R / > R$ pour étudier l'intersection droite–cercle. Les coniques (ellipse, parabole, hyperbole générales) sont hors programme.",
    prerequisites:
      "- Produit scalaire géométrique et droite dans le plan (TC).\n- Équations du 2nd degré et discriminant $\\Delta$.",
    extensions:
      "- Calcul trigonométrique (démonstration de $\\cos(a-b)$) (1BAC SM S2).\n- Produit scalaire et sphère dans l'espace (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler $\\vec{i}\\cdot\\vec{i}=1$, $\\vec{j}\\cdot\\vec{j}=1$ et $\\vec{i}\\cdot\\vec{j}=0$",
          tissageEnseignant:
            "- Établir l'expression analytique $\\vec{u}\\cdot\\vec{v} = xx'+yy'$, $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v}) = \\frac{\\det(\\vec{u},\\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$\n- Introduire le vecteur normal $\\vec{n}(a;b)$ à $(D): ax+by+c=0$ et démontrer la formule de distance point–droite",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit scalaire analytique, norme et angles :")}\n${red("II. Vecteur normal et distance d'un point à une droite :")}`,
          evalEnseignant:
            "- Proposer des calculs d'angles orientés, de hauteurs et d'aires de triangles via la formule analytique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(D) : ax + by + c = 0$ une droite, $A(x_A; y_A)$ un point extérieur, $H(x_H; y_H)$ son projeté orthogonal sur $(D)$ et $\\vec{n}(a; b)$.\n` +
            "1) Vérifier que $\\vec{n}$ est orthogonal au vecteur directeur $\\vec{u}(-b; a)$ de $(D)$.\n" +
            "2) En écrivant $\\overrightarrow{HA} = k\\vec{n}$ et $ax_H + by_H = -c$, calculer $\\vec{n}\\cdot\\overrightarrow{HA}$ puis démontrer que $AH = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$.",
          `${red("Application :")} Dans un repère orthonormé direct, soient $A(1; 2)$, $B(4; 3)$ et $C(-1; 5)$.\n` +
            "1) Calculer $\\cos(\\overrightarrow{AB}, \\overrightarrow{AC})$, $\\sin(\\overrightarrow{AB}, \\overrightarrow{AC})$ et l'aire de $ABC$.\n" +
            "2) Déterminer l'équation cartésienne de la hauteur issue de $C$ et calculer $d(C, (AB))$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Expression analytique du produit scalaire :")}`,
          "Dans un repère orthonormé direct $(O;\\vec{i};\\vec{j})$, pour $\\vec{u}(x; y)$ et $\\vec{v}(x'; y')$ :\n" +
            "• **Produit scalaire :** $\\vec{u} \\cdot \\vec{v} = xx' + yy'$ ; **Norme :** $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$.\n" +
            "• **Angles :** $\\cos(\\vec{u}; \\vec{v}) = \\frac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ et $\\sin(\\vec{u}; \\vec{v}) = \\frac{\\det(\\vec{u}; \\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ ; **Aire($ABC$)** $= \\frac{1}{2}|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})|$.",
          `${red("II. Vecteur normal et distance point–droite :")}`,
          "• Le vecteur **$\\vec{n}(a; b)$** est orthogonal (normal) à $(D) : ax + by + c = 0$.\n" +
            "• **Distance :** $d(A, (D)) = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Compléter le carré : $x^2 - 4x + y^2 + 6y - 3 = 0$",
          tissageEnseignant:
            "- Établir les équations d'un cercle (centre/rayon, diamètre $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$, forme canonique de $x^2+y^2+ax+by+c=0$, paramétrique)\n- Étudier la tangente à un cercle en $M_0$ et l'intersection droite–cercle par comparaison de $d(\\Omega, (D))$ et $R$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Étude analytique du cercle :")}\n${green("- Équations cartésienne et paramétrique :")}\n${green("- Positions relatives droite–cercle, tangente et disque :")}`,
          evalEnseignant:
            "- Proposer des déterminations d'ensembles $x^2+y^2+ax+by+c=0$, équations de tangentes et intersections",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $(C) : x^2 + y^2 - 4x + 2y - 4 = 0$ et $(D) : 3x + 4y + 13 = 0$.` +
            ggbBlock({
              type: "plot",
              caption: "Cercle (x-2)^2 + (y+1)^2 = 9 et droite tangente 3x + 4y + 13 = 0",
              xMin: -3,
              xMax: 6,
              yMin: -5,
              yMax: 3,
              grid: true,
              functions: [{ expr: "(-3*x - 13)/4", label: "D", color: "#dc2626" }],
            }) +
            "1) Mettre l'équation de $(C)$ sous forme canonique pour trouver son centre $\\Omega$ et son rayon $R$.\n" +
            "2) Calculer $d(\\Omega, (D))$ et comparer à $R$. Que conclure ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Étude analytique du cercle :")}`,
          "• **Centre $\\Omega(a; b)$, rayon $R > 0$ :** $(x - a)^2 + (y - b)^2 = R^2$ ; paramétrique : $\\begin{cases} x = a + R\\cos\\theta \\\\ y = b + R\\sin\\theta \\end{cases}$ ($\theta \\in \\mathbb{R}$).\n" +
            "• **Diamètre $[AB]$ :** $M(x;y) \\in \\mathcal{C} \\iff \\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0 \\iff (x-x_A)(x-x_B) + (y-y_A)(y-y_B) = 0$.\n" +
            "• **Forme générale $x^2 + y^2 + ax + by + c = 0$ :** En posant $k = a^2 + b^2 - 4c$, c'est un cercle de centre $\\Omega(-\\frac{a}{2}; -\\frac{b}{2})$ et rayon $R = \\frac{\\sqrt{k}}{2}$ si $k > 0$, réduit au point $\\Omega$ si $k = 0$, et l'ensemble vide $\\emptyset$ si $k < 0$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Déterminer l'équation du cercle de diamètre $[AB]$ avec $A(-1; 3)$ et $B(5; 1)$.\n` +
              "2) Vérifier que $M_0(5; 3)$ appartient au cercle $(x - 2)^2 + (y + 1)^2 = 25$, puis trouver l'équation de la tangente en $M_0$.\n" +
              "3) Résoudre graphiquement le système : $(x-1)^2 + y^2 \\le 4$ et $x + y - 1 \\ge 0$.",
          ].join("<br><br>"),
          cours: [
            `${green("Tangente et intersection droite–cercle :")}\n` +
              "• **Tangente en $M_0 \\in \\mathcal{C}$ :** $M \\in (T) \\iff \\overrightarrow{M_0 M} \\cdot \\overrightarrow{\\Omega M_0} = 0$.\n" +
              "• **Position relative avec $(D)$ :** On compare $d = d(\\Omega, (D))$ et $R$ :\n" +
              "  – $d > R \\implies (D) \\cap \\mathcal{C} = \\emptyset$ (extérieure) ;\n" +
              "  – $d = R \\implies (D)$ est **tangente** à $\\mathcal{C}$ (1 point d'intersection) ;\n" +
              "  – $d < R \\implies (D)$ est **sécante** à $\\mathcal{C}$ en 2 points.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Identifier l'ensemble $(E) : x^2 + y^2 - 6x + 4y + 9 = 0$ et calculer la distance de son centre à $(D) : 4x - 3y + 2 = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer les équations des deux tangentes au cercle $(x - 1)^2 + (y - 2)^2 = 5$ passant par $A(4; 3)$ (ou parallèles à $2x + y - 1 = 0$).\n" +
            "• **Exercice 3 :** Étudier l'intersection de $(C) : x^2 + y^2 - 2x - 4y - 4 = 0$ et $(D) : x + y - 4 = 0$, et trouver les coordonnées des points d'intersection.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Déterminer l'équation du cercle circonscrit au triangle $ABC$ avec $A(1; 0)$, $B(5; 0)$ et $C(3; 4)$, puis déterminer la tangente à ce cercle en $C$.",
        ].join("<br><br>")
      ),
    ],
  },
];
