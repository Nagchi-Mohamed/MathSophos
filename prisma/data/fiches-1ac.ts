import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  makeExercicesSession,
  makePlanif,
} from "./fiches-3ac-s1/part1";
import { FICHES_1AC_S2 } from "./fiches-1ac-s2";

const ggbBlock = (spec: Record<string, any>) =>
  `\n\`\`\`mathfigure\n${JSON.stringify(spec)}\n\`\`\`\n`;

const red = (txt: string) => `<span class="fiche-red">${txt}</span>`;
const green = (txt: string) => `<span class="fiche-green">${txt}</span>`;
const blue = (txt: string) => `<span class="fiche-blue">${txt}</span>`;

const LEVEL = EducationalLevel.COLLEGE_1AC;
const STREAM = "1ère Année Collège (1APIC)";
const TEXTBOOK = "Al Moufid / Univers Maths / Maxi Maths 1AC";
const TOOLS_ALG =
  "Livre scolaire – tableau – craie – calculatrice – ordinateur – projecteur.";
const TOOLS_GEO =
  "Livre scolaire – tableau – craie – instruments de géométrie (règle graduée, équerre, compas, rapporteur) – ordinateur – projecteur.";

const FICHES_1AC_S1: FicheSeedRecord[] = [
  // =========================================================================
  // 1AC-S1-01 : Opérations sur les nombres entiers et décimaux (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Opérations sur les nombres entiers et décimaux",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer une suite d'opérations sans parenthèses en respectant les priorités opératoires.\n- Calculer une suite d'opérations avec parenthèses et crochets emboîtés.\n- Traduire un énoncé concret (facture, périmètre, aire) par une expression numérique.\n- Utiliser la distributivité de la multiplication par rapport à l'addition et à la soustraction : $k(a+b)=ka+kb$ et $k(a-b)=ka-kb$.\n- Utiliser la distributivité pour développer ou factoriser une expression numérique afin d'effectuer un calcul astucieux.",
    programContents:
      "- Enchaînement d'opérations sans parenthèses (additions/soustractions, multiplications/divisions, priorité à $\\times$ et $\\div$).\n- Enchaînement d'opérations avec parenthèses et crochets ; écriture fractionnaire d'un quotient.\n- Distributivité de la multiplication par rapport à l'addition et à la soustraction (développement et factorisation).",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de la 1AC, introduire les priorités opératoires et la distributivité à partir de situations concrètes issues du vécu de l'élève (factures, achats, périmètres et aires de rectangles). Habituer les apprenants à présenter les calculs en colonnes avec les étapes intermédiaires. Ne pas introduire les nombres négatifs ni les exposants dans ce premier chapitre.",
    prerequisites:
      "- Les quatre opérations sur les nombres entiers naturels et les nombres décimaux positifs.\n- Tables de multiplication.\n- Calcul des périmètres et des aires de figures usuelles (rectangle, carré).",
    extensions:
      "- Opérations sur les nombres décimaux relatifs.\n- Nombres fractionnaires.\n- Calcul littéral (développement et factorisation).\n- Équations du premier degré.",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup:
            "- Rappel rapide de calcul mental : $12 \\times 5$ ; $45 \\div 9$ ; $13{,}5 + 6{,}5$ ; $20 - 7{,}5$.",
          tissageEnseignant:
            "- Proposer les deux activités de découverte aux apprenants\n- Observer les productions et repérer l'erreur classique ($4 + 3 \\times 8{,}5$ calculé de gauche à droite)\n- Corriger collectivement et dégager les règles de priorité",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Suite d'opérations sans parenthèses :")}\n${green("- Règle 1 (additions et soustractions) :")}\n${green("- Règle 2 (multiplications et divisions) :")}\n${green("- Règle 3 (priorités opératoires) :")}\n${green("- Exemples et tableau récapitulatif :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Vérifier la disposition verticale des calculs\n- Donner des exercices d'application de la série N° 1",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Dans une papeterie à Fès, Salma achète un stylo à $4\\text{ DH}$ et $3$ cahiers à $8{,}5\\text{ DH}$ l'unité.\n` +
            "1) Calculer le prix des $3$ cahiers, puis le montant total payé par Salma.\n" +
            "2) Un élève écrit l'expression $A = 4 + 3 \\times 8{,}5$ et trouve $59{,}5\\text{ DH}$. Expliquer son erreur et donner la bonne règle.",
          `${red("Activité 2 :")} Calculer de gauche à droite et comparer avec l'ordre inverse :\n` +
            "$B = 25 - 9 + 4$ et $C = 36 \\div 6 \\times 2$. Que remarque-t-on ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Suite d'opérations sans parenthèses :")}`,
          `${green("Règle 1 :")} Dans une suite d'opérations sans parenthèses ne comportant que des **additions et des soustractions**, on effectue les calculs **de gauche à droite**.\n` +
            `${green("Exemples :")}\n` +
            "* $A = 18 - 7 + 5 - 3 = 11 + 5 - 3 = 16 - 3 = 13$\n" +
            "* $B = 24{,}5 + 3{,}5 - 10 = 28 - 10 = 18$",
          `${green("Règle 2 :")} Dans une suite d'opérations sans parenthèses ne comportant que des **multiplications et des divisions**, on effectue les calculs **de gauche à droite**.\n` +
            `${green("Exemples :")}\n` +
            "* $C = 36 \\div 6 \\times 2 = 6 \\times 2 = 12$\n" +
            "* $D = 15 \\times 4 \\div 10 \\times 3 = 60 \\div 10 \\times 3 = 6 \\times 3 = 18$",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Calculer en détaillant toutes les étapes :\n` +
              "$E = 45 - 12 + 8 - 5$\n" +
              "$F = 48 \\div 8 \\times 3 \\div 2$\n" +
              "$G = 14 + 6 \\times 5 - 18 \\div 3$\n" +
              "$H = 7{,}5 \\times 2 + 12 \\div 4 - 3{,}5$\n" +
              "$I = 50 - 4 \\times 7 + 9 \\div 3$",
          ].join("<br><br>"),
          cours: [
            `${green("Règle 3 (Priorité opératoire) :")} Dans une expression sans parenthèses comportant les quatre opérations, **la multiplication et la division sont prioritaires** sur l'addition et la soustraction.\n` +
              `${green("Exemples :")}\n` +
              "* $M = 4 + 3 \\times 8{,}5 = 4 + 25{,}5 = 29{,}5$\n" +
              "* $N = 28 - 24 \\div 4 + 2 \\times 5 = 28 - 6 + 10 = 22 + 10 = 32$",
            `${green("Remarque :")} Lorsqu'un calcul comporte plusieurs étapes, on écrit une seule égalité par ligne et on souligne l'opération prioritaire à effectuer.\n` +
              '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:11px;">' +
              '<tr style="background:#f1f5f9;"><th>Type d\'expression (sans parenthèses)</th><th>Ordre de calcul</th></tr>' +
              "<tr><td>Uniquement $+$ et $-$</td><td>De gauche à droite</td></tr>" +
              "<tr><td>Uniquement $\\times$ et $\\div$</td><td>De gauche à droite</td></tr>" +
              "<tr><td>Mélange de $+$, $-$, $\\times$, $\\div$</td><td>D'abord $\\times$ et $\\div$ (de gauche à droite), puis $+$ et $-$ (de gauche à droite)</td></tr>" +
              "</table>",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Corriger l'exercice de priorité opératoire donné à la séance 1",
          tissageEnseignant:
            "- Proposer l'activité sur la nécessité des parenthèses et des crochets\n- Montrer le lien entre la barre de fraction et les parenthèses\n- Corriger collectivement les productions",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Suite d'opérations avec parenthèses :")}\n${green("- Règle 1 (parenthèses simples) :")}\n${green("- Règle 2 (parenthèses emboîtées et crochets) :")}\n${green("- Remarque (barre de fraction) :")}`,
          evalEnseignant:
            "- Proposer l'application aux apprenants\n- Insister sur le respect des priorités à l'intérieur des parenthèses",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un transporteur livre $5$ caisses contenant chacune $12\\text{ kg}$ d'oranges et $8\\text{ kg}$ de pommes.\n` +
            "1) Écrire une expression numérique **avec parenthèses** permettant de calculer la masse totale livrée.\n" +
            "2) Un commerçant commande $2$ livraisons identiques et retire $15\\text{ kg}$ pour sa famille. Traduire la masse restante par une expression avec crochets et parenthèses, puis la calculer.\n" +
            "3) Calculer $\\frac{18 + 6}{4}$ et comparer avec $18 + 6 \\div 4$ et $(18 + 6) \\div 4$.",
          `${red("Application :")} Calculer en détaillant les étapes :\n` +
            "$A = 5 \\times (14 - 2 \\times 3)$\n" +
            "$B = (15 + 9) \\div (10 - 4)$\n" +
            "$C = 100 - [3 \\times (12 - 5) + 9]$\n" +
            "$D = \\frac{24 - 6}{3 + 3} + 2 \\times (7 - 4)$",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suite d'opérations avec parenthèses :")}`,
          `${green("Règle 1 :")} Dans une expression comportant des parenthèses, on effectue **d'abord les calculs entre parenthèses** en respectant les priorités opératoires à l'intérieur.\n` +
            `${green("Exemple :")} $A = 6 \\times (13 - 2 \\times 4) = 6 \\times (13 - 8) = 6 \\times 5 = 30$.`,
          `${green("Règle 2 :")} Lorsque l'expression comporte des parenthèses emboîtées (ou des crochets $[\\dots]$), on commence par effectuer les calculs dans les **parenthèses les plus intérieures**.\n` +
            `${green("Exemple :")} $B = 2 \\times [18 - (4 + 3) \\times 2] = 2 \\times [18 - 7 \\times 2] = 2 \\times [18 - 14] = 2 \\times 4 = 8$.`,
          `${green("Remarque (Écriture fractionnaire) :")} Une barre de fraction joue le rôle de parenthèses pour le numérateur et le dénominateur :\n` +
            "$$\\frac{a + b}{c + d} = (a + b) \\div (c + d) \\quad (c + d \\neq 0)$$\n" +
            `${green("Exemple :")} $\\frac{18 + 6}{8 - 2} = (18 + 6) \\div (8 - 2) = 24 \\div 6 = 4$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer mentalement : $17 \\times 10 + 17 \\times 2$ et $17 \\times 12$",
          tissageEnseignant:
            "- Proposer l'activité géométrique (aire d'un rectangle partagé en deux parcelles)\n- Guider les élèves pour établir $k(a+b)=ka+kb$ et $k(a-b)=ka-kb$\n- Distinguer développement et factorisation",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Distributivité de la multiplication :")}\n${green("- Propriété :")}\n${green("- Vocabulaire (développer / factoriser) :")}\n${green("- Exemples de calcul astucieux :")}`,
          evalEnseignant:
            "- Proposer l'application sur le calcul astucieux et la double méthode\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un jardin rectangulaire de largeur $m = 4\\text{ m}$ est partagé en deux parcelles rectangulaires de longueurs $a = 7\\text{ m}$ et $b = 3\\text{ m}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Rectangle découpé de largeur m = 4 et de longueurs a = 7 et b = 3",
              xRange: [-1.2, 11.2],
              yRange: [-0.8, 5.4],
              ggbCommands: [
                "A=(0,0)",
                "B=(7,0)",
                "C=(10,0)",
                "D=(10,4)",
                "E=(7,4)",
                "F=(0,4)",
                "Polygon(A,C,D,F)",
                "Segment(B,E)",
              ],
              points: {
                A: { x: 0, y: 0, hidden: true, label: "" },
                B: { x: 7, y: 0, hidden: true, label: "" },
                C: { x: 10, y: 0, hidden: true, label: "" },
                D: { x: 10, y: 4, hidden: true, label: "" },
                E: { x: 7, y: 4, hidden: true, label: "" },
                F: { x: 0, y: 4, hidden: true, label: "" },
              },
              polygons: [
                { points: ["A", "B", "E", "F"], fill: "#bfdbfe", fillOpacity: 0.45, stroke: "#1e293b" },
                { points: ["B", "C", "D", "E"], fill: "#bbf7d0", fillOpacity: 0.45, stroke: "#1e293b" },
              ],
              segments: [
                { from: [0, 4.45], to: [7, 4.45], arrowBoth: true, label: "a = 7" },
                { from: [7, 4.45], to: [10, 4.45], arrowBoth: true, label: "b = 3" },
                { from: [-0.55, 0], to: [-0.55, 4], arrowBoth: true, label: "m = 4" },
              ],
            }) +
            "1) Calculer l'aire totale du jardin de deux façons différentes.\n" +
            "2) Quelle égalité obtient-on ? Vérifier de même avec $10 \\times (8 - 2)$ et $10 \\times 8 - 10 \\times 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Distributivité de la multiplication :")}`,
          `${green("Propriété :")} Pour tous nombres décimaux positifs $k$, $a$ et $b$ :\n` +
            "$$k \\times (a + b) = k \\times a + k \\times b$$\n" +
            "$$k \\times (a - b) = k \\times a - k \\times b \\quad (\\text{avec } a \\ge b)$$",
          `${green("Vocabulaire :")}\n` +
            "• Passer de $k \\times (a + b)$ à $k \\times a + k \\times b$ s'appelle **développer** (transformer un produit en somme ou différence).\n" +
            "• Passer de $k \\times a + k \\times b$ à $k \\times (a + b)$ s'appelle **factoriser** (transformer une somme ou différence en produit ; $k$ est le **facteur commun**).",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Calculer astucieusement en développant :\n` +
              "$A = 17 \\times 101$ ; $B = 25 \\times 98$ ; $C = 14 \\times 10{,}2$\n" +
              "2) Calculer astucieusement en factorisant :\n" +
              "$D = 7{,}4 \\times 13 - 7{,}4 \\times 3$ ; $E = 2{,}8 \\times 6{,}5 + 2{,}8 \\times 3{,}5$\n" +
              "3) Calculer de deux façons : $F = 4{,}5 \\times (10 - 2)$",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples (Calcul astucieux par développement) :")}\n` +
              "* $12 \\times 102 = 12 \\times (100 + 2) = 12 \\times 100 + 12 \\times 2 = 1200 + 24 = 1224$\n" +
              "* $15 \\times 99 = 15 \\times (100 - 1) = 15 \\times 100 - 15 \\times 1 = 1500 - 15 = 1485$",
            `${green("Exemples (Calcul astucieux par factorisation) :")}\n` +
              "* $8 \\times 17 + 8 \\times 3 = 8 \\times (17 + 3) = 8 \\times 20 = 160$\n" +
              "* $6{,}3 \\times 14{,}5 - 6{,}3 \\times 4{,}5 = 6{,}3 \\times (14{,}5 - 4{,}5) = 6{,}3 \\times 10 = 63$",
            `${green("Remarque :")} La distributivité reste valable lorsque le facteur $k$ est placé à droite :\n` +
              "$$(a + b) \\times k = a \\times k + b \\times k$$",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 1 : « Opérations sur les nombres entiers et décimaux »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Opérations sur les nombres entiers et décimaux »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 1 : « Opérations sur les nombres entiers et décimaux »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Opérations sur les nombres entiers et décimaux »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Calculer en respectant les priorités opératoires :\n` +
            "$A = 45 - 5 \\times 6 + 4$ ; $B = 56 \\div 7 \\times 2 + 12$ ; $C = (15 + 9) \\div (10 - 4)$ ; $D = 100 - [3 \\times (12 - 5) + 9]$.",
          `• ${red("Exercice 2 (Entraînement — Calcul astucieux) :")} Calculer sans poser d'opération :\n` +
            "$E = 34 \\times 101$ ; $F = 18 \\times 99$ ; $G = 4{,}7 \\times 18{,}2 - 4{,}7 \\times 8{,}2$ ; $H = 12{,}5 \\times 7 + 12{,}5 \\times 3$.",
          `• ${red("Exercice 3 (Entraînement — Écriture fractionnaire) :")} Calculer :\n` +
            "$I = \\frac{15 + 9}{10 - 2}$ ; $J = 20 - \\frac{12 + 8}{5}$ ; $K = \\frac{6 \\times 5 - 2}{7}$.",
          `• ${red("Exercice 4 (Problème de synthèse) :")} Un collège achète $24$ dictionnaires à $65\\text{ DH}$ l'un et $24$ recueils d'exercices à $35\\text{ DH}$ l'un. Une remise globale de $150\\text{ DH}$ est accordée sur la facture.\n` +
            "1) Écrire une seule expression numérique donnant le montant net à payer.\n" +
            "2) Calculer ce montant de deux façons différentes en utilisant la distributivité.",
          "- Donner des recommandations méthodologiques aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S1-02 : Nombres décimaux relatifs (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Nombres décimaux relatifs",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître les nombres décimaux relatifs (positifs et négatifs) à partir de situations concrètes.\n- Graduer une droite et repérer un point par son abscisse.\n- Déterminer la distance à zéro et l'opposé d'un nombre décimal relatif.\n- Comparer deux nombres décimaux relatifs et les ranger dans l'ordre croissant ou décroissant.\n- Encadrer un nombre décimal relatif par deux entiers relatifs consécutifs.",
    programContents:
      "- Introduction des nombres décimaux relatifs (positifs, négatifs, zéro).\n- Droite graduée, abscisse d'un point, distance à zéro, nombres opposés.\n- Comparaison et rangement de nombres décimaux relatifs.",
    pedagogicalGuidelines:
      "Motiver l'introduction des nombres négatifs à l'aide de situations familières à l'élève marocain (températures hivernales à Ifrane ou Oukaïmeden, altitudes au-dessous du niveau de la mer, étages d'un ascenseur, bilans comptables). Exploiter systématiquement la droite graduée comme support visuel de comparaison. Respecter les limites du programme : ne pas utiliser de notation ensembliste formelle $\\mathbb{Z}$ ou $\\mathbb{D}$ ni le symbole de valeur absolue $|x|$.",
    prerequisites:
      "- Nombres entiers naturels et nombres décimaux positifs.\n- Repérage sur une demi-droite graduée.\n- Comparaison des nombres décimaux positifs.",
    extensions:
      "- Addition et soustraction des nombres décimaux relatifs.\n- Multiplication et division des nombres relatifs.\n- Repère dans le plan.\n- Équations du premier degré.",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Placer $0$, $2{,}5$ et $4$ sur une demi-droite graduée",
          tissageEnseignant:
            "- Proposer l'activité météo et altitudes aux apprenants\n- Faire exprimer la nécessité des signes $+$ et $-$\n- Dégager la notion de nombre positif, négatif et entier relatif",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Nombres décimaux relatifs :")}\n${green("- Définition :")}\n${green("- Remarques et cas particuliers :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'identification et l'écriture simplifiée des relatifs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Lors d'une journée d'hiver au Maroc, la météo annonce : Marrakech $18^\\circ\\text{C}$ au-dessus de zéro, Midelt $1{,}5^\\circ\\text{C}$ au-dessous de zéro, Ifrane $4^\\circ\\text{C}$ au-dessous de zéro, Oujda $8^\\circ\\text{C}$ au-dessus de zéro.\n` +
            "Comment noter ces températures plus simplement à l'aide des signes $+$ et $-$ ?\n" +
            "2) Un sous-marin descend à $120\\text{ m}$ sous le niveau de la mer tandis qu'un oiseau vole à $35\\text{ m}$ au-dessus de l'eau. Traduire ces altitudes par des nombres relatifs.",
          `${red("Application :")} 1) Classer les nombres suivants en nombres positifs et nombres négatifs :\n` +
            "$+7$ ; $-3{,}5$ ; $0$ ; $-12$ ; $4{,}25$ ; $-0{,}08$ ; $+19$\n" +
            "2) Parmi ces nombres, quels sont les **entiers relatifs** ?\n" +
            "3) Traduire par un nombre relatif : un gain de $45\\text{ DH}$ ; un recul de $3{,}5\\text{ m}$ ; une perte de $12{,}5\\text{ DH}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Nombres décimaux relatifs :")}`,
          `${green("Définition :")} Un **nombre décimal relatif** est un nombre décimal précédé d'un signe $+$ ou d'un signe $-$ :\n` +
            "• Les nombres précédés du signe $+$ (ou sans signe) sont les **nombres positifs** (ex : $+7{,}5$ ; $12$ ; $+0{,}4$).\n" +
            "• Les nombres précédés du signe $-$ sont les **nombres négatifs** (ex : $-4$ ; $-1{,}5$ ; $-0{,}25$).\n" +
            "• Le nombre **$0$** est le seul nombre à la fois positif et négatif.",
          `${green("Vocabulaire :")} Un nombre relatif sans partie décimale non nulle (comme $-5$, $0$, $+12$) est appelé un **entier relatif**.\n` +
            `${green("Remarque :")} Un nombre positif s'écrit le plus souvent sans le signe $+$ : par exemple $+8 = 8$ et $+3{,}2 = 3{,}2$. En revanche, le signe $-$ d'un nombre négatif est obligatoire.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Citer un nombre négatif non entier et un entier relatif positif",
          tissageEnseignant:
            "- Proposer l'activité de repérage sur une droite graduée\n- Introduire les termes d'origine, d'abscisse, de distance à zéro et d'opposé\n- Corriger les placements au tableau",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Droite graduée, distance à zéro et opposé :")}\n${green("- Définitions :")}\n${green("- Exemples et remarque :")}`,
          evalEnseignant:
            "- Proposer l'application sur le repérage et la recherche d'opposés",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On trace une droite graduée d'origine $O$ (abscisse $0$) et d'unité $OI = 1\\text{ cm}$.` +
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
            }) +
            "1) Quelle est l'abscisse de chacun des points $A$, $B$, $O$, $C$ et $D$ ?\n" +
            "2) Comparer les distances $OA$ et $OD$. Que remarque-t-on pour le point $O$ par rapport à $[AD]$ ?",
          `${red("Application :")} 1) Tracer une droite graduée d'unité $1\\text{ cm}$ et placer $E(-3{,}5)$, $F(+2)$, $G(-2)$ et $H(+4{,}5)$.\n` +
            "2) Donner la distance à zéro et l'opposé de chacun des nombres : $-3{,}5$ ; $+5{,}2$ ; $0$ ; $-0{,}75$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Droite graduée, distance à zéro et opposé :")}`,
          `${green("Définition 1 (Droite graduée et abscisse) :")} Une **droite graduée** est une droite sur laquelle on fixe :\n` +
            "• un point d'origine $O$ repéré par $0$ ;\n" +
            "• un sens (généralement de gauche à droite) ;\n" +
            "• une unité de longueur $OI = 1$.\n" +
            "Chaque point $M$ de cette droite est repéré par un unique nombre relatif appelé son **abscisse**, notée $M(x_M)$.",
          `${green("Définition 2 (Distance à zéro) :")} La **distance à zéro** d'un nombre relatif est la distance entre l'origine $O$ et le point qui le représente sur la droite graduée (elle est toujours positive).\n` +
            `${green("Exemples :")} La distance à zéro de $-4$ est $4$ ; la distance à zéro de $+2{,}5$ est $2{,}5$.`,
          `${green("Définition 3 (Nombres opposés) :")} Deux nombres relatifs qui ont la **même distance à zéro** et des **signes contraires** sont dits **opposés**.\n` +
            `${green("Exemples :")} L'opposé de $+4$ est $-4$ ; l'opposé de $-1{,}5$ est $+1{,}5$ ; l'opposé de $0$ est $0$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Donner l'opposé de $-7{,}2$ et la distance à zéro de $-12{,}4$",
          tissageEnseignant:
            "- Proposer l'activité de rangement à partir du thermomètre et de la droite graduée\n- Faire émerger la règle de comparaison des deux nombres négatifs\n- Travailler l'encadrement entre deux entiers consécutifs",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Comparaison et rangement :")}\n${green("- Propriétés (3 cas) :")}\n${green("- Exemples :")}\n${green("- Encadrement :")}`,
          evalEnseignant:
            "- Proposer les applications sur la comparaison, le rangement et l'encadrement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Placer sur une droite graduée les points d'abscisses : $-5$ ; $-2{,}5$ ; $+1$ ; $-3{,}5$ ; $+4$ ; $0$.` +
            ggbBlock({
              type: "numberline",
              title: "Ordre croissant de gauche à droite",
              min: -6,
              max: 5,
              step: 1,
              points: [
                { value: -5, label: "-5", color: "#dc2626" },
                { value: -3.5, label: "-3,5", color: "#dc2626" },
                { value: -2.5, label: "-2,5", color: "#dc2626" },
                { value: 0, label: "0", color: "#0f172a" },
                { value: 1, label: "+1", color: "#15803d" },
                { value: 4, label: "+4", color: "#15803d" },
              ],
            }) +
            "1) En lisant la droite graduée de gauche à droite (du plus froid au plus chaud), ranger ces nombres du plus petit au plus grand.\n" +
            "2) Comparer $-5$ et $-2{,}5$, puis comparer leurs distances à zéro. Que constate-t-on ?",
          `${red("Application :")} 1) Compléter par $<$ ou $>$ :\n` +
            "$-12 \\dots -7$ ; $-0{,}5 \\dots +0{,}1$ ; $-4{,}25 \\dots -4{,}3$ ; $0 \\dots -1{,}8$.\n" +
            "2) Ranger dans l'ordre croissant : $-5{,}4$ ; $3{,}2$ ; $-5{,}04$ ; $0$ ; $-1$ ; $-5{,}41$.\n" +
            "3) Encadrer par deux entiers relatifs consécutifs : $\\dots < -4{,}7 < \\dots$ et $\\dots < -0{,}3 < \\dots$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Comparaison et rangement des nombres relatifs :")}`,
          `${green("Règle graphique :")} Sur une droite graduée orientée vers la droite, les nombres sont rangés dans l'**ordre croissant** de gauche à droite.`,
          `${green("Propriétés :")}\n` +
            "• Tout nombre positif est supérieur à tout nombre négatif (ex : $+0{,}2 > -100$).\n" +
            "• Tout nombre négatif est inférieur à $0$, et tout nombre positif est supérieur à $0$.\n" +
            "• De deux nombres positifs, le plus grand est celui qui a la **plus grande** distance à zéro.\n" +
            "• De deux nombres négatifs, le plus grand est celui qui a la **plus petite** distance à zéro.",
          `${green("Exemples :")}\n` +
            "* $-5 > -9$ car $5 < 9$ (sur la droite graduée, $-5$ est à droite de $-9$).\n" +
            "* $-1{,}2 < -1{,}05$ car $1{,}2 > 1{,}05$.\n" +
            "* Encadrement de $-3{,}6$ par deux entiers relatifs consécutifs : $-4 < -3{,}6 < -3$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 2 : « Nombres décimaux relatifs »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Nombres décimaux relatifs »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 2 : « Nombres décimaux relatifs »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Nombres décimaux relatifs »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Tracer une droite graduée (unité $1\\text{ cm}$) et placer les points $A(-3)$, $B(+2{,}5)$, $C(-1{,}5)$, puis placer le point $D$ dont l'abscisse est l'opposé de celle de $B$ et le point $E$ symétrique de $A$ par rapport à $O$.`,
          `• ${red("Exercice 2 (Entraînement — Comparaison) :")} Ranger dans l'ordre décroissant :\n` +
            "$-7{,}1$ ; $+2{,}4$ ; $-7{,}09$ ; $0$ ; $-7{,}15$ ; $+2{,}04$ ; $-0{,}5$.",
          `• ${red("Exercice 3 (Entraînement — Entiers relatifs) :")} Trouver tous les entiers relatifs $n$ vérifiant :\n` +
            "1) $-4{,}2 < n < 2{,}8$ ; 2) $-6{,}5 < n < -1{,}2$.",
          `• ${red("Exercice 4 (Problème de synthèse) :")} Un ascenseur dessert les étages d'un immeuble du niveau $-3$ (parking) au niveau $+8$ (terrasse). Le rez-de-chaussée est au niveau $0$.\n` +
            "1) Karim est au niveau $-2$ et Salma au niveau $+3$. Qui est le plus bas ? De combien d'étages sont-ils séparés ?\n" +
            "2) Un visiteur monte de $4$ étages depuis le niveau $-3$. À quel niveau arrive-t-il ?",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S1-03 : Opérations sur les relatifs (+ et -) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Opérations sur les relatifs (+ et -)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Additionner deux nombres décimaux relatifs de même signe ou de signes contraires.\n- Reconnaître que la somme de deux nombres opposés est égale à zéro.\n- Soustraire un nombre relatif en ajoutant son opposé : $a - b = a + (-b)$.\n- Calculer la distance entre deux points sur une droite graduée.\n- Simplifier l'écriture d'une somme algébrique et la calculer efficacement (regroupement, suppression des parenthèses).",
    programContents:
      "- Addition de deux nombres décimaux relatifs.\n- Soustraction de deux nombres décimaux relatifs ($a - b = a + (-b)$) et distance sur une droite graduée.\n- Somme algébrique, simplification d'écriture et suppression des parenthèses précédées de $+$ ou $-$.",
    pedagogicalGuidelines:
      "Utiliser des contextes concrets (gains et pertes dans un jeu, déplacements vers la droite ou la gauche sur une droite graduée, variations de température) pour donner du sens à l'addition. Ramener systématiquement la soustraction à l'addition de l'opposé. Éviter les expressions littérales complexes comportant des puissances ou des carrés.",
    prerequisites:
      "- Nombres décimaux relatifs : signe, distance à zéro, opposé.\n- Addition et soustraction des nombres décimaux positifs.",
    extensions:
      "- Multiplication et division des nombres relatifs.\n- Calcul littéral (réduction).\n- Équations du premier degré.",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Donner l'opposé et la distance à zéro de $-6{,}5$ et $+4{,}2$",
          tissageEnseignant:
            "- Proposer l'activité des gains/pertes et des déplacements sur la droite graduée\n- Guider les élèves pour formuler les deux cas de l'addition\n- Insister sur le signe du résultat",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Addition de deux nombres décimaux relatifs :")}\n${green("- Règle 1 (même signe) :")}\n${green("- Règle 2 (signes contraires) :")}\n${green("- Propriété (nombres opposés) :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'addition dans les deux cas",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un pion se déplace sur une droite graduée en partant de $0$. Un déplacement vers la droite est noté positivement ($+$) et vers la gauche négativement ($-$).` +
            ggbBlock({
              type: "numberline",
              title: "Déplacements successifs sur la droite graduée",
              min: -6,
              max: 6,
              step: 1,
              points: [
                { value: -5, label: "-5", color: "#dc2626" },
                { value: -2, label: "-2", color: "#2563eb" },
                { value: 0, label: "0", color: "#0f172a" },
                { value: 3, label: "+3", color: "#15803d" },
              ],
            }) +
            "Compléter les bilans de deux déplacements :\n" +
            "• $(+2) + (+3) = \\dots$ ; $(-2) + (-3) = \\dots$\n" +
            "• $(+5) + (-2) = \\dots$ ; $(-5) + (+3) = \\dots$ ; $(-4) + (+4) = \\dots$",
          `${red("Application :")} Calculer :\n` +
            "$A = (-7) + (-12)$ ; $B = (+14) + (-9)$ ; $C = (-18{,}5) + (+6{,}5)$ ;\n" +
            "$D = (-3{,}4) + (+3{,}4)$ ; $E = 0 + (-5{,}8)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Addition de deux nombres décimaux relatifs :")}`,
          `${green("Règle 1 (Même signe) :")} Pour additionner deux nombres relatifs de **même signe** :\n` +
            "• On garde le **signe commun** ;\n" +
            "• On **additionne** leurs distances à zéro.\n" +
            `${green("Exemples :")} $(+6) + (+4{,}5) = +10{,}5$ ; $(-7) + (-5) = -12$.`,
          `${green("Règle 2 (Signes contraires) :")} Pour additionner deux nombres relatifs de **signes contraires** :\n` +
            "• On prend le signe du nombre qui a la **plus grande distance à zéro** ;\n" +
            "• On **soustrait** la plus petite distance à zéro de la plus grande.\n" +
            `${green("Exemples :")} $(-9) + (+4) = -5$ (car $9 > 4$ et $9 - 4 = 5$) ; $(+11) + (-3{,}5) = +7{,}5$.`,
          `${green("Propriété (Somme de deux opposés) :")} La somme de deux nombres opposés est toujours égale à **$0$** :\n` +
            "$$a + (-a) = 0$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $(-8) + (+3)$ ; $(-4{,}5) + (-2{,}5)$ ; $(+12) + (-12)$",
          tissageEnseignant:
            "- Proposer l'activité sur les différences de températures et la distance sur droite graduée\n- Montrer que soustraire revient à ajouter l'opposé\n- Corriger les erreurs fréquentes de signe",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Soustraction et distance sur une droite :")}\n${green("- Règle ($a - b = a + (-b)$) :")}\n${green("- Exemples :")}\n${green("- Propriété (Distance $AB$) :")}`,
          evalEnseignant:
            "- Proposer l'application sur les soustractions et le calcul de distances",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer et comparer chaque paire :\n` +
            "a) $(+9) - (+4)$ et $(+9) + (-4)$.\n" +
            "b) $(-3) - (-5)$ et $(-3) + (+5)$ (à Ifrane, la température passe de $-5^\\circ\\text{C}$ la nuit à $-3^\\circ\\text{C}$ le matin : de combien a-t-elle augmenté ?).\n" +
            "2) Sur une droite graduée, placer $A(-4)$ et $B(+2)$. Lire la distance $AB$ et la comparer à $x_B - x_A$.",
          `${red("Application :")} 1) Transformer en addition puis calculer :\n` +
            "$A = (-6) - (+4)$ ; $B = (+7) - (-5)$ ; $C = (-11{,}5) - (-4{,}5)$ ; $D = (-3) - (-3)$.\n" +
            "2) Calculer la distance $MN$ dans chaque cas : $M(-5)$ et $N(+3)$ ; $M(-8)$ et $N(-2{,}5)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Soustraction de deux nombres décimaux relatifs :")}`,
          `${green("Propriété :")} **Soustraire un nombre relatif revient à ajouter son opposé.**\n` +
            "Pour tous nombres décimaux relatifs $a$ et $b$ :\n" +
            "$$a - b = a + (-b)$$",
          `${green("Exemples :")}\n` +
            "* $(+5) - (+9) = (+5) + (-9) = -4$\n" +
            "* $(-7) - (-12) = (-7) + (+12) = +5$\n" +
            "* $(-4{,}5) - (+2{,}5) = (-4{,}5) + (-2{,}5) = -7$",
          `${green("Application géométrique (Distance sur une droite graduée) :")} Sur une droite graduée, si $A$ et $B$ ont pour abscisses $x_A$ et $x_B$ avec $x_B \\ge x_A$, alors la distance entre $A$ et $B$ est :\n` +
            "$$AB = x_B - x_A$$\n" +
            `${green("Exemple :")} Si $A(-4)$ et $B(+2)$, alors $AB = (+2) - (-4) = 2 + 4 = 6$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Transformer en addition : $(-8) - (-13)$ et $(+4) - (+11)$",
          tissageEnseignant:
            "- Proposer l'activité sur la simplification d'une suite d'additions et soustractions\n- Dégager la règle de suppression des parenthèses précédées de $+$ ou $-$\n- Montrer les stratégies de regroupement astucieux",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Somme algébrique et écriture simplifiée :")}\n${green("- Définition :")}\n${green("- Règles de simplification d'écriture :")}\n${green("- Suppression des parenthèses :")}\n${green("- Exemples détaillés :")}`,
          evalEnseignant:
            "- Proposer l'application sur les sommes algébriques\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère la suite d'opérations $S = (-7) + (+5) - (-3) - (+8) + (+7)$.\n` +
            "1) Transformer toutes les soustractions en additions.\n" +
            "2) En regroupant astucieusement les nombres opposés, puis les positifs et les négatifs, calculer $S$.\n" +
            "3) Comparer avec l'écriture simplifiée : $S = -7 + 5 + 3 - 8 + 7$.",
          `${red("Application :")} Simplifier l'écriture puis calculer :\n` +
            "$A = (-12) + (+8) - (-5) - (+10)$\n" +
            "$B = 14 - 23 + 6 - 17 + 10$\n" +
            "$C = -(4 - 9) + (-6 + 11) - (7 - 12)$",
        ].join("<br><br>"),
        cours: [
          `${red("III. Somme algébrique et simplification d'écriture :")}`,
          `${green("Définition :")} Une **somme algébrique** est une suite d'additions et de soustractions de nombres relatifs.`,
          `${green("Règles de simplification d'écriture :")}\n` +
            "• On peut supprimer le signe $+$ et les parenthèses d'un nombre positif en début d'expression : $(+5) = 5$.\n" +
            "• $+ (+a)$ s'écrit $+a$ et $+ (-a)$ s'écrit $-a$.\n" +
            "• $- (+a)$ s'écrit $-a$ et $- (-a)$ s'écrit $+a$.",
          `${green("Suppression des parenthèses devant une somme :")}\n` +
            "• Si une parenthèse est précédée du signe **$+$**, on supprime les parenthèses **sans changer** les signes intérieurs : $a + (b - c) = a + b - c$.\n" +
            "• Si une parenthèse est précédée du signe **$-$**, on supprime le signe $-$ et les parenthèses en **changeant tous les signes** intérieurs : $a - (b - c) = a - b + c$.",
          `${green("Exemples :")}\n` +
            "* $A = (-8) + (+3) - (-5) - (+6) = -8 + 3 + 5 - 6 = (-8 - 6) + (3 + 5) = -14 + 8 = -6$.\n" +
            "* $B = 10 - (4 - 9) = 10 - 4 + 9 = 15$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 3 : « Opérations sur les relatifs (+ et -) »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Opérations sur les relatifs (+ et -) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 3 : « Opérations sur les relatifs (+ et -) »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Opérations sur les relatifs (+ et -) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Calculer :\n` +
            "$A = (-15) + (-7)$ ; $B = (+24) + (-31)$ ; $C = (-14) - (-20)$ ; $D = (+9{,}5) - (+13{,}5)$.",
          `• ${red("Exercice 2 (Entraînement — Sommes algébriques) :")} Simplifier et calculer astucieusement :\n` +
            "$E = (-4{,}5) + (+12) - (-4{,}5) + (-7) - (+5)$\n" +
            "$F = 18 - (12 - 7) + (-9 + 4) - (5 - 11)$.",
          `• ${red("Exercice 3 (Entraînement — Droite graduée) :")} Sur une droite graduée, on donne $A(-5{,}5)$, $B(+2)$ et $C(-1{,}5)$.\n` +
            "Calculer les longueurs $AB$, $BC$ et $AC$, puis vérifier que $AC + CB = AB$.",
          `• ${red("Exercice 4 (Problème de synthèse) :")} Le solde initial du compte de Youssef est de $+1200\\text{ DH}$. Durant la semaine, il effectue les opérations suivantes : retrait de $450\\text{ DH}$, dépôt de $300\\text{ DH}$, paiement d'une facture de $820\\text{ DH}$, puis retrait de $350\\text{ DH}$.\n` +
            "1) Écrire la somme algébrique donnant le nouveau solde.\n" +
            "2) Calculer ce solde et dire s'il est créditeur (positif) ou débiteur (négatif).",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S1-04 : Opérations sur les relatifs (x et /) (5h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Opérations sur les relatifs (x et /)",
    duration: "5h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer la règle des signes pour multiplier deux nombres décimaux relatifs.\n- Déterminer le signe d'un produit de plusieurs facteurs relatifs et le calculer astucieusement.\n- Calculer le quotient de deux nombres décimaux relatifs (diviseur non nul) et placer correctement le signe devant une fraction.\n- Effectuer un enchaînement des quatre opérations sur les nombres décimaux relatifs en respectant les priorités opératoires.",
    programContents:
      "- Produit de deux nombres décimaux relatifs et règle des signes.\n- Produit de plusieurs facteurs relatifs (règle du nombre de facteurs négatifs).\n- Quotient de deux nombres décimaux relatifs et priorités opératoires.",
    pedagogicalGuidelines:
      "Justifier intuitivement la règle des signes (notamment $(-a) \\times (-b) = +ab$) à l'aide d'une régularité numérique (table de multiplication décroissante) ou du modèle distance/vitesse/temps. Insister sur la distinction entre les règles de signes de l'addition et celles de la multiplication. Respecter les limites : pas de puissances d'exposant négatif.",
    prerequisites:
      "- Addition et soustraction des nombres décimaux relatifs.\n- Multiplication et division des nombres décimaux positifs.\n- Priorités opératoires.",
    extensions:
      "- Puissances d'exposants entiers naturels.\n- Calcul littéral et distributivité avec des relatifs.\n- Équations du premier degré.",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $(-5) + (-5) + (-5)$ et en déduire $3 \\times (-5)$",
          tissageEnseignant:
            "- Proposer l'activité par régularité numérique pour découvrir $(-3) \\times (-4)$\n- Dégager la règle des signes du produit de deux relatifs\n- Mettre en garde contre la confusion avec l'addition",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Produit de deux nombres décimaux relatifs :")}\n${green("- Règle des signes et tableau récapitulatif :")}\n${green("- Cas particuliers :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application sur le produit de deux relatifs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Sachant que $3 \\times (-4) = (-4) + (-4) + (-4) = -12$, observer et compléter la suite :\n` +
            ggbBlock({
              type: "numberline",
              title: "Sauts répétés : 3 × (-4) = -12",
              min: -14,
              max: 2,
              step: 2,
              points: [
                { value: -12, label: "3×(-4)", color: "#dc2626" },
                { value: -8, label: "2×(-4)", color: "#dc2626" },
                { value: -4, label: "1×(-4)", color: "#dc2626" },
                { value: 0, label: "0", color: "#0f172a" },
              ],
            }) +
            "$2 \\times (-4) = -8$ ; $1 \\times (-4) = -4$ ; $0 \\times (-4) = 0$.\n" +
            "À chaque ligne, on ajoute $4$. Continuer la logique pour trouver :\n" +
            "$(-1) \\times (-4) = \\dots$ ; $(-2) \\times (-4) = \\dots$ ; $(-3) \\times (-4) = \\dots$.\n" +
            "2) En déduire le signe du produit de deux nombres de même signe, puis de signes contraires.",
          `${red("Application :")} Calculer :\n` +
            "$A = (-5) \\times (+7)$ ; $B = (-6) \\times (-8)$ ; $C = (+4{,}5) \\times (-2)$ ;\n" +
            "$D = (-1) \\times (-9{,}3)$ ; $E = (-12{,}7) \\times 0$ ; $F = (-0{,}5) \\times (-8)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit de deux nombres décimaux relatifs :")}`,
          `${green("Règle des signes :")} Pour multiplier deux nombres relatifs :\n` +
            "• On détermine le **signe** du produit : il est **positif** si les deux facteurs ont le **même signe**, et **négatif** s'ils ont des **signes contraires** ;\n" +
            "• On **multiplie** leurs distances à zéro.\n" +
            '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:11px;text-align:center;">' +
            '<tr style="background:#f1f5f9;"><th>Signe de $a$</th><th>Signe de $b$</th><th>Signe de $a \\times b$</th><th>Exemple</th></tr>' +
            "<tr><td>$+$</td><td>$+$</td><td>$+$</td><td>$(+3) \\times (+5) = +15$</td></tr>" +
            "<tr><td>$-$</td><td>$-$</td><td>$+$</td><td>$(-3) \\times (-5) = +15$</td></tr>" +
            "<tr><td>$+$</td><td>$-$</td><td>$-$</td><td>$(+3) \\times (-5) = -15$</td></tr>" +
            "<tr><td>$-$</td><td>$+$</td><td>$-$</td><td>$(-3) \\times (+5) = -15$</td></tr>" +
            "</table>",
          `${green("Cas particuliers :")} Pour tout nombre relatif $a$ :\n` +
            "• $a \\times 0 = 0 \\times a = 0$ ;\n" +
            "• $a \\times 1 = a$ et $a \\times (-1) = -a$ (multiplier par $-1$ donne l'opposé).",
        ].join("<br><br>"),
        notes:
          "Piège majeur : ne pas confondre addition $(-3)+(-5) = -8$ et multiplication $(-3)\\times(-5) = +15$.",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $(-4) \\times (-7)$ ; $(-1) \\times 13$ ; $6 \\times (-0{,}5)$",
          tissageEnseignant:
            "- Proposer l'activité sur le produit de 3, 4 ou 5 facteurs négatifs\n- Faire émerger le critère de parité du nombre de facteurs négatifs\n- Travailler le regroupement astucieux (ex : $(-4) \\times (-25)$)",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Produit de plusieurs facteurs relatifs :")}\n${green("- Règle du signe d'un produit :")}\n${green("- Propriété (ordre des facteurs) :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application sur le signe et le calcul astucieux de produits",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer de gauche à droite et observer le signe du résultat :\n` +
            "$A = (-2) \\times (-3)$ (2 facteurs négatifs)\n" +
            "$B = (-2) \\times (-3) \\times (-5)$ (3 facteurs négatifs)\n" +
            "$C = (-2) \\times (-3) \\times (-5) \\times (-1)$ (4 facteurs négatifs)\n" +
            "Quelle conjecture peut-on formuler selon que le nombre de facteurs négatifs est **pair** ou **impair** ?",
          `${red("Application :")} 1) Donner sans calculer le signe de : $P = (-3) \\times 5 \\times (-7) \\times (-2) \\times 9$.\n` +
            "2) Calculer astucieusement :\n" +
            "$Q = (-4) \\times (-7) \\times (-25) \\times (+2)$\n" +
            "$R = (-0{,}5) \\times (-12) \\times (-2) \\times (+5)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Produit de plusieurs facteurs relatifs :")}`,
          `${green("Propriété (Signe d'un produit) :")} Un produit de plusieurs facteurs non nuls est :\n` +
            "• **positif** s'il comporte un nombre **pair** de facteurs négatifs ;\n" +
            "• **négatif** s'il comporte un nombre **impair** de facteurs négatifs.",
          `${green("Méthode :")} Pour calculer un produit de plusieurs facteurs, on détermine d'abord son signe, puis on multiplie les distances à zéro (en regroupant les facteurs astucieusement).\n` +
            `${green("Exemples :")}\n` +
            "* $A = (-2) \\times (+7) \\times (-5) \\times (-3)$ comporte $3$ facteurs négatifs ($3$ est impair), donc $A < 0$ :\n" +
            "$A = -(2 \\times 5 \\times 7 \\times 3) = -(10 \\times 21) = -210$.\n" +
            "* $B = (-4) \\times (-0{,}25) \\times (+13) = +(4 \\times 0{,}25 \\times 13) = 1 \\times 13 = 13$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Quel est le signe de $(-2) \\times (-3) \\times (-4) \\times (-5)$ ?",
          tissageEnseignant:
            "- Introduire le quotient via la multiplication à trou $b \\times ? = a$\n- Dégager la règle des signes du quotient et l'égalité $-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b}$\n- Rappeler les priorités opératoires avec les relatifs",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Quotient et priorités opératoires :")}\n${green("- Définition et règle des signes :")}\n${green("- Propriété d'écriture :")}\n${green("- Enchaînement d'opérations :")}`,
          evalEnseignant:
            "- Proposer l'application sur les quotients et les priorités\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter les égalités à trou puis en déduire les quotients :\n` +
            "• $3 \\times (\\dots) = -12$ donc $(-12) \\div 3 = \\dots$\n" +
            "• $(-5) \\times (\\dots) = 35$ donc $35 \\div (-5) = \\dots$\n" +
            "• $(-4) \\times (\\dots) = -24$ donc $(-24) \\div (-4) = \\dots$\n" +
            "Que constate-t-on pour la règle des signes du quotient ?",
          `${red("Application :")} Calculer en respectant les priorités opératoires :\n` +
            "$A = (-36) \\div (-4)$ ; $B = \\frac{-42}{7}$ ; $C = -3 + 4 \\times (-5)$ ;\n" +
            "$D = (-2 - 6) \\times (-3) + 12 \\div (-4)$ ; $E = \\frac{-18 + 6}{2 - 5}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Quotient de deux nombres décimaux relatifs :")}`,
          `${green("Définition et règle des signes :")} Soient $a$ et $b$ deux nombres relatifs avec $b \\neq 0$. Le quotient $a \\div b$ (noté aussi $\\frac{a}{b}$) est le nombre qui, multiplié par $b$, donne $a$.\n` +
            "• Si $a$ et $b$ ont le **même signe**, le quotient $\\frac{a}{b}$ est **positif**.\n" +
            "• Si $a$ et $b$ ont des **signes contraires**, le quotient $\\frac{a}{b}$ est **négatif**.",
          `${green("Propriété :")} Pour tous nombres relatifs $a$ et $b$ ($b \\neq 0$) :\n` +
            "$$\\frac{-a}{-b} = \\frac{a}{b} \\qquad \\text{et} \\qquad \\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b}$$\n" +
            `${green("Exemples :")} $(-28) \\div (-7) = +4$ ; $\\frac{-15}{3} = -5$ ; $\\frac{18}{-4} = -4{,}5$.`,
          `${green("Priorités opératoires :")} Les priorités opératoires (parenthèses, puis $\\times$ et $\\div$ de gauche à droite, puis $+$ et $-$ de gauche à droite) restent identiques avec les nombres relatifs.\n` +
            `${green("Exemple :")} $K = -10 - 3 \\times (-4) = -10 + 12 = +2$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 4 : « Opérations sur les relatifs (x et /) »",
        "2 h",
        "Séances d’exercices (2 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Opérations sur les relatifs (x et /) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Opérations sur les relatifs (x et /) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Calculer :\n` +
            "$A = (-8) \\times (+5)$ ; $B = (-9) \\times (-4)$ ; $C = (-48) \\div (+6)$ ; $D = (-3{,}6) \\div (-0{,}9)$.",
          `• ${red("Exercice 2 (Entraînement — Enchaînements) :")} Calculer en détaillant les étapes :\n` +
            "$E = (-2) \\times (-5) \\times (-3) \\times (-1) \\times 4$\n" +
            "$F = -7 + 3 \\times (-4) - (-18) \\div (-2)$\n" +
            "$G = (-5 + 2) \\times (-4) - 16 \\div (-2 - 2)$.",
          `• ${red("Exercice 3 (Entraînement — Signes inconnus) :")} Sachant que $a$ est négatif et $b$ est positif (tous deux non nuls), quel est le signe de :\n` +
            "$a \\times b$ ; $(-a) \\times (-b)$ ; $\\frac{-a}{b}$ ; $a \\times a \\times b$ ?",
          `• ${red("Exercice 4 (Problème de synthèse) :")} Un plongeur descend à vitesse constante de $3\\text{ m}$ par minute depuis la surface ($0\\text{ m}$).\n` +
            "1) Traduire sa variation d'altitude par minute par un nombre relatif.\n" +
            "2) À quelle profondeur se trouve-t-il après $7$ minutes ?\n" +
            "3) Au bout de combien de minutes atteint-il l'altitude $-36\\text{ m}$ ?",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S1-05 : Nombres fractionnaires (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Nombres fractionnaires",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Exprimer un quotient de deux nombres décimaux positifs sous forme fractionnaire.\n- Simplifier une fraction à l'aide des critères de divisibilité pour la rendre irréductible.\n- Réduire deux fractions au même dénominateur et les comparer.\n- Additionner et soustraire des nombres en écriture fractionnaire.\n- Multiplier et diviser des nombres en écriture fractionnaire et résoudre des problèmes concrets.",
    programContents:
      "- Écriture fractionnaire d'un quotient et fractions égales.\n- Simplification de fractions et fraction irréductible.\n- Comparaison et rangement de fractions positives.\n- Addition et soustraction de fractions.\n- Multiplication, inverse et division de fractions positives.",
    pedagogicalGuidelines:
      "S'appuyer sur des partages géométriques concrets (bandes rectangulaires, disques) avant la formalisation des règles d'égalité et d'addition. Consolider les critères de divisibilité ($2, 3, 5, 9$) pour la simplification. Respecter strictement les limites du programme : travailler uniquement avec des fractions positives (les nombres rationnels négatifs sont réservés à la 2AC).",
    prerequisites:
      "- Division euclidienne et critères de divisibilité par $2$, $3$, $5$ et $9$.\n- Opérations sur les nombres entiers et décimaux positifs.\n- Multiples et diviseurs d'un entier naturel.",
    extensions:
      "- Nombres rationnels (positifs et négatifs) en 2AC.\n- La proportionnalité.\n- Équations du premier degré.",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Rappeler les critères de divisibilité par $2$, $3$, $5$ et $9$ sur $18$, $45$ et $70$",
          tissageEnseignant:
            "- Proposer l'activité de partage géométrique de deux bandes identiques\n- Dégager la notion d'écriture fractionnaire et la propriété des fractions égales\n- Expliquer la simplification et la transformation d'écriture décimale en fraction",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Écriture fractionnaire et simplification :")}\n${green("- Définition :")}\n${green("- Propriété (fractions égales) :")}\n${green("- Simplification et exemples :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'égalité et la simplification des fractions",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On partage une bande de longueur $6\\text{ cm}$ en $3$ parts égales et on en colorie $2$. On partage une seconde bande identique en $6$ parts égales et on en colorie $4$.` +
            ggbBlock({
              type: "geometry",
              caption: "Partages égaux : 2/3 = 4/6",
              xRange: [-0.5, 6.5],
              yRange: [-0.5, 2.7],
              points: {
                A1: { x: 0, y: 1.4, hidden: true },
                A2: { x: 4, y: 1.4, hidden: true },
                A3: { x: 4, y: 2.2, hidden: true },
                A4: { x: 0, y: 2.2, hidden: true },
                B1: { x: 4, y: 1.4, hidden: true },
                B2: { x: 6, y: 1.4, hidden: true },
                B3: { x: 6, y: 2.2, hidden: true },
                B4: { x: 4, y: 2.2, hidden: true },
                C1: { x: 0, y: 0, hidden: true },
                C2: { x: 4, y: 0, hidden: true },
                C3: { x: 4, y: 0.8, hidden: true },
                C4: { x: 0, y: 0.8, hidden: true },
                D1: { x: 4, y: 0, hidden: true },
                D2: { x: 6, y: 0, hidden: true },
                D3: { x: 6, y: 0.8, hidden: true },
                D4: { x: 4, y: 0.8, hidden: true },
              },
              polygons: [
                { points: ["A1", "A2", "A3", "A4"], fill: "#93c5fd", fillOpacity: 0.65, stroke: "#1e293b" },
                { points: ["B1", "B2", "B3", "B4"], fill: "#ffffff", fillOpacity: 0.2, stroke: "#1e293b" },
                { points: ["C1", "C2", "C3", "C4"], fill: "#93c5fd", fillOpacity: 0.65, stroke: "#1e293b" },
                { points: ["D1", "D2", "D3", "D4"], fill: "#ffffff", fillOpacity: 0.2, stroke: "#1e293b" },
              ],
              segments: [
                { from: [2, 1.4], to: [2, 2.2], color: "#1e293b" },
                { from: [1, 0], to: [1, 0.8], color: "#1e293b" },
                { from: [2, 0], to: [2, 0.8], color: "#1e293b" },
                { from: [3, 0], to: [3, 0.8], color: "#1e293b" },
                { from: [5, 0], to: [5, 0.8], color: "#1e293b" },
              ],
              labels: [
                { x: 2, y: 2.45, text: "2/3", color: "#1d4ed8" },
                { x: 2, y: 1.0, text: "4/6", color: "#1d4ed8" },
              ],
            }) +
            "1) Que remarque-t-on sur les deux parties coloriées ? Compléter : $\\frac{2}{3} = \\frac{2 \\times \\dots}{3 \\times \\dots} = \\frac{4}{6}$.\n" +
            "2) Écrire $\\frac{2{,}4}{0{,}6}$ sous forme de fraction d'entiers, puis simplifier.",
          `${red("Application :")} 1) Compléter : $\\frac{3}{5} = \\frac{\\dots}{20} = \\frac{21}{\\dots}$ ; $\\frac{1{,}5}{2{,}5} = \\frac{\\dots}{25} = \\frac{3}{\\dots}$.\n` +
            "2) Rendre irréductibles : $\\frac{24}{36}$ ; $\\frac{45}{75}$ ; $\\frac{140}{210}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Écriture fractionnaire et simplification :")}`,
          `${green("Définition :")} Soient $a$ et $b$ deux nombres décimaux positifs avec $b \\neq 0$. Le quotient de $a$ par $b$ se note $\\frac{a}{b}$ ($a$ est le **numérateur**, $b$ est le **dénominateur**). Lorsque $a$ et $b$ sont des entiers, $\\frac{a}{b}$ est une **fraction**.`,
          `${green("Propriété (Fractions égales) :")} On ne change pas la valeur d'une écriture fractionnaire en **multipliant** ou en **divisant** son numérateur et son dénominateur par un **même nombre non nul** $k$ :\n` +
            "$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k} \\qquad \\text{et} \\qquad \\frac{a}{b} = \\frac{a \\div k}{b \\div k} \\quad (b \\neq 0, k \\neq 0)$$",
          `${green("Définition (Simplification) :")} Simplifier une fraction signifie l'écrire avec un numérateur et un dénominateur plus petits. Lorsque $1$ est le seul diviseur commun au numérateur et au dénominateur, la fraction est dite **irréductible**.\n` +
            `${green("Exemples :")} $\\frac{36}{48} = \\frac{36 \\div 12}{48 \\div 12} = \\frac{3}{4}$ ; $\\frac{2{,}4}{0{,}8} = \\frac{2{,}4 \\times 10}{0{,}8 \\times 10} = \\frac{24}{8} = 3$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Simplifier au maximum : $\\frac{18}{27}$ et $\\frac{35}{50}$",
          tissageEnseignant:
            "- Proposer l'activité de comparaison de proportions (gâteaux / résultats de classe)\n- Guider la mise au même dénominateur et la comparaison à $1$\n- Formaliser les trois cas de comparaison",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Réduction au même dénominateur et comparaison :")}\n${green("- Propriétés (même dénominateur, même numérateur, comparaison à 1) :")}\n${green("- Méthode générale (dénominateur commun) :")}`,
          evalEnseignant:
            "- Proposer l'application sur la comparaison et le rangement de fractions",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans deux classes de 1AC : en 1AC-A, $\\frac{3}{4}$ des élèves ont réussi le devoir ; en 1AC-B, $\\frac{7}{10}$ des élèves ont réussi.\n` +
            "1) Trouver un dénominateur commun à $4$ et $10$, puis réécrire les deux fractions avec ce dénominateur.\n" +
            "2) Quelle classe a obtenu le meilleur taux de réussite ?\n" +
            "3) Comparer sans calculer les fractions $\\frac{7}{9}$ et $\\frac{11}{8}$ en les comparant chacune à $1$.",
          `${red("Application :")} 1) Comparer :\n` +
            "$\\frac{5}{6}$ et $\\frac{7}{9}$ ; $\\frac{8}{11}$ et $\\frac{8}{15}$ ; $\\frac{13}{14}$ et $\\frac{19}{17}$.\n" +
            "2) Ranger dans l'ordre croissant : $\\frac{3}{4}$ ; $\\frac{5}{6}$ ; $\\frac{7}{12}$ ; $1$ ; $\\frac{2}{3}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Comparaison de deux nombres fractionnaires :")}`,
          `${green("Propriété 1 (Même dénominateur) :")} De deux fractions ayant le **même dénominateur**, la plus grande est celle qui a le **plus grand numérateur**.\n` +
            `${green("Exemple :")} $\\frac{7}{12} < \\frac{11}{12}$ car $7 < 11$.`,
          `${green("Propriété 2 (Même numérateur) :")} De deux fractions ayant le **même numérateur**, la plus grande est celle qui a le **plus petit dénominateur**.\n` +
            `${green("Exemple :")} $\\frac{5}{7} > \\frac{5}{9}$ car $7 < 9$.`,
          `${green("Propriété 3 (Comparaison à $1$) :")} Pour $a > 0$ et $b > 0$ :\n` +
            "• Si $a < b$, alors $\\frac{a}{b} < 1$ ; si $a = b$, alors $\\frac{a}{b} = 1$ ; si $a > b$, alors $\\frac{a}{b} > 1$.",
          `${green("Méthode générale (Dénominateurs différents) :")} On réduit d'abord les deux fractions au **même dénominateur** (en choisissant un multiple commun aux deux dénominateurs), puis on compare leurs numérateurs.\n` +
            `${green("Exemple :")} Comparer $\\frac{3}{4}$ et $\\frac{7}{10}$ : $\\frac{3}{4} = \\frac{15}{20}$ et $\\frac{7}{10} = \\frac{14}{20}$. Comme $15 > 14$, on a $\\frac{3}{4} > \\frac{7}{10}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Réduire au même dénominateur : $\\frac{2}{3}$ et $\\frac{5}{6}$, puis $\\frac{3}{4}$ et $\\frac{2}{5}$",
          tissageEnseignant:
            "- Proposer l'activité sur le partage d'une somme d'argent ou d'un terrain\n- Mettre en garde contre l'erreur $\\frac{a}{b} + \\frac{c}{d} = \\frac{a+c}{b+d}$\n- Faire distinguer les cas (même dénominateur, multiple, quelconque)",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Addition et soustraction des fractions :")}\n${green("- Règle 1 (même dénominateur) :")}\n${green("- Règle 2 (dénominateurs différents) :")}\n${green("- Exemples :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'addition et la soustraction de fractions",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un agriculteur sème $\\frac{2}{5}$ de son champ en blé et $\\frac{3}{10}$ en orge.\n` +
            "1) Quelle fraction du champ est ensemencée ? Expliquer pourquoi on ne peut pas additionner directement $2+3$ et $5+10$.\n" +
            "2) Quelle fraction du champ reste-t-il en jachère ?",
          `${red("Application :")} Calculer et simplifier si possible :\n` +
            "$A = \\frac{5}{9} + \\frac{7}{9}$ ; $B = \\frac{3}{4} + \\frac{5}{8}$ ; $C = \\frac{5}{6} - \\frac{1}{4}$ ;\n" +
            "$D = 3 - \\frac{7}{4}$ ; $E = \\frac{2}{3} + \\frac{1}{2} - \\frac{5}{6}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Addition et soustraction des fractions :")}`,
          `${green("Règle 1 (Même dénominateur) :")} Pour additionner (ou soustraire) deux fractions de **même dénominateur**, on garde le dénominateur commun et on additionne (ou on soustrait) les numérateurs :\n` +
            "$$\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d} \\qquad \\text{et} \\qquad \\frac{a}{d} - \\frac{b}{d} = \\frac{a - b}{d} \\quad (d \\neq 0, a \\ge b)$$\n" +
            `${green("Exemple :")} $\\frac{5}{12} + \\frac{1}{12} = \\frac{6}{12} = \\frac{1}{2}$.`,
          `${green("Règle 2 (Dénominateurs différents) :")} Pour additionner (ou soustraire) deux fractions de dénominateurs différents, on les **réduit d'abord au même dénominateur**, puis on applique la règle 1.\n` +
            `${green("Exemples :")}\n` +
            "* $\\frac{2}{5} + \\frac{3}{10} = \\frac{4}{10} + \\frac{3}{10} = \\frac{7}{10}$\n" +
            "* $\\frac{5}{6} - \\frac{1}{4} = \\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$\n" +
            "* $2 + \\frac{3}{5} = \\frac{2}{1} + \\frac{3}{5} = \\frac{10}{5} + \\frac{3}{5} = \\frac{13}{5}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        title: "la séance 4",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer : $\\frac{3}{4} + \\frac{1}{6}$ et $1 - \\frac{5}{8}$",
          tissageEnseignant:
            "- Introduire le produit via la fraction d'une fraction (aire d'un rectangle colorié)\n- Introduire l'inverse d'une fraction et la règle de division\n- Rappeler la simplification avant d'effectuer le produit",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("IV. Multiplication et division des fractions :")}\n${green("- Règle de multiplication :")}\n${green("- Inverse d'un nombre non nul :")}\n${green("- Règle de division et exemples :")}`,
          evalEnseignant:
            "- Proposer l'application sur les quatre opérations et les priorités\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un rectangle d'aire $1$ est découpé en $4$ bandes verticales égales dont $3$ sont coloriées ($\\frac{3}{4}$). On hachure ensuite les $\\frac{2}{5}$ de la partie coloriée.\n` +
            "1) En combien de petits rectangles identiques le grand rectangle est-il partagé au total ? Combien sont hachurés ?\n" +
            "2) En déduire le résultat de $\\frac{2}{5} \\times \\frac{3}{4}$.\n" +
            "3) Calculer $\\frac{3}{4} \\times \\frac{4}{3}$ et $\\frac{5}{2} \\times \\frac{2}{5}$.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Multiplication et division des fractions :")}`,
          `${green("Règle 1 (Multiplication) :")} Pour multiplier deux nombres en écriture fractionnaire, on multiplie les numérateurs entre eux et les dénominateurs entre eux :\n` +
            "$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d} \\quad (b \\neq 0, d \\neq 0)$$\n" +
            `${green("Conseil :")} Simplifier avant de multiplier lorsque c'est possible !\n` +
            `${green("Exemples :")} $\\frac{2}{5} \\times \\frac{3}{4} = \\frac{2 \\times 3}{5 \\times 4} = \\frac{6}{20} = \\frac{3}{10}$ ; $7 \\times \\frac{2}{5} = \\frac{7 \\times 2}{5} = \\frac{14}{5}$.`,
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-5",
        kind: "seance",
        title: "la séance 5",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 4)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 4 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application :")} Calculer et donner le résultat sous forme irréductible :\n` +
              "$A = \\frac{14}{15} \\times \\frac{25}{21}$ ; $B = \\frac{5}{6} \\div \\frac{10}{9}$ ; $C = \\frac{4}{7} \\div 8$ ;\n" +
              "$D = \\frac{2}{3} + \\frac{1}{3} \\times \\frac{6}{5}$ ; $E = \\left(\\frac{3}{4} - \\frac{1}{2}\\right) \\div \\frac{5}{8}$.",
          ].join("<br><br>"),
        cours: [
            `${green("Définition (Inverse) :")} Deux nombres positifs non nuls sont **inverses** l'un de l'autre lorsque leur produit est égal à **$1$**. L'inverse de $\\frac{a}{b}$ ($a \\neq 0, b \\neq 0$) est $\\frac{b}{a}$.`,
            `${green("Règle 2 (Division) :")} Diviser par une fraction non nulle revient à **multiplier par son inverse** :\n` +
              "$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} \\quad (b \\neq 0, c \\neq 0, d \\neq 0)$$\n" +
              `${green("Exemples :")}\n` +
              "* $\\frac{3}{4} \\div \\frac{9}{8} = \\frac{3}{4} \\times \\frac{8}{9} = \\frac{24}{36} = \\frac{2}{3}$\n" +
              "* $\\frac{2}{3} \\div 5 = \\frac{2}{3} \\times \\frac{1}{5} = \\frac{2}{15}$.",
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 5 h aux exercices de la série N° 5 : « Nombres fractionnaires »",
        "5 h",
        "Séances d’exercices (5 × 1 h)",
        [
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Nombres fractionnaires »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 5 : « Nombres fractionnaires »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 5 : « Nombres fractionnaires »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 5 : « Nombres fractionnaires »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Nombres fractionnaires »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Simplifier : $\\frac{36}{54}$ ; $\\frac{105}{70}$ ; $\\frac{3{,}6}{0{,}9}$. Puis ranger dans l'ordre décroissant : $\\frac{5}{4}$ ; $\\frac{7}{6}$ ; $\\frac{11}{12}$ ; $\\frac{2}{3}$.`,
          `• ${red("Exercice 2 (Entraînement — Opérations) :")} Calculer et simplifier :\n` +
            "$A = \\frac{5}{8} + \\frac{3}{4} - \\frac{1}{2}$ ; $B = \\frac{18}{25} \\times \\frac{15}{12}$ ; $C = \\frac{7}{9} \\div \\frac{14}{3}$.",
          `• ${red("Exercice 3 (Entraînement — Priorités) :")} Calculer en respectant les priorités :\n` +
            "$D = \\frac{5}{6} - \\frac{1}{3} \\times \\frac{3}{4}$ ; $E = \\left(\\frac{2}{3} + \\frac{1}{6}\\right) \\div \\left(2 - \\frac{3}{4}\\right)$.",
          `• ${red("Exercice 4 (Problème de synthèse) :")} Un réservoir d'eau contient $240\\text{ L}$. Le matin, on utilise les $\\frac{3}{8}$ de sa capacité ; l'après-midi, on utilise les $\\frac{2}{5}$ du **reste**.\n` +
            "1) Quelle fraction de la capacité totale a été utilisée le matin ? Quelle quantité d'eau reste-t-il à midi ?\n" +
            "2) Quelle quantité d'eau est utilisée l'après-midi ?\n" +
            "3) Quelle quantité d'eau reste-t-il le soir, et quelle fraction du réservoir cela représente-t-il ?",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S1-06 : Puissances (6h) — Exposants entiers naturels uniquement !
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Puissances",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et calculer la puissance d'exposant entier naturel ($n \\ge 0$) d'un nombre décimal relatif.\n- Déterminer le signe d'une puissance selon le signe de la base et la parité de l'exposant, et distinguer $(-a)^n$ de $-a^n$.\n- Utiliser les propriétés des puissances : $a^n \\times a^m = a^{n+m}$, $(a^n)^m = a^{n \\times m}$, $(a \\times b)^n = a^n \\times b^n$, $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$ et $\\frac{a^n}{a^m} = a^{n-m}$ ($n \\ge m$).\n- Utiliser les puissances de $10$ et exprimer de grands nombres sous la forme $a \\times 10^n$ ($n$ entier naturel).",
    programContents:
      "- Puissance d'un nombre relatif d'exposant entier naturel ($a^n$, $a^1 = a$, $a^0 = 1$ pour $a \\neq 0$).\n- Signe d'une puissance (parité de l'exposant) et distinction entre $(-a)^n$ et $-a^n$.\n- Propriétés opératoires des puissances (produit de même base, puissance d'une puissance, puissance d'un produit/quotient, quotient de même base avec $n \\ge m$).\n- Puissances de $10$ et écriture scientifique des grands nombres ($n$ entier naturel).",
    pedagogicalGuidelines:
      "Insister dès les premières activités sur le sens de la notation $a^n$ (produit de $n$ facteurs égaux à $a$, à ne pas confondre avec $a \\times n$) et sur la différence fondamentale entre $(-a)^n$ et $-a^n$. Respecter impérativement la limite officielle de la 1AC : les exposants doivent être uniquement des entiers naturels positifs ou nuls (les exposants négatifs $a^{-n}$ sont réservés à la 2AC et 3AC).",
    prerequisites:
      "- Multiplication des nombres décimaux relatifs et règle des signes.\n- Multiplication des fractions positives.\n- Priorités opératoires.",
    extensions:
      "- Puissances d'exposant entier relatif négatif en 2AC et 3AC.\n- Calcul littéral (réduction de $x \\times x = x^2$).\n- Aire du carré, volume du cube et grandeurs physiques.",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $2 \\times 2 \\times 2$ ; $(-3) \\times (-3)$ ; $(-1) \\times (-1) \\times (-1)$",
          tissageEnseignant:
            "- Proposer l'activité sur le pliage d'une feuille ou la multiplication répétée\n- Définir $a^n$, $a^1$, $a^0$ et le vocabulaire (base, exposant)\n- Travailler le signe d'une puissance et la distinction $(-a)^n$ / $-a^n$",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Puissance d'un nombre relatif :")}\n${green("- Définition et conventions ($a^1$, $a^0$) :")}\n${green("- Signe d'une puissance (tableau) :")}\n${green("- Remarque importante ($(-a)^n$ et $-a^n$) :")}`,
          evalEnseignant:
            "- Proposer l'application sur le calcul et le signe des puissances",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Une bactérie se divise en $2$ toutes les heures. Au départ ($0\\text{ h}$), il y a $1$ bactérie.\n` +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Croissance par doublement : 2ⁿ bactéries",
              caption: "Nombre de bactéries après n heures (de n = 0 à n = 5)",
              labels: ["0h", "1h", "2h", "3h", "4h", "5h"],
              values: [1, 2, 4, 8, 16, 32],
              xLabel: "Durée (h)",
              yLabel: "Effectif",
              color: "#2563eb",
            }) +
            "1) Combien y a-t-il de bactéries après $1\\text{ h}$, $2\\text{ h}$, $3\\text{ h}$, $5\\text{ h}$ ?\n" +
            "2) Écrire plus simplement $2 \\times 2 \\times 2 \\times 2 \\times 2$ et $(-3) \\times (-3) \\times (-3) \\times (-3)$.",
          `${red("Activité 2 :")} Calculer et comparer : $(-2)^4$ et $-2^4$ ; $(-2)^3$ et $-2^3$. Que remarque-t-on ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Puissance d'un nombre relatif (exposant entier naturel) :")}`,
          `${green("Définition :")} Soit $a$ un nombre décimal relatif et $n$ un entier naturel supérieur ou égal à $2$. On appelle puissance de $a$ à l'exposant $n$, notée $a^n$, le produit de $n$ facteurs tous égaux à $a$ :\n` +
            "$$a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n\\text{ facteurs}}$$\n" +
            "• $a$ est la **base** et $n$ est l'**exposant**.\n" +
            "• $a^2$ se lit « $a$ au carré » ; $a^3$ se lit « $a$ au cube ».",
          `${green("Conventions :")} Pour tout nombre relatif $a$ :\n` +
            "• $a^1 = a$ (ex : $(-7)^1 = -7$) ;\n" +
            "• Si $a \\neq 0$, alors $a^0 = 1$ (ex : $(-2025)^0 = 1$ ; $5^0 = 1$) ;\n" +
            "• Si $n \\ge 1$, alors $0^n = 0$ et $1^n = 1$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Écrire sous forme d'une puissance : $5 \\times 5 \\times 5 \\times 5$ ; $(-4) \\times (-4) \\times (-4)$.\n` +
              "2) Calculer : $(-3)^4$ ; $(-2)^5$ ; $-3^4$ ; $(-1)^{12}$ ; $(-1)^{15}$ ; $\\left(\\frac{2}{3}\\right)^3$ ; $2026^0$.\n" +
              "3) Donner le signe de $(-7{,}5)^{14}$ et $(-0{,}8)^{21}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Propriété (Signe d'une puissance) :")} Soit $a$ un nombre relatif et $n$ un entier naturel ($n \\ge 1$) :\n` +
              '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:11px;text-align:center;">' +
              '<tr style="background:#f1f5f9;"><th>Base $a$</th><th>Exposant $n$</th><th>Signe de $a^n$</th><th>Exemple</th></tr>' +
              "<tr><td>Positif ($a > 0$)</td><td>Pair ou impair</td><td>Positif ($+$)</td><td>$2^3 = 8$ ; $3^2 = 9$</td></tr>" +
              "<tr><td>Négatif ($a < 0$)</td><td>Pair</td><td>Positif ($+$)</td><td>$(-3)^2 = +9$</td></tr>" +
              "<tr><td>Négatif ($a < 0$)</td><td>Impair</td><td>Négatif ($-$)</td><td>$(-3)^3 = -27$</td></tr>" +
              "</table>",
            `${green("Attention (Parenthèses indispensables) :")} $(-a)^n$ et $-a^n$ n'ont pas toujours la même valeur :\n` +
              "• $(-5)^2 = (-5) \\times (-5) = +25$, alors que $-5^2 = -(5 \\times 5) = -25$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $(-4)^2$ ; $-4^2$ ; $(-1)^9$ ; $15^0$",
          tissageEnseignant:
            "- Proposer l'activité de décomposition en facteurs pour découvrir les 5 propriétés\n- Insister sur la condition $n \\ge m$ pour $\\frac{a^n}{a^m} = a^{n-m}$\n- Rappeler que la puissance est prioritaire sur $\\times$, $\\div$, $+$, $-$",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Propriétés des puissances :")}\n${green("- Produit et quotient de même base :")}\n${green("- Puissance d'une puissance, d'un produit, d'un quotient :")}\n${green("- Priorité opératoire et exemples :")}`,
          evalEnseignant:
            "- Proposer l'application sur la simplification d'expressions avec puissances",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Décomposer chaque puissance en produit de facteurs puis écrire sous forme d'une seule puissance :\n` +
            "1) $2^3 \\times 2^2$ ; $(-5)^4 \\times (-5)^3$.\n" +
            "2) $(3^2)^3$ ; $(2 \\times 5)^3$ et $2^3 \\times 5^3$.\n" +
            "3) $\\frac{7^5}{7^2}$ (en simplifiant la fraction).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Propriétés opératoires des puissances :")}`,
          `${green("Propriétés :")} Soient $a$ et $b$ deux nombres décimaux relatifs non nuls, et $n$, $m$ deux entiers naturels :\n` +
            "• **Produit de deux puissances de même base :** $a^n \\times a^m = a^{n+m}$\n" +
            "• **Puissance d'une puissance :** $(a^n)^m = a^{n \\times m}$\n" +
            "• **Puissance d'un produit :** $(a \\times b)^n = a^n \\times b^n$\n" +
            "• **Puissance d'un quotient :** $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$\n" +
            "• **Quotient de deux puissances de même base (avec $n \\ge m$) :** $\\frac{a^n}{a^m} = a^{n-m}$",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Écrire sous la forme d'une seule puissance :\n` +
              "$A = 3^4 \\times 3^7$ ; $B = (-2)^5 \\times (-2) \\times (-2)^3$ ; $C = (5^3)^4$ ;\n" +
              "$D = 2^6 \\times 7^6$ ; $E = \\frac{(-9)^8}{(-9)^3}$ ; $F = \\frac{15^4}{3^4}$.\n" +
              "2) Calculer en respectant les priorités : $G = 3 + 2 \\times 5^2$ ; $H = (4 - 7)^3 + 2^4$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples :")}\n` +
              "* $(-4)^3 \\times (-4)^5 = (-4)^{3+5} = (-4)^8$ ;\n" +
              "* $(7^2)^5 = 7^{2 \\times 5} = 7^{10}$ ;\n" +
              "* $4^5 \\times 2{,}5^5 = (4 \\times 2{,}5)^5 = 10^5$ ;\n" +
              "* $\\frac{6^9}{6^4} = 6^{9-4} = 6^5$.",
            `${green("Priorité opératoire :")} Dans une expression numérique sans parenthèses, le calcul des **puissances est prioritaire** sur la multiplication et la division.\n` +
              `${green("Exemple :")} $5 \\times 2^3 - 4 = 5 \\times 8 - 4 = 40 - 4 = 36$.`,
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $10^2$ ; $10^3$ ; $10^4$ ; $2{,}5 \\times 1000$",
          tissageEnseignant:
            "- Proposer l'application sur les puissances de $10$ et les grandes distances astronomiques\n- Introduire l'écriture $a \\times 10^n$ avec $1 \\le a < 10$ et $n$ entier naturel\n- Corriger collectivement",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Puissances de 10 et écriture des grands nombres :")}\n${green("- Propriété ($10^n$) :")}\n${green("- Écriture scientifique d'un grand nombre ($a \\times 10^n$, $n$ entier naturel) :")}`,
          evalEnseignant:
            "- Proposer l'application sur les puissances de $10$\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer $10^1$, $10^2$, $10^3$, $10^5$. Combien y a-t-il de zéros après le chiffre $1$ dans $10^n$ ?\n` +
            "2) La distance Terre-Soleil est environ $150\\,000\\,000\\text{ km}$. Écrire ce nombre sous la forme $1{,}5 \\times 10^{\\dots}$.",
          `${red("Application :")} 1) Calculer : $10^4 \\times 10^3$ ; $(10^2)^5$ ; $3{,}45 \\times 10^4$.\n` +
            "2) Écrire sous la forme $a \\times 10^n$ (avec $1 \\le a < 10$ et $n$ entier naturel) :\n" +
            "$450\\,000$ ; $12\\,800\\,000$ ; $300\\,000\\,000$ (vitesse de la lumière en $\\text{m/s}$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. Puissances de 10 :")}`,
          `${green("Propriété :")} Pour tout entier naturel $n$ :\n` +
            "$$10^n = \\underbrace{1000\\dots0}_{n\\text{ zéros}}$$\n" +
            `${green("Exemples :")} $10^0 = 1$ ; $10^1 = 10$ ; $10^3 = 1000$ ; $10^6 = 1\\,000\\,000$.`,
          `${green("Règle (Multiplier par $10^n$) :")} Multiplier un nombre décimal par $10^n$ revient à décaler la virgule de $n$ rangs vers la droite (en complétant par des zéros si nécessaire).\n` +
            `${green("Exemple :")} $4{,}75 \\times 10^4 = 47\\,500$.`,
          `${green("Application (Écriture d'un grand nombre) :")} Tout grand nombre positif supérieur ou égal à $1$ peut s'écrire sous la forme **$a \\times 10^n$**, où $1 \\le a < 10$ et $n$ est un entier naturel (c'est son **écriture scientifique**).\n` +
            `${green("Exemple :")} La population du Maroc ($\\approx 37\\,000\\,000$ habitants) s'écrit $3{,}7 \\times 10^7$.`,
        ].join("<br><br>"),
        notes:
          "Pièges fréquents : $(-5)^2 = +25$ mais $-5^2 = -25$ ; $a^3$ signifie $a\\times a\\times a$ (et non $3a$).",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 6 : « Puissances »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Puissances »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 6 : « Puissances »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Puissances »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Calculer :\n` +
            "$A = (-2)^4$ ; $B = -2^4$ ; $C = (-5)^3$ ; $D = \\left(\\frac{3}{4}\\right)^2$ ; $E = (-1)^{2025} + (-1)^{2026}$.",
          `• ${red("Exercice 2 (Entraînement — Propriétés) :")} Simplifier sous la forme d'une seule puissance :\n` +
            "$F = (-3)^4 \\times (-3)^5 \\times (-3)$ ; $G = (7^3)^2 \\times 7^4$ ; $H = \\frac{5^9 \\times 5^3}{5^7}$ ; $I = 8^4 \\times 125^4$.",
          `• ${red("Exercice 3 (Entraînement — Priorités et puissances de 10) :")} Calculer :\n` +
            "$J = 10 - 2 \\times (-3)^2$ ; $K = (2^3 - 3^2)^5$ ; puis écrire sous forme $a \\times 10^n$ ($1 \\le a < 10$) le nombre $L = 45 \\times 10^5$.",
          `• ${red("Exercice 4 (Problème de synthèse) :")} Un cube a pour arête $a = 10\\text{ cm}$.\n` +
            "1) Exprimer sous forme d'une puissance de $10$ son volume en $\\text{cm}^3$.\n" +
            "2) On partage une feuille d'épaisseur $1\\text{ mm}$ en deux chaque étape, en empilant les morceaux. Après $n$ étapes, l'épaisseur est $2^n\\text{ mm}$. Calculer cette épaisseur après $10$ étapes.",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S1-07 : Les angles (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les angles",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Nommer et mesurer un angle à l'aide du rapporteur (aigu, droit, obtus, plat, nul).\n- Reconnaître et utiliser les propriétés de deux angles adjacents, complémentaires, supplémentaires et opposés par le sommet.\n- Utiliser la propriété de la somme des mesures des angles d'un triangle ($180^\\circ$) pour calculer la mesure d'un angle.\n- Connaître et utiliser les propriétés angulaires des triangles particuliers (triangle rectangle, isocèle, équilatéral).",
    programContents:
      "- Rappels sur la mesure d'un angle et nature d'un angle ; bissectrice.\n- Paires d'angles : adjacents, complémentaires, supplémentaires, opposés par le sommet.\n- Somme des mesures des angles d'un triangle ($180^\\circ$).\n- Angles des triangles particuliers (rectangle, isocèle, équilatéral, rectangle isocèle).",
    pedagogicalGuidelines:
      "Faire manipuler le rapporteur et vérifier expérimentalement (par découpage et pliage des trois sommets d'un triangle) que la somme des mesures des angles d'un triangle vaut $180^\\circ$ avant de l'admettre ou de la justifier. Exploiter des figures géométriques codées (arcs simples/doubles, angles droits). Ne pas aborder les angles inscrits (3AC).",
    prerequisites:
      "- Mesure d'un angle au rapporteur (degrés).\n- Angles nul, aigu, droit, obtus, plat.\n- Triangles particuliers (rectangle, isocèle, équilatéral) vus au primaire.",
    extensions:
      "- Les triangles (bissectrices, hauteurs, médiatrices).\n- Les quadrilatères usuels (angles opposés et consécutifs).\n- Symétrie centrale (conservation des mesures d'angles).",
    didacticTools: TOOLS_GEO,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Rappeler les mesures d'un angle droit, plat, aigu et obtus",
          tissageEnseignant:
            "- Proposer l'activité sur deux droites sécantes et deux angles adjacents formant un angle droit ou plat\n- Définir les paires d'angles (adjacents, complémentaires, supplémentaires, opposés par le sommet)\n- Justifier l'égalité de deux angles opposés par le sommet",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("I. Vocabulaire des angles :")}\n${green("- Angles adjacents :")}\n${green("- Angles complémentaires / supplémentaires :")}\n${green("- Angles opposés par le sommet (Propriété) :")}`,
          evalEnseignant:
            "- Proposer l'application sur la reconnaissance et le calcul de mesures d'angles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On trace deux droites $(AC)$ et $(BD)$ sécantes en $O$ telles que $\\widehat{AOB} = 50^\\circ$.` +
            ggbBlock({
              type: "geometry",
              caption: "Deux droites sécantes en O : angles supplémentaires et opposés par le sommet",
              xRange: [-3.8, 3.8],
              yRange: [-2.8, 2.8],
              points: {
                O: { x: 0, y: 0, offset: [0, -14] },
                A: { x: -3, y: 0, offset: [-12, -6] },
                C: { x: 3, y: 0, offset: [8, -6] },
                B: { x: -1.8, y: 2.15, offset: [-12, 8] },
                D: { x: 1.8, y: -2.15, offset: [8, -10] },
              },
              lines: [
                { from: "A", to: "C", color: "#1e293b" },
                { from: "B", to: "D", color: "#1e293b" },
              ],
              angles: [
                { a: "A", vertex: "O", c: "B", label: "50°", radius: 0.75, arcsCount: 1, color: "#2563eb" },
                { a: "C", vertex: "O", c: "D", radius: 0.75, arcsCount: 1, color: "#2563eb" },
                { a: "B", vertex: "O", c: "C", radius: 0.55, arcsCount: 2, color: "#dc2626" },
              ],
            }) +
            "1) Calculer $\\widehat{BOC}$ sachant que $A, O, C$ sont alignés.\n" +
            "2) Calculer $\\widehat{COD}$ sachant que $B, O, D$ sont alignés. Comparer $\\widehat{AOB}$ et $\\widehat{COD}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Vocabulaire des angles :")}`,
          `${green("Définition 1 (Angles adjacents) :")} Deux angles sont **adjacents** s'ils ont le même sommet, un côté commun et sont situés de part et d'autre de ce côté commun.`,
          `${green("Définition 2 (Complémentaires et supplémentaires) :")}\n` +
            "• Deux angles sont **complémentaires** si la somme de leurs mesures est égale à **$90^\\circ$**.\n" +
            "• Deux angles sont **supplémentaires** si la somme de leurs mesures est égale à **$180^\\circ$**.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) $\\widehat{xOy}$ et $\\widehat{uIv}$ sont complémentaires avec $\\widehat{xOy} = 37^\\circ$. Calculer $\\widehat{uIv}$.\n` +
              "2) Deux droites $(MN)$ et $(PQ)$ sont sécantes en $I$ avec $\\widehat{MIP} = 115^\\circ$. Calculer $\\widehat{PIN}$, $\\widehat{NIQ}$ et $\\widehat{QIM}$.",
          ].join("<br><br>"),
          cours: [
            `${green("Définition 3 (Opposés par le sommet) :")} Deux angles sont **opposés par le sommet** s'ils ont le même sommet et leurs côtés sont dans le prolongement l'un de l'autre.`,
            `${green("Propriété :")} **Deux angles opposés par le sommet ont la même mesure.**\n` +
              `${green("Exemples :")}\n` +
              "* Deux angles de mesures $35^\\circ$ et $55^\\circ$ sont complémentaires ($35^\\circ + 55^\\circ = 90^\\circ$).\n" +
              "* Deux angles de mesures $65^\\circ$ et $115^\\circ$ sont supplémentaires ($65^\\circ + 115^\\circ = 180^\\circ$).",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Donner la mesure du supplémentaire d'un angle de $72^\\circ$",
          tissageEnseignant:
            "- Faire tracer un triangle quelconque en papier, mesurer les 3 angles et additionner (ou découper et juxtaposer les 3 angles)\n- Énoncer la propriété fondamentale de la somme des angles d'un triangle ($180^\\circ$)\n- Montrer comment déterminer le 3e angle d'un triangle",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("II. Somme des mesures des angles d'un triangle :")}\n${green("- Propriété :")}\n${green("- Exemples et méthode :")}`,
          evalEnseignant:
            "- Proposer l'application sur le calcul d'un angle et la vérification d'existence",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$ quelconque sur une feuille, mesurer au rapporteur $\\widehat{A}$, $\\widehat{B}$ et $\\widehat{C}$, puis calculer $\\widehat{A} + \\widehat{B} + \\widehat{C}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Somme des angles d'un triangle ABC",
              xRange: [-0.8, 5.8],
              yRange: [-0.8, 3.6],
              points: {
                A: { x: 0, y: 0, offset: [-12, -8] },
                B: { x: 5, y: 0, offset: [8, -8] },
                C: { x: 1.8, y: 2.8, offset: [0, 10] },
              },
              polygons: [{ points: ["A", "B", "C"], fill: "#e0f2fe", fillOpacity: 0.3, stroke: "#1e293b" }],
              angles: [
                { a: "B", vertex: "A", c: "C", radius: 0.65, arcsCount: 1, color: "#2563eb" },
                { a: "C", vertex: "B", c: "A", radius: 0.65, arcsCount: 2, color: "#15803d" },
                { a: "A", vertex: "C", c: "B", radius: 0.65, arcsCount: 3, color: "#dc2626" },
              ],
            }) +
            "Découper les trois sommets du triangle et les coller côte à côte autour d'un même point. Quel angle obtient-on ?",
          `${red("Application :")} 1) Dans un triangle $EFG$, on donne $\\widehat{E} = 48^\\circ$ et $\\widehat{F} = 77^\\circ$. Calculer $\\widehat{G}$.\n` +
            "2) Existe-t-il un triangle $IJK$ tel que $\\widehat{I} = 95^\\circ$, $\\widehat{J} = 60^\\circ$ et $\\widehat{K} = 30^\\circ$ ? Justifier.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Somme des mesures des angles d'un triangle :")}`,
          `${green("Propriété :")} **Dans tout triangle, la somme des mesures des trois angles est égale à $180^\\circ$ :**\n` +
            "$$\\widehat{ABC} + \\widehat{BAC} + \\widehat{ACB} = 180^\\circ$$",
          `${green("Méthode (Calculer le troisième angle) :")} Dans un triangle $ABC$, si $\\widehat{A} = 52^\\circ$ et $\\widehat{B} = 68^\\circ$, alors :\n` +
            "$$\\widehat{C} = 180^\\circ - (\\widehat{A} + \\widehat{B}) = 180^\\circ - (52^\\circ + 68^\\circ) = 180^\\circ - 120^\\circ = 60^\\circ$$",
          `${green("Conséquence :")} Un triangle possède au plus un angle droit ou un angle obtus ; ses deux autres angles sont nécessairement aigus.`,
        ].join("<br><br>"),
        notes:
          "Piège fréquent : ne pas confondre angles **complémentaires** (somme $= 90^\\circ$) et **supplémentaires** (somme $= 180^\\circ$).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Dans un triangle $ABC$, $\\widehat{A} = 40^\\circ$ et $\\widehat{B} = 85^\\circ$. Calculer $\\widehat{C}$",
          tissageEnseignant:
            "- Proposer l'activité sur les angles des triangles rectangle, isocèle et équilatéral\n- Établir les propriétés directes et réciproques\n- Synthétiser dans un tableau comparatif",
          tracesEnseignant: `- Présenter la partie concernée du cours :\n${red("III. Angles des triangles particuliers :")}\n${green("- Triangle rectangle :")}\n${green("- Triangle isocèle :")}\n${green("- Triangle équilatéral :")}\n${green("- Tableau récapitulatif :")}`,
          evalEnseignant:
            "- Proposer l'application sur les triangles particuliers\n- Préparer la séance d'exercices",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $ABC$ un triangle rectangle en $A$ tel que $\\widehat{B} = 35^\\circ$. Calculer $\\widehat{C}$ puis $\\widehat{B} + \\widehat{C}$.\n` +
            "2) Soit $EFG$ un triangle isocèle en $E$ tel que $\\widehat{E} = 50^\\circ$. Sachant que ses angles à la base sont égaux, calculer $\\widehat{F}$ et $\\widehat{G}$.\n" +
            "3) Soit $IJK$ un triangle équilatéral. Calculer la mesure de chacun de ses trois angles.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Angles des triangles particuliers :")}`,
          `${green("1) Triangle rectangle :")} Dans un triangle rectangle, les **deux angles aigus sont complémentaires** (leur somme vaut $90^\\circ$).\n` +
            "• *Réciproquement*, si un triangle possède deux angles complémentaires, alors il est rectangle.",
          `${green("2) Triangle isocèle :")} Dans un triangle isocèle, les **deux angles à la base ont la même mesure**.\n` +
            "• *Réciproquement*, si un triangle possède deux angles de même mesure, alors il est isocèle.\n" +
            "• *Cas particulier :* Un **triangle rectangle isocèle** a un angle de $90^\\circ$ et deux angles de $45^\\circ$.",
          `${green("3) Triangle équilatéral :")} Dans un triangle équilatéral, les trois angles mesurent **$60^\\circ$**.\n` +
            "• *Réciproquement*, si un triangle a trois angles égaux (ou deux angles de $60^\\circ$), alors il est équilatéral.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) $ABC$ est un triangle isocèle en $A$ avec $\\widehat{B} = 65^\\circ$. Calculer $\\widehat{C}$ et $\\widehat{A}$.\n` +
              "2) $MNP$ est un triangle tel que $\\widehat{M} = 38^\\circ$ et $\\widehat{N} = 52^\\circ$. Quelle est la nature de $MNP$ ?\n" +
              "3) $RST$ est un triangle isocèle en $R$ avec $\\widehat{R} = 60^\\circ$. Quelle est sa nature exacte ?",
          ].join("<br><br>"),
          cours: [
            ggbBlock({
              type: "geometry",
              caption: "Triangle ABC rectangle en A (angle droit en A)",
              xRange: [-0.8, 4.8],
              yRange: [-0.8, 3.6],
              points: {
                A: { x: 0, y: 0, offset: [-12, -8] },
                B: { x: 4, y: 0, offset: [8, -8] },
                C: { x: 0, y: 3, offset: [-12, 8] },
              },
              polygons: [{ points: ["A", "B", "C"], fill: "#fef3c7", fillOpacity: 0.3, stroke: "#1e293b" }],
              rightAngles: [{ a: "B", vertex: "A", c: "C", color: "#dc2626" }],
              angles: [
                { a: "C", vertex: "B", c: "A", radius: 0.6, arcsCount: 1, color: "#2563eb" },
                { a: "A", vertex: "C", c: "B", radius: 0.6, arcsCount: 2, color: "#15803d" },
              ],
            }) +
              '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:11px;">' +
              '<tr style="background:#f1f5f9;"><th>Triangle particulier</th><th>Propriété des angles</th></tr>' +
              "<tr><td>Rectangle</td><td>Un angle de $90^\\circ$ ; les deux autres sont complémentaires</td></tr>" +
              "<tr><td>Isocèle</td><td>Les deux angles à la base sont égaux</td></tr>" +
              "<tr><td>Rectangle isocèle</td><td>$90^\\circ$ ; $45^\\circ$ ; $45^\\circ$</td></tr>" +
              "<tr><td>Équilatéral</td><td>Trois angles égaux à $60^\\circ$</td></tr>" +
              "</table>",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 7 : « Les angles »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Les angles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 7 : « Les angles »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Les angles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          "- Proposer une série progressive d'exercices :",
          `• ${red("Exercice 1 (Application directe) :")} Deux droites $(AB)$ et $(CD)$ sont sécantes en $O$ telles que $\\widehat{AOC} = 42^\\circ$. Calculer les mesures de $\\widehat{BOD}$, $\\widehat{BOC}$ et $\\widehat{AOD}$.`,
          `• ${red("Exercice 2 (Entraînement — Triangles particuliers) :")} 1) Calculer les angles d'un triangle $EFG$ isocèle en $E$ sachant que $\\widehat{E} = 110^\\circ$.\n` +
            "2) Un triangle $IJK$ vérifie $\\widehat{I} = 44^\\circ$ et $\\widehat{J} = 92^\\circ$. Calculer $\\widehat{K}$ et préciser la nature du triangle $IJK$.",
          `• ${red("Exercice 3 (Entraînement — Points alignés) :")} On place trois points $A$, $B$, $C$ et deux autres points $D$, $E$ tels que $\\widehat{ABD} = 65^\\circ$, $\\widehat{DBE} = 45^\\circ$ et $\\widehat{EBC} = 70^\\circ$ (angles adjacents). Les points $A$, $B$ et $C$ sont-ils alignés ? Justifier.`,
          `• ${red("Exercice 4 (Problème de synthèse) :")} Soit $ABC$ un triangle tel que $\\widehat{B} = 50^\\circ$ et $\\widehat{C} = 70^\\circ$. La bissectrice de l'angle $\\widehat{BAC}$ coupe $[BC]$ en $D$.\n` +
            "1) Calculer $\\widehat{BAC}$, puis $\\widehat{BAD}$ et $\\widehat{DAC}$.\n" +
            "2) Calculer $\\widehat{ADB}$ et $\\widehat{ADC}$. Vérifier que $\\widehat{ADB} + \\widehat{ADC} = 180^\\circ$.",
          "- Donner des recommandations aux apprenants",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];

export const FICHES_1AC: FicheSeedRecord[] = [
  ...FICHES_1AC_S1,
  ...FICHES_1AC_S2,
];
