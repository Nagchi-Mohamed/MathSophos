import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  makeExercicesSession,
  makePlanif,
} from "./fiches-3ac-s1/part1";

const ggbBlock = (spec: Record<string, any>) =>
  `\n\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\`\n`;

const red = (txt: string) => `<span class="fiche-red">${txt}</span>`;
const green = (txt: string) => `<span class="fiche-green">${txt}</span>`;
const blue = (txt: string) => `<span class="fiche-blue">${txt}</span>`;

const LEVEL = EducationalLevel.COLLEGE_1AC;
const STREAM = "1ère Année Collège (1APIC)";
const TEXTBOOK = "Al Moufid / Univers Maths 1AC";
const TOOLS = "Livre scolaire – tableau – craie – instruments de géométrie – ordinateur – projecteur.";

export const FICHES_1AC: FicheSeedRecord[] = [
  // 1AC-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Opérations sur les nombres entiers et décimaux",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer une suite d'opérations avec ou sans parenthèses en respectant les priorités opératoires.\n- Utiliser la distributivité de la multiplication par rapport à l'addition et à la soustraction : $k(a+b)=ka+kb$ et $k(a-b)=ka-kb$.",
    programContents:
      "- Expressions sans parenthèses : priorités opératoires.\n- Expressions avec parenthèses et crochets.\n- Distributivité de la multiplication par rapport à l'addition et à la soustraction.",
    pedagogicalGuidelines:
      "Introduire les règles de priorité à travers des situations-problèmes concrètes de la vie courante (factures, périmètres) avant de formaliser. Éviter les expressions inutilement compliquées.",
    prerequisites:
      "- Les quatre opérations sur les nombres entiers naturels et les nombres décimaux positifs.",
    extensions:
      "- Nombres fractionnaires.\n- Calcul littéral.\n- Équations.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer des situations-problèmes aux apprenants\n- Corriger l'activité et dégager l'ordre des priorités",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("1) Suite d'opérations sans parenthèses :")}\n${green("- Règle 1 & Règle 2 :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer les applications aux apprenants\n- Donner des exercices du manuel",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Ali achète 3 cahiers à $8{,}5\\text{ DH}$ l'un et un stylo à $4\\text{ DH}$.\n1) Écrire une seule expression numérique permettant de calculer le montant total.\n2) Calculer $A = 15 - 7 + 3$ et $B = 24 \\div 6 \\times 2$ et $C = 4 + 3 \\times 8{,}5$.`,
          `${red("Application :")} Calculer en détaillant les étapes :\n` +
            "$A = 18 - 5 + 4 - 2$\n$B = 36 \\div 4 \\times 3$\n$C = 14 + 6 \\times 5 - 8 \\div 2$",
        ].join("<br><br>"),
        cours: [
          `${red("1) Suite d'opérations sans parenthèses :")}`,
          `${green("Règle 1 (additions et soustractions uniquement) :")} Dans une expression sans parenthèses ne contenant que des additions et des soustractions, on effectue les calculs **de gauche à droite**.\n` +
            `${green("Exemple :")} $A = 15 - 7 + 3 = 8 + 3 = 11$.`,
          `${green("Règle 2 (multiplications et divisions uniquement) :")} On effectue les calculs **de gauche à droite**.\n` +
            `${green("Exemple :")} $B = 24 \\div 6 \\times 2 = 4 \\times 2 = 8$.`,
          `${green("Règle 3 (priorité opératoire) :")} Dans une expression sans parenthèses, **la multiplication et la division sont prioritaires** sur l'addition et la soustraction.\n` +
            `${green("Exemple :")} $C = 4 + 3 \\times 8{,}5 = 4 + 25{,}5 = 29{,}5$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité géométrique et numérique\n- Faire émerger le rôle des parenthèses et de la distributivité",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("2) Expressions avec parenthèses :")}\n${red("3) Distributivité de la multiplication :")}`,
          evalEnseignant:
            "- Proposer les applications aux apprenants\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un jardin rectangulaire de largeur $m = 4\\text{ m}$ est partagé en deux parcelles de longueurs $a = 7\\text{ m}$ et $b = 3\\text{ m}$. Calculer l'aire totale de deux manières différentes.` +
            ggbBlock({
              type: "geometry",
              caption: "Aire du rectangle m × (a + b) = ma + mb",
              xRange: [-0.8, 6.2],
              yRange: [-0.6, 2.8],
              ggbCommands: [
                "A=(0,0)",
                "B=(3.5,0)",
                "C=(5.2,0)",
                "D=(5.2,1.8)",
                "E=(3.5,1.8)",
                "F=(0,1.8)",
                "Polygon(A,C,D,F)",
                "Segment(B,E)",
              ],
              points: {
                A: { x: 0, y: 0, hidden: true, label: "" },
                B: { x: 3.5, y: 0, hidden: true, label: "" },
                C: { x: 5.2, y: 0, hidden: true, label: "" },
                D: { x: 5.2, y: 1.8, hidden: true, label: "" },
                E: { x: 3.5, y: 1.8, hidden: true, label: "" },
                F: { x: 0, y: 1.8, hidden: true, label: "" },
              },
              segments: [
                { from: [0, 2.15], to: [3.5, 2.15], arrowBoth: true, label: "a = 7" },
                { from: [3.5, 2.15], to: [5.2, 2.15], arrowBoth: true, label: "b = 3" },
                { from: [-0.4, 0], to: [-0.4, 1.8], arrowBoth: true, label: "m = 4" },
              ],
            }),
          `${red("Application :")} Calculer astucieusement :\n$D = 17 \\times 101$ ; $E = 25 \\times 98$ ; $F = 7{,}4 \\times 13 - 7{,}4 \\times 3$ ; $G = 2 \\times [18 - (4 + 3) \\times 2]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Expressions avec parenthèses :")}\n` +
            `${green("Règle :")} Dans une expression avec parenthèses, on effectue d'abord les calculs **entre parenthèses** en commençant par les parenthèses les plus intérieures.\n` +
            `${green("Exemple :")} $A = 5 \\times (12 - 2 \\times 4) = 5 \\times (12 - 8) = 5 \\times 4 = 20$.`,
          `${red("3) Distributivité de la multiplication :")}\n` +
            `${green("Propriété :")} Pour tous nombres décimaux positifs $k$, $a$ et $b$ :\n` +
            "$$k \\times (a + b) = k \\times a + k \\times b$$\n" +
            "$$k \\times (a - b) = k \\times a - k \\times b \\quad (a \\ge b)$$\n" +
            `${green("Exemples :")} $12 \\times 102 = 12 \\times (100 + 2) = 1200 + 24 = 1224$ ; $8 \\times 17 + 8 \\times 3 = 8 \\times (17 + 3) = 160$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer une série d'exercices progressifs :",
          `• ${red("Exercice 1 :")} Calculer en respectant les priorités :\n$A = 45 - 5 \\times 6 + 4$ ; $B = (15 + 9) \\div (10 - 4)$ ; $C = 100 - [3 \\times (12 - 5) + 9]$.`,
          `• ${red("Exercice 2 :")} Calculer de deux façons différentes :\n$D = 6{,}5 \\times (10 + 4)$ ; $E = 14 \\times 3{,}7 - 14 \\times 1{,}7$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Nombres décimaux relatifs",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître les nombres décimaux relatifs (positifs et négatifs).\n- Graduer une droite et repérer un point par son abscisse.\n- Déterminer l'opposé et la distance à zéro d'un nombre relatif.\n- Comparer et ranger des nombres décimaux relatifs.",
    programContents:
      "- Introduction des nombres décimaux relatifs.\n- Droite graduée, abscisse d'un point, opposé d'un nombre.\n- Comparaison et rangement.",
    pedagogicalGuidelines:
      "Motiver l'introduction des nombres négatifs à l'aide de situations familières (températures, altitudes, bilans comptables, chronologie) et exploiter systématiquement la droite graduée.",
    prerequisites: "- Nombres entiers et décimaux positifs ; comparaison sur demi-droite graduée.",
    extensions: "- Opérations sur les nombres relatifs.\n- Repère dans le plan.\n- Équations.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer l'activité sur les températures et la droite graduée\n- Guider la lecture des abscisses",
          tracesEnseignant: `- Présenter :\n${red("1) Nombres décimaux relatifs :")}\n${red("2) Droite graduée et opposé :")}`,
          evalEnseignant: "- Proposer l'application sur le repérage et les opposés",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le bulletin météo relève les températures suivantes dans quatre villes : Ifrane $(-4^\\circ\\text{C})$, Oujda $(+8^\\circ\\text{C})$, Midelt $(-1{,}5^\\circ\\text{C})$, Marrakech $(+18^\\circ\\text{C})$.\nPlacer ces valeurs sur une droite graduée d'origine $O(0)$.` +
            ggbBlock({
              type: "numberline",
              title: "Repérage sur la droite graduée",
              min: -6,
              max: 6,
              step: 1,
              points: [
                { value: -4, label: "A(-4)", color: "#2563eb" },
                { value: -1.5, label: "B(-1,5)", color: "#dc2626" },
                { value: 0, label: "O(0)", color: "#0f172a" },
                { value: 2.5, label: "C(+2,5)", color: "#15803d" },
                { value: 4, label: "D(+4)", color: "#2563eb" },
              ],
            }),
          `${red("Application :")} 1) Donner l'abscisse et l'opposé des points $A(-3{,}2)$, $B(+5)$, $C(-0{,}75)$.\n2) Quel est le nombre égal à son opposé ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Nombres décimaux relatifs :")}\n` +
            `${green("Définition :")} Un nombre décimal relatif est un nombre précédé d'un signe $+$ (nombre **positif**) ou d'un signe $-$ (nombre **négatif**). Le nombre $0$ est à la fois positif et négatif.\n` +
            `${green("Exemples :")} $+7{,}5$ (ou $7{,}5$) est positif ; $-4{,}2$ est négatif.`,
          `${red("2) Droite graduée, distance à zéro et opposé :")}\n` +
            `${green("Définition :")} Sur une droite graduée d'origine $O$ et d'unité $OI=1$, chaque point $M$ est repéré par un nombre appelé son **abscisse**.\n` +
            "• La **distance à zéro** d'un nombre relatif est la distance $OM$ (toujours positive).\n" +
            "• Deux nombres ayant la même distance à zéro et des signes contraires sont dits **opposés**.\n" +
            `${green("Exemple :")} L'opposé de $+4$ est $-4$ ; l'opposé de $-2{,}5$ est $+2{,}5$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer l'activité de comparaison à partir de la droite graduée",
          tracesEnseignant: `- Présenter :\n${red("3) Comparaison de deux nombres relatifs :")}`,
          evalEnseignant: "- Proposer les applications de comparaison et rangement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Placer sur une droite graduée les nombres $-5$ ; $-2$ ; $+1$ ; $-3{,}5$ ; $+4$. En lisant de gauche à droite, ranger ces nombres du plus petit au plus grand.`,
          `${red("Application :")} 1) Comparer : $-12$ et $-7$ ; $-0{,}5$ et $+0{,}1$ ; $-4{,}25$ et $-4{,}3$.\n2) Ranger dans l'ordre croissant : $-5{,}4$ ; $3{,}2$ ; $-5{,}04$ ; $0$ ; $-1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Comparaison de deux nombres décimaux relatifs :")}\n` +
            `${green("Propriétés :")}\n` +
            "• Tout nombre positif est supérieur à tout nombre négatif.\n" +
            "• De deux nombres positifs, le plus grand est celui qui a la plus grande distance à zéro.\n" +
            "• De deux nombres négatifs, le plus grand est celui qui a la **plus petite** distance à zéro.\n" +
            `${green("Exemples :")} $-3 < +2$ ; $-5 > -9$ (car $5 < 9$) ; $-1{,}2 < -1{,}05$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer une série d'exercices :",
          `• ${red("Exercice 1 :")} Tracer une droite graduée et placer $A(-3)$, $B(+2{,}5)$, $C(-1{,}5)$ et le symétrique $D$ de $B$ par rapport à l'origine $O$.`,
          `• ${red("Exercice 2 :")} Encadrer $-4{,}7$ et $+2{,}3$ par deux entiers relatifs consécutifs.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Opérations sur les relatifs (+ et -)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Additionner deux nombres décimaux relatifs (même signe ou signes contraires).\n- Soustraire un nombre relatif en ajoutant son opposé.\n- Calculer une somme algébrique et simplifier l'écriture.",
    programContents:
      "- Addition de deux nombres relatifs.\n- Soustraction de deux nombres relatifs.\n- Somme algébrique et suppression des parenthèses.",
    pedagogicalGuidelines:
      "Utiliser des contextes concrets (gains/pertes, déplacements sur une droite graduée) pour donner du sens à la somme et ramener la soustraction à l'addition de l'opposé.",
    prerequisites: "- Nombres décimaux relatifs, opposé d'un nombre.",
    extensions: "- Multiplication et division des relatifs ; calcul littéral ; équations.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer une activité basée sur un jeu de gains et pertes",
          tracesEnseignant: `- Présenter :\n${red("1) Addition de deux nombres relatifs :")}\n${green("- Règles & Exemples :")}`,
          evalEnseignant: "- Proposer l'application sur les additions",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un joueur note ses gains ($+$) et pertes ($-$) sur deux manches :\nManche 1 : $+5$ et $+3$ ; Manche 2 : $-4$ et $-6$ ; Manche 3 : $+7$ et $-2$ ; Manche 4 : $+4$ et $-9$.\nCalculer le bilan de chaque manche.`,
          `${red("Application :")} Calculer :\n$(+12) + (+8)$ ; $(-7) + (-13)$ ; $(+15) + (-9)$ ; $(-18) + (+6)$ ; $(-4{,}5) + (+4{,}5)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Addition de deux nombres relatifs :")}\n` +
            `${green("Règle 1 (même signe) :")} La somme de deux nombres relatifs de même signe a le même signe que ces deux nombres, et sa distance à zéro est la **somme** de leurs distances à zéro.\n` +
            `${green("Exemples :")} $(-4) + (-6) = -10$ ; $(+5) + (+3) = +8$.\n\n` +
            `${green("Règle 2 (signes contraires) :")} La somme de deux nombres relatifs de signes contraires a le signe de celui qui a la **plus grande** distance à zéro, et sa distance à zéro est la **différence** des deux distances à zéro.\n` +
            `${green("Exemples :")} $(+7) + (-2) = +5$ ; $(+4) + (-9) = -5$ ; $(-3{,}5) + (+3{,}5) = 0$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer une activité sur l'écart de température",
          tracesEnseignant: `- Présenter :\n${red("2) Soustraction de deux nombres relatifs :")}\n${red("3) Somme algébrique :")}`,
          evalEnseignant: "- Proposer les applications et exercices de synthèse",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À Ifrane, la température passe de $-2^\\circ\\text{C}$ à $+5^\\circ\\text{C}$. Quelle est l'augmentation de température ? Comparer $(+5) - (-2)$ et $(+5) + (+2)$.`,
          `${red("Application :")} Calculer :\n$A = (+7) - (+12)$ ; $B = (-5) - (-9)$ ; $C = -8 + 14 - 6 - 3 + 10$ ; $D = (4 - 9) - (-3 + 7)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Soustraction de deux nombres relatifs :")}\n` +
            `${green("Propriété :")} Soustraire un nombre relatif revient à **ajouter son opposé** :\n$$a - b = a + (-b)$$\n` +
            `${green("Exemples :")} $(+5) - (-2) = (+5) + (+2) = +7$ ; $(-4) - (+9) = (-4) + (-9) = -13$.`,
          `${red("3) Somme algébrique :")}\n` +
            `${green("Méthode :")} On transforme les soustractions en additions, on supprime les signes $+$ d'addition et les parenthèses inutiles, puis on regroupe les termes positifs et les termes négatifs.\n` +
            `${green("Exemple :")} $C = (-3) + (+8) - (-5) - (+10) = -3 + 8 + 5 - 10 = (8 + 5) + (-3 - 10) = 13 - 13 = 0$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Calculer $A = -12 + 7 - 5 + 19 - 9$ et $B = 4{,}5 - (-2{,}5) + (-7) - 3$.`,
          `• ${red("Exercice 2 :")} Un sous-marin est à $-120\\text{ m}$. Il remonte de $45\\text{ m}$ puis plonge de $30\\text{ m}$. Quelle est sa nouvelle profondeur ?`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Opérations sur les relatifs (x et /)",
    duration: "5h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer la règle des signes pour multiplier et diviser deux nombres relatifs.\n- Déterminer le signe d'un produit de plusieurs facteurs.\n- Effectuer un enchaînement des quatre opérations.",
    programContents:
      "- Produit de deux nombres relatifs et règle des signes.\n- Produit de plusieurs facteurs.\n- Quotient de deux nombres relatifs et priorités opératoires.",
    pedagogicalGuidelines:
      "Justifier la règle des signes de manière intuitive (régularité numérique) sans recourir aux puissances négatives.",
    prerequisites: "- Addition et soustraction des nombres relatifs ; priorités opératoires.",
    extensions: "- Puissances ; nombres rationnels (2AC) ; calcul littéral.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Proposer la suite de produits $(-3)\\times 2, (-3)\\times 1, (-3)\\times 0, (-3)\\times(-1)$",
          tracesEnseignant: `- Présenter :\n${red("1) Produit de deux nombres relatifs :")}\n${red("2) Produit de plusieurs facteurs :")}`,
          evalEnseignant: "- Proposer l'application sur les produits",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter la suite logique :\n$(-4)\\times 3 = -12$ ; $(-4)\\times 2 = -8$ ; $(-4)\\times 1 = -4$ ; $(-4)\\times 0 = 0$ ; donc $(-4)\\times(-1) = \\dots$ et $(-4)\\times(-2) = \\dots$`,
          `${red("Application :")} Calculer :\n$A = (-7) \\times (+5)$ ; $B = (-6) \\times (-8)$ ; $C = (-1) \\times (+3) \\times (-2) \\times (-5)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Produit de deux nombres décimaux relatifs :")}\n` +
            `${green("Règle des signes :")}\n` +
            "• Le produit de deux nombres de **même signe** est **positif**.\n" +
            "• Le produit de deux nombres de **signes contraires** est **négatif**.\n" +
            "La distance à zéro du produit est le produit des distances à zéro.\n" +
            `${green("Exemples :")} $(-5) \\times (-3) = +15$ ; $(-4) \\times (+6) = -24$.`,
          `${red("2) Signe d'un produit de plusieurs facteurs :")}\n` +
            `${green("Propriété :")} Un produit de facteurs non nuls est :\n` +
            "• **positif** si le nombre de facteurs négatifs est **pair** ;\n" +
            "• **négatif** si le nombre de facteurs négatifs est **impair**.\n" +
            `${green("Exemple :")} $(-2) \\times (-3) \\times (-5) = -30$ (3 facteurs négatifs $\\Rightarrow$ négatif).`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Relier le quotient à la multiplication à trou $b \\times x = a$",
          tracesEnseignant: `- Présenter :\n${red("3) Quotient de deux nombres relatifs :")}\n${red("4) Priorités opératoires :")}`,
          evalEnseignant: "- Proposer des expressions combinant les 4 opérations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter : $4 \\times (\\dots) = -20$ donc $\\frac{-20}{4} = \\dots$ ; $(-3) \\times (\\dots) = 18$ donc $\\frac{18}{-3} = \\dots$ ; $(-5) \\times (\\dots) = -35$ donc $\\frac{-35}{-5} = \\dots$`,
          `${red("Application :")} Calculer :\n$D = \\frac{-36}{9}$ ; $E = \\frac{-42}{-7}$ ; $F = -5 + 3 \\times (-4) - (-18) \\div 6$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Quotient de deux nombres relatifs :")}\n` +
            `${green("Règle :")} Le quotient de deux nombres relatifs ($b \\neq 0$) suit la **même règle des signes** que le produit :\n` +
            "• $\\frac{+}{+} = +$ et $\\frac{-}{-} = +$ ;\n• $\\frac{+}{-} = -$ et $\\frac{-}{+} = -$.\n" +
            `${green("Exemples :")} $\\frac{-24}{6} = -4$ ; $\\frac{-15}{-3} = +5$ ; $-\\frac{12}{5} = \\frac{-12}{5} = \\frac{12}{-5}$.`,
          `${red("4) Enchaînement d'opérations :")}\n` +
            `${green("Rappel :")} Parenthèses $\\rightarrow$ Multiplications/Divisions $\\rightarrow$ Additions/Soustractions.\n` +
            `${green("Exemple :")} $F = -5 + (-12) - (-3) = -17 + 3 = -14$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Calculer : $A = (-2{,}5) \\times 4 \\times (-3)$ ; $B = \\frac{-18 + 6}{-3}$ ; $C = (-4) \\times (5 - 9) + 12 \\div (-2)$.`,
          `• ${red("Exercice 2 :")} Quel est le signe du produit de $15$ facteurs dont $9$ sont positifs et les autres négatifs non nuls ?`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Nombres fractionnaires",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Exprimer un quotient sous forme fractionnaire et simplifier une fraction.\n- Réduire deux fractions au même dénominateur et les comparer.\n- Additionner, soustraire, multiplier et diviser des nombres en écriture fractionnaire.",
    programContents:
      "- Écriture fractionnaire d'un quotient et fractions égales.\n- Simplification et comparaison.\n- Opérations (+, -, ×, ÷) sur les fractions positives.",
    pedagogicalGuidelines:
      "S'appuyer sur des partages géométriques (bandes, disques) avant la formalisation des opérations. Les fractions restent positives en 1AC (les rationnels négatifs sont étudiés en 2AC).",
    prerequisites: "- Division euclidienne, critères de divisibilité, priorité des opérations.",
    extensions: "- Nombres rationnels (2AC) ; proportionnalité ; équations.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Proposer l'activité de partage d'une bande et d'égalité de quotients",
          tracesEnseignant: `- Présenter :\n${red("1) Écriture fractionnaire et simplification :")}\n${red("2) Comparaison :")}`,
          evalEnseignant: "- Proposer les applications de simplification et comparaison",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Vérifier que $\\frac{2}{3} = \\frac{4}{6} = \\frac{8}{12}$. Comment passe-t-on d'une écriture à l'autre ? Comparer $\\frac{3}{4}$ et $\\frac{5}{6}$.`,
          `${red("Application :")} 1) Simplifier : $\\frac{36}{48}$ ; $\\frac{45}{75}$ ; $\\frac{2{,}4}{3{,}6}$.\n2) Comparer : $\\frac{7}{12}$ et $\\frac{5}{8}$ ; $\\frac{11}{9}$ et $1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Écriture fractionnaire et simplification :")}\n` +
            `${green("Propriété :")} On ne change pas la valeur d'une écriture fractionnaire si l'on multiplie ou divise son numérateur et son dénominateur par un même nombre non nul :\n` +
            "$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k} = \\frac{a \\div k}{b \\div k} \\quad (b \\neq 0,\\; k \\neq 0)$$\n" +
            `${green("Exemple :")} $\\frac{36}{48} = \\frac{36 \\div 12}{48 \\div 12} = \\frac{3}{4}$ (fraction irréductible).`,
          `${red("2) Comparaison :")}\n` +
            "• Pour comparer deux fractions, on les **réduit au même dénominateur**, puis on compare leurs numérateurs.\n" +
            "• $\\frac{a}{b} < 1$ si $a < b$ ; $\\frac{a}{b} > 1$ si $a > b$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Guider l'addition et la soustraction par réduction au même dénominateur",
          tracesEnseignant: `- Présenter :\n${red("3) Addition et soustraction de deux fractions :")}`,
          evalEnseignant: "- Proposer des exercices d'application",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Ali mange $\\frac{1}{3}$ d'un gâteau et Fatima en mange $\\frac{1}{4}$. Quelle fraction du gâteau ont-ils mangée ensemble ? Quelle fraction reste-t-il ?`,
          `${red("Application :")} Calculer et simplifier :\n$A = \\frac{5}{6} + \\frac{7}{6}$ ; $B = \\frac{3}{4} + \\frac{5}{12}$ ; $C = \\frac{7}{5} - \\frac{2}{3}$ ; $D = 2 - \\frac{5}{7}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Addition et soustraction :")}\n` +
            `${green("Règle 1 (même dénominateur) :")} $\\frac{a}{c} + \\frac{b}{c} = \\frac{a+b}{c}$ et $\\frac{a}{c} - \\frac{b}{c} = \\frac{a-b}{c}$ ($a \\ge b$).\n` +
            `${green("Règle 2 (dénominateurs différents) :")} On les réduit d'abord au même dénominateur.\n` +
            `${green("Exemple :")} $\\frac{1}{3} + \\frac{1}{4} = \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$ ; $1 - \\frac{7}{12} = \\frac{12}{12} - \\frac{7}{12} = \\frac{5}{12}$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire le produit comme aire d'un rectangle de dimensions fractionnaires et la division par l'inverse",
          tracesEnseignant: `- Présenter :\n${red("4) Multiplication de deux fractions :")}\n${red("5) Division de deux fractions :")}`,
          evalEnseignant: "- Proposer des applications combinées",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un rectangle a pour dimensions $\\frac{3}{5}\\text{ m}$ et $\\frac{2}{3}\\text{ m}$. Calculer son aire. Vérifier que $\\frac{3}{5} \\times \\frac{5}{3} = 1$.`,
          `${red("Application :")} Calculer et simplifier :\n$E = \\frac{4}{9} \\times \\frac{15}{8}$ ; $F = \\frac{7}{6} \\div \\frac{14}{9}$ ; $G = \\left(\\frac{1}{2} + \\frac{1}{3}\\right) \\div \\frac{5}{6}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("4) Multiplication :")}\n` +
            `${green("Règle :")} $\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$ ($b \\neq 0, d \\neq 0$).\n` +
            `${green("Astuce :")} Simplifier avant de multiplier !\n` +
            `${green("Exemple :")} $\\frac{4}{9} \\times \\frac{15}{8} = \\frac{4 \\times 3 \\times 5}{3 \\times 3 \\times 4 \\times 2} = \\frac{5}{6}$.`,
          `${red("5) Division :")}\n` +
            `${green("Définition :")} L'inverse de $\\frac{c}{d}$ ($c \\neq 0, d \\neq 0$) est $\\frac{d}{c}$.\n` +
            `${green("Règle :")} Diviser par une fraction non nulle revient à multiplier par son inverse :\n` +
            "$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$$\n" +
            `${green("Exemple :")} $\\frac{7}{6} \\div \\frac{14}{9} = \\frac{7}{6} \\times \\frac{9}{14} = \\frac{3}{4}$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Calculer et donner le résultat sous forme irréductible :\n$A = \\frac{3}{4} + \\frac{5}{4} \\times \\frac{2}{15}$ ; $B = \\left(\\frac{5}{3} - \\frac{1}{2}\\right) \\div \\frac{7}{6}$.`,
          `• ${red("Exercice 2 :")} Un réservoir contient $120\\text{ L}$. On utilise les $\\frac{2}{5}$ le matin puis $\\frac{1}{3}$ du reste l'après-midi. Combien reste-t-il d'eau ?`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Puissances",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et calculer la puissance d'exposant entier positif d'un nombre relatif.\n- Connaître le signe d'une puissance selon la parité de l'exposant.\n- Appliquer les propriétés : $a^n \\times a^m = a^{n+m}$, $(a^n)^m = a^{nm}$, $(ab)^n = a^n b^n$, et les puissances de $10$.",
    programContents:
      "- Définition de $a^n$ ($n \\ge 2$), conventions $a^1=a$ et $a^0=1$ ($a \\neq 0$).\n- Signe d'une puissance.\n- Propriétés opératoires et puissances de $10$.",
    pedagogicalGuidelines:
      "Insister sur la distinction entre $-a^n$ et $(-a)^n$. Les exposants négatifs ne sont pas au programme de la 1AC.",
    prerequisites: "- Multiplication des nombres décimaux relatifs.",
    extensions: "- Puissances à exposants négatifs et écriture scientifique (2AC / 3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer une situation de multiplication répétée (aire du carré, volume du cube)",
          tracesEnseignant: `- Présenter :\n${red("1) Puissance d'un nombre relatif :")}\n${red("2) Signe d'une puissance :")}`,
          evalEnseignant: "- Proposer des exercices de calcul et comparaison de $-a^n$ et $(-a)^n$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Simplifier l'écriture de $3\\times 3\\times 3\\times 3$ et $(-2)\\times(-2)\\times(-2)$. Calculer $(-2)^4$ et $-2^4$ ; que remarque-t-on ?`,
          `${red("Application :")} Calculer :\n$2^5$ ; $(-3)^3$ ; $(-3)^4$ ; $-3^4$ ; $(-1)^{2025}$ ; $(0{,}5)^2$ ; $17^1$ ; $(-2026)^0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Puissance d'un nombre décimal relatif :")}\n` +
            `${green("Définition :")} Soit $a$ un nombre décimal relatif et $n$ un entier naturel supérieur ou égal à $2$ :\n` +
            "$$a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n\\text{ facteurs}}$$\n" +
            "Conventions : $a^1 = a$ et pour $a \\neq 0$, $a^0 = 1$.",
          `${red("2) Signe d'une puissance :")}\n` +
            `${green("Propriété :")} Si $a < 0$, alors $a^n$ est **positif** si $n$ est **pair**, et **négatif** si $n$ est **impair**.\n` +
            `${green("Attention :")} $(-3)^2 = (-3)\\times(-3) = +9$, mais $-3^2 = -(3\\times 3) = -9$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Faire découvrir les règles sur les produits et puissances de $10$",
          tracesEnseignant: `- Présenter :\n${red("3) Propriétés des puissances :")}\n${red("4) Puissances de 10 :")}`,
          evalEnseignant: "- Proposer des applications de simplification",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Développer et compter le nombre de facteurs : $2^3 \\times 2^4$ ; $(5^2)^3$ ; $(2\\times 3)^4$ ; $10^2 \\times 10^3$.`,
          `${red("Application :")} Écrire sous forme d'une seule puissance :\n$A = 7^4 \\times 7^5$ ; $B = (3^4)^2$ ; $C = 5^6 \\times 2^6$ ; $D = 320000 = 32 \\times 10^{\\dots}$`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Propriétés des puissances :")}\n` +
            "Pour $a, b$ relatifs et $n, m$ entiers naturels ($\\ge 1$) :\n" +
            "• $a^n \\times a^m = a^{n+m}$\n" +
            "• $(a^n)^m = a^{n \\times m}$\n" +
            "• $(a \\times b)^n = a^n \\times b^n$\n" +
            "• $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$ ($b \\neq 0$)",
          `${red("4) Puissances de 10 :")}\n` +
            "$$10^n = \\underbrace{100\\dots0}_{n\\text{ zéros}}$$\n" +
            `${green("Exemple :")} $10^5 = 100\\,000$ ; $4{,}5 \\times 10^3 = 4500$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Calculer en respectant les priorités : $A = 2 + 3 \\times 4^2$ ; $B = (5 - 7)^3 \\times (-1)^{10}$.`,
          `• ${red("Exercice 2 :")} Simplifier : $C = 2^4 \\times 5^4 \\times 10^3$ ; $D = (x^3)^2 \\times x^5$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S1-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les angles",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître deux angles adjacents, complémentaires, supplémentaires, opposés par le sommet.\n- Utiliser la somme des mesures des angles d'un triangle ($180^\\circ$).\n- Connaître les angles particuliers d'un triangle isocèle et équilatéral.",
    programContents:
      "- Vocabulaire des angles (adjacents, complémentaires, supplémentaires, opposés par le sommet).\n- Somme des angles d'un triangle.\n- Angles d'un triangle particulier.",
    pedagogicalGuidelines:
      "Faire manipuler le rapporteur et vérifier expérimentalement la somme des angles avant d'institutionnaliser les propriétés.",
    prerequisites: "- Mesure d'un angle au rapporteur, angles aigus, droits, obtus, plats.",
    extensions: "- Angles et parallélisme ; triangles ; angles inscrits (3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer des configurations d'angles à observer et mesurer",
          tracesEnseignant: `- Présenter :\n${red("1) Vocabulaire des paires d'angles :")}`,
          evalEnseignant: "- Proposer des exercices d'identification et de calcul de mesures",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer deux droites sécantes $(AB)$ et $(CD)$ en $O$. Mesurer $\\widehat{AOC}$, $\\widehat{COB}$ et $\\widehat{BOD}$. Que constate-t-on pour $\\widehat{AOC} + \\widehat{COB}$ et pour $\\widehat{AOC}$ et $\\widehat{BOD}$ ?` +
            ggbBlock({
              type: "geometry",
              caption: "Angles adjacents supplémentaires et angles opposés par le sommet",
              ggbCommands: [
                "O=(0,0)",
                "A=(-2.4,-1.2)",
                "B=(2.4,1.2)",
                "C=(-1.8,1.6)",
                "D=(1.8,-1.6)",
                "Line(A,B)",
                "Line(C,D)",
              ],
              angles: [
                { a: "A", vertex: "O", c: "C", color: "#dc2626", radius: 22 },
                { a: "B", vertex: "O", c: "D", color: "#dc2626", radius: 22 },
                { a: "C", vertex: "O", c: "B", color: "#2563eb", radius: 26 },
              ],
            }),
          `${red("Application :")} $\\widehat{AOB}$ et $\\widehat{BOC}$ sont adjacents complémentaires avec $\\widehat{AOB} = 34^\\circ$. Calculer $\\widehat{BOC}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Paires d'angles particulières :")}\n` +
            "• Deux angles sont **adjacents** s'ils ont le même sommet, un côté commun et sont situés de part et d'autre de ce côté.\n" +
            "• Deux angles sont **complémentaires** si la somme de leurs mesures est $90^\\circ$.\n" +
            "• Deux angles sont **supplémentaires** si la somme de leurs mesures est $180^\\circ$.\n" +
            "• Deux angles **opposés par le sommet** ont **la même mesure**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer une activité de mesure/découpage sur la somme des angles d'un triangle",
          tracesEnseignant: `- Présenter :\n${red("2) Somme des angles d'un triangle :")}\n${red("3) Triangles particuliers :")}`,
          evalEnseignant: "- Proposer les applications de calcul d'angles dans un triangle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$ quelconque. Mesurer $\\widehat{A}$, $\\widehat{B}$ et $\\widehat{C}$ puis calculer $\\widehat{A} + \\widehat{B} + \\widehat{C}$.`,
          `${red("Application :")} 1) Dans un triangle $EFG$, $\\widehat{E} = 48^\\circ$ et $\\widehat{F} = 67^\\circ$. Calculer $\\widehat{G}$.\n2) Un triangle $IJK$ est isocèle en $I$ avec $\\widehat{I} = 40^\\circ$. Calculer $\\widehat{J}$ et $\\widehat{K}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Somme des mesures des angles d'un triangle :")}\n` +
            `${green("Propriété :")} Dans tout triangle $ABC$, la somme des mesures des trois angles est égale à $180^\\circ$ :\n` +
            "$$\\widehat{ABC} + \\widehat{BCA} + \\widehat{CAB} = 180^\\circ$$",
          `${red("3) Cas des triangles particuliers :")}\n` +
            "• **Triangle rectangle en $A$ :** les deux angles aigus sont complémentaires ($\\widehat{B} + \\widehat{C} = 90^\\circ$).\n" +
            "• **Triangle isocèle en $A$ :** les deux angles à la base ont la même mesure ($\\widehat{B} = \\widehat{C}$).\n" +
            "• **Triangle équilatéral :** les trois angles mesurent chacun $60^\\circ$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} $ABC$ est un triangle isocèle en $A$ tel que $\\widehat{B} = 52^\\circ$. Calculer $\\widehat{C}$ et $\\widehat{A}$.`,
          `• ${red("Exercice 2 :")} Déterminer la nature d'un triangle dont deux angles mesurent $37^\\circ$ et $53^\\circ$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul littéral",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Simplifier et réduire une expression littérale.\n- Développer un produit du type $k(a+b)$ ou $(a+b)(c+d)$.\n- Factoriser une expression simple par mise en évidence d'un facteur commun.",
    programContents:
      "- Expression littérale et conventions d'écriture.\n- Développement simple et double.\n- Factorisation par facteur commun.",
    pedagogicalGuidelines:
      "Introduire l'utilisation de la lettre progressivement via des formules de périmètres, d'aires et de programmes de calcul, sans exiger la mémorisation des identités remarquables formelles.",
    prerequisites: "- Distributivité numérique, opérations sur les nombres décimaux relatifs.",
    extensions: "- Équations ; calcul littéral (2AC) ; identités remarquables (3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer un programme de calcul et des formules géométriques",
          tracesEnseignant: `- Présenter :\n${red("1) Expression littérale et réduction :")}`,
          evalEnseignant: "- Proposer des exercices de simplification et calcul de valeur numérique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un stylo coûte $x$ dirhams et un cahier coûte $y$ dirhams. Exprimer le prix de 3 stylos et 5 cahiers. Simplifier l'écriture de $4 \\times x + 2 \\times x$.`,
          `${red("Application :")} Réduire : $A = 5x + 3x - 2x$ ; $B = 7a - 4b + 2a + 9b$ ; calculer $B$ pour $a = 2$ et $b = -1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Expression littérale et réduction :")}\n` +
            `${green("Définition :")} Une expression littérale est une expression contenant des nombres et une ou plusieurs lettres désignant des nombres.\n` +
            `${green("Conventions :")} On supprime le signe $\\times$ devant une lettre ou une parenthèse : $3 \\times x = 3x$, $1 \\times x = x$, $x \\times x = x^2$.\n` +
            `${green("Réduction :")} Réduire une somme consiste à regrouper les termes de même nature :\n$5x + 3x - 2x = (5 + 3 - 2)x = 6x$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Passer du développement numérique au développement littéral",
          tracesEnseignant: `- Présenter :\n${red("2) Développement simple et double :")}`,
          evalEnseignant: "- Proposer des applications de développement et réduction",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Exprimer de deux façons l'aire d'un rectangle de largeur $3$ et de longueur $x + 5$.`,
          `${red("Application :")} Développer et réduire :\n$C = 4(x + 3)$ ; $D = -2(3x - 5)$ ; $E = (x + 2)(x + 5)$ ; $F = (2x - 1)(x + 3)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Développement :")}\n` +
            `${green("Définition :")} Développer un produit signifie le transformer en une somme ou une différence.\n` +
            `${green("Propriétés :")}\n` +
            "• $k(a + b) = ka + kb$ et $k(a - b) = ka - kb$\n" +
            "• $(a + b)(c + d) = ac + ad + bc + bd$\n" +
            `${green("Exemples :")} $4(x+3) = 4x+12$ ; $(x+2)(x+5) = x^2 + 5x + 2x + 10 = x^2 + 7x + 10$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Montrer que la factorisation est l'opération inverse du développement",
          tracesEnseignant: `- Présenter :\n${red("3) Factorisation par facteur commun :")}`,
          evalEnseignant: "- Proposer des applications de factorisation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Trouver le facteur commun dans $5x + 15$ et $3a^2 + 6a$, puis réécrire ces sommes sous forme de produits.`,
          `${red("Application :")} Factoriser :\n$G = 7x + 21$ ; $H = 4a - 12b$ ; $I = 5x^2 + 10x$ ; $J = (x+1)y + (x+1)\\times 3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Factorisation :")}\n` +
            `${green("Définition :")} Factoriser une somme signifie la transformer en un produit.\n` +
            `${green("Propriété :")} $ka + kb = k(a + b)$ et $ka - kb = k(a - b)$ ($k$ est le facteur commun).\n` +
            `${green("Exemples :")} $7x + 21 = 7(x + 3)$ ; $5x^2 + 10x = 5x(x + 2)$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Développer et réduire : $A = 3(2x - 4) - 2(x - 5)$ ; $B = (3x + 1)(x - 2)$.`,
          `• ${red("Exercice 2 :")} Factoriser : $C = 18x - 24$ ; $D = 6x^2 - 9x$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations et Problèmes",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître une équation du 1er degré à une inconnue.\n- Résoudre une équation du type $x + a = b$, $ax = b$ ou $ax + b = c$.\n- Mettre en équation et résoudre un problème simple.",
    programContents:
      "- Notion d'égalité et d'équation.\n- Résolution d'équations du 1er degré à une inconnue.\n- Mise en équation et résolution de problèmes.",
    pedagogicalGuidelines:
      "Utiliser l'analogie de la balance à l'équilibre pour justifier les opérations sur les deux membres. Exiger la vérification de la solution et une phrase réponse pour les problèmes.",
    prerequisites: "- Calcul littéral, opérations sur les relatifs.",
    extensions: "- Équations du 1er degré (2AC) ; équations produit nul et inéquations (3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer l'activité de la balance à plateaux",
          tracesEnseignant: `- Présenter :\n${red("1) Notion d'équation :")}\n${red("2) Règles de résolution :")}`,
          evalEnseignant: "- Proposer des équations simples à résoudre et vérifier",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une balance est en équilibre : sur le plateau gauche se trouvent 2 masses inconnues $x$ et une masse de $3\\text{ kg}$, sur le plateau droit une masse de $11\\text{ kg}$. Traduire par une égalité et trouver $x$.`,
          `${red("Application :")} Résoudre :\n$x + 7 = 12$ ; $x - 5 = -2$ ; $3x = 21$ ; $-4x = 12$ ; $2x + 3 = 11$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Notion d'équation :")}\n` +
            `${green("Définition :")} Une équation du 1er degré à une inconnue $x$ est une égalité qui comporte une lettre $x$ appelée **inconnue**. Résoudre une équation consiste à trouver toutes les valeurs de $x$ qui vérifient l'égalité.`,
          `${red("2) Règles de résolution :")}\n` +
            "• On ne change pas les solutions d'une équation en **ajoutant ou retranchant** un même nombre aux deux membres.\n" +
            "• On ne change pas les solutions en **multipliant ou divisant** les deux membres par un même nombre non nul.\n" +
            `${green("Exemple :")} $2x + 3 = 11 \\Rightarrow 2x = 11 - 3 = 8 \\Rightarrow x = \\frac{8}{2} = 4$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Entraîner à la démarche en 4 étapes pour résoudre un problème",
          tracesEnseignant: `- Présenter :\n${red("3) Méthode de résolution de problèmes :")}`,
          evalEnseignant: "- Proposer deux problèmes concrets",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le périmètre d'un rectangle est $34\\text{ cm}$. Sa longueur dépasse sa largeur de $5\\text{ cm}$. Quelles sont ses dimensions ?`,
          `${red("Application :")} Ahmed a $14$ ans et son père a $42$ ans. Dans combien d'années l'âge du père sera-t-il le double de celui d'Ahmed ?`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Résolution d'un problème par mise en équation :")}\n` +
            `${green("Les 4 étapes :")}\n` +
            "1. **Choix de l'inconnue** (soit $x$ ...).\n" +
            "2. **Mise en équation** selon l'énoncé.\n" +
            "3. **Résolution de l'équation**.\n" +
            "4. **Vérification et conclusion** par une phrase.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Résoudre : $5x - 3 = 2x + 9$ ; $3(x - 2) = 15$ ; $\\frac{x}{4} + 1 = 5$.`,
          `• ${red("Exercice 2 :")} La somme de trois entiers consécutifs est $78$. Trouver ces trois entiers.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La proportionnalité",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître un tableau de proportionnalité et calculer le coefficient de proportionnalité.\n- Calculer une quatrième proportionnelle.\n- Appliquer la proportionnalité aux pourcentages, à l'échelle et à la vitesse moyenne.",
    programContents:
      "- Tableau et coefficient de proportionnalité.\n- Représentation graphique (points alignés avec l'origine).\n- Pourcentages, échelles, mouvement uniforme.",
    pedagogicalGuidelines:
      "Relier aux situations concrètes (cartes routières du Maroc, remises commerciales, vitesse). Ne pas encore formaliser la notion de fonction linéaire (réservée à la 3AC).",
    prerequisites: "- Fractions, repérage dans le plan.",
    extensions: "- Statistiques ; Thalès ; fonctions linéaires (3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer des tableaux de prix et des graphiques à analyser",
          tracesEnseignant: `- Présenter :\n${red("1) Tableau de proportionnalité et 4ème proportionnelle :")}\n${red("2) Représentation graphique :")}`,
          evalEnseignant: "- Proposer des applications de calcul de quatrième proportionnelle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un automobiliste parcourt $180\\text{ km}$ en $2\\text{ h}$ à vitesse constante. Quelle distance parcourt-il en $3\\text{ h}$, en $5\\text{ h}$ ? Représenter la distance en fonction du temps.`,
          `${red("Application :")} Calculer $x$ dans le tableau de proportionnalité : $\\frac{4}{10} = \\frac{x}{25}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Tableau de proportionnalité :")}\n` +
            `${green("Définition :")} Deux grandeurs sont proportionnelles si l'on passe des valeurs de l'une aux valeurs de l'autre en multipliant par un même nombre non nul $k$ appelé **coefficient de proportionnalité**.\n` +
            `${green("Quatrième proportionnelle :")} Si $\\frac{a}{b} = \\frac{c}{x}$, alors $x = \\frac{b \\times c}{a}$.`,
          `${red("2) Caractérisation graphique :")}\n` +
            `${green("Propriété :")} Une situation de proportionnalité est représentée graphiquement par des points **alignés avec l'origine** du repère.` +
            ggbBlock({
              type: "plot",
              title: "Droite passant par l'origine",
              caption: "Représentation graphique d'une situation de proportionnalité (y = 2x)",
              xMin: 0,
              xMax: 5,
              yMin: 0,
              yMax: 10,
              functions: [{ expr: "2*x", label: "d = 2t", color: "#2563eb", domain: [0, 5] }],
              points: [
                { x: 0, y: 0, label: "O(0;0)" },
                { x: 2, y: 4, label: "(2;4)" },
                { x: 4, y: 8, label: "(4;8)" },
              ],
            }),
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          tissageEnseignant: "- Proposer des problèmes de pourcentage, d'échelle et de vitesse",
          tracesEnseignant: `- Présenter :\n${red("3) Pourcentage, échelle et vitesse moyenne :")}`,
          evalEnseignant: "- Proposer des applications pratiques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur une carte du Maroc à l'échelle $\\frac{1}{2\\,000\\,000}$, la distance entre Rabat et Fès est $10\\text{ cm}$. Quelle est la distance réelle en km ?`,
          `${red("Application :")} Un article coûte $450\\text{ DH}$. Son prix baisse de $20\\%$. Calculer son nouveau prix.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Applications de la proportionnalité :")}\n` +
            `• ${green("Pourcentage :")} Calculer $t\\%$ d'une quantité $Q$ revient à calculer $Q \\times \\frac{t}{100}$.\n` +
            `• ${green("Échelle :")} $e = \\frac{\\text{distance sur le plan}}{\\text{distance réelle}}$ (dans la même unité).\n` +
            `• ${green("Vitesse moyenne :")} $v = \\frac{d}{t}$ ($d$ distance, $t$ durée).`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Dans une classe de $36$ élèves, $25\\%$ sont dans le club de mathématiques. Combien d'élèves sont dans ce club ?`,
          `• ${red("Exercice 2 :")} Un train roule à $120\\text{ km/h}$. Quelle distance parcourt-il en $2\\text{ h } 30\\text{ min}$ ?`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Les triangles",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser l'inégalité triangulaire pour vérifier la constructibilité d'un triangle.\n- Construire la médiatrice d'un segment, le cercle circonscrit, les hauteurs et les bissectrices d'un triangle.",
    programContents:
      "- Inégalité triangulaire.\n- Médiatrice d'un segment et propriété d'équidistance.\n- Cercle circonscrit, hauteurs et bissectrices d'un triangle.",
    pedagogicalGuidelines:
      "Privilégier les constructions précises à la règle et au compas. Les médianes et le centre de gravité relèvent de la 2AC.",
    prerequisites: "- Angles, compas, règle graduée, équerre.",
    extensions: "- Droites remarquables (2AC) ; Thalès et Pythagore (3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Proposer l'activité de construction avec des baguettes de différentes longueurs",
          tracesEnseignant: `- Présenter :\n${red("1) Inégalité triangulaire :")}`,
          evalEnseignant: "- Proposer des triplets de longueurs à tester",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Peut-on construire un triangle de côtés $4\\text{ cm}$, $5\\text{ cm}$, $8\\text{ cm}$ ? Et un triangle de côtés $3\\text{ cm}$, $4\\text{ cm}$, $9\\text{ cm}$ ? Et $3\\text{ cm}$, $5\\text{ cm}$, $8\\text{ cm}$ ?`,
          `${red("Application :")} Dire dans chaque cas si le triangle $ABC$ existe : a) $AB=6, BC=7, AC=10$ ; b) $AB=4, BC=5, AC=11$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Inégalité triangulaire :")}\n` +
            `${green("Propriété :")} Dans tout triangle $ABC$, la longueur de chaque côté est inférieure à la somme des longueurs des deux autres côtés :\n` +
            "$$AB < AC + BC \\quad ; \\quad AC < AB + BC \\quad ; \\quad BC < AB + AC$$\n" +
            `${green("Cas d'alignement :")} Si $AB = AC + CB$, alors le point $C$ appartient au segment $[AB]$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Guider la construction de la médiatrice au compas et celle du cercle circonscrit",
          tracesEnseignant: `- Présenter :\n${red("2) Médiatrice d'un segment et cercle circonscrit :")}`,
          evalEnseignant: "- Proposer l'application de construction",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Construire un triangle $ABC$ et tracer les médiatrices de $[AB]$, $[BC]$ et $[AC]$. Que remarque-t-on ? Tracer le cercle de centre leur point d'intersection passant par $A$.`,
          `${red("Application :")} Tracer un triangle $EFG$ tel que $EF=6\\text{ cm}$, $EG=5\\text{ cm}$, $FG=4\\text{ cm}$ et construire son cercle circonscrit.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Médiatrice d'un segment et cercle circonscrit :")}\n` +
            `${green("Définition :")} La **médiatrice** d'un segment est la droite perpendiculaire à ce segment en son milieu.\n` +
            `${green("Propriété caractéristique :")} Tout point de la médiatrice d'un segment $[AB]$ est équidistant de $A$ et de $B$.\n` +
            `${green("Cercle circonscrit :")} Les trois médiatrices d'un triangle sont **concourantes** en un point $O$ qui est le centre du **cercle circonscrit** au triangle.` +
            ggbBlock({
              type: "geometry",
              caption: "Médiatrices concourantes en O, centre du cercle circonscrit",
              constructions: [
                { op: "triangleSSS", pts: ["A", "B", "C"], ab: 5, ac: 4.5, bc: 6 },
                { op: "circumcircle", outCenter: "O", pts: ["A", "B", "C"], stroke: "#2563eb" },
              ],
              polygons: [{ points: ["A", "B", "C"], stroke: "#1e293b" }],
              segments: [
                { from: "O", to: "A", dashed: true, color: "#059669" },
                { from: "O", to: "B", dashed: true, color: "#059669" },
                { from: "O", to: "C", dashed: true, color: "#059669" },
              ],
            }),
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Guider la construction des hauteurs et des bissectrices",
          tracesEnseignant: `- Présenter :\n${red("3) Hauteurs d'un triangle :")}\n${red("4) Bissectrices d'un triangle :")}`,
          evalEnseignant: "- Proposer des exercices de construction et démonstration",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$, construire les hauteurs issues de $A$ et de $B$, puis les bissectrices des angles $\\widehat{A}$ et $\\widehat{B}$.`,
          `${red("Application :")} Dans un triangle $ABC$, $H$ est l'orthocentre. Calculer $\\widehat{HBC}$ sachant que $\\widehat{ACB} = 55^\\circ$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Hauteurs et orthocentre :")}\n` +
            `${green("Définition :")} Une **hauteur** d'un triangle est la droite passant par un sommet et perpendiculaire au côté opposé. Les trois hauteurs sont concourantes en un point appelé **orthocentre**.\n` +
            `${red("4) Bissectrices et cercle inscrit :")}\n` +
            `${green("Définition :")} La **bissectrice** d'un angle est la demi-droite qui partage cet angle en deux angles de même mesure. Les trois bissectrices d'un triangle sont concourantes au centre du **cercle inscrit**.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Construire un triangle $MNP$ avec $MN=7\\text{ cm}$, $\\widehat{M}=50^\\circ$, $\\widehat{N}=60^\\circ$ puis tracer ses hauteurs.`,
          `• ${red("Exercice 2 :")} Soit $M$ un point de la médiatrice de $[AB]$. Montrer que le triangle $MAB$ est isocèle en $M$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La symétrie centrale",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire le symétrique d'un point, d'un segment, d'une droite, d'une demi-droite, d'un angle et d'un cercle par symétrie centrale.\n- Utiliser les propriétés de conservation (alignement, longueurs, angles, parallélisme) dans des démonstrations simples.",
    programContents:
      "- Symétrique d'un point par rapport à un centre $O$.\n- Conservation des distances, alignement, angles et aires.\n- Symétrique d'une droite (parallélisme) et centre de symétrie d'une figure.",
    pedagogicalGuidelines:
      "Insister sur le fait que le symétrique d'une droite est une droite parallèle et faire justifier les démonstrations à l'aide des propriétés de conservation.",
    prerequisites: "- Milieu d'un segment, constructions à la règle et au compas.",
    extensions: "- Quadrilatères usuels (parallélogramme) ; vecteurs et translation.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Proposer la construction du symétrique d'un point et d'un segment par demi-tour",
          tracesEnseignant: `- Présenter :\n${red("1) Symétrique d'un point :")}\n${red("2) Symétrique d'un segment et d'une droite :")}`,
          evalEnseignant: "- Proposer des constructions géométriques précises",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Placer trois points $A, B, O$ non alignés. Construire $A'$ et $B'$ tels que $O$ soit le milieu de $[AA']$ et de $[BB']$. Comparer les longueurs $AB$ et $A'B'$, et la position des droites $(AB)$ et $(A'B')$.` +
            ggbBlock({
              type: "geometry",
              caption: "Symétrie centrale de centre O : [A'B'] est parallèle et égal à [AB]",
              ggbCommands: [
                "O=(0,0)",
                "A=(-2.5,1.4)",
                "B=(-0.8,2.2)",
                "A'=Reflect(A,O)",
                "B'=Reflect(B,O)",
                "Segment(A,B)",
                "Segment(A',B')",
                "Segment(A,A')",
                "Segment(B,B')",
              ],
              segments: [
                { from: "A", to: "A'", dashed: true, color: "#94a3b8" },
                { from: "B", to: "B'", dashed: true, color: "#94a3b8" },
                { from: "A", to: "B", color: "#2563eb" },
                { from: "A'", to: "B'", color: "#dc2626" },
              ],
            }),
          `${red("Application :")} Construire un triangle $ABC$ et son symétrique $A'B'C'$ par rapport à un point $O$ extérieur au triangle.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Symétrique d'un point :")}\n` +
            `${green("Définition :")} Le symétrique d'un point $A$ par rapport à un point $O$ est le point $A'$ tel que $O$ soit le **milieu** du segment $[AA']$. Le symétrique de $O$ par rapport à $O$ est $O$ lui-même.`,
          `${red("2) Symétrique d'une droite et d'un segment :")}\n` +
            "• Le symétrique d'un segment $[AB]$ est un segment $[A'B']$ de **même longueur** ($AB = A'B'$).\n" +
            "• Le symétrique d'une droite $(D)$ est une droite $(D')$ **parallèle** à $(D)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "4 h",
        planification: makePlanif({
          tissageEnseignant: "- Faire découvrir la conservation des angles, de l'alignement et du cercle",
          tracesEnseignant: `- Présenter :\n${red("3) Propriétés de conservation :")}\n${red("4) Centre de symétrie d'une figure :")}`,
          evalEnseignant: "- Proposer des démonstrations simples utilisant la conservation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $\\widehat{BAC} = 60^\\circ$ et un point $O$. Construire les symétriques $A', B', C'$ par rapport à $O$ et mesurer $\\widehat{B'A'C'}$.`,
          `${red("Application :")} Soit $(C)$ un cercle de centre $I$ et de rayon $3\\text{ cm}$. Construire son symétrique par rapport à un point $O$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Propriétés de conservation :")}\n` +
            `${green("Propriété :")} La symétrie centrale conserve :\n` +
            "• l'alignement des points ;\n• les longueurs et les aires ;\n• les mesures des angles ;\n• le parallélisme et la perpendicularité.\n" +
            "Le symétrique d'un cercle de centre $I$ et de rayon $R$ est un cercle de centre $I'$ (symétrique de $I$) et de **même rayon** $R$.",
          `${red("4) Centre de symétrie :")}\n` +
            "Une figure admet un centre de symétrie $O$ si elle est confondue avec son propre symétrique par rapport à $O$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} $ABC$ est un triangle rectangle en $A$ tel que $AB=4\\text{ cm}, AC=3\\text{ cm}$. $B'$ et $C'$ sont les symétriques de $B$ et $C$ par rapport à $A$. Quelle est la nature du quadrilatère $BCB'C'$ ?`,
          `• ${red("Exercice 2 :")} Démontrer à l'aide de la symétrie centrale que deux droites $(D)$ et $(D')$ symétriques par rapport à $O$ sont parallèles.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Les quadrilatères usuels",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et utiliser les propriétés du parallélogramme (diagonales, côtés opposés, angles).\n- Reconnaître et démontrer qu'un quadrilatère est un parallélogramme, un rectangle, un losange ou un carré.",
    programContents:
      "- Le parallélogramme : définition et propriétés directes et réciproques.\n- Le rectangle, le losange et le carré : caractérisations par les diagonales et les angles.",
    pedagogicalGuidelines:
      "Relier les propriétés du parallélogramme à la symétrie centrale par rapport à l'intersection de ses diagonales.",
    prerequisites: "- Symétrie centrale, droites parallèles et perpendiculaires.",
    extensions: "- Calcul vectoriel (2AC / 3AC) ; théorème de Thalès.",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "4 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire le parallélogramme via la symétrie centrale",
          tracesEnseignant: `- Présenter :\n${red("1) Le parallélogramme :")}\n${green("- Définition & Propriétés :")}`,
          evalEnseignant: "- Proposer des démonstrations d'identification d'un parallélogramme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer deux segments $[AC]$ et $[BD]$ ayant le même milieu $O$. Construire le quadrilatère $ABCD$. Que constate-t-on pour les droites $(AB)$ et $(DC)$, et $(AD)$ et $(BC)$ ?` +
            ggbBlock({
              type: "geometry",
              caption: "Parallélogramme ABCD de centre O",
              ggbCommands: [
                "A=(0,0)",
                "B=(4,0)",
                "D=(1.2,2.4)",
                "C=B+D-A",
                "O=Midpoint(A,C)",
                "Polygon(A,B,C,D)",
                "Segment(A,C)",
                "Segment(B,D)",
              ],
              segments: [
                { from: "A", to: "C", dashed: true, color: "#64748b" },
                { from: "B", to: "D", dashed: true, color: "#64748b" },
                { from: "A", to: "B", ticks: 2 },
                { from: "D", to: "C", ticks: 2 },
                { from: "A", to: "D", ticks: 1 },
                { from: "B", to: "C", ticks: 1 },
              ],
            }),
          `${red("Application :")} $ABCD$ est un parallélogramme de centre $O$ tel que $AB=6\\text{ cm}$ et $\\widehat{ABC}=110^\\circ$. Calculer $DC$ et $\\widehat{ADC}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Le parallélogramme :")}\n` +
            `${green("Définition :")} Un parallélogramme est un quadrilatère dont les côtés opposés sont parallèles deux à deux.\n` +
            `${green("Propriétés directes et réciproques :")}\n` +
            "Un quadrilatère $ABCD$ est un parallélogramme si et seulement si l'une des conditions est vérifiée :\n" +
            "• Ses **diagonales se coupent en leur milieu** (centre de symétrie).\n" +
            "• Ses **côtés opposés sont de même longueur** deux à deux ($AB=DC$ et $AD=BC$).\n" +
            "• Deux côtés opposés sont parallèles et de même longueur.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "6 h",
        planification: makePlanif({
          tissageEnseignant: "- Faire classer le rectangle, le losange et le carré comme parallélogrammes particuliers",
          tracesEnseignant: `- Présenter :\n${red("2) Le rectangle :")}\n${red("3) Le losange :")}\n${red("4) Le carré :")}`,
          evalEnseignant: "- Proposer des exercices de reconnaissance par les diagonales",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Quel parallélogramme particulier obtient-on si ses diagonales : a) ont la même longueur ? b) sont perpendiculaires ? c) ont la même longueur et sont perpendiculaires ?`,
          `${red("Application :")} Soit $ABCD$ un parallélogramme tel que $AC = BD = 8\\text{ cm}$. Quelle est la nature de $ABCD$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Le rectangle :")}\n` +
            "Parallélogramme ayant **un angle droit** $\\Longleftrightarrow$ Parallélogramme dont les **diagonales ont la même longueur**.\n" +
            `${red("3) Le losange :")}\n` +
            "Parallélogramme ayant **deux côtés consécutifs de même longueur** $\\Longleftrightarrow$ Parallélogramme dont les **diagonales sont perpendiculaires**.\n" +
            `${red("4) Le carré :")}\n` +
            "Quadrilatère à la fois **rectangle et losange** (diagonales de même longueur, perpendiculaires et se coupant en leur milieu).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Tracer un cercle de centre $O$ et deux diamètres perpendiculaires $[AC]$ et $[BD]$. Montrer que $ABCD$ est un carré.`,
          `• ${red("Exercice 2 :")} $ABC$ est un triangle et $I$ le milieu de $[BC]$. $D$ est le symétrique de $A$ par rapport à $I$. Montrer que $ABDC$ est un parallélogramme.`,
        ].join("<br><br>")
      ),
    ],
  },

  // 1AC-S2-14
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Repère dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Lire les coordonnées (abscisse, ordonnée) d'un point dans un repère orthogonal.\n- Placer un point de coordonnées données dans le plan muni d'un repère.",
    programContents:
      "- Repère orthogonal du plan (origine, axe des abscisses, axe des ordonnées).\n- Lecture et placement de points.",
    pedagogicalGuidelines:
      "Relier le repérage à la géographie (latitude/longitude) ou à des graphiques statistiques. Ne pas introduire les formules de distance ou de milieu (réservées à la 3AC).",
    prerequisites: "- Droite graduée, nombres décimaux relatifs.",
    extensions: "- Proportionnalité graphique ; repère et coordonnées de vecteurs (3AC).",
    didacticTools: TOOLS,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "4 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire les deux axes gradués perpendiculaires via un jeu de repérage",
          tracesEnseignant: `- Présenter :\n${red("1) Repère du plan :")}\n${red("2) Coordonnées d'un point :")}`,
          evalEnseignant: "- Proposer des lectures et placements de points dans les 4 quadrants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Lire les coordonnées des points $A$, $B$, $C$, $D$ dans le repère ci-dessous.` +
            ggbBlock({
              type: "geometry",
              caption: "Repère orthogonal (O, I, J) et placement de points",
              showGrid: true,
              showAxes: true,
              xRange: [-4.5, 4.5],
              yRange: [-3.5, 3.5],
              ggbCommands: [
                "O=(0,0)",
                "A=(3,2)",
                "B=(-2,3)",
                "C=(-3,-2)",
                "D=(2,-1)",
              ],
              points: {
                O: { x: 0, y: 0, label: "O(0;0)", offset: [6, 12] },
                A: { x: 3, y: 2, label: "A(3;2)", color: "#2563eb" },
                B: { x: -2, y: 3, label: "B(-2;3)", color: "#dc2626" },
                C: { x: -3, y: -2, label: "C(-3;-2)", color: "#15803d" },
                D: { x: 2, y: -1, label: "D(2;-1)", color: "#7c3aed" },
              },
            }),
          `${red("Application :")} Placer dans un repère orthogonal : $E(2 ; -3)$, $F(-4 ; 0)$, $G(0 ; 3)$, $H(-1{,}5 ; 2{,}5)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Repère orthogonal du plan :")}\n` +
            "Un repère orthogonal $(O; I; J)$ est constitué de deux droites graduées perpendiculaires sécantes en leur origine $O$ :\n" +
            "• L'axe horizontal $(OI)$ est **l'axe des abscisses**.\n" +
            "• L'axe vertical $(OJ)$ est **l'axe des ordonnées**.",
          `${red("2) Coordonnées d'un point :")}\n` +
            `${green("Définition :")} Tout point $M$ du plan est repéré par un unique couple $(x_M ; y_M)$ où $x_M$ est son **abscisse** et $y_M$ son **ordonnée**.\n` +
            `${green("Cas particuliers :")} Un point sur l'axe des abscisses a pour ordonnée $0$ ; un point sur l'axe des ordonnées a pour abscisse $0$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        [
          "- Proposer la série d'exercices :",
          `• ${red("Exercice 1 :")} Dans un repère orthogonal, placer $A(-2 ; 1)$, $B(3 ; 1)$, $C(3 ; -2)$. Trouver les coordonnées de $D$ pour que $ABCD$ soit un rectangle.`,
          `• ${red("Exercice 2 :")} Placer $M(2 ; -3)$ et son symétrique $M'$ par rapport à l'origine $O$. Que remarque-t-on sur leurs coordonnées ?`,
        ].join("<br><br>")
      ),
    ],
  },
];
