import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_COLLEGE,
  blue,
  ggbBlock,
  green,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.COLLEGE_2AC;
const STREAM = "2ème Année Collège (2APIC)";
const TEXTBOOK = "Al Moufid / Étincelle Maths 2AC";

export const FICHES_2AC_S2: FicheSeedRecord[] = [
  // 2AC-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul littéral",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Réduire, développer et factoriser des expressions littérales à coefficients rationnels.\n- Connaître et utiliser les trois identités remarquables : $(a+b)^2$, $(a-b)^2$ et $(a+b)(a-b)$ pour développer et factoriser.",
    programContents:
      "- Simplification et réduction d'une expression littérale.\n- Développement par simple et double distributivité.\n- Factorisation par facteur commun.\n- Identités remarquables du 2nd degré.",
    pedagogicalGuidelines:
      "Illustrer géométriquement $(a+b)^2 = a^2 + 2ab + b^2$ par découpage d'aires d'un carré. Les identités de degré 3 ($a^3 \\pm b^3$) sont réservées au Tronc Commun.",
    prerequisites:
      "- Calcul littéral (1AC).\n- Opérations sur les nombres rationnels et puissances (2AC S1).",
    extensions:
      "- Équations produit nul (2AC).\n- Factorisation, équations et inéquations (3AC / Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver la réduction et la simple distributivité sur des coefficients rationnels.\n- Introduire la double distributivité $(a+b)(c+d)$ par l'aire d'un rectangle partagé.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Réduction et distributivité simple :")}\n${red("2) Double distributivité :")}`,
          evalEnseignant:
            "- Proposer des applications de développement, suppression de parenthèses et réduction.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un rectangle de dimensions $a + b$ et $c + d$ est partagé en quatre petits rectangles.\n` +
            "Exprimer son aire totale comme un produit, puis comme la somme des quatre aires partielles." +
            ggbBlock({
              type: "geometry",
              caption: "Illustration géométrique de (a+b)(c+d) = ac + ad + bc + bd",
              xRange: [-0.6, 5.8],
              yRange: [-0.6, 3.6],
              ggbCommands: [
                "A=(0,0)",
                "B=(5,0)",
                "C=(5,3)",
                "D=(0,3)",
                "E=(3.2,0)",
                "F=(3.2,3)",
                "G=(0,1.2)",
                "H=(5,1.2)",
                "t = Polygon(A,B,C,D)",
                "s1 = Segment(E,F)",
                "s2 = Segment(G,H)",
                "SetColor(s1,\"#2563eb\")",
                "SetColor(s2,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Développer et réduire :\n` +
            "$A = 3x(2x - \\frac{5}{3}) - 2(x^2 - 4x + 1)$ ; $B = (2x - 3)(5x + 4)$ ; $C = (\\frac{1}{2}x + 3)(4x - \\frac{2}{3})$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Expression littérale et réduction :")}`,
          `${green("Définition :")} **Réduire** une somme algébrique consiste à regrouper et additionner les termes de même nature (même partie littérale).\n` +
            `${green("Exemple :")} $3x^2 - 5x + 7 - x^2 + 2x - 3 = 2x^2 - 3x + 4$.`,
          `${red("2) Développement (simple et double distributivité) :")}`,
          `${green("Règles :")} Pour tous nombres rationnels $k, a, b, c, d$ :\n` +
            "• **Simple distributivité :** $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$.\n" +
            "• **Double distributivité :** $(a + b)(c + d) = ac + ad + bc + bd$.\n" +
            `${green("Exemple :")} $(2x - 3)(5x + 4) = 10x^2 + 8x - 15x - 12 = 10x^2 - 7x - 12$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Montrer le lien inverse entre développement et factorisation.\n- Démontrer algébriquement et illustrer les trois identités remarquables.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Factorisation par facteur commun :")}\n${red("4) Les identités remarquables :")}`,
          evalEnseignant:
            "- Proposer des exercices alternant développement et factorisation à l'aide des trois identités remarquables.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Développer $(a + b)(a + b)$, $(a - b)(a - b)$ et $(a + b)(a - b)$ à l'aide de la double distributivité.\n` +
            "2) En déduire une méthode rapide pour calculer $103^2$, $98^2$ et $105 \\times 95$.",
          `${red("Application :")} 1) Développer : $(3x + 4)^2$ ; $(5x - \\frac{1}{2})^2$ ; $(4x - 7)(4x + 7)$.\n` +
            "2) Factoriser : $D = 6x^2 - 9x$ ; $E = (x+2)(3x-1) + (x+2)(x+5)$ ; $F = x^2 + 10x + 25$ ; $G = 9x^2 - 16$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Factorisation :")}`,
          `${green("Définition :")} **Factoriser** une somme ou une différence consiste à la transformer en un **produit**.\n` +
            "• **Facteur commun :** $ka + kb = k(a + b)$ et $ka - kb = k(a - b)$.",
          `${red("4) Identités remarquables :")}`,
          `${green("Propriétés :")} Pour tous nombres rationnels $a$ et $b$ :\n` +
            "1) **Carré d'une somme :** $(a + b)^2 = a^2 + 2ab + b^2$\n" +
            "2) **Carré d'une différence :** $(a - b)^2 = a^2 - 2ab + b^2$\n" +
            "3) **Différence de deux carrés :** $(a + b)(a - b) = a^2 - b^2$\n" +
            `${green("Remarque :")} Lues de gauche à droite, elles permettent de **développer** ; lues de droite à gauche, elles permettent de **factoriser**.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de calcul mental via les identités remarquables, de factorisations combinées (facteur commun puis identité remarquable) et de démonstrations algébriques."
      ),
    ],
  },

  // 2AC-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Ordre et opérations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux nombres rationnels en étudiant le signe de leur différence $a - b$.\n- Utiliser les propriétés reliant l'ordre à l'addition, à la soustraction et à la multiplication par un rationnel positif ou négatif.\n- Donner un encadrement d'une somme, d'une différence ou d'un produit de signe simple.",
    programContents:
      "- Comparaison de deux rationnels et signe de $a - b$.\n- Ordre et addition / soustraction.\n- Ordre et multiplication (conservation si $k>0$, inversion si $k<0$).\n- Encadrement d'un nombre rationnel.",
    pedagogicalGuidelines:
      "Insister sur le changement du sens de l'inégalité lorsqu'on multiplie par un nombre strictement négatif. Les encadrements de quotients et la valeur absolue relèvent de la 3AC / TC.",
    prerequisites:
      "- Comparaison des nombres rationnels (2AC S1).\n- Opérations sur les rationnels.",
    extensions:
      "- Inéquations du 1er degré (3AC).\n- Ordre dans $\\mathbb{R}$ (3AC / Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Relier la comparaison de deux rationnels au signe de leur différence.\n- Découvrir expérimentalement la compatibilité de l'ordre avec l'addition.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Comparaison de deux nombres rationnels :")}\n${red("2) Ordre et addition / soustraction :")}`,
          evalEnseignant:
            "- Proposer des comparaisons littérales (ex. comparer $x+3$ et $y+3$, ou $(x+1)^2$ et $2x$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer la différence $A - B$ dans les cas : $A = \\frac{5}{6}, B = \\frac{7}{8}$ puis $A = 2x+5, B = 2x+3$. Quel lien y a-t-il entre le signe de $A - B$ et l'ordre entre $A$ et $B$ ?\n` +
            "2) On sait que $-4 < 3$. Comparer $-4 + 5$ et $3 + 5$, puis $-4 - 2$ et $3 - 2$.",
          `${red("Application :")} 1) Comparer $a = \\frac{3}{4}x - 2$ et $b = \\frac{3}{4}x + 1$ ; puis $c = x^2 + 4$ et $d = 4x$.\n` +
            "2) Sachant que $x \\le -3$, comparer $x + 7$ et $4$, puis $x - 5$ et $-8$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Comparaison par étude du signe de la différence :")}`,
          `${green("Propriété :")} Soient $a$ et $b$ deux nombres rationnels :\n` +
            "• $a - b > 0 \\iff a > b$ (et $a - b \\ge 0 \\iff a \\ge b$).\n" +
            "• $a - b < 0 \\iff a < b$ (et $a - b \\le 0 \\iff a \\le b$).\n" +
            `${green("Exemple :")} Pour tout rationnel $x$, $(x^2 + 4) - 4x = x^2 - 4x + 4 = (x - 2)^2 \\ge 0$, donc $x^2 + 4 \\ge 4x$.`,
          `${red("2) Ordre et addition / soustraction :")}`,
          `${green("Propriété 1 :")} Si $a \\le b$, alors pour tout rationnel $c$ : $a + c \\le b + c$ et $a - c \\le b - c$.\n` +
            `${green("Propriété 2 (Addition membre à membre) :")} Si $a \\le b$ et $c \\le d$, alors $a + c \\le b + d$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Mettre en évidence l'effet d'un facteur positif puis négatif sur une inégalité.\n- Établir la méthode d'encadrement d'une expression du type $ax + b$ et $x - y$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Ordre et multiplication :")}\n${red("4) Encadrement :")}`,
          evalEnseignant:
            "- Proposer des exercices d'encadrement de $2x - 3$, $-3y + 5$ et $x - y$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On a $-2 < 5$. Multiplier les deux membres par $3$, puis par $-4$. Que devient le sens de l'inégalité ?\n` +
            "Si $2 \\le x \\le 5$ et $1 \\le y \\le 3$, comment encadrer $-y$ puis $x - y$ ?",
          `${red("Application :")} Soient $x$ et $y$ deux rationnels tels que $-3 \\le x \\le 2$ et $1 < y < 4$.\n` +
            "Encadrer : $2x + 5$ ; $-3y + 1$ ; $x + y$ ; $x - y$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Ordre et multiplication :")}`,
          `${green("Propriété :")} Soient $a, b, k$ des nombres rationnels :\n` +
            "• Si $a \\le b$ et $k > 0$, alors $k \\times a \\le k \\times b$ (**l'ordre est conservé**).\n" +
            "• Si $a \\le b$ et $k < 0$, alors $k \\times a \\ge k \\times b$ (**l'ordre change de sens**).\n" +
            `${green("Cas particulier ($k = -1$) :")} Si $a \\le b$, alors $-a \\ge -b$.`,
          `${red("4) Encadrement d'un nombre rationnel :")}`,
          `${green("Définition :")} Encadrer un nombre $x$, c'est trouver deux nombres $m$ et $M$ tels que $m \\le x \\le M$ (ou avec des inégalités strictes). $M - m$ est l'amplitude.\n` +
            `${green("Attention (Soustraction) :")} On ne soustrait **jamais** deux encadrements terme à terme ! Pour encadrer $x - y$, on encadre d'abord $-y$, puis on additionne $x + (-y)$.\n` +
            `${green("Exemple :")} Si $1 < y < 4$, alors $-4 < -y < -1$. Avec $-3 \\le x \\le 2$, on obtient $-7 < x - y < 1$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices sur les valeurs approchées, la comparaison par différence, l'inversion d'inégalité et les encadrements dans des problèmes géométriques (périmètre d'un triangle/rectangle)."
      ),
    ],
  },

  // 2AC-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Les équations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre une équation du premier degré à une inconnue à coefficients rationnels (y compris après développement ou réduction au même dénominateur).\n- Résoudre une équation se ramenant au 1er degré via le théorème du produit nul : $A \\times B = 0 \\iff A = 0 \\text{ ou } B = 0$.\n- Modéliser et résoudre un problème par mise en équation.",
    programContents:
      "- Équations du premier degré à une inconnue ($ax + b = cx + d$).\n- Équations à coefficients fractionnaires.\n- Équations produit nul $(ax+b)(cx+d)=0$.\n- Résolution de problèmes.",
    pedagogicalGuidelines:
      "Habituer les élèves à rédiger rigoureusement et à vérifier systématiquement la solution dans l'énoncé initial. Les inéquations et systèmes relèvent de la 3AC.",
    prerequisites:
      "- Équations simples (1AC).\n- Calcul littéral, factorisation et nombres rationnels (2AC).",
    extensions:
      "- Équations et inéquations du 3AC.\n- Systèmes d'équations.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Rappeler le principe de la balance (conservation d'une égalité) et traiter les équations avec parenthèses et dénominateurs.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équation du premier degré à une inconnue :")}\n${red("2) Règles de résolution et cas particuliers :")}`,
          evalEnseignant:
            "- Proposer des équations à résoudre dans $\\mathbb{Q}$ (avec parenthèses et fractions).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un père a $42$ ans et son fils a $12$ ans. Dans combien d'années l'âge du père sera-t-il le triple de celui de son fils ?\n` +
            "Traduire ce problème par une équation d'inconnue $x$ et la résoudre.",
          `${red("Application :")} Résoudre les équations suivantes :\n` +
            "$3x - 5 = x + 7$ ; $4(2x - 1) - 3(x + 2) = 5$ ; $\\frac{2x - 1}{3} - \\frac{x + 4}{2} = \\frac{1}{6}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et règles de transformation :")}`,
          `${green("Définition :")} Une **équation du 1er degré à une inconnue $x$** est une égalité qui peut se ramener à la forme $ax + b = 0$ ($a, b$ rationnels). Résoudre l'équation, c'est trouver toutes les valeurs de $x$ qui rendent cette égalité vraie.`,
          `${green("Propriétés :")} Une égalité reste vraie lorsqu'on :\n` +
            "• additionne ou soustrait un même nombre aux deux membres ;\n" +
            "• multiplie ou divise les deux membres par un même nombre **non nul**.",
          `${red("2) Méthode et cas particuliers :")}\n` +
            "Pour résoudre $\\frac{2x-1}{3} - \\frac{x+4}{2} = \\frac{1}{6}$, on réduit au même dénominateur ($6$), on multiplie par $6$, puis on regroupe les termes en $x$ d'un côté et les constantes de l'autre.\n" +
            "• Si l'équation se réduit à $0 \\cdot x = b$ ($b \\neq 0$), elle **n'admet aucune solution**.\n" +
            "• Si elle se réduit à $0 \\cdot x = 0$, tout nombre rationnel est solution.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la propriété du produit nul et montrer comment une factorisation permet de résoudre des équations de degré 2.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Équation produit nul :")}\n${red("4) Résolution de problèmes (4 étapes) :")}`,
          evalEnseignant:
            "- Proposer des équations produit nul (directes puis après factorisation) et un problème complet.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Trouver tous les nombres $x$ tels que $(2x - 6)(x + 5) = 0$.\n` +
            "Comment résoudre alors l'équation $x^2 - 9 = 0$ ou $(x + 1)^2 - 4(x + 1) = 0$ ?",
          `${red("Application :")} 1) Résoudre : $(3x + 2)(5x - 10) = 0$ ; $4x^2 - 25 = 0$ ; $(2x - 1)(x + 3) + (2x - 1)(x - 5) = 0$.\n` +
            "2) Un rectangle a un périmètre de $46\\text{ cm}$. Sa longueur dépasse sa largeur de $5\\text{ cm}$. Calculer ses dimensions.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Équation produit nul :")}`,
          `${green("Propriété :")} Un produit de facteurs est nul **si et seulement si** au moins l'un de ses facteurs est nul :\n` +
            "$$A \\times B = 0 \\iff A = 0 \\text{ ou } B = 0$$\n" +
            `${green("Exemple :")} $4x^2 - 25 = 0 \\iff (2x - 5)(2x + 5) = 0 \\iff 2x - 5 = 0 \\text{ ou } 2x + 5 = 0 \\iff x = \\frac{5}{2} \\text{ ou } x = -\\frac{5}{2}$.`,
          `${red("4) Démarche de résolution d'un problème :")}\n` +
            "1) **Choix de l'inconnue** (avec unité). 2) **Mise en équation** selon l'énoncé. 3) **Résolution** de l'équation. 4) **Vérification** et **interprétation** dans le contexte du problème.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices gradués d'équations rationnelles, de factorisations préalables et de problèmes géométriques ou économiques."
      ),
    ],
  },

  // 2AC-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Triangle rectangle et cercle circonscrit",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Caractériser un triangle rectangle par son inscription dans un demi-cercle de diamètre l'hypoténuse et par la médiane relative à l'hypoténuse.\n- Appliquer le théorème direct de Pythagore pour calculer une longueur.\n- Calculer et utiliser le cosinus d'un angle aigu dans un triangle rectangle.",
    programContents:
      "- Triangle rectangle et cercle circonscrit (propriété directe et réciproque).\n- Médiane relative à l'hypoténuse ($OA = \\frac{1}{2} BC$).\n- Théorème direct de Pythagore.\n- Cosinus d'un angle aigu.",
    pedagogicalGuidelines:
      "Démontrer les propriétés du cercle circonscrit via la symétrie centrale (rectangle) et la droite des milieux. Introduire $\\cos(\\widehat{A})$ en observant l'invariance du rapport adjacent/hypoténuse dans des triangles rectangles emboîtés. Le sinus, la tangente et la réciproque approfondie de Pythagore sont en 3AC.",
    prerequisites:
      "- Médiatrices, droite des milieux et théorème de Pythagore intuitif / aires.\n- Parallélogrammes particuliers (rectangle).",
    extensions:
      "- Théorème réciproque de Pythagore et trigonométrie complète (3AC).\n- Repère dans le plan et distance.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire construire un triangle rectangle et son cercle circonscrit ; justifier que le centre est le milieu de l'hypoténuse.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Triangle rectangle et cercle circonscrit :")}\n${red("2) Propriétés réciproques (démontrer qu'un triangle est rectangle) :")}`,
          evalEnseignant:
            "- Proposer des exercices de reconnaissance de triangles rectangles inscrits dans un cercle.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle rectangle en $A$, $O$ le milieu de $[BC]$ et $D$ le symétrique de $A$ par rapport à $O$.\n` +
            "1) Quelle est la nature du quadrilatère $ABDC$ ? Justifier.\n" +
            "2) Comparer $OA$, $OB$ et $OC$. Que représente $O$ pour le cercle circonscrit à $ABC$ ?" +
            ggbBlock({
              type: "geometry",
              caption: "Triangle rectangle ABC inscrit dans le cercle de diamètre [BC]",
              xRange: [-1.2, 6.2],
              yRange: [-2.8, 3.2],
              ggbCommands: [
                "B=(0,0)",
                "C=(5,0)",
                "O = Midpoint(B,C)",
                "c = Circle(O,B)",
                "A=(1.6,2.33)",
                "t = Polygon(A,B,C)",
                "m = Segment(A,O)",
                "a = Angle(B,A,C)",
                "SetColor(c,\"#2563eb\")",
                "SetColor(m,\"#16a34a\")",
              ],
            }),
          `${red("Application :")} Soit $\\mathcal{C}$ un cercle de diamètre $[EF]$ avec $EF = 8\\text{ cm}$, et $G$ un point de $\\mathcal{C}$ tel que $EG = 5\\text{ cm}$. Quelle est la nature de $EFG$ et quelle est la longueur de la médiane issue de $G$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Triangle rectangle et cercle circonscrit (Direct) :")}`,
          `${green("Théorème 1 :")} Si un triangle $ABC$ est **rectangle en $A$**, alors le centre de son cercle circonscrit est le **milieu $O$ de son hypoténuse $[BC]$**.\n` +
            `${green("Conséquence (Médiane) :")} Dans un triangle rectangle, la longueur de la médiane relative à l'hypoténuse est égale à la **moitié** de l'hypoténuse : $OA = \\frac{1}{2}BC$.`,
          `${red("2) Propriétés réciproques :")}`,
          `${green("Théorème 2 (Cercle) :")} Si un point $A$ appartient au cercle de diamètre $[BC]$ (avec $A \\neq B, C$), alors le triangle $ABC$ est **rectangle en $A$**.`,
          `${green("Théorème 3 (Médiane) :")} Si dans un triangle $ABC$, le milieu $O$ de $[BC]$ vérifie $OA = OB = OC$ (soit $OA = \\frac{1}{2}BC$), alors $ABC$ est rectangle en $A$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le théorème direct de Pythagore par comparaison d'aires de carrés et traiter le calcul de l'hypoténuse puis d'un côté de l'angle droit.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Théorème direct de Pythagore :")}`,
          evalEnseignant:
            "- Proposer des calculs de longueurs (hypoténuse et côté adjacent à l'angle droit).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Construire un triangle rectangle dont les côtés de l'angle droit mesurent $3\\text{ cm}$ et $4\\text{ cm}$. Mesurer l'hypoténuse, puis comparer $AB^2 + AC^2$ et $BC^2$. Vérifier avec $6\\text{ cm}$ et $8\\text{ cm}$.`,
          `${red("Application :")} 1) Soit $EFG$ rectangle en $E$ tel que $EF = 6\\text{ cm}$ et $EG = 8\\text{ cm}$. Calculer $FG$.\n` +
            "2) Soit $MNP$ rectangle en $M$ tel que $NP = 13\\text{ cm}$ et $MN = 5\\text{ cm}$. Calculer $MP$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Théorème direct de Pythagore :")}`,
          `${green("Théorème :")} Si un triangle $ABC$ est **rectangle en $A$**, alors le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés :\n` +
            "$$BC^2 = AB^2 + AC^2$$",
          `${green("Exemples d'application :")}\n` +
            "• Calculer l'hypoténuse : $FG^2 = EF^2 + EG^2 = 6^2 + 8^2 = 36 + 64 = 100$, d'où $FG = 10\\text{ cm}$.\n" +
            "• Calculer un côté de l'angle droit : $NP^2 = MN^2 + MP^2 \\implies MP^2 = 13^2 - 5^2 = 169 - 25 = 144$, d'où $MP = 12\\text{ cm}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire découvrir à l'aide de la droite parallèle (Thalès) que le rapport $\\frac{\\text{adjacent}}{\\text{hypoténuse}}$ ne dépend que de la mesure de l'angle aigu.\n- Apprendre l'usage de la calculatrice ($\\cos$ et $\\cos^{-1}$).",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("4) Cosinus d'un angle aigu :")}`,
          evalEnseignant:
            "- Proposer des calculs de cosinus, de longueurs et de mesures d'angles à la calculatrice.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un angle $\\widehat{xOy} = 40^\\circ$. Placer $A, A' \\in [Ox)$ puis leurs projetés orthogonaux $B, B'$ sur $[Oy)$. Mesurer $OB, OA, OB', OA'$ et comparer $\\frac{OB}{OA}$ et $\\frac{OB'}{OA'}$.`,
          `${red("Application :")} Soit $ABC$ rectangle en $A$ tel que $AB = 4\\text{ cm}$ et $BC = 5\\text{ cm}$.\n` +
            "1) Calculer $\\cos(\\widehat{ABC})$ et $\\cos(\\widehat{ACB})$.\n" +
            "2) Dans un triangle $RST$ rectangle en $R$, $ST = 10\\text{ cm}$ et $\\widehat{RST} = 60^\\circ$. Calculer $RS$.",
        ].join("<br><br>"),
        cours: [
          `${red("4) Cosinus d'un angle aigu :")}`,
          `${green("Définition :")} Dans un triangle rectangle, le **cosinus** d'un angle aigu est le quotient de la longueur du côté adjacent à cet angle par la longueur de l'hypoténuse :\n` +
            "$$\\cos(\\widehat{ABC}) = \\frac{\\text{Côté adjacent à } \\widehat{ABC}}{\\text{Hypoténuse}} = \\frac{AB}{BC}$$",
          `${green("Propriété :")} Pour tout angle aigu $\\alpha$, on a toujours **$0 < \\cos(\\alpha) < 1$** (car l'hypoténuse est le plus grand côté du triangle rectangle).`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant cercle circonscrit, médiane relative à l'hypoténuse, théorème de Pythagore et cosinus."
      ),
    ],
  },

  // 2AC-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs et translation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les trois éléments caractéristiques d'un vecteur (direction, sens, norme).\n- Reconnaître l'égalité vectorielle $\\overrightarrow{AB} = \\overrightarrow{DC}$ et la relier au parallélogramme $ABCD$.\n- Utiliser la somme de deux vecteurs et la relation de Chasles ($\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$).\n- Construire l'image d'un point ou d'une figure par une translation.",
    programContents:
      "- Éléments caractéristiques d'un vecteur.\n- Égalité de deux vecteurs, vecteur nul, vecteur opposé.\n- Somme de deux vecteurs et relation de Chasles.\n- Translation et conservation (longueurs, alignement, mesures d'angles).",
    pedagogicalGuidelines:
      "Relier fortement l'égalité vectorielle au parallélogramme et au milieu d'un segment. Le produit par un réel $k\\vec{u}$ et les coordonnées d'un vecteur relèvent de la 3AC.",
    prerequisites:
      "- Parallélogramme et symétrie centrale (1AC).",
    extensions:
      "- Vecteurs et translation (3AC) et repère dans le plan.\n- Calcul vectoriel dans le plan (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la notion de glissement rectiligne (translation) pour définir direction, sens et longueur d'un vecteur.\n- Relier $\\overrightarrow{AB} = \\overrightarrow{DC}$ au parallélogramme.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Notion de vecteur et égalité vectorielle :")}\n${red("2) Milieu d'un segment et vecteur opposé :")}`,
          evalEnseignant:
            "- Proposer des constructions de points vérifiant $\\overrightarrow{AM} = \\overrightarrow{BC}$ et des démonstrations via parallélogrammes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un triangle $ABC$ glisse sans tourner jusqu'à occuper la position $A'B'C'$. Comparer les droites $(AA'), (BB'), (CC')$, le sens du glissement et les longueurs $AA', BB', CC'$.\n` +
            "Quelle est la nature du quadrilatère $ABB'A'$ ?" +
            ggbBlock({
              type: "geometry",
              caption: "Égalité vectorielle et parallélogramme ABDC",
              xRange: [-0.8, 6.2],
              yRange: [-0.8, 4.0],
              ggbCommands: [
                "A=(0.5,0.5)",
                "B=(3.5,0.5)",
                "C=(1.8,2.8)",
                "D=(4.8,2.8)",
                "s1 = Vector(A,B)",
                "s2 = Vector(C,D)",
                "t = Polygon(A,B,D,C)",
                "SetColor(s1,\"#dc2626\")",
                "SetColor(s2,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Soit $ABCD$ un parallélogramme de centre $O$.\n` +
            "1) Citer deux vecteurs égaux à $\\overrightarrow{AB}$, puis deux vecteurs égaux à $\\overrightarrow{AO}$.\n" +
            "2) Construire le point $E$ tel que $\\overrightarrow{CE} = \\overrightarrow{AB}$. Que représente $C$ pour $[DE]$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("1) Éléments caractéristiques et égalité de vecteurs :")}`,
          `${green("Définition :")} Un **vecteur** $\\overrightarrow{AB}$ ($A \\neq B$) est caractérisé par :\n` +
            "• sa **direction** : celle de la droite $(AB)$ ;\n" +
            "• son **sens** : de $A$ vers $B$ ;\n" +
            "• sa **norme** (longueur) : la distance $AB$.",
          `${green("Propriété fondamentale :")} $\\overrightarrow{AB} = \\overrightarrow{DC}$ si et seulement si le quadrilatère $ABCD$ est un **parallélogramme** (éventuellement aplati).`,
          `${red("2) Vecteur nul, opposé et milieu :")}\n` +
            "• $\\overrightarrow{AA} = \\vec{0}$ (vecteur nul). • $\\overrightarrow{BA} = -\\overrightarrow{AB}$ (vecteur opposé).\n" +
            "• $I$ est le **milieu** de $[AB]$ $\\iff \\overrightarrow{AI} = \\overrightarrow{IB}$ $\\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire l'enchaînement de deux translations pour dégager la relation de Chasles et la règle du parallélogramme.\n- Étudier les propriétés de conservation de la translation.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Somme de deux vecteurs et relation de Chasles :")}\n${red("4) Translation et propriétés :")}`,
          evalEnseignant:
            "- Proposer des simplifications d'écritures vectorielles et des constructions d'images par translation.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un marcheur effectue un déplacement représenté par $\\overrightarrow{AB}$ puis un second représenté par $\\overrightarrow{BC}$. Quel vecteur unique relie le point de départ $A$ au point d'arrivée $C$ ?\n` +
            "Si on veut additionner deux vecteurs de même origine $\\overrightarrow{AB} + \\overrightarrow{AD}$, où se trouve le point $C$ tel que $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ ?",
          `${red("Application :")} Simplifier les sommes vectorielles suivantes :\n` +
            "$\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD}$ ; $\\vec{v} = \\overrightarrow{EF} - \\overrightarrow{GF} + \\overrightarrow{EG}$ ; $\\vec{w} = \\overrightarrow{MN} + \\overrightarrow{PQ} + \\overrightarrow{NP} - \\overrightarrow{MQ}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Somme de deux vecteurs :")}`,
          `${green("Relation de Chasles :")} Pour tous points $A, B, C$ du plan :\n` +
            "$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$$",
          `${green("Règle du parallélogramme :")} Pour tous points $A, B, D$ : $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ si et seulement si $ABCD$ est un parallélogramme.`,
          `${red("4) Translation :")}`,
          `${green("Définition :")} Dire que $M'$ est l'image de $M$ par la **translation de vecteur $\\overrightarrow{AB}$** (ou qui transforme $A$ en $B$) signifie que $\\overrightarrow{MM'} = \\overrightarrow{AB}$.\n` +
            `${green("Propriétés :")} La translation conserve les **longueurs**, l'**alignement**, le **parallélisme**, les **mesures d'angles** et les **aires** (l'image d'une droite est une droite parallèle).`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de construction de sommes vectorielles, de réduction de sommes par la relation de Chasles et de démonstration géométrique à l'aide de translations."
      ),
    ],
  },

  // 2AC-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Pyramide et cône de révolution",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et représenter en perspective cavalière une pyramide et un cône de révolution.\n- Réaliser le patron d'une pyramide régulière et d'un cône de révolution.\n- Calculer l'aire latérale, l'aire totale et le volume $V = \\frac{1}{3} \\mathcal{B} \\times h$.",
    programContents:
      "- Pyramide (sommet, base, faces latérales, hauteur, pyramide régulière, apothème).\n- Cône de révolution (sommet, disque de base, hauteur, génératrice).\n- Patrons et calculs d'aires et de volumes.",
    pedagogicalGuidelines:
      "Utiliser le théorème de Pythagore dans les triangles rectangles formés par la hauteur, le rayon (ou demi-diagonale) et la génératrice (ou arête). Les sections planes et l'agrandissement-réduction sont en 3AC.",
    prerequisites:
      "- Prisme droit et cylindre de révolution (1AC).\n- Théorème de Pythagore.",
    extensions:
      "- Géométrie dans l'espace, sections planes et rapport $k, k^2, k^3$ (3AC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Décrire des solides concrets (pyramides à base carrée/triangulaire, cône) et faire représenter en perspective cavalière.\n- Mobiliser Pythagore pour calculer une hauteur ou une arête.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) La pyramide :")}\n${red("2) Le cône de révolution :")}`,
          evalEnseignant:
            "- Proposer des exercices d'identification d'éléments (hauteur, apothème, génératrice) et de calcul via Pythagore.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un cône de révolution a pour hauteur $SO = 4\\text{ cm}$ et pour rayon de base $OA = 3\\text{ cm}$.\n` +
            "1) Quelle est la nature du triangle $SOA$ ?\n2) Calculer la longueur de la génératrice $SA$." +
            ggbBlock({
              type: "geometry",
              caption: "Perspective de la pyramide dans l'espace SABCD",
              xRange: [-0.8, 5.8],
              yRange: [-0.6, 4.6],
              ggbCommands: [
                "A=(0.5,0.4)",
                "B=(3.5,0.4)",
                "C=(4.8,1.5)",
                "D=(1.8,1.5)",
                "O=(2.65,0.95)",
                "S=(2.65,4.1)",
                "s1 = Segment(A,B)",
                "s2 = Segment(B,C)",
                "s3 = Segment(C,D)",
                "s4 = Segment(D,A)",
                "s5 = Segment(S,A)",
                "s6 = Segment(S,B)",
                "s7 = Segment(S,C)",
                "s8 = Segment(S,D)",
                "h = Segment(S,O)",
                "SetColor(h,\"#dc2626\")",
              ],
            }),
          `${red("Application :")} Soit $SABCD$ une pyramide régulière à base carrée de côté $6\\text{ cm}$ et de hauteur $SO = 4\\text{ cm}$. Calculer la longueur de l'apothème $SM$ (où $M$ est le milieu de $[BC]$).`,
        ].join("<br><br>"),
        cours: [
          `${red("1) La pyramide :")}`,
          `${green("Définition :")} Une **pyramide** est un solide dont la **base** est un polygone et les **faces latérales** sont des triangles ayant un sommet commun $S$ (le sommet de la pyramide). La **hauteur** $[SO]$ est perpendiculaire au plan de la base.\n` +
            "Une pyramide est **régulière** si sa base est un polygone régulier (triangle équilatéral, carré…) et si $O$ est le centre de la base.",
          `${red("2) Le cône de révolution :")}`,
          `${green("Définition :")} Un **cône de révolution** est engendré par la rotation d'un triangle rectangle $SOA$ autour de l'axe $(SO)$. La base est un disque de rayon $R = OA$, $SO = h$ est la **hauteur**, et $SA = g$ est la **génératrice** ($g^2 = R^2 + h^2$).`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire réaliser le patron d'un cône (calcul de l'angle du secteur circulaire : $\\alpha = \\frac{360 \\times R}{g}$) et établir les formules d'aires et de volume.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Patrons, aires et volume :")}`,
          evalEnseignant:
            "- Proposer des calculs de volumes, d'aires latérales et d'angles de patron de cône.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un cône de rayon $R = 3\\text{ cm}$ et de génératrice $g = 9\\text{ cm}$ est déroulé pour obtenir son patron.\n` +
            "Sachant que la longueur de l'arc du secteur circulaire vaut le périmètre de la base $2\\pi R$, montrer par proportionnalité que l'angle au centre vaut $\\alpha = 120^\\circ$.",
          `${red("Application :")} Calculer le volume et l'aire latérale :\n` +
            "1) D'une pyramide régulière à base carrée de côté $5\\text{ cm}$, de hauteur $9\\text{ cm}$ et d'apothème $9{,}34\\text{ cm}$.\n" +
            "2) D'un cône de révolution de rayon $6\\text{ cm}$, de hauteur $8\\text{ cm}$ et de génératrice $10\\text{ cm}$ (en fonction de $\\pi$).",
        ].join("<br><br>"),
        cours: [
          `${red("3) Patrons, aires et volume :")}`,
          `${green("Volume (Pyramide et Cône) :")} Pour toute pyramide ou cône de révolution d'aire de base $\\mathcal{B}$ et de hauteur $h$ :\n` +
            "$$V = \\frac{1}{3} \\mathcal{B} \\times h$$\n" +
            "En particulier, pour un cône de rayon $R$ : $V = \\frac{1}{3} \\pi R^2 h$.",
          `${green("Aire latérale et patron du cône :")}\n` +
            "• **Pyramide :** L'aire latérale $\\mathcal{A}_L$ est la somme des aires des faces triangulaires.\n" +
            "• **Cône de révolution :** L'aire latérale vaut $\\mathcal{A}_L = \\pi \\times R \\times g$, et l'angle du secteur circulaire du patron vaut $\\alpha = \\frac{360 \\times R}{g}$ (en degrés).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de calculs de volumes composés (silo cylindre + cône), de patrons et d'application conjointe de Pythagore."
      ),
    ],
  },

  // 2AC-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Organiser une série statistique en tableau (effectifs, effectifs cumulés croissants, fréquences, fréquences cumulées, pourcentages).\n- Calculer la moyenne arithmétique pondérée d'une série discrète ou regroupée en classes.\n- Représenter graphiquement une série (diagramme en bâtons, histogramme, diagramme circulaire).",
    programContents:
      "- Vocabulaire statistique : population, individu, caractère (quantitatif/qualitatif), valeurs, effectif.\n- Effectif cumulé croissant, fréquence et fréquence cumulée.\n- Moyenne arithmétique (simple et pondérée, cas des classes).\n- Représentations graphiques.",
    pedagogicalGuidelines:
      "Travailler sur des données concrètes issues de l'environnement des élèves (notes, températures, démographie). La médiane, les quartiles et l'écart-type relèvent de la 3AC et du Tronc Commun.",
    prerequisites:
      "- Proportionnalité et pourcentages (1AC).\n- Tableaux et diagrammes simples.",
    extensions:
      "- Médiane et dispersion en Statistique (3AC / Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Recueillir une série de notes de classe, faire distinguer population/caractère et construire le tableau des effectifs et fréquences cumulés.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Vocabulaire et tableaux statistiques :")}\n${red("2) Effectifs et fréquences cumulés :")}`,
          evalEnseignant:
            "- Proposer un tableau à compléter (effectifs, ECC, fréquences en pourcentage, FCC).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Voici les notes sur $20$ d'une classe de 2AC à un devoir : $10, 12, 8, 14, 10, 12, 16, 8, 12, 14, 10, 12$.\n` +
            "1) Quel est l'effectif total $N$ ? Quel est le caractère étudié ?\n" +
            "2) Regrouper ces notes dans un tableau indiquant l'effectif, l'effectif cumulé croissant et la fréquence de chaque note.",
          `${red("Application :")} Dans un club sportif de $40$ jeunes, la répartition par âge est : $12$ ans ($10$), $13$ ans ($16$), $14$ ans ($8$), $15$ ans ($6$). Dresser le tableau complet des effectifs, ECC, fréquences et pourcentages.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Vocabulaire de la statistique :")}`,
          `${green("Définitions :")}\n` +
            "• **Population :** L'ensemble étudié. • **Individu :** Un élément de la population.\n" +
            "• **Caractère :** La propriété observée (qualitatif comme la couleur des yeux, ou quantitatif comme une note ou une taille).\n" +
            "• **Effectif ($n_i$) :** Nombre d'individus ayant la valeur $x_i$. **Effectif total ($N$) :** Somme de tous les effectifs.",
          `${red("2) Effectifs cumulés et fréquences :")}\n` +
            "• **Effectif cumulé croissant (ECC) :** Pour une valeur $x_i$, c'est la somme des effectifs des valeurs inférieures ou égales à $x_i$.\n" +
            "• **Fréquence ($f_i$) :** Quotient $f_i = \\frac{n_i}{N}$ (compris entre $0$ et $1$ ; la somme des fréquences vaut $1$, soit $100\\%$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Calculer la moyenne pondérée puis traiter le regroupement en classes via les centres de classes.\n- Construire un diagramme en bâtons et calculer les angles d'un diagramme circulaire.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Moyenne arithmétique pondérée :")}\n${red("4) Représentations graphiques :")}`,
          evalEnseignant:
            "- Proposer un exercice avec tableau groupé en classes et diagramme circulaire.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un élève a obtenu les notes $12$ (coeff $1$), $15$ (coeff $2$) et $10$ (coeff $3$). Calculer sa moyenne.\n` +
            "Comment calculer la moyenne des tailles des élèves si on dispose de classes $[150;160[$, $[160;170[$ ?",
          `${red("Application :")} Une enquête sur la durée (en min) du trajet maison-collège donne : $[0;10[$ ($12$ élèves), $[10;20[$ ($18$ élèves), $[20;30[$ ($10$ élèves).\n` +
            "1) Calculer la durée moyenne du trajet.\n2) Calculer les angles correspondants pour un diagramme circulaire.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Moyenne arithmétique :")}`,
          `${green("Formule :")} Pour une série de valeurs $x_1, x_2, \\dots, x_p$ d'effectifs respectifs $n_1, n_2, \\dots, n_p$ (avec $N = n_1 + \\dots + n_p$) :\n` +
            "$$m = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N}$$\n" +
            `${green("Cas des classes $[a; b[$ :")} On remplace chaque classe par son **centre** $c_i = \\frac{a + b}{2}$.`,
          `${red("4) Représentations graphiques :")}\n` +
            "• **Diagramme en bâtons :** Hauteur proportionnelle à l'effectif (caractère discret).\n" +
            "• **Diagramme circulaire :** Angle du secteur proportionnel à l'effectif : $\\alpha_i = \\frac{n_i}{N} \\times 360^\\circ = f_i \\times 360^\\circ$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices d'interprétation de graphiques, de détermination d'un effectif manquant connaissant la moyenne, et de tableaux complets avec diagrammes."
      ),
    ],
  },
];
