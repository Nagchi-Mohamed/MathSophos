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
const TEXTBOOK = "Al Moufid / Univers Maths / Maxi Maths 1AC";
const TOOLS_ALG =
  "Livre scolaire – tableau – craie – calculatrice – ordinateur – projecteur.";
const TOOLS_GEO =
  "Livre scolaire – tableau – craie – instruments de géométrie (règle graduée, équerre, compas, rapporteur) – ordinateur – projecteur.";

export const FICHES_1AC_S2: FicheSeedRecord[] = [
  // =========================================================================
  // 1AC-S2-08 : Calcul littéral (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul littéral",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Traduire une situation géométrique ou arithmétique par une expression littérale et calculer sa valeur numérique pour une valeur donnée de la lettre.\n- Simplifier les conventions d'écriture et réduire une expression littérale en regroupant les termes de même nature.\n- Développer une expression du type $k(a + b)$ et $k(a - b)$ (distributivité simple) et supprimer les parenthèses précédées de $+$ ou $-$.\n- Factoriser une expression algébrique simple par mise en évidence d'un facteur commun.\n- Tester et vérifier une égalité littérale sur des valeurs numériques.",
    programContents:
      "- Notion d'expression littérale et conventions d'écriture ($a \\times b = ab$, $1 \\times x = x$, $a \\times a = a^2$).\n- Substitution et réduction d'une somme algébrique.\n- Développement par distributivité simple $k(a \\pm b)$ et suppression des parenthèses.\n- Factorisation par mise en évidence d'un facteur commun.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de la 1AC, donner du sens à la lettre (variable, inconnue, généralisation de formules de périmètre/aire) avant toute manipulation formelle. Introduire le développement simple $k(a \\pm b)$ à partir du découpage géométrique de rectangles. La double distributivité $(a+b)(c+d)$ et les identités remarquables formelles $(a \\pm b)^2$ relèvent de la 2AC et de la 3AC.",
    prerequisites:
      "- Distributivité numérique $k(a+b) = ka+kb$.\n- Opérations sur les nombres décimaux relatifs.\n- Puissances simples ($a^2$, $a^3$).",
    extensions:
      "- Équations et problèmes (1AC).\n- Double distributivité, développement, factorisation et identités remarquables (2AC et 3AC).",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Exprimer en fonction du côté $c$ le périmètre et l'aire d'un carré",
          tissageEnseignant:
            "- Proposer une activité géométrique introduisant la lettre $x$ pour exprimer un périmètre ou une aire variable\n- Dégager les conventions de suppression du signe $\\times$ et la notion de réduction",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Expression littérale et réduction :")}\n${green("- Définition et conventions d'écriture :")}\n${green("- Calcul de valeur numérique :")}\n${green("- Réduction d'une expression littérale :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'écriture simplifiée, la substitution et la réduction",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un rectangle a une longueur $L = x + 3$ (en $\\text{cm}$) et une largeur $\\ell = 4\\text{ cm}$.` +
            ggbBlock({
              type: "geometry",
              caption: "Rectangle de longueur x + 3 et largeur 4",
              xRange: [-1.2, 8.2],
              yRange: [-0.8, 4.8],
              points: {
                A: { x: 0, y: 0, hidden: true, label: "" },
                B: { x: 4.5, y: 0, hidden: true, label: "" },
                C: { x: 7.2, y: 0, hidden: true, label: "" },
                D: { x: 7.2, y: 3.6, hidden: true, label: "" },
                E: { x: 4.5, y: 3.6, hidden: true, label: "" },
                F: { x: 0, y: 3.6, hidden: true, label: "" },
              },
              polygons: [
                { points: ["A", "B", "E", "F"], fill: "#dbeafe", fillOpacity: 0.45, stroke: "#1e293b" },
                { points: ["B", "C", "D", "E"], fill: "#fef3c7", fillOpacity: 0.45, stroke: "#1e293b" },
              ],
              segments: [
                { from: [0, 4.05], to: [4.5, 4.05], arrowBoth: true, label: "x" },
                { from: [4.5, 4.05], to: [7.2, 4.05], arrowBoth: true, label: "3" },
                { from: [-0.55, 0], to: [-0.55, 3.6], arrowBoth: true, label: "4" },
              ],
            }) +
            "1) Écrire le périmètre $\\mathcal{P}$ puis l'aire $\\mathcal{A}$ de ce rectangle en fonction de $x$.\n" +
            "2) Calculer $\\mathcal{P}$ et $\\mathcal{A}$ lorsque $x = 5$, puis lorsque $x = 2{,}5$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Expression littérale et réduction :")}`,
          `${green("Définition :")} Une **expression littérale** est une expression mathématique contenant un ou plusieurs nombres désignés par des lettres (appelées *variables* ou *inconnues*).`,
          `${green("Conventions d'écriture :")} On peut supprimer le signe $\\times$ devant une lettre ou une parenthèse :\n` +
            "• $3 \\times x = 3x$ ; $a \\times b = ab$ ; $5 \\times (x + 2) = 5(x + 2)$.\n" +
            "• $1 \\times x = x$ ; $(-1) \\times x = -x$ ; $0 \\times x = 0$.\n" +
            "• $a \\times a = a^2$ (se lit « $a$ au carré ») ; $a \\times a \\times a = a^3$ (se lit « $a$ au cube »).",
        ].join("<br><br>"),
        notes: ""
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 1)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 1 — suite)",
        }),
        tissageEvaluation: [
            `${red("Application :")} 1) Écrire plus simplement : $7 \\times a$ ; $x \\times x + 4 \\times y$ ; $1 \\times t - 0 \\times z$.\n` +
              "2) Calculer $E = 3x^2 - 2x + 5$ pour $x = 2$, puis pour $x = -1$.\n" +
              "3) Réduire : $A = 5x + 7 - 2x + 3$ ; $B = 4x^2 - 3x + 2x^2 + 8x - 5$.",
          ].join("<br><br>"),
        cours: [
            `${green("Réduire une expression littérale :")} Réduire une somme algébrique consiste à **regrouper et additionner les termes de même nature** (les constantes entre elles, les termes en $x$ entre eux, les termes en $x^2$ entre eux).\n` +
              `${green("Exemples résolus :")}\n` +
              "* $A = 7x - 4 + 3x + 9 = (7x + 3x) + (-4 + 9) = 10x + 5$.\n" +
              "* $B = 5a^2 - 3a + 2 - 2a^2 + 7a - 6 = (5 - 2)a^2 + (-3 + 7)a + (2 - 6) = 3a^2 + 4a - 4$.",
            `${green("Mise en garde :")} On ne peut pas additionner $3x^2$ et $4x$ ni $2x$ et $5$ : $2x + 5 \\neq 7x$ !`,
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Réduire : $6a - 2b + 4a + 5b$",
          tissageEnseignant:
            "- Réactiver $k(a+b) = ka+kb$ et l'étendre aux nombres relatifs\n- Traiter la suppression de parenthèses précédées de $+$ ou $-$\n- Développer et réduire des expressions composées de plusieurs termes",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Développement :")}\n${green("- Distributivité simple $k(a \\pm b)$ :")}\n${green("- Suppression des parenthèses précédées de $+$ ou $-$ :")}`,
          evalEnseignant:
            "- Proposer l'application sur le développement simple et la réduction avec signes relatifs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Sur le rectangle de la séance 1, montrer que $\\mathcal{A} = 4(x + 3) = 4x + 12$.\n` +
            "2) Un second rectangle a pour largeur $5\\text{ cm}$ et pour longueur $2x - 1\\text{ cm}$. Exprimer son aire de deux façons (produit puis somme/différence).\n" +
            "3) Vérifier l'égalité $3(x + 2) = 3x + 6$ pour $x = 4$ et $x = -2$, puis comparer $-(x - 5)$ et $-x + 5$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Développement d'un produit :")}`,
          `${green("Rappel — Distributivité simple :")} Pour tous nombres relatifs $k, a, b$ :\n` +
            "$$k(a + b) = ka + kb \\qquad \\text{et} \\qquad k(a - b) = ka - kb$$\n" +
            `${green("Règle des parenthèses :")} $+(a + b) = a + b$ mais $-(a + b) = -a - b$ et $-(a - b) = -a + b$.`,
          `${green("Méthode :")} Pour développer et réduire une somme d'expressions, on applique la distributivité simple (en faisant attention au signe du facteur $k$), on supprime les parenthèses, puis on regroupe les termes de même nature.`,
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} Développer et réduire :\n` +
              "$C = 3(2x - 5)$ ; $D = -4x(x - 3)$ ; $E = 5x - (2x - 7) + 3(x + 1)$ ;\n" +
              "$F = 2(3x + 4) - 5(x - 1)$ ; $G = -2(x - 3) + 4(2x - 1)$.",
          ].join("<br><br>"),
          cours: [
            `${green("Exemples résolus :")}\n` +
              "* $C = -3(2x - 5) = (-3)\\times 2x + (-3)\\times(-5) = -6x + 15$.\n" +
              "* $D = 5 + 2(x - 3) - (4x - 1) = 5 + 2x - 6 - 4x + 1 = -2x$.\n" +
              "* $F = 2(3x + 4) - 5(x - 1) = 6x + 8 - 5x + 5 = x + 13$.",
          ].join("<br><br>"),
          notes: "",
        },
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Développer et réduire : $3(2x - 1) - 2(x + 4)$",
          tissageEnseignant:
            "- Montrer que la factorisation est l'opération inverse du développement\n- Entraîner les élèves à repérer un facteur commun numérique, littéral ou composé (binôme)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Factorisation par facteur commun :")}\n${green("- Définition et méthode :")}\n${green("- Exemples progressifs :")}`,
          evalEnseignant:
            "- Proposer des factorisations avec facteur constant, variable $x$ ou parenthèse commune",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Retrouver le facteur commun dans chacune des expressions suivantes :\n` +
            "$6x + 12$ ; $5a - 15b$ ; $x^2 + 3x$ ; $4x(x+1) + 7(x+1)$.\n" +
            "2) Écrire chacune sous la forme d'un produit.",
          `${red("Application :")} Factoriser les expressions suivantes :\n` +
            "$H = 9x - 27$ ; $I = 14a + 21b$ ; $J = 5x^2 - 3x$ ; $K = 4x^2 + 8x$ ; $L = (x+2)(3x-1) + (x+2)(x+4)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Factorisation d'une somme algébrique :")}`,
          `${green("Définition :")} **Factoriser** une somme ou une différence signifie la transformer en un **produit** à l'aide de la propriété lue en sens inverse :\n` +
            "$$k \\times a + k \\times b = k(a + b) \\qquad ; \\qquad k \\times a - k \\times b = k(a - b)$$",
          `${green("Exemples résolus :")}\n` +
            "* **Facteur commun numérique :** $12x - 18 = 6 \\times 2x - 6 \\times 3 = 6(2x - 3)$.\n" +
            "* **Facteur commun littéral :** $5x^2 + x = x \\times 5x + x \\times 1 = x(5x + 1)$.\n" +
            "* **Facteur commun entre parenthèses :** $(x - 3)(2x + 1) - 4(x - 3) = (x - 3)[(2x + 1) - 4] = (x - 3)(2x - 3)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 8 : « Calcul littéral »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Calcul littéral »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 8 : « Calcul littéral »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 8 : « Calcul littéral »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Calcul littéral »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Réduire : $A = 8x - 3 + 2x - 9$ ; $B = 3y^2 - 5y + 4 - y^2 + 7y - 10$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Développer et réduire :\n" +
            "  $C = 4(2x - 3) - 3(x - 5)$ ; $D = 2x(3x - 1) + 5(x - 2)$ ; $E = 7 - 2(x - 4) + 3(x - 1)$.\n" +
            "• **Exercice 3 :** Factoriser au maximum :\n" +
            "  $F = 15a - 25$ ; $G = 6x^2 - 9x$ ; $H = (2x + 3)(x - 4) + (2x + 3)(5 - x)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** On considère le programme de calcul : Choisir un nombre $x$ ; lui ajouter $3$ ; multiplier le résultat par $4$ ; puis soustraire $12$.\n" +
            "  $1)$ Appliquer ce programme à $x = 5$ et à $x = -2$.\n" +
            "  $2)$ Exprimer le résultat en fonction de $x$, puis développer et réduire. Que remarque-t-on ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S2-09 : Équations et Problèmes (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations et Problèmes",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître une équation du premier degré à une inconnue et vérifier si un nombre donné en est solution.\n- Résoudre les équations du type $x + a = b$, $ax = b$ et $ax + b = cx + d$ (y compris avec parenthèses ou fractions numériques).\n- Mettre un problème concret en équation, résoudre l'équation et interpréter la solution trouvée.",
    programContents:
      "- Notion d'égalité et d'équation du 1er degré à une inconnue.\n- Résolution par opérations sur les membres ($+$, $-$, $\\times$, $\\div$).\n- Méthode de résolution d'un problème par mise en équation.",
    pedagogicalGuidelines:
      "Utiliser l'analogie de la balance à plateaux en équilibre pour donner du sens aux transformations d'égalités avant de passer aux règles mécaniques de transposition. Exiger la rédaction systématique en 4 étapes pour les problèmes (choix de l'inconnue, mise en équation, résolution, vérification et conclusion). Les équations produit nul, les inéquations et les systèmes relèvent de la 3AC.",
    prerequisites:
      "- Calcul littéral (développement et réduction).\n- Opérations sur les nombres décimaux relatifs et les fractions.",
    extensions:
      "- Équations dans $\\mathbb{Q}$ (2AC).\n- Équations produit nul, inéquations et systèmes d'équations (3AC).",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Trouver le nombre manquant : $7 + \\dots = 12$ ; $4 \\times \\dots = -20$",
          tissageEnseignant:
            "- Proposer l'activité de la balance à l'équilibre et du test d'égalité\n- Énoncer les règles d'ajout/soustraction et multiplication/division sur les deux membres\n- Résoudre pas à pas $x + a = b$ et $ax = b$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Notion d'équation et règles de transformation :")}\n${green("- Définition :")}\n${green("- Propriétés (balance) :")}\n${green("- Résolution de $x+a=b$ et $ax=b$ :")}`,
          evalEnseignant:
            "- Proposer des tests de solutions et des résolutions d'équations élémentaires",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur une balance en équilibre : le plateau de gauche porte une boîte de masse inconnue $x$ et $3\\text{ kg}$ ; le plateau de droite porte $11\\text{ kg}$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Balance en équilibre : x + 3 = 11 ⇒ x = 8",
              xRange: [-0.8, 7.6],
              yRange: [-0.4, 3.2],
              points: {
                A: { x: 3.4, y: 0.2, hidden: true },
                B: { x: 2.8, y: 0.2, hidden: true },
                C: { x: 4.0, y: 0.2, hidden: true },
                P: { x: 3.4, y: 1.4, hidden: true },
                L1: { x: 0.4, y: 1.4, hidden: true },
                L2: { x: 2.4, y: 1.4, hidden: true },
                L3: { x: 2.4, y: 2.5, hidden: true },
                L4: { x: 0.4, y: 2.5, hidden: true },
                R1: { x: 4.4, y: 1.4, hidden: true },
                R2: { x: 6.4, y: 1.4, hidden: true },
                R3: { x: 6.4, y: 2.5, hidden: true },
                R4: { x: 4.4, y: 2.5, hidden: true },
              },
              polygons: [
                { points: ["B", "C", "P"], fill: "#cbd5e1", fillOpacity: 0.7, stroke: "#334155" },
                { points: ["L1", "L2", "L3", "L4"], fill: "#bfdbfe", fillOpacity: 0.55, stroke: "#1d4ed8" },
                { points: ["R1", "R2", "R3", "R4"], fill: "#bbf7d0", fillOpacity: 0.55, stroke: "#15803d" },
              ],
              segments: [{ from: [0.2, 1.4], to: [6.6, 1.4], color: "#0f172a" }],
              labels: [
                { x: 1.4, y: 1.95, text: "x + 3 kg", color: "#1d4ed8" },
                { x: 5.4, y: 1.95, text: "11 kg", color: "#15803d" },
                { x: 3.4, y: 2.0, text: "=", color: "#dc2626" },
              ],
            }) +
            "1) Traduire cet équilibre par une égalité.\n" +
            "2) Quelle masse faut-il retirer des deux plateaux pour isoler la boîte ? Combien pèse-t-elle ?\n" +
            "3) Si $3$ boîtes identiques pèsent $15\\text{ kg}$, quelle opération permet de trouver la masse d'une boîte ?",
          `${red("Application :")} 1) Le nombre $-2$ est-il solution de $3x + 5 = -1$ ? Et de $2x - 1 = 3$ ?\n` +
            "2) Résoudre : $x + 7 = 3$ ; $x - 4{,}5 = -1{,}5$ ; $5x = -35$ ; $-3x = 18$ ; $\\frac{x}{4} = -2{,}5$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Notion d'équation et règles de base :")}`,
          `${green("Définition :")} Une **équation** du 1er degré à une inconnue $x$ est une égalité entre deux expressions littérales contenant l'inconnue $x$. **Résoudre** une équation, c'est trouver toutes les valeurs de $x$ pour lesquelles l'égalité est vraie (appelées **solutions**).`,
          `${green("Propriétés (Principes d'équivalence) :")} Une égalité reste vraie si l'on :\n` +
            "• **ajoute ou retranche** un même nombre aux deux membres ;\n" +
            "• **multiplie ou divise** les deux membres par un même nombre **non nul**.",
          `${green("Exemples résolus :")}\n` +
            "• $x + 8 = 3 \\text{ donc } x = 3 - 8 = -5$. Donc $S = \\{-5\\}$.\n" +
            "• $-4x = 24 \\text{ donc } x = \\frac{24}{-4} = -6$. Donc $S = \\{-6\\}$.",
          `${green("Justification de la règle d'addition :")} Si $a = b$, alors $a - b = 0$, donc $(a + c) - (b + c) = a - b = 0$, soit $a + c = b + c$.`,
          `${green("Remarque :")} Diviser ou multiplier par $0$ est **interdit** : on ne divise jamais par une expression qui peut s'annuler.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Résoudre mentalement : $x - 5 = 9$ et $-2x = 14$",
          tissageEnseignant:
            "- Montrer la méthode générale pour $ax + b = cx + d$ (regrouper les $x$ à gauche et les constantes à droite)\n- Traiter les équations comportant des parenthèses ou des quotients simples",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Résolution d'équations de la forme $ax + b = cx + d$ :")}\n${green("- Méthode en 4 étapes :")}\n${green("- Équations avec parenthèses :")}`,
          evalEnseignant:
            "- Proposer des équations à parenthèses et à dénominateur numérique commun",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On veut résoudre $5x - 3 = 2x + 9$.\n` +
            "1) En retranchant $2x$ aux deux membres, puis en ajoutant $3$ aux deux membres, obtenir une équation du type $ax = b$.\n" +
            "2) En déduire la valeur de $x$ et vérifier en remplaçant dans l'équation de départ.",
          `${red("Application :")} Résoudre et vérifier :\n` +
            "$4x - 7 = x + 8$ ; $7x + 3 = 2x - 12$ ; $3(2x - 1) = 4x + 5$ ; $\\frac{x}{2} + 3 = \\frac{11}{2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équations de la forme $ax + b = cx + d$ :")}`,
          `${green("Méthode générale :")}\n` +
            "1) **Développer et réduire** chaque membre s'il y a des parenthèses.\n" +
            "2) **Transposer** les termes contenant $x$ dans un membre et les nombres connus dans l'autre (en changeant le signe).\n" +
            "3) **Réduire** pour obtenir la forme $Ax = B$.\n" +
            "4) **Diviser** par $A$ (si $A \\neq 0$) : $x = \\frac{B}{A}$, puis **vérifier** et conclure.",
          `${green("Exemple résolu :")} Résoudre $2(3x - 4) = 4x + 6$ :\n` +
            "• $6x - 8 = 4x + 6 \\text{ donc } 6x - 4x = 6 + 8 \\text{ donc } 2x = 14 \\text{ donc } x = \\frac{14}{2} = 7$.\n" +
            "• *Vérification :* $2(3\\times 7 - 4) = 34$ et $4\\times 7 + 6 = 34$. La solution est $7$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Traduire : « Le triple d'un nombre diminué de $5$ vaut $19$ »",
          tissageEnseignant:
            "- Faire modéliser des problèmes de géométrie, d'âges et de budgets\n- Structurer la rédaction en 4 étapes obligatoires",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Mise en équation d'un problème :")}\n${green("- Les 4 étapes de résolution :")}\n${green("- Exemple type rédigé :")}`,
          evalEnseignant:
            "- Faire résoudre un problème sur les âges et un problème géométrique sur le périmètre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Yassine a $12\\text{ ans}$ et son père a $38\\text{ ans}$. Dans combien d'années $x$ l'âge du père sera-t-il le double de celui de Yassine ?`,
          `${red("Application :")} Un terrain rectangulaire a une largeur $x$ et une longueur qui dépasse sa largeur de $14\\text{ m}$. Sachant que son périmètre est $108\\text{ m}$, déterminer ses dimensions.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Mise en équation d'un problème :")}`,
          `${green("Méthode en 4 étapes :")}\n` +
            "1) **Choix de l'inconnue** (avec son unité).\n" +
            "2) **Mise en équation** en traduisant l'énoncé.\n" +
            "3) **Résolution** de l'équation obtenue.\n" +
            "4) **Vérification et conclusion** par une phrase claire.",
          `${green("Exemple résolu (Activité) :")} Soit $x$ le nombre d'années cherché. Dans $x$ années, Yassine aura $12 + x$ et son père $38 + x$. On doit avoir :\n` +
            "$38 + x = 2(12 + x) \\text{ donc } 38 + x = 24 + 2x \\text{ donc } 38 - 24 = 2x - x \\text{ donc } x = 14$.\n" +
            "*Vérification :* Dans $14$ ans, Yassine aura $26\\text{ ans}$ et son père $52\\text{ ans} = 2 \\times 26$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application 2 :")} Un père partage $310\\text{ DH}$ entre ses trois enfants de sorte que le 2e ait $20\\text{ DH}$ de plus que le 1er et le 3e ait le double du 1er. Trouver la part de chacun.`,
            `${red("Application 3 :")} Résoudre $\\frac{x + 1}{2} + \\frac{x - 3}{4} = 3$ et vérifier la solution.`,
          ].join("<br><br>"),
          cours: [
            `${green("Cas particuliers d'équations :")}\n` +
              "• **Équation sans solution :** $2x + 5 = 2x - 1 \\text{ donc } 0 \\cdot x = -6$, impossible ($S = \\emptyset$).\n" +
              "• **Équation vérifiée pour tout nombre :** $3(x + 2) = 3x + 6 \\text{ donc } 0 \\cdot x = 0$, tout nombre relatif est solution.",
            `${green("Remarques sur les problèmes :")}\n` +
              "• Toujours vérifier que la solution trouvée est **compatible** avec le contexte (longueur positive, âge positif, nombre entier d'objets).",
          ].join("<br><br>"),
          notes: "",
        },
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 9 : « Équations et Problèmes »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Équations et Problèmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 9 : « Équations et Problèmes »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Équations et Problèmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre : $x - 9 = -3$ ; $7x = -42$ ; $3x + 5 = 20$ ; $5 - 2x = 17$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre : $6x - 5 = 2x + 15$ ; $4(x - 2) = 2(x + 3)$ ; $5 - (3x - 1) = x + 10$.",
          `${red("3. Problèmes de synthèse :")}\n` +
            "• **Exercice 3 :** La somme de trois entiers consécutifs est égale à $138$. Quels sont ces trois entiers ?\n" +
            "• **Exercice 4 :** Un triangle isocèle $ABC$ en $A$ a pour base $BC = x$ et $AB = 2x + 1$. Déterminer $x$ pour que son périmètre soit $37\\text{ cm}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S2-10 : La proportionnalité (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La proportionnalité",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître un tableau de proportionnalité et calculer son coefficient de proportionnalité.\n- Calculer une quatrième proportionnelle par le coefficient ou le produit en croix.\n- Reconnaître graphiquement une situation de proportionnalité (points alignés avec l'origine du repère).\n- Calculer et appliquer un pourcentage (remise, augmentation, taux), une échelle de carte ou de plan, et une vitesse moyenne ($v = \\frac{d}{t}$).",
    programContents:
      "- Tableau de proportionnalité, coefficient de proportionnalité et quatrième proportionnelle.\n- Caractérisation graphique d'une situation de proportionnalité.\n- Applications : pourcentages, échelles et mouvement uniforme (vitesse moyenne).",
    pedagogicalGuidelines:
      "Ancrer le chapitre dans la vie quotidienne au Maroc : trajets autoroutiers (vitesse moyenne, distance Casablanca–Rabat), cartes routières (échelle), soldes et factures (pourcentages). La notion formelle de fonction linéaire $f(x)=ax$ relève de la 3AC.",
    prerequisites:
      "- Nombres décimaux et fractions.\n- Repérage sur un plan quadrillé.",
    extensions:
      "- Statistique et diagrammes circulaires (2AC).\n- Fonctions linéaires et affines (3AC).",
    didacticTools: TOOLS_ALG,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Compléter : $3\\text{ stylos}$ coûtent $12\\text{ DH}$, combien coûtent $5\\text{ stylos}$ ?",
          tissageEnseignant:
            "- Faire tester la proportionnalité de tableaux en comparant les quotients $\\frac{y}{x}$\n- Présenter le calcul de la 4e proportionnelle et la caractérisation graphique",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Tableau et graphique de proportionnalité :")}\n${green("- Définition et coefficient :")}\n${green("- Quatrième proportionnelle :")}\n${green("- Représentation graphique :")}`,
          evalEnseignant:
            "- Proposer l'application sur la reconnaissance de tableaux et la lecture graphique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un robinet remplit un bassin de façon régulière :\n` +
            `<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10.5px;text-align:center;"><tr style="background:#dbeafe;"><th>Durée $t$ (min)</th><td>$2$</td><td>$5$</td><td>$8$</td><td>$12$</td></tr><tr><th>Volume $V$ (L)</th><td>$30$</td><td>$75$</td><td>$120$</td><td>$\\dots$</td></tr></table>` +
            "1) Calculer $\\frac{V}{t}$ dans chaque colonne. Ce tableau est-il un tableau de proportionnalité ? Quel est son coefficient ?\n" +
            "2) Compléter la dernière colonne et représenter ces points dans un repère.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Tableau et graphique de proportionnalité :")}`,
          `${green("Définition :")} Deux grandeurs sont **proportionnelles** si l'on obtient les valeurs de l'une en multipliant celles de l'autre par un même nombre non nul $k$, appelé **coefficient de proportionnalité** ($\\frac{b_1}{a_1} = \\frac{b_2}{a_2} = \\dots = k$).`,
          `${green("Quatrième proportionnelle (Produit en croix) :")} Dans un tableau proportionnel ` +
            `<table class="fiche-table" style="width:120px;margin:4px auto;text-align:center;"><tbody><tr><td>$a$</td><td>$c$</td></tr><tr><td>$b$</td><td>$x$</td></tr></tbody></table>` +
            "on a $a \\times x = b \\times c$, d'où $x = \\frac{b \\times c}{a}$.",
        ].join("<br><br>"),
        notes: "",
        continuation: {
          tissageEvaluation: [
            `${red("Application :")} 1) Le tableau $(x : 3 ; 5 ; 9)$ et $(y : 12 ; 20 ; 35)$ est-il proportionnel ?\n` +
              "2) Calculer $x$ pour que le tableau de valeurs $(6; 10)$ et $(15; x)$ soit un tableau de proportionnalité (soit $\\frac{6}{10} = \\frac{15}{x}$).",
          ].join("<br><br>"),
          cours: [
            `${green("Propriété graphique :")} Dans un repère du plan, une situation de proportionnalité est représentée par des **points alignés avec l'origine $O(0;0)$** du repère.` +
              ggbBlock({
                type: "plot",
                caption: "Droite passant par l'origine : V = k t (ici k = 15 L/min)",
                xMin: -0.5,
                xMax: 9,
                yMin: -5,
                yMax: 160,
                grid: true,
                functions: [{ expr: "15*x", label: "V = k·t", color: "#2563eb", domain: [0, 8.5] }],
                animation: {
                  slider: "k",
                  min: 5,
                  max: 20,
                  step: 2.5,
                  speed: 0.8,
                  defaultValue: 15,
                  autoPlay: true,
                  description: "Faites varier le débit k : la droite reste toujours alignée avec l'origine O(0;0)",
                },
              }),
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
          warmup: "- Calculer $20\\%$ de $150\\text{ DH}$ et $50\\%$ de $84$",
          tissageEnseignant:
            "- Traiter le calcul d'un pourcentage direct et de la recherche d'un pourcentage\n- Introduire les réductions et augmentations en pourcentage\n- Aborder la notion d'échelle d'une carte ou d'un plan",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Pourcentages et échelles :")}\n${green("- Calcul et application d'un pourcentage :")}\n${green("- Échelle d'un plan / d'une carte :")}`,
          evalEnseignant:
            "- Proposer des problèmes de soldes commerciaux et d'échelle cartographique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un pull affiché à $250\\text{ DH}$ bénéficie d'une remise de $20\\%$. Calculer le montant de la remise puis le nouveau prix.\n` +
            "2) Sur une carte routière du Maroc à l'échelle $\\frac{1}{500\\,000}$, la distance sur carte entre deux villes est $14\\text{ cm}$. Quelle est la distance réelle en $\\text{km}$ ?",
          `${red("Application :")} 1) Dans un collège de $600$ élèves, $270$ sont des filles. Quel est le pourcentage de filles ?\n` +
            "2) Deux villes sont distantes en réalité de $90\\text{ km}$ et séparées de $4{,}5\\text{ cm}$ sur une carte. Calculer l'échelle de cette carte.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Pourcentages et échelles :")}`,
          `${green("Pourcentages :")}\n` +
            "• Calculer $p\\%$ d'une quantité $Q$, c'est calculer $Q \\times \\frac{p}{100}$.\n" +
            "• Exprimer une part $A$ sur un total $T$ en pourcentage : $p = \\frac{A}{T} \\times 100\\%$.\n" +
            "• **Augmentation / Réduction de $p\\%$ :** on calcule d'abord le montant $Q \\times \\frac{p}{100}$, puis on l'ajoute ou on le soustrait à $Q$.",
          `${green("Définition (Échelle) :")} L'**échelle** $e$ d'un plan est le quotient de la longueur sur le plan par la longueur réelle correspondante, exprimées **dans la même unité** :\n` +
            "$$e = \\frac{\\text{dimension sur le plan}}{\\text{dimension réelle}}$$\n" +
            `${green("Exemple :")} À l'échelle $\\frac{1}{500\\,000}$, $14\\text{ cm}$ représentent $14 \\times 500\\,000 = 7\\,000\\,000\\text{ cm} = 70\\text{ km}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Convertir $1\\text{ h } 30\\text{ min}$ en heures décimales et $90\\text{ km/h}$ en $\\text{m/s}$",
          tissageEnseignant:
            "- Travailler le lien proportionnel entre distance $d$ et durée $t$ dans un mouvement uniforme\n- Manipuler les trois relations $v = \\frac{d}{t}$, $d = v \\times t$, $t = \\frac{d}{v}$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Mouvement uniforme et vitesse moyenne :")}\n${green("- Formules et unités :")}\n${green("- Conversion heures/minutes et $\\text{km/h} \\leftrightarrow \\text{m/s}$ :")}`,
          evalEnseignant:
            "- Proposer des calculs de vitesse moyenne, distance et durée",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un autocar parcourt $240\\text{ km}$ en $3\\text{ h}$ à vitesse constante sur autoroute.\n` +
            "1) Quelle distance parcourt-il en $1\\text{ h}$ ? En $4\\text{ h } 30\\text{ min}$ ?\n" +
            "2) Quelle durée faut-il pour parcourir $360\\text{ km}$ ?",
          `${red("Application :")} 1) Un cycliste parcourt $45\\text{ km}$ en $1\\text{ h } 30\\text{ min}$. Calculer sa vitesse moyenne en $\\text{km/h}$.\n` +
            "2) Une voiture roule à $108\\text{ km/h}$. Exprimer cette vitesse en $\\text{m/s}$, puis calculer la distance parcourue en $2\\text{ h } 15\\text{ min}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Mouvement uniforme et vitesse moyenne :")}`,
          `${green("Définition :")} Un mobile a un **mouvement uniforme** lorsque la distance $d$ parcourue est proportionnelle à la durée $t$ du parcours. Le coefficient de proportionnalité est la **vitesse moyenne** $v$ :\n` +
            "$$v = \\frac{d}{t} \\qquad ; \\qquad d = v \\times t \\qquad ; \\qquad t = \\frac{d}{v}$$",
          `${green("Conversions utiles :")}\n` +
            "• $1\\text{ h} = 60\\text{ min} = 3600\\text{ s}$ (ex : $2\\text{ h } 15\\text{ min} = 2 + \\frac{15}{60} = 2{,}25\\text{ h}$).\n" +
            "• Pour passer de $\\text{km/h}$ à $\\text{m/s}$, on divise par $3{,}6$ : $108\\text{ km/h} = \\frac{108}{3{,}6} = 30\\text{ m/s}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 10 : « La proportionnalité »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « La proportionnalité »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 10 : « La proportionnalité »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « La proportionnalité »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Compléter un tableau de proportionnalité sachant que $4\\text{ kg}$ d'amandes coûtent $340\\text{ DH}$ : trouver le prix de $7\\text{ kg}$ et la masse pour $595\\text{ DH}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Un article coûte $480\\text{ DH}$. Son prix augmente de $15\\%$, puis baisse de $10\\%$. Quel est le prix final ?\n" +
            "• **Exercice 3 :** Sur un plan d'architecte à l'échelle $\\frac{1}{200}$, un salon mesure $3{,}5\\text{ cm}$ sur $2{,}5\\text{ cm}$. Calculer ses dimensions et son aire réelles en $\\text{m}^2$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Un automobiliste part de Marrakech à $8\\text{ h } 30$ et roule à $100\\text{ km/h}$ vers Casablanca ($240\\text{ km}$), avec une pause de $18\\text{ min}$. À quelle heure arrive-t-il ? Calculer sa vitesse moyenne sur tout le trajet (pause comprise).",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S2-11 : Les triangles (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Les triangles",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et appliquer l'inégalité triangulaire pour décider si trois longueurs permettent de construire un triangle (et reconnaître le cas d'égalité de points alignés).\n- Construire un triangle à la règle, au compas et au rapporteur.\n- Construire la médiatrice d'un segment au compas et utiliser sa propriété caractéristique d'équidistance.\n- Tracer le cercle circonscrit à un triangle, les trois hauteurs (orthocentre) et les bissectrices.",
    programContents:
      "- Inégalité triangulaire et constructibilité d'un triangle.\n- Médiatrice d'un segment : définition, construction et propriété d'équidistance.\n- Médiatrices d'un triangle et cercle circonscrit.\n- Hauteurs d'un triangle et bissectrices des angles.",
    pedagogicalGuidelines:
      "Privilégier systématiquement les constructions instrumentées à la règle et au compas. Démontrer que les trois médiatrices sont concourantes en utilisant la propriété d'équidistance. Respecter la progression du cycle collégial : les médianes et le centre de gravité relèvent de la 2AC, et Thalès/Pythagore sont hors programme en 1AC.",
    prerequisites:
      "- Mesure d'angles et somme des angles d'un triangle ($180^\\circ$).\n- Cercle, milieu d'un segment, droites perpendiculaires.",
    extensions:
      "- Droites remarquables approfondies (médianes, cercle inscrit) en 2AC.\n- Triangles isométriques et semblables (3AC).",
    didacticTools: TOOLS_GEO,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Construire un triangle $ABC$ tel que $AB=5\\text{ cm}$, $AC=4\\text{ cm}$, $BC=3\\text{ cm}$",
          tissageEnseignant:
            "- Faire tenter la construction de triangles impossibles ($AB=8$, $AC=3$, $BC=4$)\n- Énoncer l'inégalité triangulaire et le cas d'alignement",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Inégalité triangulaire et construction :")}\n${green("- Propriété (Inégalité triangulaire) :")}\n${green("- Cas d'égalité (points alignés) :")}`,
          evalEnseignant:
            "- Proposer l'application sur le test de constructibilité de triangles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À l'aide du compas et de la règle, essayer de construire :\n` +
            "1) $ABC$ tel que $AB = 6\\text{ cm}$, $AC = 4\\text{ cm}$, $BC = 3{,}5\\text{ cm}$.\n" +
            "2) $EFG$ tel que $EF = 7\\text{ cm}$, $EG = 3\\text{ cm}$, $FG = 2{,}5\\text{ cm}$.\n" +
            "3) $IJK$ tel que $IJ = 6\\text{ cm}$, $IK = 2\\text{ cm}$, $JK = 4\\text{ cm}$.\n" +
            "Comparer dans chaque cas la plus grande longueur à la somme des deux autres.",
          `${red("Application :")} Peut-on construire les triangles suivants ? Justifier :\n` +
            "• $MNP$ : $MN = 9\\text{ cm}$, $MP = 5\\text{ cm}$, $NP = 6\\text{ cm}$.\n" +
            "• $RST$ : $RS = 11\\text{ cm}$, $RT = 4{,}5\\text{ cm}$, $ST = 6\\text{ cm}$.\n" +
            "• $XYZ$ : $XY = 8\\text{ cm}$, $XZ = 3{,}2\\text{ cm}$, $YZ = 4{,}8\\text{ cm}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Inégalité triangulaire :")}`,
          `${green("Propriété :")} Dans tout triangle, la longueur de chaque côté est **strictement inférieure** à la somme des longueurs des deux autres côtés :\n` +
            "$$AB < AC + BC \\quad ; \\quad AC < AB + BC \\quad ; \\quad BC < AB + AC$$\n" +
            `${green("Méthode pratique :")} Pour vérifier si trois longueurs permettent de construire un triangle, il suffit de vérifier que **la plus grande longueur est strictement inférieure à la somme des deux autres**.`,
          `${green("Cas d'égalité (Alignement) :")} Pour trois points $A, B, C$ :\n` +
            "• Si $AB = AC + CB$, alors le point $C$ appartient au segment $[AB]$ (les trois points sont alignés).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Tracer le milieu d'un segment et la perpendiculaire passant par ce milieu",
          tissageEnseignant:
            "- Faire découvrir la propriété d'équidistance de la médiatrice au compas\n- Construire les 3 médiatrices d'un triangle et démontrer qu'elles passent par un même point $O$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Médiatrice d'un segment et cercle circonscrit :")}\n${green("- Définition et propriété caractéristique :")}\n${green("- Cercle circonscrit à un triangle :")}`,
          evalEnseignant:
            "- Proposer des constructions de médiatrices et cercles circonscrits (triangle aigu puis obtus)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un segment $[AB]$ de $5\\text{ cm}$ et sa médiatrice $(D)$.\n` +
            "1) Placer trois points $M, N, P$ sur $(D)$ et mesurer $MA, MB, NA, NB$. Que remarque-t-on ?\n" +
            "2) Dans un triangle $ABC$, les médiatrices de $[AB]$ et $[BC]$ se coupent en $O$. Montrer que $OA = OB = OC$. En déduire que la 3e médiatrice passe aussi par $O$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Médiatrice et cercle circonscrit à un triangle :")}`,
          `${green("Définition :")} La **médiatrice** d'un segment $[AB]$ est la droite qui passe par son milieu et qui lui est perpendiculaire.`,
          `${green("Propriété caractéristique :")} Un point $M$ appartient à la médiatrice de $[AB]$ **si et seulement si** $MA = MB$.`,
          `${green("Propriété (Cercle circonscrit) :")} Les trois médiatrices des côtés d'un triangle $ABC$ sont **concourantes** en un point $O$ équidistant des trois sommets ($OA = OB = OC$). Le cercle de centre $O$ et de rayon $OA$ s'appelle le **cercle circonscrit** au triangle $ABC$.`,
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
            `${red("Application :")} 1) Construire un triangle $EFG$ avec $EF = 6\\text{ cm}$, $\\widehat{E} = 55^\\circ$ et $\\widehat{F} = 45^\\circ$, puis tracer au compas les médiatrices et son cercle circonscrit.\n` +
              "2) Trois villages $A, B, C$ non alignés veulent placer un puits $P$ à égale distance des trois villages. Où placer $P$ ?",
          ].join("<br><br>"),
        cours: [
            ggbBlock({
              type: "geometry",
              caption: "Médiatrices et cercle circonscrit de centre O",
              xRange: [-2.6, 3.8],
              yRange: [-2.2, 3.4],
              ggbCommands: [
                "A=(-1.4,-1.0)",
                "B=(2.8,-0.5)",
                "C=(0.5,2.4)",
                "t = Polygon(A,B,C)",
                "c = Circle(A,B,C)",
                "m1 = PerpendicularBisector(A,B)",
                "m2 = PerpendicularBisector(B,C)",
                "m3 = PerpendicularBisector(A,C)",
                "SetColor(m1,\"#dc2626\")",
                "SetColor(m2,\"#dc2626\")",
                "SetColor(m3,\"#dc2626\")",
                "SetColor(c,\"#2563eb\")",
              ],
            }),
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Tracer la perpendiculaire à une droite $(D)$ passant par un point extérieur $A$",
          tissageEnseignant:
            "- Introduire les hauteurs d'un triangle (cas angle aigu et cas angle obtus)\n- Construire l'orthocentre et tracer les bissectrices des angles d'un triangle au compas",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Hauteurs et bissectrices d'un triangle :")}\n${green("- Hauteurs et orthocentre :")}\n${green("- Bissectrices d'un triangle :")}`,
          evalEnseignant:
            "- Faire tracer les 3 hauteurs dans un triangle obtusangle et les bissectrices au compas",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$ ayant un angle obtus en $B$, puis tracer à l'équerre la perpendiculaire à $(BC)$ passant par $A$ (hauteur issue de $A$), la hauteur issue de $B$ et celle issue de $C$. Que constate-t-on pour ces trois droites ?`,
          `${red("Application :")} 1) Tracer un triangle $MNP$ ($MN=7\\text{ cm}$, $MP=6\\text{ cm}$, $NP=5\\text{ cm}$) puis construire ses trois hauteurs et son orthocentre $H$.\n` +
            "2) Dans un triangle $IJK$, tracer au compas la bissectrice de chaque angle. Vérifier qu'elles concourent en un même point.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Hauteurs et bissectrices :")}`,
          `${green("Définition (Hauteur) :")} Dans un triangle, une **hauteur** est la droite passant par un sommet et **perpendiculaire** à la droite qui porte le côté opposé.\n` +
            "• Les trois hauteurs d'un triangle sont **concourantes** en un point $H$ appelé **orthocentre**.\n" +
            "• *(Si un angle est obtus, $H$ se trouve à l'extérieur du triangle.)*",
          `${green("Définition (Bissectrice) :")} La **bissectrice** d'un angle est la demi-droite (ou droite) qui partage cet angle en **deux angles adjacents de même mesure**.` +
            ggbBlock({
              type: "geometry",
              caption: "Les trois hauteurs concourantes à l'orthocentre H",
              xRange: [-1.2, 6.2],
              yRange: [-0.8, 4.2],
              ggbCommands: [
                "A=(0,0)",
                "B=(5.2,0)",
                "C=(1.8,3.4)",
                "t = Polygon(A,B,C)",
                "h1 = PerpendicularLine(A,Line(B,C))",
                "h2 = PerpendicularLine(B,Line(A,C))",
                "h3 = PerpendicularLine(C,Line(A,B))",
                "SetColor(h1,\"#16a34a\")",
                "SetColor(h2,\"#16a34a\")",
                "SetColor(h3,\"#16a34a\")",
              ],
            }),
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 11 : « Les triangles »",
        "6 h",
        "Séances d’exercices (6 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 11 : « Les triangles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 11 : « Les triangles »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 11 : « Les triangles »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 11 : « Les triangles »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 11 : « Les triangles »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 11 : « Les triangles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Indiquer si on peut construire un triangle de côtés $4{,}2\\text{ cm}$, $3{,}7\\text{ cm}$ et $8\\text{ cm}$, puis un autre de côtés $5{,}5\\text{ cm}$, $7\\text{ cm}$ et $3{,}2\\text{ cm}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Construire un segment $[AB]$ de $6\\text{ cm}$ et tracer sa médiatrice $(D)$ au compas. Placer $M \\in (D)$ tel que $MA = 5\\text{ cm}$. Quelle est la mesure de $MB$ et la nature du triangle $MAB$ ?",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 4\\text{ cm}$ et $AC = 3\\text{ cm}$.\n" +
            "  $1)$ Construire le cercle circonscrit à $ABC$. Où semble se situer son centre $O$ ?\n" +
            "  $2)$ Quel est l'orthocentre du triangle $ABC$ ? Justifier.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S2-12 : La symétrie centrale (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La symétrie centrale",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire le symétrique d'un point par rapport à un centre $O$ à l'aide de la règle et du compas.\n- Construire le symétrique d'un segment, d'une droite, d'une demi-droite, d'un angle et d'un cercle.\n- Connaître et utiliser les propriétés de conservation : alignement, longueurs, milieux, mesures d'angles, parallélisme et perpendicularité.\n- Démontrer que le symétrique d'une droite est une droite parallèle.\n- Reconnaître si une figure possède un centre de symétrie.",
    programContents:
      "- Symétrique d'un point par rapport à un point $O$ ($O$ milieu de $[MM']$).\n- Symétriques des figures élémentaires (segment, droite, demi-droite, angle, cercle).\n- Propriétés de conservation de la symétrie centrale.\n- Centre de symétrie d'une figure.",
    pedagogicalGuidelines:
      "Relier la symétrie centrale au demi-tour ($180^\\circ$) autour du point $O$. Exiger la rédaction de justifications courtes s'appuyant sur les propriétés de conservation (ex : « le symétrique d'une droite par rapport à un point est une droite parallèle »). Ne pas aborder les vecteurs ni la translation (2AC/3AC).",
    prerequisites:
      "- Milieu d'un segment.\n- Utilisation de la règle graduée et du compas.\n- Angles et droites parallèles.",
    extensions:
      "- Parallélogramme et quadrilatères usuels (1AC).\n- Symétrie axiale et vecteurs (2AC).",
    didacticTools: TOOLS_GEO,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Tracer un point $O$ et placer le milieu de deux points donnés",
          tissageEnseignant:
            "- Faire observer l'effet d'un demi-tour autour d'un point $O$\n- Définir le symétrique $A'$ de $A$ par rapport à $O$ et enseigner la construction au compas",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Symétrique d'un point par rapport à un point :")}\n${green("- Définition ($O$ milieu de $[AA']$) :")}\n${green("- Construction au compas et cas $A=O$ :")}`,
          evalEnseignant:
            "- Proposer des constructions de symétriques de points et de triangles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Placer un point $O$ et deux points distincts $A$ et $B$.\n` +
            "1) Tracer la demi-droite $[AO)$, puis reporter la longueur $OA$ de l'autre côté de $O$ au compas pour placer $A'$.\n" +
            "2) Que représente $O$ pour le segment $[AA']$ ? Recommencer avec $B$ pour placer $B'$.\n" +
            "3) Mesurer $AB$ et $A'B'$. Que remarque-t-on ?",
          `${red("Application :")} Construire un triangle $ABC$ ($AB=5\\text{ cm}$, $BC=4\\text{ cm}$, $AC=3{,}5\\text{ cm}$) et placer un point $O$ extérieur au triangle. Construire les points $A'$, $B'$, $C'$, symétriques respectifs de $A$, $B$, $C$ par rapport à $O$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Symétrique d'un point :")}`,
          `${green("Définition :")} Le **symétrique** d'un point $A$ par rapport à un point $O$ (appelé **centre de symétrie**) est le point $A'$ tel que **$O$ soit le milieu du segment $[AA']$**.\n` +
            "• *Cas particulier :* Le symétrique du point $O$ par rapport à $O$ est **$O$ lui-même** (point invariant).",
          `${green("Programme de construction :")} 1) Tracer la demi-droite $[AO)$ ; 2) Reporter la longueur $OA$ au compas sur $[AO)$ au-delà de $O$ pour placer $A'$.` +
            ggbBlock({
              type: "geometry",
              caption: "A' et B' symétriques de A et B par rapport à O",
              xRange: [-4, 4],
              yRange: [-2.8, 2.8],
              points: {
                O: { x: 0, y: 0, offset: [0, -14] },
                A: { x: -2.8, y: 1.4, offset: [-10, 8] },
                Ap: { x: 2.8, y: -1.4, offset: [8, -10] },
                B: { x: -1.5, y: -1.6, offset: [-12, -10] },
                Bp: { x: 1.5, y: 1.6, offset: [8, 8] },
              },
              segments: [
                { from: "A", to: "Ap", dashed: true, color: "#94a3b8" },
                { from: "B", to: "Bp", dashed: true, color: "#94a3b8" },
                { from: "A", to: "B", color: "#2563eb" },
                { from: "Ap", to: "Bp", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Placer $A'$ et $B'$ symétriques de $A$ et $B$ par rapport à $O$",
          tissageEnseignant:
            "- Faire explorer le symétrique d'un segment, d'une droite (parallélisme !), d'un angle et d'un cercle\n- Formuler toutes les propriétés de conservation",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Symétriques des figures usuelles et conservation :")}\n${green("- Conservation de l'alignement, des longueurs et des angles :")}\n${green("- Symétrique d'une droite et d'un cercle :")}`,
          evalEnseignant:
            "- Proposer des exercices de démonstration courte utilisant les propriétés de conservation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer une droite $(D)$, placer deux points $A, B \\in (D)$ et un point $O \\notin (D)$. Construire $A'$ et $B'$, symétriques de $A$ et $B$ par rapport à $O$, puis tracer $(D') = (A'B')$.\n` +
            "1) Quelle semble être la position relative des droites $(D)$ et $(D')$ ?\n" +
            "2) Soit $\\mathcal{C}(I; r=2\\text{ cm})$ un cercle et $I'$ le symétrique de $I$ par rapport à $O$. Quel est le symétrique de ce cercle ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Propriétés de conservation :")}`,
          `${green("Propriétés fondamentales :")} La symétrie centrale **conserve** :\n` +
            "• **l'alignement** (le symétrique d'une droite est une droite, celui d'un segment est un segment) ;\n" +
            "• **les longueurs** et **les milieux** ($A'B' = AB$) ;\n" +
            "• **les mesures d'angles** ($\\widehat{A'B'C'} = \\widehat{ABC}$) ;\n" +
            "• **le parallélisme et la perpendicularité** ; ainsi que les **aires**.",
          `${green("Propriété essentielle (Droite) :")} **Le symétrique d'une droite $(D)$ par rapport à un point $O$ est une droite $(D')$ parallèle à $(D)$.**`,
          `${green("Symétrique d'un cercle :")} Le symétrique d'un cercle de centre $I$ et de rayon $r$ par rapport à $O$ est le cercle de centre $I'$ (symétrique de $I$) et de **même rayon $r$**.`,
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
            `${red("Application :")} Soit $ABC$ un triangle avec $AB = 5\\text{ cm}$, $\\widehat{BAC} = 65^\\circ$, et soit $O$ un point.\n` +
              "On note $A', B', C'$ les symétriques de $A, B, C$ par rapport à $O$.\n" +
              "1) Quelle est la longueur $A'B'$ ? Justifier.\n" +
              "2) Quelle est la mesure de $\\widehat{B'A'C'}$ ? Justifier.\n" +
              "3) Que peut-on dire des droites $(BC)$ et $(B'C')$ ?",
          ].join("<br><br>"),
        cours: [
            `${green("Modèle de rédaction (Démonstration) :")} On sait que $A', B', C'$ sont les symétriques respectifs de $A, B, C$ par rapport à $O$.\n` +
              "• *Or la symétrie centrale conserve les longueurs*, donc $A'B' = AB = 5\\text{ cm}$.\n" +
              "• *Or la symétrie centrale conserve les mesures d'angles*, donc $\\widehat{B'A'C'} = \\widehat{BAC} = 65^\\circ$.\n" +
              "• *Or le symétrique d'une droite par symétrie centrale est une droite parallèle*, donc $(B'C') // (BC)$.",
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Citer une lettre majuscule invariante après un demi-tour",
          tissageEnseignant:
            "- Introduire la notion de centre de symétrie d'une figure\n- Passer en revue les figures usuelles (segment, cercle, carré, rectangle, triangle équilatéral)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Centre de symétrie d'une figure :")}\n${green("- Définition :")}\n${green("- Exemples usuels :")}`,
          evalEnseignant:
            "- Faire identifier ou compléter une figure pour qu'elle admette un point $O$ pour centre de symétrie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Parmi les figures suivantes, lesquelles restent globalement inchangées si on effectue un demi-tour autour d'un point $O$ ?\n` +
            "• Un segment $[AB]$ ; • Un cercle ; • Un triangle quelconque ; • Les lettres N, S, Z, H, A, T.",
          `${red("Application :")} 1) Tracer un cercle de centre $O$ et placer deux diamètres $[AB]$ et $[CD]$. Montrer que $ACBD$ a pour centre de symétrie $O$.\n` +
            "2) Compléter un motif sur quadrillage pour qu'il admette $O$ comme centre de symétrie.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Centre de symétrie d'une figure :")}`,
          `${green("Définition :")} Un point $O$ est le **centre de symétrie** d'une figure $\\mathcal{F}$ lorsque le symétrique de tout point de $\\mathcal{F}$ par rapport à $O$ appartient aussi à $\\mathcal{F}$.`,
          `${green("Exemples classiques :")}\n` +
            "• Un segment $[AB]$ admet son **milieu** comme centre de symétrie.\n" +
            "• Un cercle admet son **centre** comme centre de symétrie.\n" +
            "• Un **triangle** n'admet **jamais** de centre de symétrie !",
        ].join("<br><br>"),
        notes:
          "Piège fréquent : un triangle équilatéral possède 3 axes de symétrie mais aucun centre de symétrie.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 12 : « La symétrie centrale »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 12 : « La symétrie centrale »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 12 : « La symétrie centrale »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 12 : « La symétrie centrale »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 12 : « La symétrie centrale »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Tracer un segment $[AB]$ de $5\\text{ cm}$ et un point $O \\notin (AB)$. Construire $[A'B']$ symétrique de $[AB]$ par rapport à $O$, puis préciser $A'B'$ et la position de $(AB)$ et $(A'B')$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 6\\text{ cm}$, $AC = 8\\text{ cm}$. Construire $E$ et $F$ symétriques de $B$ et $C$ par rapport à $A$.\n" +
            "  $1)$ Quelle est la nature du triangle $AEF$ ? Justifier.\n" +
            "  $2)$ Calculer le périmètre et l'aire de $AEF$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $(C)$ un cercle de centre $O$ et de rayon $3\\text{ cm}$. Soit $I$ un point tel que $OI = 5\\text{ cm}$.\n" +
            "  $1)$ Construire le cercle $(C')$ symétrique de $(C)$ par rapport à $I$. Quel est son rayon ?\n" +
            "  $2)$ Soit $M \\in (C)$ et $M'$ son symétrique par rapport à $I$. Montrer que $M' \\in (C')$ et que $(OM) // (O'M')$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S2-13 : Les quadrilatères usuels (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Les quadrilatères usuels",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la définition et les propriétés caractéristiques du parallélogramme (côtés opposés, diagonales, angles opposés et consécutifs).\n- Utiliser les propriétés réciproques pour démontrer qu'un quadrilatère est un parallélogramme.\n- Connaître et utiliser les propriétés et caractérisations du rectangle, du losange et du carré (par les angles et par les diagonales).\n- Construire chacun de ces quadrilatères particuliers à l'aide des instruments géométriques.",
    programContents:
      "- Le parallélogramme : définition, propriétés directes (symétrie centrale par rapport au point d'intersection des diagonales) et réciproques.\n- Les parallélogrammes particuliers : rectangle, losange, carré (définitions, propriétés des diagonales, passage du parallélogramme à un parallélogramme particulier).",
    pedagogicalGuidelines:
      "Relier toutes les propriétés du parallélogramme à la symétrie centrale autour du point d'intersection $O$ des diagonales. Construire progressivement l'organigramme de filiation : parallélogramme $\\to$ rectangle / losange $\\to$ carré. Le calcul vectoriel relève des niveaux suivants (2AC/3AC).",
    prerequisites:
      "- Symétrie centrale (1AC).\n- Droites parallèles et droites perpendiculaires.\n- Somme des angles d'un triangle.",
    extensions:
      "- Théorème de la droite des milieux (2AC).\n- Vecteurs et parallélogramme (2AC/3AC).",
    didacticTools: TOOLS_GEO,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Tracer deux paires de droites parallèles sécantes",
          tissageEnseignant:
            "- Introduire le parallélogramme et relier ses propriétés à la symétrie centrale de centre $O$ (milieu des diagonales)\n- Établir les propriétés des côtés opposés et des angles",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Le parallélogramme (Définition et propriétés directes) :")}\n${green("- Définition :")}\n${green("- Propriétés (centre de symétrie, diagonales, côtés, angles) :")}`,
          evalEnseignant:
            "- Proposer des calculs d'angles et de longueurs dans un parallélogramme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un quadrilatère dont les côtés opposés sont parallèles deux à deux : $(AB)//(CD)$ et $(AD)//(BC)$, et soit $O$ le point d'intersection de $[AC]$ et $[BD]$.` +
            ggbBlock({
              type: "geometry",
              caption: "Parallélogramme ABCD et son centre de symétrie O",
              xRange: [-0.8, 6.2],
              yRange: [-0.8, 3.6],
              points: {
                A: { x: 0, y: 0, offset: [-10, -10] },
                B: { x: 4.2, y: 0, offset: [8, -10] },
                C: { x: 5.4, y: 2.6, offset: [8, 8] },
                D: { x: 1.2, y: 2.6, offset: [-10, 8] },
                O: { x: 2.7, y: 1.3, offset: [0, 12] },
              },
              polygons: [{ points: ["A", "B", "C", "D"], fill: "#dbeafe", fillOpacity: 0.3, stroke: "#1e293b" }],
              segments: [
                { from: "A", to: "C", dashed: true, color: "#dc2626" },
                { from: "B", to: "D", dashed: true, color: "#dc2626" },
              ],
            }) +
            "1) Mesurer $OA$ et $OC$, puis $OB$ et $OD$. Que remarque-t-on ?\n" +
            "2) Comparer $AB$ et $CD$, puis $\\widehat{ABC}$ et $\\widehat{ADC}$, puis $\\widehat{BAD} + \\widehat{ABC}$.",
          `${red("Application :")} Soit $EFGH$ un parallélogramme tel que $EF = 6\\text{ cm}$, $EH = 4\\text{ cm}$ et $\\widehat{EFG} = 115^\\circ$.\n` +
            "1) Donner les longueurs $GH$ et $FG$. 2) Calculer $\\widehat{EHG}$ et $\\widehat{FEH}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Le parallélogramme :")}`,
          `${green("Définition :")} Un **parallélogramme** est un quadrilatère dont les **côtés opposés sont parallèles deux à deux**.`,
          `${green("Propriétés directes (issues de la symétrie centrale) :")} Si $ABCD$ est un parallélogramme, alors :\n` +
            "1) Il admet un **centre de symétrie** $O$, point d'intersection de ses diagonales.\n" +
            "2) Ses **diagonales se coupent en leur milieu** ($O$ milieu de $[AC]$ et $[BD]$).\n" +
            "3) Ses **côtés opposés ont la même longueur** ($AB = CD$ et $AD = BC$).\n" +
            "4) Ses **angles opposés ont la même mesure** et deux angles consécutifs sont **supplémentaires** ($\\widehat{A} + \\widehat{B} = 180^\\circ$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Citer 3 propriétés d'un parallélogramme",
          tissageEnseignant:
            "- Faire passer de « savoir que c'est un parallélogramme » à « démontrer que c'est un parallélogramme »\n- Présenter les 4 critères réciproques (diagonales, côtés opposés égaux, 2 côtés parallèles et égaux, côtés opposés parallèles)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Comment démontrer qu'un quadrilatère est un parallélogramme :")}\n${green("- Les 4 propriétés réciproques :")}\n${green("- Exemple rédigé :")}`,
          evalEnseignant:
            "- Proposer des constructions au compas et des démonstrations avec deux côtés parallèles et égaux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Tracer deux segments $[AC]$ et $[BD]$ qui se coupent en leur milieu $O$. Quelle est la nature de $ABCD$ ?\n` +
            "2) Tracer un segment $[AB]$ de $5\\text{ cm}$, puis placer deux points $C$ et $D$ tels que $(CD)//(AB)$ et $CD = 5\\text{ cm}$ (dans le même sens). En déduire la nature de $ABCD$.",
          `${red("Application :")} Soit $ABC$ un triangle et $I$ le milieu de $[BC]$. On place $D$ le symétrique de $A$ par rapport à $I$. Démontrer que $ABDC$ est un parallélogramme.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Critères pour démontrer qu'un quadrilatère est un parallélogramme :")}`,
          `${green("Propriétés réciproques :")} Un quadrilatère (non croisé) est un **parallélogramme** dès qu'il vérifie l'UNE des conditions suivantes :\n` +
            "• Ses **diagonales se coupent en leur milieu**.\n" +
            "• Ses **côtés opposés sont parallèles deux à deux** (définition).\n" +
            "• Ses **côtés opposés ont la même longueur** deux à deux ($AB=CD$ et $AD=BC$).\n" +
            "• Il possède **deux côtés opposés à la fois parallèles et de même longueur**.",
          `${green("Méthode de construction (compas) :")} Connaissant trois sommets $A, B, C$, on place $D$ à l'intersection de l'arc de centre $A$ et rayon $BC$ avec l'arc de centre $C$ et rayon $AB$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Citer la différence entre un rectangle, un losange et un carré",
          tissageEnseignant:
            "- Étudier chaque parallélogramme particulier : définition, propriétés des diagonales et critères de passage depuis un parallélogramme\n- Construire le tableau synthétique de caractérisation",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Les parallélogrammes particuliers :")}\n${green("- Le rectangle :")}\n${green("- Le losange :")}\n${green("- Le carré et organigramme :")}`,
          evalEnseignant:
            "- Proposer des exercices de caractérisation (parallélogramme + diagonales égales/perpendiculaires)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Tracer un parallélogramme $ABCD$ dont les diagonales ont la même longueur ($AC = BD = 6\\text{ cm}$). Mesurer l'angle $\\widehat{ABC}$. Quel quadrilatère obtient-on ?\n` +
            "2) Tracer un parallélogramme $EFGH$ dont les diagonales sont perpendiculaires. Mesurer $EF$ et $FG$. Quel quadrilatère obtient-on ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Parallélogrammes particuliers :")}`,
          `${green("1) Le rectangle :")} Un quadrilatère ayant **quatre angles droits** (c'est un parallélogramme particulier).\n` +
            "• *Propriété / Caractérisation :* Un parallélogramme qui a **un angle droit** OU des **diagonales de même longueur** est un **rectangle**.",
          `${green("2) Le losange :")} Un quadrilatère ayant **quatre côtés de même longueur**.\n` +
            "• *Propriété / Caractérisation :* Un parallélogramme qui a **deux côtés consécutifs égaux** OU des **diagonales perpendiculaires** est un **losange**.",
          `${green("3) Le carré :")} Un quadrilatère qui est **à la fois un rectangle et un losange** (4 côtés égaux, 4 angles droits, diagonales de même longueur et perpendiculaires se coupant en leur milieu).`,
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
            `${red("Application :")} 1) Soit $ABCD$ un parallélogramme tel que $\\widehat{A} = 90^\\circ$. Quelle est sa nature exacte ?\n` +
              "2) Soit $(C)$ un cercle de centre $O$, $[AC]$ et $[BD]$ deux diamètres perpendiculaires. Montrer que $ABCD$ est un carré.",
          ].join("<br><br>"),
        cours: [
            '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10.5px;text-align:center;">' +
              '<tr style="background:#dbeafe;"><th>Figure</th><th>Côtés</th><th>Angles</th><th>Diagonales</th></tr>' +
              "<tr><td><b>Parallélogramme</b></td><td>Opposés // et égaux</td><td>Opposés égaux</td><td>Même milieu</td></tr>" +
              "<tr><td><b>Rectangle</b></td><td>Opposés // et égaux</td><td>$4$ angles de $90^\\circ$</td><td>Même milieu et <b>égales</b></td></tr>" +
              "<tr><td><b>Losange</b></td><td>$4$ côtés égaux</td><td>Opposés égaux</td><td>Même milieu et <b>$\\perp$</b></td></tr>" +
              "<tr><td><b>Carré</b></td><td>$4$ côtés égaux</td><td>$4$ angles de $90^\\circ$</td><td>Même milieu, <b>égales et $\\perp$</b></td></tr>" +
              "</table>",
          ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 8 h aux exercices de la série N° 13 : « Les quadrilatères usuels »",
        "8 h",
        "Séances d’exercices (8 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 13 : « Les quadrilatères usuels »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 13 : « Les quadrilatères usuels »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 13 : « Les quadrilatères usuels »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 13 : « Les quadrilatères usuels »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 9 (1 h)",
            apprenant: "- Chercher les exercices de raisonnement et de démonstration\n- Rédiger des solutions structurées et rigoureuses",
            methodologie: "Groupe / Collectif",
            enseignant: "- Travailler les exercices d'approfondissement de la série N° 13 : « Les quadrilatères usuels »\n- Insister sur la rigueur de rédaction et la justification des hypothèses",
          },
          {
            etape: "Séance 10 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 13 : « Les quadrilatères usuels »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 11 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 13 : « Les quadrilatères usuels »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 12 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 13 : « Les quadrilatères usuels »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Construire un parallélogramme $ABCD$ avec $AB = 5\\text{ cm}$, $AD = 3\\text{ cm}$ et $\\widehat{DAB} = 60^\\circ$, puis calculer les mesures de tous ses angles.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Construire un losange $EFGH$ dont les diagonales mesurent $EG = 8\\text{ cm}$ et $FH = 6\\text{ cm}$. Expliquer le programme de construction.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $ABCD$ un parallélogramme de centre $O$. On prolonge $[AB]$ d'une longueur $BE = AB$, et on trace $(EC)$.\n" +
            "  $1)$ Montrer que $BECD$ est un parallélogramme.\n" +
            "  $2)$ Si de plus $ABCD$ est un rectangle et $BD = AC$, que peut-on en déduire ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1AC-S2-14 : Repère dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Repère dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Tracer un repère orthogonal du plan en précisant son origine $O$, l'axe des abscisses et l'axe des ordonnées.\n- Lire avec exactitude les coordonnées $(x_M ; y_M)$ d'un point placé dans le plan.\n- Placer un point connaissant son couple de coordonnées dans les quatre quadrants.\n- Identifier les coordonnées des points particuliers situés sur les axes et celles de points symétriques par rapport à l'origine ou aux axes.",
    programContents:
      "- Repère orthogonal du plan (origine, axe des abscisses, axe des ordonnées, unités).\n- Couple de coordonnées $(x ; y)$ d'un point.\n- Lecture et placement de points dans les quatre quadrants.\n- Points situés sur les axes et symétrie dans un repère.",
    pedagogicalGuidelines:
      "Connecter ce chapitre à la droite graduée (S1), aux tableaux de proportionnalité et à la géographie (latitude/longitude). Ne pas introduire les formules des coordonnées du milieu ni de la distance $AB$ (réservées à la 3AC).",
    prerequisites:
      "- Droite graduée et abscisse d'un nombre décimal relatif (1AC).\n- Symétrie centrale.",
    extensions:
      "- Représentations graphiques de fonctions (3AC).\n- Repère dans le plan, milieu et distance (3AC).",
    didacticTools: TOOLS_GEO,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Placer $-3$ et $+2{,}5$ sur une droite graduée horizontale",
          tissageEnseignant:
            "- Introduire deux droites graduées perpendiculaires en $O$ (à partir d'un plan quadrillé ou jeu de repérage)\n- Distinguer l'abscisse (horizontale) de l'ordonnée (verticale) et fixer l'ordre $(x ; y)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Repère orthogonal du plan et coordonnées d'un point :")}\n${green("- Définitions (repère, axes, abscisse, ordonnée) :")}\n${green("- Lecture et placement de points :")}`,
          evalEnseignant:
            "- Proposer des lectures graphiques et placements de points dans les 4 quadrants",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On munit le plan de deux axes perpendiculaires gradués se coupant en $O(0; 0)$ : l'axe horizontal $(OI)$ et l'axe vertical $(OJ)$.` +
            ggbBlock({
              type: "geometry",
              caption: "Repère orthogonal et points dans les 4 quadrants",
              xRange: [-4.2, 4.2],
              yRange: [-3.4, 3.4],
              axes: true,
              grid: true,
              points: {
                A: { x: 3, y: 2, color: "#2563eb", offset: [6, 6] },
                B: { x: -2, y: 2.5, color: "#15803d", offset: [-14, 6] },
                C: { x: -3, y: -2, color: "#dc2626", offset: [-14, -12] },
                D: { x: 2.5, y: -1.5, color: "#9333ea", offset: [6, -12] },
              },
            }) +
            "1) Lire l'abscisse et l'ordonnée de chacun des points $A$, $B$, $C$ et $D$.\n" +
            "2) Quel point a une abscisse négative et une ordonnée positive ?",
          `${red("Application :")} Dans un repère orthogonal d'unité $1\\text{ cm}$, placer $E(2; 3)$, $F(-3; 1)$, $G(-2; -2)$, $H(4; -1)$, $K(0; 2{,}5)$ et $L(-3{,}5; 0)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Repère orthogonal du plan :")}`,
          `${green("Définition 1 :")} Un **repère orthogonal** du plan $(O; I; J)$ est formé de deux droites graduées **perpendiculaires** se coupant en un point $O$ appelé **origine** :\n` +
            "• La droite horizontale $(OI)$ est l'**axe des abscisses** ;\n" +
            "• La droite verticale $(OJ)$ est l'**axe des ordonnées**.\n" +
            "*(Si de plus $OI = OJ$, le repère est dit **orthonormé**.)*",
          `${green("Définition 2 :")} Chaque point $M$ du plan est repéré par un unique couple de nombres relatifs **$(x_M ; y_M)$** appelés ses **coordonnées** : $x_M$ est son **abscisse** (lue horizontalement) et $y_M$ est son **ordonnée** (lue verticalement).`,
          `${green("Cas particuliers :")} • L'origine a pour coordonnées $O(0; 0)$.\n` +
            "• Tout point sur l'axe des abscisses a une **ordonnée nulle** : $M(x; 0)$.\n" +
            "• Tout point sur l'axe des ordonnées a une **abscisse nulle** : $N(0; y)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Lire les coordonnées de points situés sur les deux axes",
          tissageEnseignant:
            "- Relier les coordonnées aux quadrants, aux symétriques par rapport à $O$ et aux axes\n- Construire des figures géométriques simples (rectangles, parallélogrammes) dans un repère",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Signes dans les quadrants et symétriques dans un repère :")}\n${green("- Signes de $x$ et $y$ :")}\n${green("- Symétriques par rapport à $O$ et aux axes :")}`,
          evalEnseignant:
            "- Proposer des recherches de coordonnées du 4e sommet d'un rectangle / parallélogramme sur quadrillage",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthogonal, placer $A(3; 2)$.\n` +
            "1) Placer $A_1$ symétrique de $A$ par rapport à l'origine $O$. Lire ses coordonnées.\n" +
            "2) Placer $A_2$ symétrique de $A$ par rapport à l'axe des abscisses, puis $A_3$ symétrique de $A$ par rapport à l'axe des ordonnées. Comparer leurs coordonnées à $(3; 2)$.",
          `${red("Application :")} 1) Placer $A(-2; 1)$, $B(3; 1)$ et $C(3; 4)$. Trouver graphiquement les coordonnées de $D$ pour que $ABCD$ soit un rectangle.\n` +
            "2) Donner sans tracer les coordonnées du symétrique de $M(-4; 5)$ par rapport à $O$, puis par rapport à l'axe des abscisses.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Signes et symétries dans un repère :")}`,
          `${green("Propriété (Symétries) :")} Soit un point $M(x; y)$ :\n` +
            "• Le symétrique de $M$ par rapport à l'**origine $O$** a pour coordonnées **$(-x ; -y)$**.\n" +
            "• Le symétrique de $M$ par rapport à l'**axe des abscisses** a pour coordonnées **$(x ; -y)$**.\n" +
            "• Le symétrique de $M$ par rapport à l'**axe des ordonnées** a pour coordonnées **$(-x ; y)$**.",
          `${green("Exemple résolu :")} Pour $A(3; 2)$ : $A_O(-3; -2)$, $A_{\\text{abs}}(3; -2)$ et $A_{\\text{ord}}(-3; 2)$.`,
          '<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10.5px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Quadrant</th><th>Position par rapport aux axes</th><th>Signe de $x$</th><th>Signe de $y$</th></tr>' +
            "<tr><td><b>Quadrant 1 (I)</b></td><td>À droite et au-dessus de $O$</td><td>$x > 0$</td><td>$y > 0$</td></tr>" +
            "<tr><td><b>Quadrant 2 (II)</b></td><td>À gauche et au-dessus de $O$</td><td>$x < 0$</td><td>$y > 0$</td></tr>" +
            "<tr><td><b>Quadrant 3 (III)</b></td><td>À gauche et au-dessous de $O$</td><td>$x < 0$</td><td>$y < 0$</td></tr>" +
            "<tr><td><b>Quadrant 4 (IV)</b></td><td>À droite et au-dessous de $O$</td><td>$x > 0$</td><td>$y < 0$</td></tr>" +
            "</table>",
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
            `${red("Application 2 :")} Sans placer les points, indiquer dans quel quadrant (ou sur quel axe) se trouvent : $P(-4; 7)$, $Q(0; -5)$, $R(-1{,}5; -8)$, $S(6; -2)$ et $T(3{,}5; 0)$.`,
            `${red("Application 3 :")} Dans un repère orthogonal, placer $A(-3; -1)$, $B(2; -1)$ et $C(2; 3)$. Déterminer les coordonnées de $D$ tel que $ABCD$ soit un rectangle, puis calculer son périmètre et son aire (en unités).`,
          ].join("<br><br>"),
        cours: [
            `${red("III. Alignement horizontal, vertical et figures simples :")}`,
            `${green("Propriétés :")} • Deux points ayant la **même abscisse** $x$ appartiennent à une même **droite verticale** (parallèle à l'axe des ordonnées).\n` +
              "• Deux points ayant la **même ordonnée** $y$ appartiennent à une même **droite horizontale** (parallèle à l'axe des abscisses).",
            `${green("Justification (Symétrie par rapport à $O$) :")} Si $O$ est le milieu de $[MM']$, sur la droite horizontale passant par $0$, l'abscisse $x'$ est l'opposée de $x$ ($x' = -x$), et de même sur l'axe vertical $y' = -y$.`,
            `${green("Remarque :")} L'ordre des coordonnées est essentiel : $A(2; -3)$ et $B(-3; 2)$ sont deux points distincts.`,
          ].join("<br><br>"),
        notes: "Toujours lire l'abscisse (horizontale) en premier, puis l'ordonnée (verticale) en second : $(x ; y)$.",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 14 : « Repère dans le plan »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 14 : « Repère dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 14 : « Repère dans le plan »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 14 : « Repère dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 14 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Placer dans un repère les points $A(4; 2)$, $B(-3; 2)$, $C(-3; -1)$, $D(4; -1)$. Quelle figure obtient-on ? Calculer son aire.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** On donne $E(-2; 3)$. Donner les coordonnées de $F$ (symétrique de $E$ par rapport à $O$), $G$ (symétrique par rapport à l'axe des abscisses) et $H$ (symétrique par rapport à l'axe des ordonnées).",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Placer $P(-1; 2)$, $Q(3; 2)$ et $R(4; -1)$ dans un repère orthogonal.\n" +
            "  $1)$ Construire le point $S$ tel que $PQRS$ soit un parallélogramme et lire ses coordonnées.\n" +
            "  $2)$ Tracer les diagonales $[PR]$ et $[QS]$ et lire les coordonnées de leur point d'intersection.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
