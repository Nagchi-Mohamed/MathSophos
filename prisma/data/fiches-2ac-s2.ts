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
const TEXTBOOK = "Al Moufid / Étincelle Maths / Maxi Maths 2AC";

export const FICHES_2AC_S2: FicheSeedRecord[] = [
  // =========================================================================
  // 2AC-S2-07 : Calcul littéral (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul littéral",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Réduire, ordonner et substituer une expression littérale à coefficients rationnels.\n- Développer une expression à l'aide de la distributivité simple $k(a \\pm b)$ et double $(a+b)(c+d)$.\n- Factoriser une expression algébrique par mise en évidence d'un facteur commun (numérique, littéral ou binôme).\n- Connaître et utiliser les trois identités remarquables : $(a+b)^2$, $(a-b)^2$ et $(a+b)(a-b)$ pour développer, factoriser ou calculer astucieusement.",
    programContents:
      "- Simplification et réduction d'une expression littérale à coefficients rationnels.\n- Développement par simple et double distributivité ; suppression des parenthèses.\n- Factorisation par facteur commun.\n- Les trois identités remarquables du 2nd degré (développement et factorisation).",
    pedagogicalGuidelines:
      "Illustrer géométriquement $(a+b)^2 = a^2 + 2ab + b^2$ par découpage d'un carré de côté $a+b$. Entraîner au passage fluide développement $\\leftrightarrow$ factorisation et au repérage des facteurs communs cachés (ex. $2x-6 = 2(x-3)$). Les identités de degré 3 ($a^3 \\pm b^3$) relèvent du Tronc Commun.",
    prerequisites:
      "- Calcul littéral (1AC).\n- Opérations sur les nombres rationnels et puissances (2AC S1).",
    extensions:
      "- Équations produit nul (2AC S2).\n- Calcul algébrique avec racines carrées et factorisations complexes (3AC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Réduire : $5x - 3x^2 + 7 - 2x + 4x^2 - 1$",
          tissageEnseignant:
            "- Réactiver la réduction et la simple distributivité avec des coefficients rationnels\n- Illustrer géométriquement la double distributivité $(a+b)(c+d)$ et traiter la suppression de parenthèses",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Réduction et développement (simple et double distributivité) :")}\n${green("- Réduction et parenthèses :")}\n${green("- Formules de distributivité et exemples :")}`,
          evalEnseignant:
            "- Proposer des développements à coefficients rationnels et des vérifications de calculs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un rectangle de dimensions $a + b$ et $c + d$ est partagé en quatre petits rectangles.` +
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
            }) +
            "1) Exprimer l'aire totale comme un produit, puis comme la somme des quatre aires partielles.\n" +
            "2) Appliquer cette formule au développement de $(2x - 3)(5x + 4)$.",
          `${red("Application :")} Développer et réduire :\n` +
            "$A = 3x\\left(2x - \\frac{5}{3}\\right) - 2(x^2 - 4x + 1)$ ; $B = (2x - 3)(5x + 4)$ ; $C = \\left(\\frac{1}{2}x + 3\\right)\\left(4x - \\frac{2}{3}\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Réduction et développement :")}`,
          `${green("Réduire :")} On regroupe les termes semblables (même puissance de la lettre).\n` +
            `${green("Exemples :")} $\\frac{2}{3}x^2 - 5x + 1 + \\frac{1}{3}x^2 + 2x - 4 = x^2 - 3x - 3$.`,
          `${green("Distributivité simple et double :")} Pour tous nombres rationnels $k, a, b, c, d$ :\n` +
            "• $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$ ;\n" +
            "• $(a + b)(c + d) = ac + ad + bc + bd$.\n" +
            `${green("Exemple résolu :")} $C = \\left(\\frac{1}{2}x + 3\\right)\\left(4x - \\frac{2}{3}\\right) = 2x^2 - \\frac{1}{3}x + 12x - 2 = 2x^2 + \\frac{35}{3}x - 2$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Développer $(a + b)(a + b)$, $(a - b)(a - b)$ et $(a + b)(a - b)$",
          tissageEnseignant:
            "- Établir les trois identités remarquables par double distributivité et découpage d'aire\n- Montrer leur utilisation pour le développement rapide et le calcul mental",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Les trois identités remarquables (Développement) :")}\n${green("- Les 3 formules et démonstration :")}\n${green("- Exemples de développement et calcul mental :")}`,
          evalEnseignant:
            "- Proposer des développements combinés faisant apparaître des signes $-$ devant un carré",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Développer $(a + b)^2 = (a + b)(a + b)$, $(a - b)^2 = (a - b)(a - b)$ et $(a + b)(a - b)$.\n` +
            "2) En déduire comment calculer mentalement : $103^2 = (100 + 3)^2$ ; $98^2 = (100 - 2)^2$ ; $105 \\times 95$.",
          `${red("Application :")} Développer et réduire :\n` +
            "$D = (3x + 4)^2$ ; $E = \\left(5x - \\frac{1}{2}\\right)^2$ ; $F = (4x - 7)(4x + 7)$ ; $G = (2x + 1)^2 - (x - 3)^2$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Identités remarquables (Développement) :")}`,
          `${green("Propriétés fondamentales :")} Pour tous nombres rationnels $a$ et $b$ :\n` +
            "1) **Carré d'une somme :** $(a + b)^2 = a^2 + 2ab + b^2$\n" +
            "2) **Carré d'une différence :** $(a - b)^2 = a^2 - 2ab + b^2$\n" +
            "3) **Différence de deux carrés :** $(a + b)(a - b) = a^2 - b^2$",
          `${green("Exemples résolus :")}\n` +
            "• $(3x + 4)^2 = (3x)^2 + 2(3x)(4) + 4^2 = 9x^2 + 24x + 16$.\n" +
            "• $\\left(5x - \\frac{1}{2}\\right)^2 = 25x^2 - 5x + \\frac{1}{4}$.\n" +
            "• $(2x + 1)^2 - (x - 3)^2 = (4x^2 + 4x + 1) - (x^2 - 6x + 9) = 3x^2 + 10x - 8$.",
          `${green("Attention :")} $(a + b)^2 \\neq a^2 + b^2$ (ne jamais oublier le **double produit $2ab$** !).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Compléter : $9x^2 - 16 = (\\dots)^2 - (\\dots)^2$",
          tissageEnseignant:
            "- Réactiver la factorisation par facteur commun (simple et composé)\n- Entraîner à reconnaître les 3 identités remarquables à l'envers et à enchaîner deux factorisations",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Factorisation (Facteur commun et identités remarquables) :")}\n${green("- Méthode en 3 réflexes :")}\n${green("- Exemples gradués :")}`,
          evalEnseignant:
            "- Proposer des factorisations variées combinant facteur commun et identités remarquables",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Retrouver le produit de départ :\n` +
            "1) $H = 12x^2 - 18x$ ; $I = (2x + 1)(x - 3) + 5(2x + 1)$.\n" +
            "2) $J = x^2 + 10x + 25$ ; $K = 4x^2 - 12x + 9$ ; $L = 25x^2 - 49$.",
          `${red("Application :")} Factoriser au maximum :\n` +
            "$M = 18a^2 - 12a$ ; $N = (3x - 2)(x + 5) - (3x - 2)(4 - x)$ ; $P = 9x^2 - 16$ ; $Q = 3x^2 - 12$ ; $R = (x + 2)^2 - 9$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Factorisation :")}`,
          `${green("Méthode générale :")} Pour factoriser une expression :\n` +
            "1) Chercher d'abord un **facteur commun** : $ka + kb = k(a+b)$.\n" +
            "2) Sinon, compter les termes et reconnaître une **identité remarquable** :\n" +
            "• 3 termes : $a^2 + 2ab + b^2 = (a+b)^2$ ou $a^2 - 2ab + b^2 = (a-b)^2$.\n" +
            "• 2 termes ($-$) : $a^2 - b^2 = (a - b)(a + b)$.",
          `${green("Exemples résolus (Factorisations en 2 étapes) :")}\n` +
            "• $3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)$.\n" +
            "• $(x + 2)^2 - 9 = (x + 2)^2 - 3^2 = [(x + 2) - 3][(x + 2) + 3] = (x - 1)(x + 5)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 5 h aux exercices de la série N° 7 : « Calcul littéral »",
        "5 h",
        "Séances d’exercices (5 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Calcul littéral »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 7 : « Calcul littéral »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 7 : « Calcul littéral »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 7 : « Calcul littéral »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Calcul littéral »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer sans calculatrice : $102^2$ ; $99^2$ ; $1004 \\times 996$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Développer et réduire : $A = (2x - 5)^2 + (x + 3)(2x - 1)$ ; $B = 3(x - 2)^2 - 2(x - 4)(x + 4)$.\n" +
            "• **Exercice 3 :** Factoriser au maximum : $C = 16x^2 - 24x + 9$ ; $D = (5x - 1)^2 - (2x + 3)^2$ ; $E = (x^2 - 4) + (x - 2)(3x + 1)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $F = (3x - 2)^2 - (2x + 1)(3x - 2)$.\n" +
            "  $1)$ Développer et réduire $F$. $2)$ Factoriser $F$. $3)$ Calculer $F$ pour $x = \\frac{2}{3}$ puis pour $x = 0$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S2-08 : Ordre et opérations (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Ordre et opérations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux nombres rationnels en étudiant le signe de leur différence $a - b$.\n- Utiliser les propriétés reliant l'ordre à l'addition et à la soustraction ($a \\le b \\text{ donc } a+c \\le b+c$ et addition membre à membre).\n- Utiliser les propriétés reliant l'ordre à la multiplication par un nombre positif (conservation) ou strictement négatif (changement de sens).\n- Encadrer une somme, une différence ou un multiple d'expressions littérales simples.",
    programContents:
      "- Comparaison de deux rationnels et étude du signe de $a - b$.\n- Ordre et addition / soustraction (et addition membre à membre).\n- Ordre et multiplication (signe du facteur $k$).\n- Encadrement d'un nombre rationnel et opérations sur les encadrements.",
    pedagogicalGuidelines:
      "Insister sur la règle d'inversion du sens de l'inégalité lors de la multiplication/division par un rationnel négatif, et sur l'interdiction absolue de soustraire deux encadrements terme à terme ($x - y$ s'encadre via $x + (-y)$). L'encadrement d'un quotient et la valeur absolue relèvent de la 3AC et du Tronc Commun.",
    prerequisites:
      "- Comparaison et opérations sur les rationnels (2AC S1).\n- Calcul littéral et identités remarquables.",
    extensions:
      "- Ordre, inéquations et intervalles (3AC / Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Comparer $\\frac{5}{6}$ et $\\frac{7}{8}$ puis calculer $\\frac{5}{6} - \\frac{7}{8}$",
          tissageEnseignant:
            "- Relier rigoureusement $a \\le b$ au signe de $a - b$\n- Utiliser les identités remarquables ou le signe d'un carré pour comparer deux expressions littérales\n- Introduire l'ordre et l'addition",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Comparaison de deux rationnels :")}\n${red("II. Ordre et addition / soustraction :")}`,
          evalEnseignant:
            "- Proposer des comparaisons numériques et littérales par étude du signe de la différence",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer $A - B$ dans chaque cas : $A = \\frac{-7}{12}, B = \\frac{-5}{8}$ puis $A = x^2 + 9, B = 6x$. Que peut-on en déduire pour l'ordre de $A$ et $B$ ?\n` +
            "2) On sait que $x \\le y$. Comparer $x + 5$ et $y + 5$, puis $x - 3$ et $y - 3$.",
          `${red("Application :")} 1) Comparer : $\\frac{7}{12}$ et $\\frac{11}{18}$ ; puis $a = (x + 1)^2$ et $b = 4x$ pour tout rationnel $x$.\n` +
            "2) Sachant que $a \\le -2$ et $b \\le 5$, que peut-on déduire pour $a + 4$, $a - 3$ et $a + b$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Comparaison par le signe de la différence :")}`,
          `${green("Propriété :")} Soient $a$ et $b$ deux nombres rationnels :\n` +
            "• $a - b \\ge 0 \\text{ équivaut à } a \\ge b$ (et $a - b > 0 \\text{ équivaut à } a > b$).\n" +
            "• $a - b \\le 0 \\text{ équivaut à } a \\le b$ (et $a - b < 0 \\text{ équivaut à } a < b$).\n" +
            `${green("Exemple :")} $(x^2 + 9) - 6x = (x - 3)^2 \\ge 0$, donc pour tout $x$, $x^2 + 9 \\ge 6x$.`,
          `${red("II. Ordre et addition / soustraction :")}`,
          `${green("Propriétés :")} • Si $a \\le b$, alors pour tout rationnel $c$ : **$a + c \\le b + c$** et **$a - c \\le b - c$**.\n` +
            "• **Addition membre à membre :** Si $a \\le b$ et $c \\le d$, alors **$a + c \\le b + d$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Compléter par $<$ ou $>$ : $-3 < 4$, donc $(-2)\\times(-3) \\dots (-2)\\times 4$",
          tissageEnseignant:
            "- Faire observer l'inversion du sens de l'inégalité lorsqu'on multiplie/divise par un négatif\n- Énoncer la règle générale pour $k > 0$ et $k < 0$ et l'opposé ($k=-1$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Ordre et multiplication :")}\n${green("- Propriété ($k > 0$ et $k < 0$) :")}\n${green("- Cas particulier de l'opposé et exemples :")}`,
          evalEnseignant:
            "- Proposer des déductions d'inégalités du type $ax + b$ selon le signe de $a$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $-2 < 5$.\n` +
            "1) Multiplier les deux membres par $3$. L'ordre change-t-il ?\n" +
            "2) Multiplier les deux membres par $-4$, puis par $-1$. Que devient le sens de l'inégalité ?",
          `${red("Application :")} 1) Sachant que $x \\ge 3$, comparer $2x - 5$ avec $1$, puis $-4x + 7$ avec $-5$.\n` +
            "2) Sachant que $-2x + 3 \\le 9$, montrer que $x \\ge -3$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Ordre et multiplication :")}`,
          `${green("Propriété :")} Soient $a, b, k$ des nombres rationnels :\n` +
            "• Si $a \\le b$ et **$k > 0$**, alors $ka \\le kb$ (**l'ordre est conservé**).\n" +
            "• Si $a \\le b$ et **$k < 0$**, alors $ka \\ge kb$ (**l'ordre change de sens**).\n" +
            "• *Conséquence ($k = -1$) :* Si $a \\le b$, alors **$-a \\ge -b$**.",
          `${green("Exemple résolu :")} Si $x \\ge 3$, comme $-4 < 0$, on a $-4x \\le -4 \\times 3 = -12$, puis en ajoutant $7$ : $-4x + 7 \\le -5$.`,
          `${green("Démonstration (Règle de multiplication) :")} $ka - kb = k(a - b)$. Si $a \\le b$, alors $a - b \\le 0$.\n` +
            "• Si $k > 0$, le produit $k(a - b) \\le 0$, d'où $ka \\le kb$.\n" +
            "• Si $k < 0$, le produit $k(a - b) \\ge 0$ (produit de deux nombres négatifs), d'où $ka \\ge kb$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Si $1 < y < 4$, encadrer $-y$",
          tissageEnseignant:
            "- Introduire l'encadrement $m \\le x \\le M$, la troncature/arrondi et l'amplitude $M - m$\n- Expliquer en détail la méthode d'encadrement d'une différence $x - y = x + (-y)$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Encadrement d'un nombre rationnel :")}\n${green("- Encadrement d'une somme et d'un multiple :")}\n${green("- Encadrement d'une différence ($x - y$) :")}`,
          evalEnseignant:
            "- Proposer des encadrements complets ($2x-3$, $x+y$, $x-y$, périmètre d'un rectangle)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un nombre $x$ vérifie $2 \\le x \\le 5$ et $y$ vérifie $1 \\le y \\le 3$.\n` +
            "1) Trouver le minimum et le maximum possibles de $x + y$, puis de $x - y$.\n" +
            "2) Comparer avec $(2 - 1)$ et $(5 - 3)$ : pourquoi est-il FAUX de soustraire membre à membre ?",
          `${red("Application :")} Soient $-3 \\le x \\le 2$ et $1 < y < 4$. Encadrer :\n` +
            "$A = 2x + 5$ ; $B = -3y + 1$ ; $C = x + y$ ; $D = x - y$ ; $E = 2x - 3y$.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Encadrement :")}`,
          `${green("Définition :")} Encadrer $x$, c'est écrire $m \\le x \\le M$ (amplitude $M - m$).`,
          `${green("Règle d'or pour la soustraction :")} On ne soustrait **jamais** deux encadrements terme à terme ! Pour encadrer $x - y$, on encadre d'abord $-y$ (en inversant les bornes), puis on additionne à $x$.`,
          `${green("Exemple résolu :")} Avec $-3 \\le x \\le 2$ et $1 < y < 4$ :\n` +
            "• $-y$ vérifie $-4 < -y < -1$.\n" +
            "• En additionnant $-3 \\le x \\le 2$ et $-4 < -y < -1$, on obtient : **$-7 < x - y < 1$**." +
            ggbBlock({
              type: "numberline",
              title: "Encadrement de x - y : -7 < x - y < 1",
              min: -8,
              max: 3,
              step: 1,
              intervals: [
                { from: -7, to: 1, leftClosed: false, rightClosed: false, color: "#2563eb", label: "-7 < x - y < 1" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Piège absolu : ne jamais soustraire deux encadrements terme à terme ; toujours encadrer $-y$ d'abord puis additionner."
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 3)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 3 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application 2 :")} Encadrer $3x - 2y$ sachant que $-2 \\le x \\le 4$ et $-5 \\le y \\le -1$.`,
            `${red("Application 3 :")} Donner les valeurs approchées par défaut et par excès à $0{,}1$ près de $\\frac{22}{7}$, puis un encadrement d'amplitude $0{,}01$.`,
          ].join("<br><br>"),
        cours: [
            `${green("Propriété (Addition d'encadrements et encadrement d'un opposé) :")}\n` +
              "• Si $a \\le x \\le b$ et $c \\le y \\le d$, alors **$a + c \\le x + y \\le b + d$**.\n" +
              "• Si $c \\le y \\le d$, alors **$-d \\le -y \\le -c$**, puis **$a - d \\le x - y \\le b - c$**.",
            `${green("Remarque :")} Lorsque l'une des inégalités est stricte ($<$) et l'autre large ($\\le$), la somme donne une inégalité **stricte** ($<$).`,
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 8 : « Ordre et opérations »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Ordre et opérations »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 8 : « Ordre et opérations »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 8 : « Ordre et opérations »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Ordre et opérations »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Comparer $a = \\frac{3n + 1}{3}$ et $b = \\frac{3n + 2}{3}$, puis $x^2 + 1$ et $2x$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $2 \\le a \\le 5$ et $-4 \\le b \\le -1$. Encadrer : $3a - 2$ ; $-2b + 5$ ; $a + b$ ; $a - b$ ; $2b - a$.\n" +
            "• **Exercice 3 :** Sachant que $\\frac{2x - 3}{5} \\le 1$, en déduire un majorant de $x$, puis de $-3x + 4$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** La longueur $L$ et la largeur $\\ell$ d'un jardin rectangulaire vérifient $12{,}4 \\le L \\le 12{,}6$ et $8{,}2 \\le \\ell \\le 8{,}4$ (en mètres). Encadrer son demi-périmètre $L + \\ell$, son périmètre $2(L+\\ell)$ et la différence $L - \\ell$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S2-09 : Les équations (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Les équations",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre une équation du 1er degré à une inconnue à coefficients rationnels (y compris avec parenthèses et dénominateurs).\n- Reconnaître les cas particuliers ($0\\cdot x = b$ impossible et $0\\cdot x = 0$ tout rationnel solution).\n- Factoriser puis résoudre une équation se ramenant au produit nul : $A \\times B = 0 \\text{ équivaut à } A = 0 \\text{ ou } B = 0$.\n- Modéliser et résoudre un problème par mise en équation en 4 étapes rigoureuses.",
    programContents:
      "- Équations du 1er degré à une inconnue dans $\\mathbb{Q}$ ($ax+b=cx+d$).\n- Équations à coefficients fractionnaires et cas particuliers.\n- Équations produit nul $(ax+b)(cx+d)=0$ après factorisation.\n- Mise en équation de problèmes.",
    pedagogicalGuidelines:
      "Exiger l'écriture explicite de l'ensemble des solutions $S$ (ou une phrase de conclusion claire) et la vérification systématique dans l'équation de départ. Les inéquations et les systèmes d'équations à deux inconnues relèvent de la 3AC.",
    prerequisites:
      "- Équations simples (1AC).\n- Calcul littéral, identités remarquables et opérations sur les rationnels (2AC).",
    extensions:
      "- Équations, inéquations et systèmes (3AC).\n- Équations du 2nd degré avec discriminant $\\Delta$ (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Résoudre : $3x - 5 = 10$ et $-4x = 12$",
          tissageEnseignant:
            "- Réactiver les règles d'équivalence et traiter les équations à parenthèses puis à dénominateurs fractionnaires\n- Identifier les cas particuliers ($0\\cdot x = b$ et $0\\cdot x = 0$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équation du 1er degré dans $\\mathbb{Q}$ :")}\n${green("- Définition et règles de résolution :")}\n${green("- Équations fractionnaires et cas particuliers :")}`,
          evalEnseignant:
            "- Proposer des équations du 1er degré à coefficients rationnels et parenthèses",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un père a $42$ ans et son fils a $12$ ans. Dans combien d'années l'âge du père sera-t-il le triple de celui de son fils ?\n` +
            "Comment éliminer les dénominateurs dans $\\frac{2x - 1}{3} - \\frac{x + 4}{2} = \\frac{1}{6}$ ?",
          `${red("Application :")} Résoudre :\n` +
            "$a)\\; 5x - 7 = 2x + 8$ ; $b)\\; 4(2x - 1) - 3(x + 2) = 5$ ; $c)\\; \\frac{2x - 1}{3} - \\frac{x + 4}{2} = \\frac{1}{6}$ ; $d)\\; 2(x + 3) = 2x - 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équation du 1er degré à une inconnue :")}`,
          `${green("Définition :")} Toute égalité pouvant se ramener à **$ax + b = 0$** ($a, b$ rationnels) est une équation du 1er degré d'inconnue $x$.\n` +
            "• Si $a \\neq 0$ : solution unique $x = -\\frac{b}{a}$.\n" +
            "• Si $a = 0$ et $b \\neq 0$ : **aucune solution** ($S = \\emptyset$).\n" +
            "• Si $a = 0$ et $b = 0$ : **tout nombre rationnel est solution**.",
          `${green("Méthode avec fractions :")} On réduit tous les termes au **même dénominateur commun**, puis on multiplie les deux membres par ce dénominateur pour obtenir des coefficients entiers.`,
          `${green("Exemple résolu ($c$) :")} Dénominateur commun $6$ : $\\frac{2(2x - 1) - 3(x + 4)}{6} = \\frac{1}{6} \\text{ équivaut à } 4x - 2 - 3x - 12 = 1 \\text{ équivaut à } x - 14 = 1 \\text{ équivaut à } x = 15$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Factoriser $4x^2 - 25$ et $(2x - 1)(x + 3) - 4(2x - 1)$",
          tissageEnseignant:
            "- Énoncer la propriété du produit nul $A \\times B = 0 \\text{ équivaut à } A = 0 \\text{ ou } B = 0$\n- Montrer comment factoriser d'abord une équation de degré 2 pour la résoudre",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Équations se ramenant au produit nul :")}\n${green("- Propriété du produit nul :")}\n${green("- Méthode après factorisation et exemples :")}`,
          evalEnseignant:
            "- Proposer des équations produit nul directes puis nécessitant une factorisation préalable",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Pour quelles valeurs de $x$ a-t-on $(2x - 6)(x + 5) = 0$ ?\n` +
            "2) Comment résoudre alors $x^2 - 9 = 0$ et $3x^2 - 12x = 0$ ?",
          `${red("Application :")} Résoudre :\n` +
            "$(3x + 2)(5x - 10) = 0$ ; $4x^2 - 25 = 0$ ; $5x^2 + 3x = 0$ ; $(2x - 1)(x + 3) + (2x - 1)(x - 5) = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équation produit nul :")}`,
          `${green("Propriété fondamentale :")} Un produit de facteurs est nul **si et seulement si** au moins l'un de ses facteurs est nul :\n` +
            "$$A \\times B = 0 \\text{ équivaut à } A = 0 \\text{ ou } B = 0$$",
          `${green("Exemples résolus :")}\n` +
            "• $(3x + 2)(5x - 10) = 0 \\text{ équivaut à } 3x + 2 = 0 \\text{ ou } 5x - 10 = 0 \\text{ équivaut à } x = -\\frac{2}{3} \\text{ ou } x = 2$.\n" +
            "• $4x^2 - 25 = 0 \\text{ équivaut à } (2x - 5)(2x + 5) = 0 \\text{ équivaut à } x = \\frac{5}{2} \\text{ ou } x = -\\frac{5}{2}$.\n" +
            "• $5x^2 + 3x = 0 \\text{ équivaut à } x(5x + 3) = 0 \\text{ équivaut à } x = 0 \\text{ ou } x = -\\frac{3}{5}$." +
            ggbBlock({
              type: "numberline",
              title: "Solutions de 4x² - 25 = 0 sur la droite graduée",
              min: -4,
              max: 4,
              step: 1,
              points: [
                { value: -2.5, label: "-5/2", color: "#dc2626" },
                { value: 0, label: "0", color: "#64748b" },
                { value: 2.5, label: "+5/2", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Piège fréquent : ne jamais simplifier $5x^2 + 3x = 0$ en divisant par $x$ (on perdrait la solution $x = 0$ !). Toujours factoriser.",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Exprimer $\\frac{2}{5}$ d'un budget $x$ augmenté de $150\\text{ DH}$",
          tissageEnseignant:
            "- Entraîner à la modélisation complète de problèmes géométriques, de partage fractionnaire et d'âges\n- Vérifier la cohérence et le sens de la solution",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Résolution de problèmes par mise en équation :")}\n${green("- Démarche méthodologique :")}\n${green("- Exemple type rédigé :")}`,
          evalEnseignant:
            "- Faire résoudre un problème de partage fractionnaire et un problème d'aires",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Trois amis se partagent $540\\text{ DH}$ : le deuxième reçoit le double du premier et le troisième reçoit $60\\text{ DH}$ de plus que le premier. Quelle est la part de chacun ?`,
          `${red("Application :")} Un héritage est partagé : l'aîné reçoit $\\frac{1}{3}$, le cadet $\\frac{2}{5}$ et le benjamin les $40\\,000\\text{ DH}$ restants. Quel était le montant total de l'héritage ?`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Résolution de problèmes :")}`,
          `${green("Démarche en 4 étapes :")}\n` +
            "1) **Choix de l'inconnue** (ex : soit $x$ la part du premier, en $\\text{DH}$).\n" +
            "2) **Mise en équation** en traduisant chaque phrase de l'énoncé.\n" +
            "3) **Résolution** de l'équation.\n" +
            "4) **Vérification** et **réponse rédigée** dans le contexte du problème.",
          `${green("Exemple résolu (sur l'activité) :")} Soit $x$ la part du premier. Le deuxième a $2x$ et le troisième $x + 60$.\n` +
            "On obtient $x + 2x + (x + 60) = 540 \\text{ équivaut à } 4x + 60 = 540 \\text{ équivaut à } 4x = 480 \\text{ équivaut à } x = 120$.\n" +
            "Les parts sont donc **$120\\text{ DH}$**, **$240\\text{ DH}$** et **$180\\text{ DH}$** ($120 + 240 + 180 = 540$).",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 3)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 3 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application 2 :")} Résoudre dans $\\mathbb{Q}$ : $(3x - 1)^2 - (x + 2)^2 = 0$ et $\\frac{x - 1}{2} + \\frac{2x + 3}{5} = \\frac{x}{10}$.`,
          ].join("<br><br>"),
        cours: [
            `${green("Remarque (Équations et géométrie) :")} En géométrie, après avoir résolu l'équation donnant $x$, on vérifie toujours que chaque longueur est **strictement positive** et respecte l'inégalité triangulaire.`,
            '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10.5px;text-align:center;">' +
              '<tr style="background:#dbeafe;"><th>Type d\'équation</th><th>Méthode clé</th><th>Exemple</th></tr>' +
              "<tr><td>$ax + b = cx + d$</td><td>Regrouper $x$ et constantes</td><td>$5x - 2 = 3x + 8 \\text{ donc } x = 5$</td></tr>" +
              "<tr><td>Fractions</td><td>Dénominateur commun</td><td>$\\frac{x}{2} + \\frac{x}{3} = 5 \\text{ donc } 3x + 2x = 30 \\text{ donc } x = 6$</td></tr>" +
              "<tr><td>Degré 2 factorisable</td><td>Factoriser puis produit nul</td><td>$x^2 - 9 = 0 \\text{ donc } (x-3)(x+3) = 0$</td></tr>" +
              "</table>",
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 9 : « Les équations »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Les équations »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 9 : « Les équations »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 9 : « Les équations »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Les équations »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre : $7x - 3 = 4x + 12$ ; $\\frac{3x - 2}{4} = \\frac{x + 5}{2}$ ; $(4x - 8)(3x + 9) = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Factoriser puis résoudre : $9x^2 - 1 = 0$ ; $(x - 4)^2 - 16 = 0$ ; $x^2 + 6x + 9 = 0$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Un rectangle a pour longueur $x + 5$ et pour largeur $x - 2$ (avec $x > 2$).\n" +
            "  $1)$ Pour quelle valeur de $x$ ce rectangle a-t-il le même périmètre qu'un carré de côté $x + 1$ ?\n" +
            "  $2)$ Pour quelle valeur de $x$ son aire est-elle égale à $30$ (on vérifie $(x+8)(x-5) = x^2+3x-40$) ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S2-10 : Triangle rectangle et cercle circonscrit (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Triangle rectangle et cercle circonscrit",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser la propriété du cercle circonscrit à un triangle rectangle (centre = milieu de l'hypoténuse) et sa réciproque.\n- Utiliser la propriété de la médiane relative à l'hypoténuse ($OA = \\frac{1}{2} BC$) et sa réciproque.\n- Appliquer le théorème direct de Pythagore pour calculer l'hypoténuse ou un côté de l'angle droit.\n- Définir, calculer et utiliser le cosinus d'un angle aigu dans un triangle rectangle.",
    programContents:
      "- Triangle rectangle et cercle circonscrit (direct et réciproque).\n- Médiane relative à l'hypoténuse (direct et réciproque).\n- Théorème direct de Pythagore.\n- Cosinus d'un angle aigu ($0 < \\cos \\alpha < 1$, calcul de longueurs et d'angles).",
    pedagogicalGuidelines:
      "Démontrer la propriété du cercle circonscrit via la symétrie centrale (rectangle) et introduire $\\cos(\\widehat{A})$ via la propriété de Thalès dans le triangle (2AC S1). Respecter les limites du programme : sinus, tangente et réciproque formelle approfondie de Pythagore sont en 3AC.",
    prerequisites:
      "- Médiatrices, droite des milieux (2AC S1) et rectangle (1AC).\n- Puissances et nombres rationnels.",
    extensions:
      "- Théorème de Pythagore complet (réciproque et racines carrées) en 3AC.\n- Trigonométrie complète ($\\sin$, $\\tan$) en 3AC.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Construire le symétrique $D$ de $A$ par rapport au milieu $O$ de $[BC]$ dans un triangle rectangle en $A$",
          tissageEnseignant:
            "- Démontrer la propriété du cercle circonscrit et de la médiane relative à l'hypoténuse\n- Énoncer les réciproques pour prouver qu'un triangle est rectangle",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Triangle rectangle, cercle circonscrit et médiane :")}\n${green("- Théorème direct et conséquence :")}\n${green("- Théorèmes réciproques (cercle et médiane) :")}`,
          evalEnseignant:
            "- Proposer des exercices de justification d'angle droit sans rapporteur ni équerre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle rectangle en $A$, $O$ le milieu de $[BC]$ et $D$ le symétrique de $A$ par rapport à $O$.` +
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
              animation: {
                slider: "t",
                min: 0.3,
                max: 2.8,
                step: 0.1,
                speed: 0.85,
                defaultValue: 1.93,
                autoPlay: true,
                description: "Déplacez le point A sur le demi-cercle : l'angle BAC reste toujours droit (90°)",
              },
            }) +
            "1) Montrer que $ABDC$ est un parallélogramme ayant un angle droit, donc un rectangle.\n" +
            "2) En déduire que $OA = OB = OC = \\frac{1}{2}BC$, et que $A, B, C$ appartiennent au cercle de diamètre $[BC]$.",
          `${red("Application :")} Soit $\\mathcal{C}$ un cercle de diamètre $[EF]$ ($EF = 8\\text{ cm}$) et $G \\in \\mathcal{C}$ distinct de $E$ et $F$.\n` +
            "1) Quelle est la nature du triangle $EFG$ ? Justifier.\n" +
            "2) Quelle est la longueur de la médiane issue de $G$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Triangle rectangle, cercle circonscrit et médiane :")}`,
          `${green("Théorème 1 (Direct) :")} Si un triangle $ABC$ est **rectangle en $A$**, alors le centre de son cercle circonscrit est le **milieu $O$ de son hypoténuse $[BC]$**.\n` +
            `${green("Conséquence (Médiane) :")} Dans un triangle rectangle, la médiane issue du sommet de l'angle droit mesure la **moitié** de l'hypoténuse : **$OA = \\frac{1}{2} BC$**.`,
          `${green("Théorème 2 (Réciproque par le cercle) :")} Si un point $A$ appartient au cercle de diamètre $[BC]$ (avec $A \\neq B, C$), alors le triangle $ABC$ est **rectangle en $A$**.`,
          `${green("Théorème 3 (Réciproque par la médiane) :")} Si dans un triangle $ABC$, le milieu $O$ de $[BC]$ vérifie $OA = OB = OC$ (soit $OA = \\frac{1}{2}BC$), alors $ABC$ est **rectangle en $A$**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer $3^2 + 4^2$, $6^2 + 8^2$ et $13^2 - 5^2$",
          tissageEnseignant:
            "- Introduire le théorème direct de Pythagore par comparaison d'aires de carrés\n- Traiter le calcul de l'hypoténuse puis celui d'un côté de l'angle droit",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Théorème direct de Pythagore :")}\n${green("- Énoncé :")}\n${green("- Deux méthodes (calcul de l'hypoténuse et d'un côté de l'angle droit) :")}`,
          evalEnseignant:
            "- Proposer des calculs de longueurs exactes ou approchées à la calculatrice",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Construire un triangle rectangle $ABC$ en $A$ avec $AB = 3\\text{ cm}$ et $AC = 4\\text{ cm}$.\n` +
            "1) Mesurer $BC$ et comparer $AB^2 + AC^2$ avec $BC^2$.\n" +
            "2) Vérifier de même si $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$, puis si $AB = 5\\text{ cm}$ et $AC = 12\\text{ cm}$.",
          `${red("Application :")} 1) $EFG$ est rectangle en $E$ avec $EF = 6\\text{ cm}$ et $EG = 8\\text{ cm}$. Calculer $FG$.\n` +
            "2) $MNP$ est rectangle en $M$ avec $NP = 13\\text{ cm}$ et $MN = 5\\text{ cm}$. Calculer $MP$.\n" +
            "3) $RST$ est rectangle en $R$ avec $RS = 4\\text{ cm}$ et $RT = 7\\text{ cm}$. Calculer $ST^2$ puis une valeur approchée de $ST$ à $0{,}1$ près.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Théorème direct de Pythagore :")}`,
          `${green("Théorème :")} Si un triangle $ABC$ est **rectangle en $A$**, alors le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés :\n` +
            "$$BC^2 = AB^2 + AC^2$$",
          `${green("Exemples résolus :")}\n` +
            "• **Calculer l'hypoténuse ($FG$) :** $EFG$ rectangle en $E \\text{ donc } FG^2 = EF^2 + EG^2 = 36 + 64 = 100$, d'où $FG = 10\\text{ cm}$.\n" +
            "• **Calculer un côté de l'angle droit ($MP$) :** $MNP$ rectangle en $M \\text{ donc } NP^2 = MN^2 + MP^2 \\text{ donc } MP^2 = 13^2 - 5^2 = 169 - 25 = 144$, d'où $MP = 12\\text{ cm}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Dans deux triangles emboîtés $(MB)//(NC)$ avec $A,M,N$ et $A,B,C$ alignés, écrire l'égalité de proportionnalité",
          tissageEnseignant:
            "- Justifier par le théorème des parallèles (S1) que $\\frac{\\text{côté adjacent}}{\\text{hypoténuse}}$ ne dépend que de l'angle aigu\n- Définir le cosinus et apprendre l'utilisation directe et réciproque de la calculatrice ($\\cos$ / $\\arccos$)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Cosinus d'un angle aigu :")}\n${green("- Définition et encadrement ($0 < \\cos \\alpha < 1$) :")}\n${green("- Calcul d'une longueur et d'un angle à la calculatrice :")}`,
          evalEnseignant:
            "- Proposer des exercices combinant Pythagore et cosinus",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un angle aigu $\\widehat{xOy} = 40^\\circ$. Placer $A, A' \\in [Ox)$ puis leurs projetés orthogonaux $B, B'$ sur $[Oy)$.\n` +
            "1) Montrer que $(AB) // (A'B')$, puis en utilisant le théorème de la parallèle dans $OA'B'$, comparer $\\frac{OB}{OA}$ et $\\frac{OB'}{OA'}$.\n" +
            "2) Vérifier ce rapport constant avec la touche `cos` de la calculatrice sur $40^\\circ$.",
          `${red("Application :")} 1) Soit $ABC$ rectangle en $A$ avec $AB = 4\\text{ cm}$ et $BC = 5\\text{ cm}$. Calculer $\\cos(\\widehat{ABC})$ puis $\\widehat{ABC}$ à $1^\\circ$ près.\n` +
            "2) Dans $RST$ rectangle en $R$, $ST = 10\\text{ cm}$ et $\\widehat{RST} = 60^\\circ$. Calculer $RS$ ($\\cos 60^\\circ = 0{,}5$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. Cosinus d'un angle aigu :")}`,
          `${green("Définition :")} Dans un triangle rectangle, le **cosinus** d'un angle aigu est le quotient de la longueur du côté adjacent à cet angle par la longueur de l'hypoténuse :\n` +
            "$$\\cos(\\widehat{ABC}) = \\frac{\\text{Côté adjacent à } \\widehat{ABC}}{\\text{Hypoténuse}} = \\frac{AB}{BC}$$",
          `${green("Propriété :")} Pour tout angle aigu $\\alpha$, on a toujours **$0 < \\cos(\\alpha) < 1$** *(car l'hypoténuse est strictement plus grande que chaque côté de l'angle droit)*.\n` +
            `${green("Exemples d'utilisation :")} • $AB = BC \\times \\cos(\\widehat{ABC})$ ; • $BC = \\frac{AB}{\\cos(\\widehat{ABC})}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 7 h aux exercices de la série N° 10 : « Triangle rectangle et cercle circonscrit »",
        "7 h",
        "Séances d’exercices (7 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « Triangle rectangle et cercle circonscrit »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $IJK$ est rectangle en $I$ tel que $IJ = 9\\text{ cm}$ et $JK = 15\\text{ cm}$. Calculer $IK$, le rayon du cercle circonscrit à $IJK$ et $\\cos(\\widehat{IJK})$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $(C)$ un cercle de centre $O$ et de diamètre $[AB]$ avec $AB = 10\\text{ cm}$. Placer $M \\in (C)$ tel que $AM = 6\\text{ cm}$.\n" +
            "  $1)$ Montrer que $ABM$ est rectangle en $M$. $2)$ Calculer $BM$ et $\\cos(\\widehat{ABM})$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Une échelle de longueur $5\\text{ m}$ est appuyée contre un mur vertical ; son pied est situé à $3\\text{ m}$ du mur.\n" +
            "  $1)$ À quelle hauteur du mur s'appuie-t-elle ? $2)$ Quel angle (à $1^\\circ$ près) fait-elle avec le sol horizontal ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S2-11 : Vecteurs et translation (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs et translation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les trois éléments caractéristiques d'un vecteur (direction, sens, norme/longueur).\n- Utiliser l'égalité vectorielle $\\overrightarrow{AB} = \\overrightarrow{DC} \\text{ équivaut à } ABCD$ parallélogramme, et la caractérisation du milieu ($\\overrightarrow{AI} = \\overrightarrow{IB}$).\n- Construire et calculer la somme de deux vecteurs via la règle du parallélogramme et la relation de Chasles ($\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$).\n- Construire l'image d'un point, d'un segment, d'une droite ou d'un cercle par une translation et utiliser ses propriétés de conservation.",
    programContents:
      "- Éléments caractéristiques d'un vecteur ; vecteur nul et vecteur opposé.\n- Égalité de deux vecteurs et caractérisation du parallélogramme et du milieu.\n- Somme de deux vecteurs : relation de Chasles et règle du parallélogramme.\n- Translation et propriétés de conservation (longueurs, alignement, parallélisme, angles, aires).",
    pedagogicalGuidelines:
      "Relier constamment l'égalité vectorielle à la configuration géométrique du parallélogramme et à la symétrie centrale (milieu). Ne pas introduire la multiplication d'un vecteur par un réel ($k\\vec{u}$) ni les coordonnées d'un vecteur (réservées à la 3AC et au Tronc Commun).",
    prerequisites:
      "- Parallélogramme et symétrie centrale (1AC).\n- Constructions au compas.",
    extensions:
      "- Vecteurs et translation avec $k\\vec{u}$ et coordonnées (3AC).\n- Calcul vectoriel dans le plan et colinéarité (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Construire le 4e sommet $D$ d'un parallélogramme $ABCD$ connaissant $A, B, C$",
          tissageEnseignant:
            "- Introduire le glissement rectiligne (translation) et dégager les 3 caractéristiques d'un vecteur\n- Établir l'équivalence fondamentale $\\overrightarrow{AB} = \\overrightarrow{DC} \\text{ équivaut à } ABCD$ parallélogramme",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Notion de vecteur et égalité vectorielle :")}\n${green("- Éléments caractéristiques, vecteur nul et opposé :")}\n${green("- Égalité et parallélogramme ; milieu d'un segment :")}`,
          evalEnseignant:
            "- Proposer des reconnaissances de vecteurs égaux et constructions de points",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un triangle $ABC$ glisse sans tourner jusqu'à occuper la position $A'B'C'$.` +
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
            }) +
            "1) Comparer les directions $(AA'), (BB')$, le sens du glissement et les longueurs $AA'$ et $BB'$.\n" +
            "2) Quelle est la nature du quadrilatère $ABDC$ lorsque $\\overrightarrow{AB} = \\overrightarrow{CD}$ ?",
          `${red("Application :")} Soit $ABCD$ un parallélogramme de centre $O$.\n` +
            "1) Citer deux vecteurs égaux à $\\overrightarrow{AB}$, puis un vecteur égal à $\\overrightarrow{AO}$.\n" +
            "2) Construire $E$ tel que $\\overrightarrow{CE} = \\overrightarrow{AB}$. Montrer que $C$ est le milieu de $[DE]$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Vecteur et égalité vectorielle :")}`,
          `${green("Définition :")} Un **vecteur** $\\overrightarrow{AB}$ ($A \\neq B$) est défini par trois éléments :\n` +
            "• sa **direction** : celle de la droite $(AB)$ ;\n" +
            "• son **sens** : de $A$ vers $B$ ;\n" +
            "• sa **norme** (longueur) : la distance $AB$.\n" +
            "*(Vecteur nul : $\\overrightarrow{AA} = \\vec{0}$ ; vecteur opposé : $\\overrightarrow{BA} = -\\overrightarrow{AB}$.)*",
          `${green("Propriétés fondamentales :")}\n` +
            "• **Parallélogramme :** $\\overrightarrow{AB} = \\overrightarrow{DC} \\text{ équivaut à } ABCD$ est un parallélogramme (éventuellement aplati).\n" +
            "• **Milieu d'un segment :** $I$ est le milieu de $[AB] \\text{ équivaut à } \\overrightarrow{AI} = \\overrightarrow{IB} \\text{ équivaut à } \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Tracer un parallélogramme $ABCD$ et comparer $\\overrightarrow{AB} + \\overrightarrow{BC}$ avec $\\overrightarrow{AC}$",
          tissageEnseignant:
            "- Introduire l'enchaînement de deux déplacements pour établir la relation de Chasles et la règle du parallélogramme\n- Entraîner à simplifier des sommes vectorielles",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Somme de deux vecteurs et relation de Chasles :")}\n${green("- Relation de Chasles et règle du parallélogramme :")}\n${green("- Exemples de simplification vectorielle :")}`,
          evalEnseignant:
            "- Proposer des constructions graphiques et des réductions de sommes algébriques de vecteurs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un marcheur effectue un déplacement $\\overrightarrow{AB}$ suivi d'un déplacement $\\overrightarrow{BC}$.\n` +
            "1) Quel vecteur unique représente le déplacement total de $A$ à $C$ ?\n" +
            "2) Dans un parallélogramme $ABCD$, remplacer $\\overrightarrow{BC}$ par $\\overrightarrow{AD}$ pour trouver la construction de $\\overrightarrow{AB} + \\overrightarrow{AD}$.",
          `${red("Application :")} Simplifier au maximum :\n` +
            "$\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD}$ ; $\\vec{v} = \\overrightarrow{EF} - \\overrightarrow{GF} - \\overrightarrow{EG}$ ; $\\vec{w} = \\overrightarrow{MN} + \\overrightarrow{PQ} + \\overrightarrow{NP} - \\overrightarrow{MQ}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Somme de deux vecteurs :")}`,
          `${green("Relation de Chasles :")} Pour tous points $A, B, C$ du plan :\n` +
            "$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$$",
          `${green("Règle du parallélogramme :")} Pour tous points $A, B, D$ : $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ si et seulement si $ABCD$ est un parallélogramme.`,
          `${green("Exemples résolus (Simplification) :")}\n` +
            "• $\\vec{v} = \\overrightarrow{EF} - \\overrightarrow{GF} - \\overrightarrow{EG} = \\overrightarrow{EF} + \\overrightarrow{FG} - \\overrightarrow{EG} = \\overrightarrow{EG} - \\overrightarrow{EG} = \\vec{0}$.\n" +
            "• $\\vec{w} = \\overrightarrow{MN} + \\overrightarrow{NP} + \\overrightarrow{PQ} + \\overrightarrow{QM} = \\overrightarrow{MQ} + \\overrightarrow{QM} = \\vec{0}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Construire $M'$ tel que $\\overrightarrow{MM'} = \\overrightarrow{AB}$",
          tissageEnseignant:
            "- Définir la translation de vecteur $\\overrightarrow{AB}$ et construire les images de figures usuelles\n- Dégager toutes les propriétés de conservation",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Translation et propriétés de conservation :")}\n${green("- Définition :")}\n${green("- Images d'une droite, d'un segment, d'un angle, d'un cercle :")}`,
          evalEnseignant:
            "- Proposer des démonstrations géométriques par translation (longueur, parallélisme, nature d'un triangle)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle rectangle en $A$ avec $AB = 4\\text{ cm}$, $AC = 3\\text{ cm}$. Construire $A', B', C'$, images respectives de $A, B, C$ par la translation qui transforme $A$ en $B$.\n` +
            "Quelle est la nature de $A'B'C'$ ? Que dire de $(AC)$ et $(A'C')$ ?",
          `${red("Application :")} Soit $EFG$ un triangle tel que $EF = 6\\text{ cm}$ et $\\widehat{EFG} = 50^\\circ$. On note $E', F', G'$ leurs images par la translation de vecteur $\\overrightarrow{EF}$. Quelle est la longueur $E'F'$ et la mesure de $\\widehat{E'F'G'}$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Translation :")}`,
          `${green("Définition :")} Dire que $M'$ est l'**image de $M$ par la translation de vecteur $\\overrightarrow{AB}$** (ou qui transforme $A$ en $B$) signifie que **$\\overrightarrow{MM'} = \\overrightarrow{AB}$** (soit $ABM'M$ parallélogramme).`,
          `${green("Propriétés de conservation :")} La translation conserve les **longueurs**, les **milieux**, l'**alignement**, le **parallélisme**, les **mesures d'angles** et les **aires**. L'image d'une droite est une droite qui lui est **parallèle**, et l'image d'un cercle est un cercle de **même rayon**.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 5 h aux exercices de la série N° 11 : « Vecteurs et translation »",
        "5 h",
        "Séances d’exercices (5 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 11 : « Vecteurs et translation »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 11 : « Vecteurs et translation »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 11 : « Vecteurs et translation »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 11 : « Vecteurs et translation »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 11 : « Vecteurs et translation »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Placer trois points non alignés $A, B, C$, puis construire $D$ tel que $\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$ et $E$ tel que $\\overrightarrow{AE} = \\overrightarrow{BC}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Simplifier : $\\overrightarrow{AB} - \\overrightarrow{CB} + \\overrightarrow{CA}$ et $\\overrightarrow{EF} - \\overrightarrow{EG} + \\overrightarrow{HG} - \\overrightarrow{HF}$.\n" +
            "• **Exercice 3 :** Soit $ABCD$ un parallélogramme. Construire $E$ l'image de $C$ par la translation de vecteur $\\overrightarrow{AB}$, puis montrer que $C$ est le milieu du segment $[DE]$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $ABC$ un triangle, $I$ le milieu de $[BC]$. On construit $D$ tel que $\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$. Montrer que $I$ est le milieu de $[AD]$ et que $\\overrightarrow{BD} = \\overrightarrow{AC}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S2-12 : Pyramide et cône de révolution (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Pyramide et cône de révolution",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et représenter en perspective cavalière une pyramide (en particulier une pyramide régulière) et un cône de révolution.\n- Réaliser et identifier le patron d'une pyramide régulière et d'un cône de révolution (calcul de l'angle $\\alpha = \\frac{360 \\times R}{g}$).\n- Calculer des longueurs dans l'espace (hauteur, arête, apothème, génératrice) à l'aide du théorème de Pythagore.\n- Calculer l'aire latérale, l'aire totale et le volume $V = \\frac{1}{3} \\mathcal{B} \\times h$.",
    programContents:
      "- La pyramide : définition, sommet, base, faces latérales, hauteur, apothème, pyramide régulière.\n- Le cône de révolution : génération, disque de base, hauteur, génératrice.\n- Patrons de pyramide et de cône ; aires latérales, aires totales et volumes.",
    pedagogicalGuidelines:
      "Faire observer des maquettes et relier systématiquement les triangles rectangles intérieurs (hauteur–rayon–génératrice ou hauteur–demi-diagonale–arête) au théorème de Pythagore. Les sections planes par un plan parallèle à la base et les coefficients de réduction $k, k^2, k^3$ relèvent de la 3AC.",
    prerequisites:
      "- Prisme droit et cylindre de révolution (1AC).\n- Théorème de Pythagore et proportionnalité.",
    extensions:
      "- Géométrie dans l'espace, sections planes et agrandissement-réduction (3AC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Dans un triangle $SOA$ rectangle en $O$ ($OA=3$, $SO=4$), calculer $SA$",
          tissageEnseignant:
            "- Décrire les éléments d'une pyramide puis d'un cône de révolution et les représenter en perspective cavalière\n- Mobiliser Pythagore dans $SOA$ et $SOM$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. La pyramide :")}\n${red("II. Le cône de révolution :")}`,
          evalEnseignant:
            "- Proposer des calculs d'apothème, d'arête latérale et de génératrice par Pythagore",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un cône de révolution a pour hauteur $SO = 4\\text{ cm}$ et pour rayon de base $OA = 3\\text{ cm}$.` +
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
            }) +
            "1) Quelle est la nature du triangle $SOA$ ? Calculer $SA$.\n" +
            "2) Dans une pyramide régulière à base carrée $ABCD$ de côté $6\\text{ cm}$ et hauteur $SO = 4\\text{ cm}$, calculer $OM$ ($M$ milieu de $[BC]$) puis l'apothème $SM$.",
          `${red("Application :")} Un cône a une génératrice $g = 10\\text{ cm}$ et un rayon $R = 6\\text{ cm}$. Calculer sa hauteur $h$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. La pyramide :")}`,
          `${green("Définition :")} Une **pyramide** est un solide limité par une **base polygonale** et des **faces latérales triangulaires** ayant un sommet commun $S$. La **hauteur $[SO]$** est perpendiculaire au plan de la base.\n` +
            "• Une pyramide est **régulière** si sa base est un polygone régulier (triangle équilatéral, carré…) et si $O$ est le centre de la base (les faces latérales sont alors des triangles isocèles identiques ; la hauteur $SM$ d'une face s'appelle l'**apothème**).",
          `${red("II. Le cône de révolution :")}`,
          `${green("Définition :")} Un **cône de révolution** est engendré par la rotation d'un triangle rectangle $SOA$ autour de $(SO)$. Sa base est un disque de rayon $R = OA$, $h = SO$ est la **hauteur**, et $g = SA$ est la **génératrice**, liées par **$g^2 = R^2 + h^2$**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer l'aire et le périmètre d'un disque de rayon $R = 3\\text{ cm}$",
          tissageEnseignant:
            "- Expliquer la construction du patron d'une pyramide puis du patron d'un cône (proportionnalité arc / périmètre)\n- Donner et appliquer les formules d'aires et de volume $V = \\frac{1}{3}\\mathcal{B}\\times h$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Patrons, aires et volumes :")}\n${green("- Patron d'un cône (angle $\\alpha = \\frac{360 \\times R}{g}$) :")}\n${green("- Aires latérales et volume $V = \\frac{1}{3}\\mathcal{B} h$ :")}`,
          evalEnseignant:
            "- Proposer des calculs de volumes, d'aires totales et de tracé d'angles de patron",
        }),
        tissageEvaluation: [
          `${red("Activité :")} En déroulant la surface latérale d'un cône de rayon $R = 3\\text{ cm}$ et de génératrice $g = 9\\text{ cm}$, on obtient un secteur circulaire de rayon $g = 9\\text{ cm}$.\n` +
            "Sachant que la longueur de l'arc égale le périmètre du disque de base $2\\pi R$ (et correspond à $360^\\circ$ pour le disque entier de rayon $g$), déterminer par proportionnalité l'angle au centre $\\alpha$ du patron.",
          `${red("Application :")} Calculer l'aire latérale et le volume :\n` +
            "1) D'une pyramide régulière à base carrée de côté $6\\text{ cm}$, de hauteur $4\\text{ cm}$ et d'apothème $5\\text{ cm}$.\n" +
            "2) D'un cône de rayon $6\\text{ cm}$, de hauteur $8\\text{ cm}$ et de génératrice $10\\text{ cm}$ (en fonction de $\\pi$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. Patrons, aires et volume :")}`,
          `${green("Formule du volume :")} Pour toute pyramide ou cône d'aire de base $\\mathcal{B}$ et de hauteur $h$ :\n` +
            "$$V = \\frac{1}{3} \\mathcal{B} \\times h \\qquad \\text{(pour un cône : } V = \\frac{1}{3}\\pi R^2 h \\text{)}$$",
          `${green("Aire latérale et patron du cône :")}\n` +
            "• **Pyramide :** $\\mathcal{A}_L =$ somme des aires des faces triangulaires (si régulière à base carrée de côté $c$ et apothème $a$ : $\\mathcal{A}_L = 4 \\times \\frac{c \\times a}{2} = 2ca$).\n" +
            "• **Cône :** $\\mathcal{A}_L = \\pi \\times R \\times g$ et $\\mathcal{A}_{\\text{totale}} = \\pi R g + \\pi R^2$.\n" +
            "• **Angle du patron du cône :** $\\alpha = \\frac{360 \\times R}{g}$ (en degrés).",
          `${green("Exemple résolu (Pyramide) :")} Base carrée $\\mathcal{B} = 6^2 = 36\\text{ cm}^2$, $h = 4\\text{ cm}$, apothème $a = 5\\text{ cm}$ :\n` +
            "$V = \\frac{1}{3} \\times 36 \\times 4 = 48\\text{ cm}^3$ et $\\mathcal{A}_L = 4 \\times \\frac{6 \\times 5}{2} = 60\\text{ cm}^2$.",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 2)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 2 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application 2 :")} Un patron de cône de révolution est un secteur circulaire de rayon $g = 12\\text{ cm}$ et d'angle $\\alpha = 90^\\circ$.\n` +
              "1) Calculer le rayon $R$ de la base de ce cône.\n" +
              "2) En déduire sa hauteur $h$ (arrondie au mm) puis son aire latérale.",
          ].join("<br><br>"),
        cours: [
            `${green("Démonstration (Angle $\\alpha$ du patron du cône) :")} Le secteur circulaire fait partie d'un disque complet de rayon $g$ dont le périmètre est $2\\pi g$ (pour $360^\\circ$). L'arc du secteur doit épouser le disque de base de périmètre $2\\pi R$. Par proportionnalité :\n` +
              "$$\\frac{\\alpha}{360^\\circ} = \\frac{2\\pi R}{2\\pi g} = \\frac{R}{g} \\text{ donc } \\alpha = \\frac{360 \\times R}{g}$$",
            `${green("Remarque :")} La hauteur d'une pyramide régulière à base carrée de côté $c$ et d'arête latérale $a$ vérifie deux triangles rectangles utiles en 2AC : $SO^2 + OM^2 = SM^2$ ($OM = \\frac{c}{2}$) et $SO^2 + OA^2 = SA^2$ ($OA = \\frac{c\\sqrt{2}}{2}$).`,
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 12 : « Pyramide et cône de révolution »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 12 : « Pyramide et cône de révolution »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 12 : « Pyramide et cône de révolution »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 12 : « Pyramide et cône de révolution »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Un cône a un rayon $R = 4\\text{ cm}$ et une génératrice $g = 12\\text{ cm}$. Calculer l'angle $\\alpha$ de son patron et son aire latérale exacte.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Une pyramide régulière a pour base un carré $ABCD$ de côté $8\\text{ cm}$ et une hauteur $SO = 6\\text{ cm}$. Calculer son volume, son apothème $SM$ et son aire totale.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Un silo agricole est formé d'un cylindre de rayon $3\\text{ m}$ et de hauteur $7\\text{ m}$, surmonté d'un cône de même rayon et de hauteur $4\\text{ m}$. Calculer le volume total du silo (arrondi au $\\text{m}^3$) et l'aire latérale extérieure.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S2-13 : Statistique (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Identifier la population, les individus, le caractère (qualitatif ou quantitatif) et les valeurs d'une série statistique.\n- Organiser des données en tableau complet : effectifs, effectifs cumulés croissants (ECC), fréquences, fréquences cumulées croissantes (FCC) et pourcentages.\n- Calculer la moyenne arithmétique pondérée d'une série discrète ou regroupée en classes (via les centres de classes).\n- Lire et construire des représentations graphiques : diagramme en bâtons, histogramme et diagramme circulaire.",
    programContents:
      "- Vocabulaire statistique (population, caractère, valeurs, effectif, effectif total).\n- Effectifs cumulés croissants, fréquences et fréquences cumulées croissantes.\n- Moyenne arithmétique pondérée (données discrètes et regroupées en classes).\n- Représentations graphiques (diagramme en bâtons, histogramme, diagramme circulaire).",
    pedagogicalGuidelines:
      "Travailler sur des situations authentiques (notes de classe, âges, durées, répartition démographique). Insister sur le calcul rigoureux des angles $\\alpha_i = f_i \\times 360^\\circ$ pour les diagrammes circulaires. La médiane, le mode, l'étendue (3AC) et les quartiles/variance (TC) sont hors programme en 2AC.",
    prerequisites:
      "- Proportionnalité et pourcentages (1AC).\n- Mesure d'angles au rapporteur et fractions.",
    extensions:
      "- Mode, médiane et dispersion en Statistique (3AC).\n- Quartiles et écart-type (Tronc Commun).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Exprimer $\\frac{8}{40}$ sous forme décimale puis en pourcentage",
          tissageEnseignant:
            "- Recueillir une liste brute de notes et la structurer en tableau d'effectifs, ECC, fréquences et FCC\n- Vérifier que la somme des fréquences vaut $1$ (ou $100\\%$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Vocabulaire et organisation des données :")}\n${green("- Définitions (population, caractère, effectif) :")}\n${green("- ECC, fréquence, pourcentage et FCC :")}`,
          evalEnseignant:
            "- Proposer un tableau statistique complet à dresser et des interprétations de seuils via ECC",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Voici les notes sur $20$ d'une classe de 2AC à un contrôle : $8 ; 12 ; 10 ; 14 ; 12 ; 8 ; 16 ; 10 ; 12 ; 14 ; 12 ; 10 ; 8 ; 12 ; 16 ; 10 ; 12 ; 14 ; 10 ; 12$.\n` +
            "1) Quel est l'effectif total $N$ ? Quelles sont les valeurs du caractère ?\n" +
            "2) Regrouper ces données dans un tableau contenant : Note, Effectif, ECC, Fréquence et Pourcentage.",
          `${red("Application :")} Dans un club de $40$ élèves, les âges sont : $12$ ans ($10$), $13$ ans ($16$), $14$ ans ($8$), $15$ ans ($6$).\n` +
            "1) Dresser le tableau avec effectifs, ECC, fréquences et FCC.\n" +
            "2) Combien d'élèves ont au plus $13$ ans ? Quel pourcentage représentent ceux qui ont au moins $14$ ans ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Vocabulaire et tableaux statistiques :")}`,
          `${green("Définitions :")}\n` +
            "• **Population :** ensemble étudié (ex : les élèves de la classe). **Individu :** chaque élément.\n" +
            "• **Caractère :** propriété observée (**qualitatif** : sport préféré ; ou **quantitatif** : note, âge).\n" +
            "• **Effectif ($n_i$) :** nombre d'individus prenant la valeur $x_i$ ; **Effectif total :** $N = n_1 + n_2 + \\dots + n_p$.",
          `${green("Indicateurs cumulés et fréquences :")}\n` +
            "• **Effectif cumulé croissant (ECC) :** somme des effectifs des valeurs $\\le x_i$.\n" +
            "• **Fréquence :** $f_i = \\frac{n_i}{N}$ (en pourcentage : $\\frac{n_i}{N} \\times 100\\%$). Toujours $\\sum f_i = 1$ et $\\text{FCC} = \\frac{\\text{ECC}}{N}$.",
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10.5px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Note $x_i$</th><td>$8$</td><td>$10$</td><td>$12$</td><td>$14$</td><td>$16$</td><td><b>Total</b></td></tr>' +
            "<tr><td><b>Effectif $n_i$</b></td><td>$3$</td><td>$5$</td><td>$7$</td><td>$3$</td><td>$2$</td><td><b>$20$</b></td></tr>" +
            "<tr><td><b>ECC</b></td><td>$3$</td><td>$8$</td><td>$15$</td><td>$18$</td><td>$20$</td><td>—</td></tr>" +
            "<tr><td><b>Fréquence $f_i$</b></td><td>$0{,}15$</td><td>$0{,}25$</td><td>$0{,}35$</td><td>$0{,}15$</td><td>$0{,}10$</td><td><b>$1$</b></td></tr>" +
            "<tr><td><b>Pourcentage</b></td><td>$15\\%$</td><td>$25\\%$</td><td>$35\\%$</td><td>$15\\%$</td><td>$10\\%$</td><td><b>$100\\%$</b></td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer la moyenne de $10, 12, 12, 16$",
          tissageEnseignant:
            "- Établir la formule de la moyenne arithmétique pondérée puis son adaptation aux classes via les centres\n- Construire un diagramme en bâtons et calculer les angles d'un diagramme circulaire",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Moyenne arithmétique :")}\n${red("III. Représentations graphiques :")}`,
          evalEnseignant:
            "- Proposer un exercice avec tableau en classes et tracé de diagramme circulaire",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un élève a obtenu les notes : $12$ (coeff $1$), $15$ (coeff $2$) et $10$ (coeff $3$).\n` +
            "1) Quelle est sa moyenne pondérée ?\n" +
            "2) Les durées de trajet (en min) de $40$ élèves sont : $[0;10[$ ($12$), $[10;20[$ ($18$), $[20;30[$ ($10$). Comment estimer la moyenne puis représenter la série par un diagramme circulaire ?" +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Effectifs des trajets par tranche",
              caption: "Histogramme des effectifs par classe de durée",
              labels: ["[0;10[", "[10;20[", "[20;30["],
              values: [12, 18, 10],
              color: "#2563eb",
            }),
          `${red("Application :")} Calculer la moyenne et dresser la colonne des angles (diagramme circulaire) pour la série du club ($12$ ans: $10$, $13$ ans: $16$, $14$ ans: $8$, $15$ ans: $6$).`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Moyenne arithmétique pondérée :")}`,
          `${green("Formule :")} Pour une série de valeurs $x_1, \\dots, x_p$ d'effectifs $n_1, \\dots, n_p$ (total $N$) :\n` +
            "$$m = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N}$$\n" +
            `${green("Cas des classes $[a ; b[$ :")} On remplace chaque classe par son **centre** $c_i = \\frac{a + b}{2}$.`,
          `${red("III. Représentations graphiques :")}\n` +
            "• **Diagramme en bâtons / Histogramme :** hauteur (ou aire) proportionnelle à l'effectif.\n" +
            "• **Diagramme circulaire :** l'angle au centre du secteur est proportionnel à l'effectif :\n" +
            "$$\\alpha_i = \\frac{n_i}{N} \\times 360^\\circ = f_i \\times 360^\\circ$$",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 2)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 2 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application 2 (Regroupement en classes) :")} Dans un contrôle, les $40$ notes sont réparties ainsi : $[0;5[$ ($4$), $[5;10[$ ($10$), $[10;15[$ ($18$), $[15;20]$ ($8$).\n` +
              "1) Calculer les centres de classes et estimer la moyenne de la classe.\n" +
              "2) Calculer l'effectif cumulé des élèves ayant moins de $10$, puis le pourcentage de ceux ayant au moins $10$.",
          ].join("<br><br>"),
        cours: [
            `${green("Exemple résolu (Diagramme circulaire et classes) :")} Pour le club de $40$ élèves :\n` +
              "• $12$ ans ($10$) : $\\alpha_1 = \\frac{10}{40}\\times 360^\\circ = 90^\\circ$ ; $13$ ans ($16$) : $\\alpha_2 = 144^\\circ$ ;\n" +
              "• $14$ ans ($8$) : $\\alpha_3 = 72^\\circ$ ; $15$ ans ($6$) : $\\alpha_4 = 54^\\circ$ (Total : $90+144+72+54 = 360^\\circ$).",
            `${green("Remarques :")}\n` +
              "• La somme de toutes les fréquences vaut toujours **$1$** (ou **$100\\%$**) et la somme des angles d'un diagramme circulaire vaut **$360^\\circ$** (ou $180^\\circ$ pour un semi-circulaire).\n" +
              "• Pour une série continue en classes de même amplitude, la hauteur des rectangles de l'histogramme est proportionnelle à l'effectif.",
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 13 : « Statistique »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 13 : « Statistique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 13 : « Statistique »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 13 : « Statistique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Compléter un tableau de $25$ notes ($8$: $3$, $10$: $7$, $12$: $8$, $15$: $5$, $18$: $2$) avec ECC, fréquences en $\\%$ et calculer la moyenne.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Un sondage sur le moyen de transport de $120$ élèves donne : à pied ($45$), bus ($30$), vélo ($15$), voiture ($30$). Calculer les fréquences en $\\%$ et les angles pour tracer le diagramme circulaire.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Une classe de $20$ élèves a obtenu une moyenne de $11{,}5$ en mathématiques. Un élève a été oublié, et avec sa note la nouvelle moyenne devient $12$. Quelle note a obtenue ce $21^{\\text{e}}$ élève ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
