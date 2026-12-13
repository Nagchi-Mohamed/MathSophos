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
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S1: FicheSeedRecord[] = [
  // 1SM-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître une proposition, une fonction propositionnelle et manipuler les quantificateurs $\\forall$ et $\\exists$ (y compris leur négation).\n- Utiliser les connecteurs logiques ($\\neg, \\land, \\lor, \\implies, \\iff$), établir des tables de vérité et appliquer les lois de Morgan.\n- Choisir et appliquer le mode de raisonnement adapté : déduction directe, contre-exemple, contraposition, disjonction des cas, raisonnement par l'absurde et récurrence.",
    programContents:
      "- Propositions, fonctions propositionnelles, quantificateurs universel ($\\forall$) et existentiel ($\\exists$).\n- Opérations logiques : négation, conjonction, disjonction, implication, équivalence.\n- Lois logiques et lois de Morgan.\n- Modes de raisonnement mathématique (dont le principe de récurrence).",
    pedagogicalGuidelines:
      "Réinvestir systématiquement ces modes de raisonnement dans tous les chapitres de l'année (ensembles, suites, arithmétique). La logique formelle du premier ordre universitaire est hors programme.",
    prerequisites:
      "- Ensembles de nombres, calcul algébrique, équations et ordre dans $\\mathbb{R}$ (TC).",
    extensions:
      "- Ensembles et applications, suites numériques, arithmétique dans $\\mathbb{Z}$ (1BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Partir d'énoncés mathématiques vrais ou faux pour définir proposition, fonction propositionnelle et montrer le rôle fondamental des quantificateurs (ordre de $\\forall$ et $\\exists$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Proposition et fonction propositionnelle :")}\n${red("2) Quantificateurs et négation :")}`,
          evalEnseignant:
            "- Proposer des traductions d'énoncés en langage symbolique et leur négation.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer le sens et la valeur de vérité des deux assertions suivantes :\n` +
            "$P_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}) : y = x + 1$ et $P_2 : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}) : y = x + 1$.\n" +
            "Comment nier l'énoncé « Tous les élèves de la classe aiment les mathématiques » ?",
          `${red("Application :")} Déterminer la valeur de vérité puis écrire la négation des propositions suivantes :\n` +
            "$P : (\\forall x \\in \\mathbb{R})\\; x^2 + x + 1 > 0$ ; $Q : (\\exists n \\in \\mathbb{N})\\; n^2 - n = 6$ ; $R : (\\forall x \\in \\mathbb{R}^*)\\; x + \\frac{1}{x} \\ge 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Proposition et fonction propositionnelle :")}`,
          `${green("Définition :")} Une **proposition** est un énoncé mathématique auquel on peut attribuer sans ambiguïté une valeur de vérité : Vrai ($V$ ou $1$) ou Faux ($F$ ou $0$). Une **fonction propositionnelle** $P(x)$ dépend d'une variable $x \\in E$ et devient une proposition dès qu'on fixe $x$ ou qu'on quantifie $x$.`,
          `${red("2) Quantificateurs et règles de négation :")}`,
          "• **Quantificateur universel ($\\forall$) :** « pour tout $x \\in E, P(x)$ » ; sa négation est **$\\exists x \\in E, \\overline{P(x)}$**.\n" +
            "• **Quantificateur existentiel ($\\exists$) :** « il existe au moins un $x \\in E$ tel que $P(x)$ » ; sa négation est **$\\forall x \\in E, \\overline{P(x)}$**.\n" +
            "• **Attention à l'ordre :** On ne peut permuter $\\forall$ et $\\exists$ que s'ils sont de même nature ; sinon le sens change.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir les tables de vérité des connecteurs $\\land, \\lor, \\implies, \\iff$, dégager les lois de Morgan et la contraposée $\\overline{Q} \\implies \\overline{P}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Connecteurs logiques et lois logiques :")}`,
          evalEnseignant:
            "- Proposer des équivalences logiques à prouver par table de vérité et des négations d'implications.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dresser la table de vérité de $(P \\implies Q)$ et celle de $(\\overline{P} \\lor Q)$, puis celle de $(\\overline{Q} \\implies \\overline{P})$. Que remarque-t-on ?`,
          `${red("Application :")} Écrire la négation puis la contraposée de : « $\\forall x, y \\in \\mathbb{R},\\; x \\neq y \\implies x^2 + x \\neq y^2 + y$ » (est-elle vraie ?).`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Connecteurs logiques et lois de Morgan :")}`,
          "• **Conjonction ($P \\land Q$)** : vraie ssi $P$ et $Q$ sont vraies. **Disjonction ($P \\lor Q$)** : fausse ssi $P$ et $Q$ sont fausses.\n" +
            "• **Lois de Morgan :** $\\overline{P \\land Q} \\iff \\overline{P} \\lor \\overline{Q}$ et $\\overline{P \\lor Q} \\iff \\overline{P} \\land \\overline{Q}$.\n" +
            "• **Implication ($P \\implies Q$) :** équivalente à $\\overline{P} \\lor Q$ ; elle n'est **fausse que si $P$ est vraie et $Q$ est fausse**. Sa négation est **$P \\land \\overline{Q}$**.\n" +
            "• **Contraposée :** $(P \\implies Q) \\iff (\\overline{Q} \\implies \\overline{P})$. **Équivalence :** $(P \\iff Q) \\iff [(P \\implies Q) \\land (Q \\implies P)]$.",
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Mettre en œuvre chaque type de raisonnement sur des théorèmes célèbres (contraposition, absurde pour $\\sqrt{2} \\notin \\mathbb{Q}$, récurrence sur les sommes).",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("4) Les modes de raisonnement :")}`,
          evalEnseignant:
            "- Proposer un exercice mettant en jeu disjonction des cas, absurde et récurrence.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Démontrer :\n` +
            "1) Par disjonction des cas : $\\forall n \\in \\mathbb{N},\\; \\frac{n(n+1)}{2} \\in \\mathbb{N}$.\n" +
            "2) Par récurrence : $\\forall n \\in \\mathbb{N}^*,\\; \\sum_{k=1}^n k = \\frac{n(n+1)}{2}$.",
          `${red("Application :")} 1) Montrer par l'absurde que $\\forall n \\in \\mathbb{N},\\; \\sqrt{n^2 + 1} \\notin \\mathbb{N}^*$ (ou $\\frac{n}{n+1} \\neq 1$).\n` +
            "2) Démontrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 3 \\mid (4^n - 1)$.",
        ].join("<br><br>"),
        cours: [
          `${red("4) Principaux modes de raisonnement :")}`,
          "• **Contre-exemple :** Pour prouver que $(\\forall x \\in E, P(x))$ est fausse, on exhibe un $x_0 \\in E$ vérifiant $\\overline{P(x_0)}$.\n" +
            "• **Contraposition :** Pour prouver $P \\implies Q$, on prouve $\\overline{Q} \\implies \\overline{P}$.\n" +
            "• **Absurde :** Pour prouver $P$, on suppose $\\overline{P}$ vraie et on aboutit à une contradiction ($R \\land \\overline{R}$).\n" +
            "• **Disjonction des cas :** On partage l'ensemble d'étude en sous-cas exhaustifs.\n" +
            "• **Récurrence :** Pour prouver $\\forall n \\ge n_0, P(n)$ : 1) *Initialisation* ($P(n_0)$ vraie) ; 2) *Hérédité* ($\\forall n \\ge n_0,\\; P(n) \\implies P(n+1)$) ; 3) *Conclusion*.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices variés mobilisant les raisonnements par équivalences successives, absurde ($\\sqrt{3} \\notin \\mathbb{Q}$), contraposition et récurrence."
      ),
    ],
  },

  // 1SM-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Ensembles et applications",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Écrire un ensemble en compréhension ou en extension et manipuler inclusion, égalité, intersection, réunion, complémentaire, différence symétrique et produit cartésien.\n- Démontrer les propriétés ensemblistes (distributivité, lois de Morgan) en utilisant la logique.\n- Déterminer l'image directe $f(A)$ et l'image réciproque $f^{-1}(B)$ d'une partie.\n- Étudier l'injectivité, la surjectivité, la bijectivité d'une application et déterminer la composée $g \\circ f$ et la réciproque $f^{-1}$.",
    programContents:
      "- Ensembles : compréhension/extension, $\\mathcal{P}(E)$, opérations ($\\cap, \\cup, \\bar{A}, A\\setminus B, A\\Delta B, E\\times F$), lois de Morgan.\n- Applications : définition, restriction, prolongement, image directe et image réciproque.\n- Injection, surjection, bijection et application réciproque $f^{-1}$.\n- Composition de deux applications et bijection composée $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
    pedagogicalGuidelines:
      "Démontrer les propriétés fondamentales (composition d'injections, de bijections) à l'aide des quantificateurs vus dans la leçon de logique. Le théorème de Cantor-Bernstein et les cardinaux infinis sont hors programme.",
    prerequisites:
      "- Notions de logique (1BAC SM).",
    extensions:
      "- Dénombrement (1BAC SM S2), structures algébriques (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Formaliser les écritures d'ensembles et démontrer la double inclusion pour les identités ensemblistes (Morgan, distributivité).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Ensembles, inclusion et $\\mathcal{P}(E)$ :")}\n${red("2) Opérations sur les ensembles ($\\cap, \\cup, \\bar{A}, \\Delta, \\times$) :")}`,
          evalEnseignant:
            "- Proposer des preuves d'égalités ensemblistes par double inclusion ou équivalences logiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $E = \\{1; 2; 3\\}$. Écrire en extension $\\mathcal{P}(E)$ et déterminer son nombre d'éléments.\n` +
            "Démontrer par équivalence logique que pour toutes parties $A, B \\subset E$ : $\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}$.",
          `${red("Application :")} Soient $A, B, C \\in \\mathcal{P}(E)$. Montrer que : $A \\cap B = A \\cap C \\text{ et } A \\cup B = A \\cup C \\implies B = C$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Ensembles et parties :")}`,
          "• $A \\subset B \\iff (\\forall x,\\; x \\in A \\implies x \\in B)$ ; $A = B \\iff (A \\subset B \\land B \\subset A)$.\n" +
            "• **Ensemble des parties $\\mathcal{P}(E)$ :** $A \\in \\mathcal{P}(E) \\iff A \\subset E$. (Toujours $\\emptyset \\in \\mathcal{P}(E)$ et $E \\in \\mathcal{P}(E)$).",
          `${red("2) Opérations dans $\\mathcal{P}(E)$ :")}`,
          "• $A \\cap B = \\{x \\in E / x \\in A \\land x \\in B\\}$ ; $A \\cup B = \\{x \\in E / x \\in A \\lor x \\in B\\}$ ; $\\bar{A} = E \\setminus A$.\n" +
            "• **Différence symétrique :** $A \\Delta B = (A \\setminus B) \\cup (B \\setminus A) = (A \\cup B) \\setminus (A \\cap B)$.\n" +
            "• **Lois de Morgan :** $\\overline{A \\cap B} = \\bar{A} \\cup \\bar{B}$ et $\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Distinguer fonction et application, puis définir image directe $f(A)$ et image réciproque $f^{-1}(B)$ avec exemples graphiques.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Applications : image directe et image réciproque :")}`,
          evalEnseignant:
            "- Proposer des calculs de $f(A)$ et $f^{-1}(B)$ sur des applications de $\\mathbb{R}$ dans $\\mathbb{R}$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = x^2$. Déterminer $f([-1; 2])$, $f^{-1}([1; 4])$ et $f^{-1}([-2; -1])$.`,
          `${red("Application :")} Soit $f : E \\to F$ et $A, B \\subset E$. Montrer que $f(A \\cap B) \\subset f(A) \\cap f(B)$, et donner un contre-exemple à l'égalité.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Applications, image directe et image réciproque :")}`,
          "• Une **application** $f : E \\to F$ associe à **tout** $x \\in E$ un **unique** élément $y = f(x) \\in F$.\n" +
            "• **Image directe ($A \\subset E$) :** $f(A) = \\{f(x) / x \\in A\\} \\subset F$, i.e. $y \\in f(A) \\iff \\exists x \\in A,\\; y = f(x)$.\n" +
            "• **Image réciproque ($B \\subset F$) :** $f^{-1}(B) = \\{x \\in E / f(x) \\in B\\} \\subset E$ (attention : $f^{-1}(B)$ existe toujours même si $f$ n'est pas bijective !).",
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Caractériser injection, surjection et bijection par le nombre d'antécédents de tout $y \\in F$, puis démontrer la bijection composée.",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("4) Injection, surjection, bijection et composition :")}`,
          evalEnseignant:
            "- Proposer des études d'injectivité/surjectivité (homographiques, second degré restreint) et recherche de $f^{-1}$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f : \\mathbb{R} \\setminus \\{1\\} \\to \\mathbb{R} \\setminus \\{2\\}$ définie par $f(x) = \\frac{2x + 3}{x - 1}$. Résoudre l'équation $f(x) = y$ d'inconnue $x$ pour tout $y \\in \\mathbb{R} \\setminus \\{2\\}$. Conclure.`,
          `${red("Application :")} 1) Montrer que $g : \\mathbb{R} \\to ]-1; 1[$ définie par $g(x) = \\frac{x}{1 + |x|}$ est bijective et déterminer $g^{-1}$.\n` +
            "2) Démontrer que si $f : E \\to F$ et $g : F \\to G$ sont injectives, alors $g \\circ f$ est injective.",
        ].join("<br><br>"),
        cours: [
          `${red("4) Injection, surjection, bijection :")}`,
          "• **$f$ injective :** $\\forall x_1, x_2 \\in E,\\; f(x_1) = f(x_2) \\implies x_1 = x_2$ (tout $y \\in F$ a **au plus un** antécédent).\n" +
            "• **$f$ surjective :** $\\forall y \\in F,\\; \\exists x \\in E,\\; f(x) = y$ (tout $y \\in F$ a **au moins un** antécédent, soit $f(E) = F$).\n" +
            "• **$f$ bijective :** à la fois injective et surjective ($\forall y \\in F,\\; \\exists! x \\in E,\\; f(x) = y$). Elle admet alors une **bijection réciproque** $f^{-1} : F \\to E$ telle que $f^{-1} \\circ f = \\text{Id}_E$ et $f \\circ f^{-1} = \\text{Id}_F$.\n" +
            "• **Composée de bijections :** $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des problèmes sur les applications dans $\\mathbb{N}$, $\\mathbb{Z}$ ou $\\mathbb{R}^2$, la preuve de $(f \\text{ et } g \\text{ bijectives} \\implies g\\circ f \\text{ bijective})$ et les involutions ($f \\circ f = \\text{Id}$)."
      ),
    ],
  },

  // 1SM-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Généralités sur les fonctions",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier si une fonction est majorée, minorée ou bornée et comparer deux fonctions algébriquement.\n- Déterminer la composée $g \\circ f$ de deux fonctions et en étudier le sens de variation.\n- Démontrer qu'une droite $x = a$ est axe de symétrie ou qu'un point $\\Omega(a;b)$ est centre de symétrie d'une courbe, et étudier la périodicité.\n- Représenter et étudier la fonction partie entière $E(x)$ et $x \\mapsto \\sqrt{ax+b}$.",
    programContents:
      "- Fonctions majorées, minorées, bornées et extrema.\n- Périodicité, axe de symétrie $x = a$ et centre de symétrie $\\Omega(a; b)$.\n- Composition de deux fonctions : domaine et monotonie.\n- Fonctions de référence : $x \\mapsto \\sqrt{ax+b}$, $x \\mapsto ax^3$, et fonction partie entière $E(x)$.",
    pedagogicalGuidelines:
      "Utiliser les caractérisations $f(2a-x)=f(x)$ et $f(2a-x)+f(x)=2b$ pour axe et centre de symétrie. Les limites et dérivées ne sont vues qu'au second semestre.",
    prerequisites:
      "- Généralités sur les fonctions (TC), logique, applications (1BAC SM).",
    extensions:
      "- Suites numériques (1BAC SM S1), limites et dérivation (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Formaliser majoration, minoration, bornitude avec les quantificateurs, puis étudier périodicité, axes et centres de symétrie.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonctions majorées, minorées, bornées :")}\n${red("2) Symétries et périodicité :")}`,
          evalEnseignant:
            "- Proposer des encadrements de fonctions et des preuves d'axe/centre de symétrie.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^2}{x^2 + 1}$ sur $\\mathbb{R}$. Montrer que $\\forall x \\in \\mathbb{R},\\; 0 \\le f(x) < 1$. $1$ est-il un maximum de $f$ ?\n` +
            "Soit $g(x) = x^2 - 4x + 5$. Calculer $g(4 - x)$ et conclure pour la droite $x = 2$.",
          `${red("Application :")} 1) Montrer que $h(x) = \\frac{2x - 1}{x + 3}$ admet $\\Omega(-3; 2)$ comme centre de symétrie.\n` +
            "2) Montrer que $k(x) = \\cos(2x) + \\sin^2 x$ est $\\pi$-périodique.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Fonctions majorées, minorées, bornées :")}`,
          "• $f$ **majorée** sur $I \\iff \\exists M \\in \\mathbb{R},\\; \\forall x \\in I,\\; f(x) \\le M$.\n" +
            "• $f$ **minorée** sur $I \\iff \\exists m \\in \\mathbb{R},\\; \\forall x \\in I,\\; f(x) \\ge m$.\n" +
            "• $f$ **bornée** sur $I \\iff \\exists K > 0,\\; \\forall x \\in I,\\; |f(x)| \\le K$.",
          `${red("2) Axe de symétrie, centre de symétrie et périodicité :")}`,
          "• **Axe $x = a$ :** $\\forall x \\in D_f,\\; (2a - x) \\in D_f \\text{ et } f(2a - x) = f(x)$.\n" +
            "• **Centre $\\Omega(a; b)$ :** $\\forall x \\in D_f,\\; (2a - x) \\in D_f \\text{ et } f(2a - x) + f(x) = 2b$.\n" +
            "• **Période $T > 0$ :** $\\forall x \\in D_f,\\; (x \\pm T) \\in D_f \\text{ et } f(x + T) = f(x)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir la composée $g \\circ f$, son domaine et démontrer la règle des variations de $g \\circ f$, puis tracer la fonction en escalier $E(x)$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Composée de deux fonctions et monotonie :")}\n${red("4) Fonction partie entière $E(x)$ :")}`,
          evalEnseignant:
            "- Proposer des décompositions de fonctions composées pour étudier leurs variations et des équations avec $E(x)$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Décomposer $h(x) = \\sqrt{x^2 - 4x + 5}$ en $g \\circ f$ et en déduire ses variations sur $]-\\infty; 2]$ et $[2; +\\infty[$.\n` +
            "Tracer la courbe de $x \\mapsto E(x)$ sur $[-2; 3[$." +
            ggbBlock({
              type: "plot",
              caption: "Courbe en escalier de la fonction partie entière E(x) et parabole x^2",
              xMin: -2.5,
              xMax: 3.5,
              yMin: -2.5,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "floor(x)", label: "E(x)", color: "#dc2626" },
                { expr: "x^2", label: "x^2", color: "#2563eb" },
              ],
            }),
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ : $E(2x - 1) = 3$, puis étudier les variations de $f(x) = \\frac{1}{\\sqrt{x^2 + 1}}$ sur $\\mathbb{R}^+$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Composée $g \\circ f$ :")}`,
          "• $D_{g \\circ f} = \\{x \\in D_f / f(x) \\in D_g\\}$ et $(g \\circ f)(x) = g(f(x))$.\n" +
            "• **Monotonie (sur $I \\subset D_f$ avec $f(I) \\subset J \\subset D_g$) :** Si $f$ et $g$ ont **le même sens de variation** sur $I$ et $J$, alors $g \\circ f$ est **croissante** sur $I$ ; si elles ont des sens **contraires**, $g \\circ f$ est **décroissante** sur $I$.",
          `${red("4) Fonction partie entière $E(x)$ :")}`,
          "Pour tout $x \\in \\mathbb{R}$, $E(x)$ (ou $\\lfloor x \\rfloor$) est l'unique entier relatif $n \\in \\mathbb{Z}$ tel que **$n \\le x < n + 1$** (ou $x - 1 < E(x) \\le x$). Elle est croissante sur $\\mathbb{R}$ et constante par morceaux sur $[n; n+1[$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant bornitude, comparaison de courbes, variations de composées et équations/inéquations avec $E(x)$."
      ),
    ],
  },

  // 1SM-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les termes d'une suite explicite ou définie par récurrence $u_{n+1} = f(u_n)$.\n- Démontrer par récurrence qu'une suite est majorée, minorée ou bornée.\n- Étudier la monotonie d'une suite ($u_{n+1} - u_n$ ou récurrence).\n- Maîtriser les suites arithmétiques et géométriques (terme général, somme de termes consécutifs) et utiliser une suite auxiliaire.",
    programContents:
      "- Génération d'une suite numérique (formule explicite, relation de récurrence).\n- Suites majorées, minorées, bornées.\n- Monotonie d'une suite.\n- Suites arithmétiques et suites géométriques (caractérisation, terme général, somme).",
    pedagogicalGuidelines:
      "La notion de limite ou de convergence d'une suite n'est introduite qu'en 2ème Baccalauréat : ne jamais utiliser $\\lim u_n$ en 1BAC.",
    prerequisites:
      "- Notions de logique (récurrence), généralités sur les fonctions (1BAC SM).",
    extensions:
      "- Limites de suites numériques (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Définir les suites récurrentes et utiliser le raisonnement par récurrence pour établir des encadrements et étudier la monotonie.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Généralités et suites majorées/minorées/bornées :")}\n${red("2) Monotonie d'une suite :")}`,
          evalEnseignant:
            "- Proposer des suites homographiques récurrentes $u_{n+1} = \\frac{au_n+b}{cu_n+d}$ à borner et étudier en monotonie.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 1$.\n` +
            "1) Calculer $u_1, u_2, u_3$.\n2) Démontrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n \\ge 2$ (ou $u_n = 2$ ! Prenons $u_0 = 0$ : montrer $0 \\le u_n < 2$).\n" +
            "3) Calculer $u_{n+1} - u_n$ et en déduire la monotonie de $(u_n)$.",
          `${red("Application :")} Soit $v_0 = 1$ et $v_{n+1} = \\sqrt{2 + v_n}$. Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 1 \\le v_n < 2$, puis montrer que $(v_n)$ est croissante.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Suites majorées, minorées, bornées :")}`,
          "Une suite $(u_n)_{n\\ge n_0}$ est :\n" +
            "• **majorée** s'il existe $M \\in \\mathbb{R}$ tel que $\\forall n \\ge n_0,\\; u_n \\le M$ ;\n" +
            "• **minorée** s'il existe $m \\in \\mathbb{R}$ tel que $\\forall n \\ge n_0,\\; u_n \\ge m$ ;\n" +
            "• **bornée** si elle est à la fois majorée et minorée ($\\exists K>0,\\; |u_n|\\le K$).",
          `${red("2) Monotonie d'une suite :")}`,
          "• $(u_n)$ est **croissante** ssi $\\forall n \\ge n_0,\\; u_{n+1} - u_n \\ge 0$ (resp. **décroissante** ssi $u_{n+1} - u_n \\le 0$).\n" +
            "• Si $\\forall n, u_n > 0$, on peut comparer $\\frac{u_{n+1}}{u_n}$ à $1$.\n" +
            "• Si $u_{n+1} = f(u_n)$, si $f$ est croissante sur $I$ contenant les $u_n$, la monotonie de $(u_n)$ dépend du signe de $u_1 - u_0$ (par récurrence).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer les formules du terme général et de la somme des termes pour les suites arithmétiques et géométriques, et traiter la méthode des suites auxiliaires.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Suites arithmétiques :")}\n${red("4) Suites géométriques :")}`,
          evalEnseignant:
            "- Proposer des suites arithmético-géométriques et homographiques ramenées à une suite géométrique ou arithmétique auxiliaire.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 0$ et $u_{n+1} = \\frac{1}{2}u_n + 1$. On pose $v_n = u_n - 2$.\n` +
            "1) Montrer que $(v_n)$ est géométrique de raison $q = \\frac{1}{2}$.\n" +
            "2) Exprimer $v_n$ puis $u_n$ en fonction de $n$, et calculer $S_n = \\sum_{k=0}^n u_k$.",
          `${red("Application :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{u_n}{1 + 2u_n}$. On pose $v_n = \\frac{1}{u_n}$. Montrer que $(v_n)$ est arithmétique et en déduire $u_n$ en fonction de $n$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Suites arithmétiques :")}`,
          "• **Définition :** $\\forall n,\\; u_{n+1} - u_n = r$ ($r$ est la **raison**).\n" +
            "• **Terme général :** $u_n = u_p + (n - p)r$ (en particulier $u_n = u_0 + nr$).\n" +
            "• **Somme :** $\\sum_{k=p}^n u_k = (n - p + 1) \\times \\frac{u_p + u_n}{2}$.",
          `${red("4) Suites géométriques :")}`,
          "• **Définition :** $\\forall n,\\; v_{n+1} = q \\cdot v_n$ ($q$ est la **raison**).\n" +
            "• **Terme général :** $v_n = v_p \\cdot q^{n - p}$ (en particulier $v_n = v_0 \\cdot q^n$).\n" +
            "• **Somme ($q \\neq 1$) :** $\\sum_{k=p}^n v_k = v_p \\cdot \\frac{1 - q^{n - p + 1}}{1 - q}$ (si $q = 1$, la somme vaut $(n-p+1)v_p$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de synthèse sur les suites récurrentes (monotonie par récurrence, somme télescopique, suites auxiliaires, problèmes financiers/démographiques)."
      ),
    ],
  },

  // 1SM-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le barycentre dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer l'existence, la position et les coordonnées du barycentre de 2, 3 ou 4 points pondérés ($\\sum \\alpha_i \\neq 0$).\n- Utiliser l'homogénéité, l'associativité et la formule de réduction $\\sum \\alpha_i \\overrightarrow{MA_i} = (\\sum \\alpha_i)\\overrightarrow{MG}$.\n- Appliquer le barycentre pour démontrer l'alignement de points, le concours de droites et déterminer des ensembles de points du plan.",
    programContents:
      "- Barycentre de 2, 3 ou 4 points pondérés.\n- Homogénéité et isobarycentre.\n- Propriété caractéristique et réduction vectorielle.\n- Associativité du barycentre et coordonnées analytiques.\n- Applications géométriques (concours, ensembles de points).",
    pedagogicalGuidelines:
      "Traiter les ensembles de points du type $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$ ou $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = \\|\\gamma\\overrightarrow{MC}+\\delta\\overrightarrow{MD}\\|$.",
    prerequisites:
      "- Calcul vectoriel dans le plan (TC).",
    extensions:
      "- Produit scalaire analytique (1BAC SM) et géométrie dans l'espace (1BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la notion d'équilibre (levier d'Archimède) pour définir le barycentre de 2 puis de 3 points pondérés et démontrer existence et unicité.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Barycentre de 2 et 3 points pondérés :")}\n${red("2) Homogénéité et propriété de réduction :")}`,
          evalEnseignant:
            "- Proposer des constructions géométriques de barycentres et des réductions de sommes vectorielles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $(A; \\alpha)$ et $(B; \\beta)$ deux points pondérés avec $\\alpha + \\beta \\neq 0$. Montrer qu'il existe un unique point $G$ tel que $\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} = \\vec{0}$, et exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Barycentre G de (A;1) et (B;2) : AG = (2/3) AB",
              xRange: [-0.8, 5.8],
              yRange: [-1.2, 1.8],
              ggbCommands: [
                "A=(0.5,0)",
                "B=(5.0,0)",
                "G=(3.5,0)",
                "s = Segment(A,B)",
                "SetColor(G,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Construire $G = \\text{Bar}\\{(A; 2), (B; -5)\\}$, puis réduire $\\vec{u}(M) = 2\\overrightarrow{MA} - 5\\overrightarrow{MB}$ et $\\vec{v}(M) = 2\\overrightarrow{MA} - 2\\overrightarrow{MB}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et existence :")}`,
          "Soient $(A_1; \\alpha_1), \\dots, (A_n; \\alpha_n)$ des points pondérés ($n \\le 4$). Si **$\\sum_{i=1}^n \\alpha_i \\neq 0$**, il existe un unique point $G$ appelé **barycentre** du système tel que :\n" +
            "$$\\sum_{i=1}^n \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$$",
          `${red("2) Homogénéité et réduction vectorielle :")}`,
          "• **Homogénéité :** Multiplier tous les poids par un réel $k \\neq 0$ ne change pas le barycentre.\n" +
            "• **Réduction :** Pour tout point $M$ du plan, $\\sum_{i=1}^n \\alpha_i \\overrightarrow{MA_i} = \\left(\\sum_{i=1}^n \\alpha_i\\right)\\overrightarrow{MG}$. (Si $\\sum \\alpha_i = 0$, la somme vectorielle est indépendante de $M$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir l'associativité du barycentre (barycentre partiel) pour prouver des concours de droites, puis déterminer les coordonnées analytiques et lieux géométriques.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Associativité et coordonnées du barycentre :")}\n${red("4) Ensembles de points :")}`,
          evalEnseignant:
            "- Proposer des exercices de concours de droites et d'ensembles de points (cercles, médiatrices).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle et $G = \\text{Bar}\\{(A;1), (B;2), (C;3)\\}$. Soit $I = \\text{Bar}\\{(B;2), (C;3)\\}$, $J = \\text{Bar}\\{(A;1), (C;3)\\}$ et $K = \\text{Bar}\\{(A;1), (B;2)\\}$. Montrer que $(AI), (BJ), (CK)$ sont concourantes en $G$.`,
          `${red("Application :")} 1) Soient $A(1; 2)$, $B(-3; 4)$, $C(5; 0)$. Calculer les coordonnées de $G = \\text{Bar}\\{(A; 2), (B; 1), (C; -1)\\}$.\n` +
            "2) Déterminer l'ensemble des points $M$ vérifiant $\\|2\\overrightarrow{MA} + \\overrightarrow{MB}\\| = 3\\|\\overrightarrow{MC} + \\overrightarrow{MD}\\|$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Associativité et coordonnées :")}`,
          "• **Associativité :** On ne change pas le barycentre de plusieurs points en remplaçant certains d'entre eux (de somme des poids non nulle) par leur barycentre partiel affecté de la somme de leurs poids.\n" +
            "• **Coordonnées :** Dans un repère, $x_G = \\frac{\\sum \\alpha_i x_{A_i}}{\\sum \\alpha_i}$ et $y_G = \\frac{\\sum \\alpha_i y_{A_i}}{\\sum \\alpha_i}$.",
          `${red("4) Ensembles de points :")}`,
          "Grâce à la réduction $\\sum \\alpha_i \\overrightarrow{MA_i} = (\\sum \\alpha_i)\\overrightarrow{MG}$, l'égalité $\\|\\sum \\alpha_i \\overrightarrow{MA_i}\\| = k$ se ramène à $MG = r$ (cercle de centre $G$ et de rayon $r$) ou $MG = MG'$ (médiatrice de $[GG']$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de démonstration de concours de droites dans un quadrilatère, d'alignement avec un paramètre et de lieux géométriques."
      ),
    ],
  },

  // 1SM-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Produit scalaire dans le plan",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire $\\vec{u} \\cdot \\vec{v} = xx' + yy'$, la norme et les angles (dont $\\cos\\theta$ et $\\sin\\theta$ via $\\det$) dans un repère orthonormé.\n- Caractériser une droite par un point et un vecteur normal $\\vec{n}(a;b)$ et calculer la distance d'un point à une droite.\n- Déterminer l'équation cartésienne et la représentation paramétrique d'un cercle, la tangente à un cercle et étudier l'intersection droite-cercle et les régions d'un disque.",
    programContents:
      "- Expression analytique du produit scalaire, norme et orthogonalité.\n- Expression trigonométrique de $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n- Droite définie par un vecteur normal ; distance d'un point à une droite.\n- Étude analytique du cercle : équation cartésienne, représentation paramétrique, tangente, intersection droite-cercle, intérieur/extérieur d'un cercle.",
    pedagogicalGuidelines:
      "Inclure l'étude des inéquations décrivant l'intérieur ou l'extérieur d'un disque ($x^2+y^2+ax+by+c \\le 0$). Les coniques sont hors programme.",
    prerequisites:
      "- Produit scalaire (TC), droite dans le plan (TC).",
    extensions:
      "- Calcul trigonométrique ($\cos(a-b)$ en 1BAC SM S2), produit scalaire dans l'espace.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir l'expression analytique $xx' + yy'$ dans une base orthonormée, puis définir vecteur normal et démontrer la formule de distance point-droite.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Expression analytique du produit scalaire et angles :")}\n${red("2) Vecteur normal et distance d'un point à une droite :")}`,
          evalEnseignant:
            "- Proposer des calculs d'angles, d'équations de hauteurs/médiatrices et de distances point-droite.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthonormé direct $(O;\\vec{i};\\vec{j})$, soient $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$. En développant $(x\\vec{i}+y\\vec{j})\\cdot(x'\\vec{i}+y'\\vec{j})$, trouver $\\vec{u}\\cdot\\vec{v}$.\n` +
            "Soit $(D) : ax + by + c = 0$ et $A(x_A; y_A)$. Montrer que le projeté orthogonal $H$ de $A$ sur $(D)$ vérifie $\\overrightarrow{AH} = \\lambda\\vec{n}$ avec $\\vec{n}(a;b)$, et en déduire $AH = d(A, (D))$.",
          `${red("Application :")} Soient $A(1; 3)$, $B(-2; 1)$ et $(D) : 3x - 4y + 2 = 0$.\n` +
            "1) Déterminer l'équation de la droite $(\\Delta)$ passant par $A$ et perpendiculaire à $(D)$.\n" +
            "2) Calculer $d(A, (D))$ et la mesure de $\\widehat{AOB}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Expression analytique dans un repère orthonormé direct :")}`,
          "Pour $\\vec{u}(x; y)$ et $\\vec{v}(x'; y')$ :\n" +
            "• **Produit scalaire :** $\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ; **Norme :** $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$.\n" +
            "• **Cosinus et sinus de l'angle $(\\widehat{\\vec{u}, \\vec{v}})$ :** $\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ et $\\sin\\theta = \\frac{\\det(\\vec{u},\\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$.",
          `${red("2) Vecteur normal et distance point-droite :")}`,
          "• Le vecteur $\\vec{n}(a; b)$ est **normal** (orthogonal) à $(D) : ax + by + c = 0$.\n" +
            "• **Distance de $A(x_A; y_A)$ à $(D)$ :**\n" +
            "$$d(A, (D)) = \\frac{|a x_A + b y_A + c|}{\\sqrt{a^2 + b^2}}$$",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir l'équation cartésienne du cercle (centre-rayon et diamètre $[AB]$), la forme canonique pour reconnaître un cercle, puis étudier tangente et positions relatives droite-cercle.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Étude analytique du cercle :")}\n${red("4) Tangente et positions relatives droite-cercle :")}`,
          evalEnseignant:
            "- Proposer des reconnaissances d'équations de cercles, des équations de tangentes et des intersections droite-cercle.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer l'ensemble des points $M(x; y)$ vérifiant $x^2 + y^2 - 4x + 6y - 3 = 0$, puis étudier son intersection avec $(D) : x + y - 3 = 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Cercle (x-2)^2 + (y+3)^2 = 16 et tangente / sécante",
              xRange: [-3, 7],
              yRange: [-8, 3],
              showAxes: true,
              showGrid: true,
              ggbCommands: [
                "O=(2,-3)",
                "c = Circle(O, 4)",
                "A=(0,3)",
                "B=(6,-3)",
                "d = Line(A,B)",
                "SetColor(c, \"#2563eb\")",
                "SetColor(d, \"#dc2626\")",
              ],
            }),
          `${red("Application :")} Soit $\\mathcal{C}$ le cercle de centre $\\Omega(1; 2)$ et de rayon $R = 5$. Vérifier que $A(4; 6) \\in \\mathcal{C}$ et déterminer l'équation de la tangente à $\\mathcal{C}$ en $A$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Équation cartésienne et paramétrique du cercle :")}`,
          "• Cercle $\\mathcal{C}(\\Omega(a; b), R)$ : **$(x - a)^2 + (y - b)^2 = R^2$**.\n" +
            "• Cercle de diamètre $[AB]$ : $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0 \\iff (x-x_A)(x-x_B) + (y-y_A)(y-y_B) = 0$.\n" +
            "• **Paramétrique :** $\\begin{cases} x = a + R\\cos\\theta \\\\ y = b + R\\sin\\theta \\end{cases}$ ($\\theta \\in \\mathbb{R}$).",
          `${red("4) Tangente et position relative avec une droite $(D)$ :")}`,
          "Soit $d = d(\\Omega, (D))$ :\n" +
            "• $d > R \\implies (D) \\cap \\mathcal{C} = \\emptyset$ ; • $d = R \\implies$ **tangente** (1 point) ; • $d < R \\implies$ **sécante** en $2$ points.\n" +
            "• Tangente en $A \\in \\mathcal{C}$ : $M \\in (T) \\iff \\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant distance point-droite, régionnement par disque ($x^2+y^2-2x \\le 8$), tangentes menées d'un point extérieur et barycentre."
      ),
    ],
  },
];
