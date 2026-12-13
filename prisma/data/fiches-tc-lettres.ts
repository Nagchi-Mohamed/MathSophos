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
      "- Maîtriser les opérations sur les nombres réels, les fractions, les puissances et les racines carrées simples.\n- Appliquer la proportionnalité aux situations de la vie courante (partages proportionnels, échelles, vitesse).\n- Calculer et interpréter des pourcentages (taux d'évolution, augmentations et réductions successives).",
    programContents:
      "- Ensembles de nombres usuels et opérations dans $\\mathbb{R}$ (fractions, puissances, radicaux simples).\n- Proportionnalité, coefficient et partages proportionnels.\n- Pourcentages, taux d'augmentation et de réduction, échelles.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun Lettres, privilégier les situations issues de la vie économique, sociale et démographique (factures, TVA, remises, cartes du Maroc). Éviter toute technicité algébrique excessive ; les congruences et polynômes de degré $\\ge 3$ sont hors programme.",
    prerequisites:
      "- Opérations sur les rationnels, puissances et racines carrées (Collège).\n- Proportionnalité (1AC).",
    extensions:
      "- Calcul numérique et pourcentages (1BAC Lettres — Examen Régional).\n- Statistiques et indices.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Simplifier $\\frac{3}{4} - \\frac{5}{6}$ et $(2\\sqrt{3})^2$",
          tissageEnseignant:
            "- Consolider les opérations sur les fractions, puissances à exposant négatif, écriture scientifique et radicaux\n- Mettre en garde contre les erreurs fréquentes ($(a+b)^2$, $\\sqrt{a+b}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Opérations dans $\\mathbb{R}$ :")}\n${green("- Fractions, puissances et écriture scientifique :")}\n${green("- Racines carrées et identités remarquables :")}`,
          evalEnseignant:
            "- Proposer des calculs numériques complets mêlant fractions, puissances et radicaux simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un lycée compte $720$ élèves dont $\\frac{5}{12}$ sont en Tronc Commun Lettres et $\\frac{1}{4}$ en Tronc Commun Sciences.\n` +
            "1) Calculer le nombre d'élèves de chaque filière et la fraction restante.\n" +
            "2) Simplifier : $A = \\frac{3}{4} + \\frac{5}{6} \\div \\frac{10}{9}$ et $B = \\sqrt{50} - 3\\sqrt{8} + \\sqrt{18}$.",
          `${red("Application :")} Calculer et simplifier :\n` +
            "$C = \\frac{\\frac{2}{3} - \\frac{1}{2}}{\\frac{5}{6} + \\frac{1}{3}}$ ; $D = \\frac{4{,}5 \\times 10^4 \\times 2 \\times 10^{-7}}{3 \\times 10^{-5}}$ ; $E = (\\sqrt{5} - 2)(\\sqrt{5} + 2) + (\\sqrt{3} - 1)^2$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Opérations dans $\\mathbb{R}$ :")}`,
          `${green("Rappels essentiels :")}\n` +
            "• **Fractions :** $\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}$ ; $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.\n" +
            "• **Puissances :** $a^{-n} = \\frac{1}{a^n}$ ; $a^m a^n = a^{m+n}$ ; $(a^m)^n = a^{mn}$ ; **écriture scientifique** $a \\times 10^p$ ($1 \\le |a| < 10$).\n" +
            "• **Racines carrées ($a, b > 0$) :** $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ et $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ *(mais $\\sqrt{a+b} \\neq \\sqrt{a}+\\sqrt{b}$)*.",
          `${green("Exemples résolus :")}\n` +
            "• $B = \\sqrt{25 \\times 2} - 3\\sqrt{4 \\times 2} + \\sqrt{9 \\times 2} = 5\\sqrt{2} - 6\\sqrt{2} + 3\\sqrt{2} = 2\\sqrt{2}$.\n" +
            "• $D = \\frac{9}{3} \\times 10^{4 - 7 - (-5)} = 3 \\times 10^2 = 300$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Si $5\\text{ m}$ de tissu coûtent $175\\text{ DH}$, quel est le prix de $8\\text{ m}$ ?",
          tissageEnseignant:
            "- Traiter la proportionnalité directe, les partages proportionnels et les échelles\n- Introduire la formule directe des augmentations et diminutions par coefficient multiplicateur ($1 \\pm \\frac{t}{100}$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Proportionnalité et partages :")}\n${red("III. Pourcentages et variations :")}`,
          evalEnseignant:
            "- Proposer des problèmes de TVA, remises commerciales, évolutions successives et démographie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un livre coûte $80\\text{ DH}$. Son prix augmente de $15\\%$ puis diminue de $15\\%$ lors des soldes.\n` +
            "Revient-il à $80\\text{ DH}$ ? Calculer le prix final.\n" +
            "2) Trois associés se partagent un bénéfice de $36\\,000\\text{ DH}$ proportionnellement à leurs mises ($2$, $3$ et $4$). Trouver chaque part.",
          `${red("Application :")} 1) Un prix TTC (avec $20\\%$ de TVA) est de $420\\text{ DH}$. Quel était le prix HT ?\n` +
            "2) La population d'une ville passe de $80\\,000$ à $92\\,000$ habitants. Calculer le taux d'augmentation en pourcentage.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Proportionnalité et pourcentages :")}`,
          `${green("Proportionnalité et partages :")} Partager une somme $S$ proportionnellement à $a, b, c$ revient à poser $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{S}{a+b+c}$.`,
          `${green("Taux d'évolution :")}\n` +
            "• Augmenter une quantité $V_0$ de $t\\%$ revient à la multiplier par **$(1 + \\frac{t}{100})$** : $V_1 = V_0 \\left(1 + \\frac{t}{100}\\right)$.\n" +
            "• Diminuer $V_0$ de $t\\%$ revient à la multiplier par **$(1 - \\frac{t}{100})$** : $V_1 = V_0 \\left(1 - \\frac{t}{100}\\right)$.\n" +
            "• **Retrouver la valeur initiale (TVA/remise) :** $V_0 = \\frac{V_1}{1 \\pm \\frac{t}{100}}$. *(Ex : $\\frac{420}{1{,}20} = 350\\text{ DH}$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer : $A = \\frac{5}{8} - \\frac{3}{4} \\times \\frac{2}{9}$ ; $B = \\sqrt{45} - 2\\sqrt{20} + 3\\sqrt{5}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Une veste à $450\\text{ DH}$ est soldée de $20\\%$, puis subit une seconde remise de $10\\%$. Quel est le prix final et le pourcentage global de réduction ?",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Une association répartit $24\\,000\\text{ DH}$ de bourses entre trois filières proportionnellement aux effectifs $120, 180$ et $300$. Calculer la dotation de chaque filière et son pourcentage du budget total.",
        ].join("<br><br>")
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
      "- Comparer deux nombres réels par étude du signe de leur différence ou par comparaison des carrés.\n- Utiliser les propriétés reliant l'ordre aux opérations ($+$, $-$, $\\times$, inverse) et encadrer des expressions simples.\n- Lire, représenter et manipuler les intervalles de $\\mathbb{R}$ ($I \\cap J$ et $I \\cup J$).\n- Utiliser la valeur absolue $|x|$ pour calculer une distance et traduire $|x - a| \\le r$ sur la droite graduée.",
    programContents:
      "- Comparaison de deux réels et règles d'ordre.\n- Encadrement d'une somme, d'une différence et d'un produit positif.\n- Intervalles de $\\mathbb{R}$ : bornés, non bornés, intersection et réunion.\n- Valeur absolue et distance sur la droite réelle.",
    pedagogicalGuidelines:
      "Privilégier systématiquement la lecture et la représentation sur la droite graduée. Éviter les démonstrations abstraites avec paramètres multiples (réservées au TCS).",
    prerequisites:
      "- Ordre et opérations (3AC).\n- Calcul numérique dans $\\mathbb{R}$ (TCL).",
    extensions:
      "- Équations, inéquations et systèmes (TCL S1).\n- Domaine de définition des fonctions (TCL S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comparer $\\sqrt{12}$ et $2\\sqrt{3}$ puis $-3{,}14$ et $-\\pi$",
          tissageEnseignant:
            "- Réactiver la comparaison et l'effet des opérations ($+$, $\\times k$ pour $k>0$ et $k<0$)\n- Traiter l'encadrement de $ax+b$, $x+y$ et $x-y$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Comparaison et encadrements dans $\\mathbb{R}$ :")}\n${green("- Règles d'ordre :")}\n${green("- Encadrements (somme, différence, produit positif) :")}`,
          evalEnseignant:
            "- Proposer des comparaisons simples et des encadrements de sommes/différences",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Comparer $2\\sqrt{5}$ et $3\\sqrt{2}$ en comparant leurs carrés.\n` +
            "2) On donne $1 \\le x \\le 4$ et $2 \\le y \\le 5$. Encadrer $2x + 3$, $-y$ et $x - y$.",
          `${red("Application :")} 1) Comparer : $\\frac{7}{11}$ et $\\frac{5}{8}$ ; puis $1 + \\sqrt{3}$ et $3$.\n` +
            "2) Soient $-2 \\le x \\le 3$ et $1 \\le y \\le 4$. Encadrer : $3x - 2$ ; $-2y + 5$ ; $x + y$ ; $x - y$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Comparaison et encadrements dans $\\mathbb{R}$ :")}`,
          `${green("Méthodes de comparaison :")}\n` +
            "• Calculer $a - b$ ($a \\le b \\iff a - b \\le 0$).\n" +
            "• Si $a \\ge 0$ et $b \\ge 0$ : $a \\le b \\iff a^2 \\le b^2$. *(Ex : $(2\\sqrt{5})^2 = 20 > (3\\sqrt{2})^2 = 18 \\implies 2\\sqrt{5} > 3\\sqrt{2}$.)*",
          `${green("Règles d'encadrement :")}\n` +
            "• Si $m \\le x \\le M$ et $k < 0$, alors **$kM \\le kx \\le km$**.\n" +
            "• Pour encadrer $x - y$, on encadre d'abord $-y$, puis on additionne : $x - y = x + (-y)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Placer $-2$ et $5$ sur une droite graduée et colorier les nombres entre $-2$ et $5$",
          tissageEnseignant:
            "- Introduire les intervalles de $\\mathbb{R}$, $I \\cap J$ et $I \\cup J$\n- Définir $|x|$ et interpréter $|x - a| \\le r$ sur la droite graduée",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Intervalles de $\\mathbb{R}$ ($\\cap$ et $\\cup$) :")}\n${red("III. Valeur absolue et distance :")}`,
          evalEnseignant:
            "- Proposer des recherches d'intersections/réunions d'intervalles et résolutions de $|x-a| \\le r$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère $I = [-3; 2]$ et $J = ]0; 5[$.` +
            ggbBlock({
              type: "numberline",
              caption: "Représentation des intervalles I = [-3; 2] et J = ]0; 5[",
              min: -4,
              max: 6,
              step: 1,
              intervals: [
                { from: -3, to: 2, leftOpen: false, rightOpen: false, color: "#2563eb" },
                { from: 0, to: 5, leftOpen: true, rightOpen: true, color: "#dc2626" },
              ],
            }) +
            "1) Trouver graphiquement $I \\cap J$ et $I \\cup J$.\n" +
            "2) Sur la droite graduée, quels sont les points $M(x)$ situés à une distance au plus égale à $2$ du point $A(3)$ ?",
          `${red("Application :")} 1) Déterminer $I \\cap J$ et $I \\cup J$ pour $I = ]-\\infty; 3[$ et $J = [-1; 6]$.\n` +
            "2) Calculer $|-7|$, $|3 - \\pi|$ et résoudre $|x - 2| = 4$, puis $|x - 2| \\le 4$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Intervalles de $\\mathbb{R}$ :")}`,
          "• $[a; b]$ ($a \\le x \\le b$) ; $]a; b[$ ($a < x < b$) ; $[a; +\\infty[$ ($x \\ge a$) ; $]-\\infty; b[$ ($x < b$).\n" +
            "• **$I \\cap J$** = éléments communs à $I$ et $J$ ; **$I \\cup J$** = éléments dans $I$ ou dans $J$.",
          `${red("III. Valeur absolue :")}`,
          "• $|x| = x$ si $x \\ge 0$, et $|x| = -x$ si $x \\le 0$.\n" +
            "• **Distance :** $AB = |x_B - x_A|$.\n" +
            "• $|x - a| \\le r \\iff a - r \\le x \\le a + r \\iff x \\in [a - r ; a + r]$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Écrire sous forme d'intervalle : $-3 < x \\le 5$ ; $x \\ge -2$ ; $|x - 1| \\le 3$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Pour $I = [-4; 1]$ et $J = ]-1; 4]$, déterminer $I \\cap J$ et $I \\cup J$.\n" +
            "• **Exercice 3 :** Soient $2 \\le a \\le 4$ et $-3 \\le b \\le -1$. Encadrer $a - b$, $2b + 7$ et $ab$ *(ou $a\\times(-b)$)*. ",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** La taille $t$ (en $\\text{m}$) d'une pièce industrielle doit respecter $|t - 1{,}50| \\le 0{,}04$. Encadrer $t$, puis l'aire $4t$ de 4 pièces mises bout à bout.",
        ].join("<br><br>")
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
      "- Résoudre des équations et inéquations du 1er degré et dresser le tableau de signe d'un binôme $ax + b$.\n- Calculer le discriminant $\\Delta = b^2 - 4ac$ et résoudre une équation du 2nd degré $ax^2 + bx + c = 0$.\n- Dresser le tableau de signe d'un trinôme $ax^2 + bx + c$ et résoudre des inéquations du 2nd degré.\n- Résoudre algébriquement et graphiquement un système de deux équations du 1er degré à deux inconnues et résoudre des problèmes.",
    programContents:
      "- Équations et inéquations du 1er degré ; tableau de signe de $ax + b$.\n- Équation du 2nd degré $ax^2 + bx + c = 0$ (discriminant $\\Delta$).\n- Signe du trinôme et inéquations du 2nd degré.\n- Systèmes linéaires à 2 inconnues et problèmes concrets.",
    pedagogicalGuidelines:
      "Insister sur la lecture claire du tableau de signe du trinôme pour résoudre les inéquations du 2nd degré et sur la mise en équation de problèmes concrets. Éviter les paramètres littéraux complexes dans les équations.",
    prerequisites:
      "- Équations, inéquations et systèmes (3AC).\n- Calcul numérique et ordre dans $\\mathbb{R}$ (TCL).",
    extensions:
      "- Équations et suites (1BAC Lettres).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Résoudre $3x - 9 = 0$ puis étudier le signe de $3x - 9$",
          tissageEnseignant:
            "- Rappeler le 1er degré et systématiser le tableau de signe d'un produit/quotient\n- Introduire l'équation du 2nd degré $ax^2+bx+c=0$ et les formules du discriminant $\\Delta$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. 1er degré et tableau de signe :")}\n${red("II. Équation du 2nd degré (discriminant $\\Delta$) :")}`,
          evalEnseignant:
            "- Proposer des inéquations quotients du 1er degré et des équations du 2nd degré pour les 3 cas de $\\Delta$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Dresser le tableau de signe de $A(x) = (2x - 4)(x + 3)$ et résoudre $A(x) \\le 0$.\n` +
            "2) Vérifier que $x^2 - 5x + 6 = (x - 2)(x - 3)$ puis tester la formule $\\Delta = b^2 - 4ac$ pour retrouver $2$ et $3$.",
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ :\n` +
            "1) $\\frac{x - 3}{2x + 4} \\ge 0$ ; 2) $x^2 - 7x + 10 = 0$ ; 3) $4x^2 - 12x + 9 = 0$ ; 4) $x^2 + 2x + 5 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Signe de $ax + b$ ($a \\neq 0$) :")}`,
          "• $ax + b$ s'annule en $-\\frac{b}{a}$ ; il est du **signe de $a$** pour $x > -\\frac{b}{a}$ et du **signe de $-a$** pour $x < -\\frac{b}{a}$.",
          `${red("II. Équation du 2nd degré $ax^2 + bx + c = 0$ ($a \\neq 0$) :")}`,
          `${green("Méthode du discriminant $\\Delta = b^2 - 4ac$ :")}\n` +
            "• **$\\Delta < 0$ :** Pas de solution réelle ($S = \\emptyset$).\n" +
            "• **$\\Delta = 0$ :** Une unique solution $x_0 = -\\frac{b}{2a}$ ; $ax^2+bx+c = a(x-x_0)^2$.\n" +
            "• **$\\Delta > 0$ :** Deux solutions $x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$ ; $ax^2+bx+c = a(x-x_1)(x-x_2)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Trouver les racines de $x^2 - 5x + 4 = 0$ et son signe en $x=0$ et $x=2$",
          tissageEnseignant:
            "- Établir les 3 tableaux de signe du trinôme $ax^2+bx+c$\n- Résoudre les systèmes linéaires $2 \\times 2$ par substitution, combinaison ou déterminant et traiter des problèmes",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Signe du trinôme et inéquations du 2nd degré :")}\n${red("IV. Systèmes de deux équations à deux inconnues :")}`,
          evalEnseignant:
            "- Proposer des inéquations du 2nd degré et des problèmes économiques modélisés par un système $2 \\times 2$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre $x^2 - 5x + 4 < 0$ à l'aide du tableau de signe de $(x-1)(x-4)$.\n` +
            "2) Un libraire vend $3$ livres et $2$ cahiers pour $220\\text{ DH}$, et $2$ livres et $5$ cahiers pour $220\\text{ DH}$. Trouver le prix d'un livre et celui d'un cahier.",
          `${red("Application :")} 1) Résoudre : $-2x^2 + 3x + 2 \\ge 0$ et $x^2 - 4x + 6 > 0$.\n` +
            "2) Résoudre le système : $\\begin{cases} 2x + 3y = 13 \\\\ 5x - 2y = 4 \\end{cases}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Signe du trinôme $ax^2 + bx + c$ :")}`,
          "• Si $\\Delta < 0$ : toujours du signe de $a$. • Si $\\Delta = 0$ : signe de $a$ (nul en $x_0$).\n" +
            "• Si $\\Delta > 0$ ($x_1 < x_2$) : signe de $a$ à l'**extérieur** des racines, signe contraire **entre** $x_1$ et $x_2$.",
          `${red("IV. Systèmes linéaires $2 \\times 2$ :")}`,
          "Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, on utilise la substitution, la combinaison linéaire ou le déterminant $D = ab' - a'b$. Si $D \\neq 0$, solution unique $x = \\frac{cb'-c'b}{D}$ et $y = \\frac{ac'-a'c}{D}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre : $2x^2 - 7x + 3 = 0$ ; $x^2 - 9 \\le 0$ ; $-x^2 + 3x - 2 > 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre $\\begin{cases} 4x + 3y = 11 \\\\ 2x - 5y = -14 \\end{cases}$ puis vérifier graphiquement.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Un rectangle a un périmètre de $26\\text{ m}$ et une aire de $40\\text{ m}^2$. Exprimer sa largeur $y$ en fonction de $x$, obtenir une équation du 2nd degré et trouver ses dimensions.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TCL-S2-04 : Statistiques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Organiser une série statistique discrète ou continue (classes) en tableau (effectifs, ECC, fréquences, FCC).\n- Représenter graphiquement une série : diagramme en bâtons, circulaire, histogramme et polygone des effectifs.\n- Calculer les paramètres de position : mode, moyenne arithmétique et médiane.\n- Calculer et interpréter les paramètres de dispersion : étendue, écart moyen, variance $V$ et écart-type $\\sigma$.",
    programContents:
      "- Séries discrètes et regroupées en classes.\n- Représentations graphiques (bâtons, circulaire, histogramme, polygone).\n- Paramètres de position (mode, moyenne, médiane) et de dispersion (étendue, écart moyen, variance, écart-type).",
    pedagogicalGuidelines:
      "S'appuyer sur des données économiques, géographiques et scolaires du Maroc. Utiliser la formule simplifiée $V = \\overline{x^2} - \\bar{x}^2$ et l'usage de la calculatrice. La statistique à deux variables (nuage de points, moindres carrés) relève de la 2BAC Sciences Économiques.",
    prerequisites:
      "- Statistique (3AC) et pourcentages.",
    extensions:
      "- Dénombrement et probabilités / indices (1BAC / 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Calculer le centre des classes $[10; 14[$ et $[14; 18[$",
          tissageEnseignant:
            "- Consolider les tableaux statistiques (discrets et continus) et le tracé d'histogrammes et polygones\n- Calculer moyenne, mode et médiane",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Tableaux, graphiques et paramètres de position :")}\n${green("- Rappels (ECC, FCC, histogramme, polygone) :")}\n${green("- Moyenne, mode et médiane :")}`,
          evalEnseignant:
            "- Proposer un tableau en classes avec tracé d'histogramme et calcul des paramètres de position",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les salaires journaliers (en DH) de $50$ ouvriers sont :\n` +
            `<table border="1" cellpadding="4" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Classe</th><th>$[80;100[$</th><th>$[100;120[$</th><th>$[120;140[$</th><th>$[140;160[$</th></tr><tr><td>Effectif $n_i$</td><td>$10$</td><td>$18$</td><td>$14$</td><td>$8$</td></tr></table>` +
            "1) Dresser la ligne des centres $c_i$ et des ECC.\n" +
            "2) Calculer la moyenne $\\bar{x}$ et préciser la classe modale et la classe médiane." +
            ggbBlock({
              type: "chart",
              chartType: "histogram",
              title: "Salaires journaliers (en DH)",
              caption: "Histogramme des effectifs par tranche",
              labels: ["[80;100[", "[100;120[", "[120;140[", "[140;160["],
              values: [10, 18, 14, 8],
              color: "#2563eb",
            }),
          `${red("Application :")} Pour la série des notes $8$ ($4$), $10$ ($7$), $12$ ($10$), $15$ ($6$), $18$ ($3$), déterminer $\\bar{x}$, le mode et la médiane.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Paramètres de position et graphiques :")}`,
          "• **Moyenne :** $\\bar{x} = \\frac{1}{N} \\sum n_i x_i$ (en classes, $x_i$ est remplacé par le centre $c_i = \\frac{a+b}{2}$).\n" +
            "• **Mode :** valeur (ou classe) de plus grand effectif.\n" +
            "• **Médiane :** valeur partageant la série ordonnée en deux moitiés (repérée par $\\text{ECC} \\ge \\frac{N}{2}$).\n" +
            "• **Polygone des effectifs :** ligne brisée reliant les sommets des rectangles (ou centres) de l'histogramme.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler l'étendue de deux séries de même moyenne : $(10;11;12)$ et $(2;11;20)$",
          tissageEnseignant:
            "- Introduire l'écart moyen $e$, la variance $V$ et l'écart-type $\\sigma = \\sqrt{V}$\n- Présenter la formule pratique de Koenig $V = \\frac{\\sum n_i x_i^2}{N} - \\bar{x}^2$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Paramètres de dispersion :")}\n${green("- Étendue et écart moyen :")}\n${green("- Variance $V$ et écart-type $\\sigma$ :")}`,
          evalEnseignant:
            "- Proposer une comparaison de dispersion complète entre deux séries à l'aide de $\\bar{x}$ et $\\sigma$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Deux groupes ont la même moyenne $\\bar{x} = 12$ sur $4$ notes :\n` +
            "• Groupe A : $11 ; 12 ; 12 ; 13$ $\\quad$ • Groupe B : $5 ; 9 ; 15 ; 19$.\n" +
            "Calculer pour chacun la moyenne des écarts $|x_i - \\bar{x}|$, puis la variance $V = \\frac{1}{4}\\sum (x_i - \\bar{x})^2$ et $\\sigma = \\sqrt{V}$.",
          `${red("Application :")} On donne : $x_i : 10, 12, 14, 16$ d'effectifs $2, 5, 2, 1$. Calculer $\\bar{x}$, l'écart moyen, $V$ et $\\sigma$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Paramètres de dispersion :")}`,
          `${green("Définitions :")} Soit $\\bar{x}$ la moyenne d'une série de total $N$ :\n` +
            "• **Étendue :** $x_{\\max} - x_{\\min}$.\n" +
            "• **Écart moyen :** $e = \\frac{1}{N} \\sum n_i |x_i - \\bar{x}|$.\n" +
            "• **Variance ($V$) :** $V = \\frac{1}{N} \\sum n_i (x_i - \\bar{x})^2 = \\left(\\frac{1}{N} \\sum n_i x_i^2\\right) - \\bar{x}^2$.\n" +
            "• **Écart-type ($\\sigma$) :** $\\sigma = \\sqrt{V}$. *(Plus $\\sigma$ est petit, plus la série est homogène autour de $\\bar{x}$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer moyenne, écart moyen, variance et écart-type de la série : $4 ; 7 ; 9 ; 10 ; 10$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Répartition des âges dans une association : $[15;20[$ ($8$), $[20;25[$ ($14$), $[25;30[$ ($12$), $[30;35[$ ($6$). Tracer l'histogramme, puis calculer $\\bar{x}$ et $\\sigma$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Deux candidats $A$ et $B$ ont obtenu $\\bar{x}_A = 13{,}5$ ($\\sigma_A = 1{,}2$) et $\\bar{x}_B = 13{,}5$ ($\\sigma_B = 4{,}1$). Interpréter et comparer la régularité de leurs résultats.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TCL-S2-05 : Généralités sur les fonctions numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Généralités sur les fonctions numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer l'ensemble de définition $D_f$ d'une fonction simple (polynôme, quotient, racine).\n- Calculer et lire graphiquement des images, des antécédents et résoudre graphiquement $f(x)=k$ ou $f(x) \\le g(x)$.\n- Étudier la parité d'une fonction et interpréter la symétrie de sa courbe.\n- Étudier le sens de variation d'une fonction à l'aide du taux de variation et dresser son tableau de variations.\n- Représenter les fonctions de référence $x \\mapsto ax^2$ et $x \\mapsto \\frac{a}{x}$.",
    programContents:
      "- Notion de fonction, domaine de définition $D_f$, représentation graphique.\n- Lecture graphique : images, antécédents, équations/inéquations.\n- Parité (fonction paire / impaire) et sens de variation (taux de variation, extrema).\n- Fonctions usuelles : affine, $x \\mapsto ax^2$ (parabole) et $x \\mapsto \\frac{a}{x}$ (hyperbole).",
    pedagogicalGuidelines:
      "Insister sur la lecture graphique (courbes démographiques, coûts, courbes usuelles). Ne pas utiliser de dérivées ni de limites (réservées à la 1BAC).",
    prerequisites:
      "- Fonctions linéaires et affines (3AC).\n- Repère dans le plan et équations/inéquations.",
    extensions:
      "- Limites et dérivation de polynômes et fonctions homographiques (1BAC Lettres).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Calculer l'image de $-2$ par $f(x) = 3x^2 - 1$",
          tissageEnseignant:
            "- Définir domaine de définition $D_f$ (interdiction division par $0$ et racine négative) et courbe représentative $(C_f)$\n- Entraîner à la lecture graphique (image, antécédent, $f(x) \\ge 0$, intersection)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Domaine de définition et représentation graphique :")}\n${red("II. Parité et symétries de $(C_f)$ :")}`,
          evalEnseignant:
            "- Proposer des recherches de $D_f$, tests de parité et lectures sur graphique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $f(x) = \\frac{2x + 1}{x - 3}$ et $g(x) = \\sqrt{x - 2}$.\n` +
            "1) Pour quelle(s) valeur(s) de $x$ ne peut-on pas calculer $f(x)$ ? Et $g(x)$ ?\n" +
            "2) Vérifier que $h(x) = x^2 - 3$ vérifie $h(-x) = h(x)$ et $k(x) = x^3 - 2x$ vérifie $k(-x) = -k(x)$.",
          `${red("Application :")} Déterminer $D_f$ et étudier la parité de :\n` +
            "$f(x) = x^2 + 4$ ; $g(x) = \\frac{3x}{x^2 + 1}$ ; $h(x) = \\frac{1}{x - 2}$ ; $u(x) = \\sqrt{6 - 2x}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ensemble de définition $D_f$ :")}`,
          "• $D_f$ est l'ensemble des réels $x$ ayant une image $f(x)$ : un dénominateur ne doit jamais s'annuler ; l'expression sous une racine carrée doit être $\\ge 0$.\n" +
            "• La courbe $(C_f)$ est l'ensemble des points $M(x; f(x))$ avec $x \\in D_f$.",
          `${red("II. Parité d'une fonction :")}`,
          "Si $D_f$ est symétrique par rapport à $0$ ($x \\in D_f \\implies -x \\in D_f$) :\n" +
            "• $f$ est **paire** ssi $\\forall x \\in D_f, f(-x) = f(x)$ : $(C_f)$ est symétrique par rapport à l'**axe des ordonnées**.\n" +
            "• $f$ est **impaire** ssi $\\forall x \\in D_f, f(-x) = -f(x)$ : $(C_f)$ est symétrique par rapport à l'**origine $O$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Tracer le tableau de valeurs de $f(x) = x^2$ sur $[-2; 2]$",
          tissageEnseignant:
            "- Définir fonction croissante, décroissante et extrema sur un intervalle via le taux de variation $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$\n- Étudier et tracer les deux courbes de référence : parabole $y = ax^2$ et hyperbole $y = \\frac{a}{x}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Variations, taux de variation et extrema :")}\n${red("IV. Fonctions usuelles ($ax^2$ et $\\frac{a}{x}$) :")}`,
          evalEnseignant:
            "- Proposer des études de variations avec tableau de variations et des tracés de parabole/hyperbole",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $f(x) = x^2 - 1$ et $g(x) = \\frac{2}{x}$.` +
            ggbBlock({
              type: "plot",
              caption: "Parabole y = x^2 - 1 et hyperbole y = 2/x",
              xMin: -4,
              xMax: 4,
              yMin: -4,
              yMax: 5,
              grid: true,
              functions: [
                { expr: "x^2 - 1", label: "f(x)=x^2-1", color: "#2563eb" },
                { expr: "2 / x", label: "g(x)=2/x", color: "#dc2626" },
              ],
            }) +
            "1) Calculer le taux de variation de $f$ entre deux réels distincts $x_1, x_2$ : $T = x_1 + x_2$. En déduire les variations de $f$ sur $[0; +\\infty[$ et $]-\\infty; 0]$.\n" +
            "2) Lire graphiquement l'intersection des deux courbes ($x \\approx 1{,}5$).",
          `${red("Application :")} Dresser le tableau de variations puis tracer la courbe de $f(x) = -2x^2$ sur $[-2; 2]$ et $g(x) = \\frac{4}{x}$ sur $[-4; 0[ \\cup ]0; 4]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Variations et extrema :")}`,
          "• Soit $T = \\frac{f(x_1) - f(x_2)}{x_1 - x_2}$ ($x_1 \\neq x_2$ sur $I$) : si $T \\ge 0$ partout sur $I$, $f$ est **croissante** sur $I$ ; si $T \\le 0$, $f$ est **décroissante** sur $I$.",
          `${red("IV. Parabole ($x \\mapsto ax^2$) et hyperbole ($x \\mapsto \\frac{a}{x}$) :")}`,
          "• **$f(x) = ax^2$ ($a \\neq 0$) :** Paire, courbe appelée **parabole** de sommet $O(0;0)$. Si $a > 0$, décroissante sur $]-\\infty;0]$ puis croissante sur $[0;+\\infty[$ (minimum $0$ en $0$). Si $a < 0$, sens inverse (maximum $0$).\n" +
            "• **$g(x) = \\frac{a}{x}$ ($a \\neq 0$) :** Définie sur $\\mathbb{R}^*$, impaire, courbe appelée **hyperbole** de centre $O$. Si $a > 0$, strictement décroissante sur $]-\\infty; 0[$ et sur $]0; +\\infty[$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner le domaine de définition de $f(x) = \\frac{x+2}{x^2-9}$ et $g(x) = \\sqrt{3x-6}$ puis tester leur parité.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Étudier les variations de $f(x) = 3x^2 - 1$ par le taux de variation sur $]-\\infty; 0]$ et $[0; +\\infty[$, dresser son tableau de variations et tracer $(C_f)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Tracer dans un même repère $(C_f): y = x^2$ et $(D): y = x + 2$. Résoudre graphiquement puis algébriquement $x^2 = x + 2$ et $x^2 \\le x + 2$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // TCL-S2-06 : La droite dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La droite dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Placer des points, vérifier l'appartenance d'un point à une droite et tracer une droite donnée par son équation.\n- Déterminer l'équation réduite ($y = mx + p$) ou cartésienne ($ax + by + c = 0$) d'une droite passant par deux points ou dirigée par un coefficient directeur.\n- Reconnaître deux droites parallèles ou perpendiculaires à partir de leurs équations.\n- Interpréter graphiquement la solution d'un système $2\\times 2$ et régionner le plan par une inéquation $ax+by+c \\ge 0$.",
    programContents:
      "- Repère du plan et coordonnées d'un point.\n- Équation réduite et cartésienne d'une droite.\n- Parallélisme et perpendicularité de deux droites.\n- Interprétation graphique d'un système et régionnement du plan.",
    pedagogicalGuidelines:
      "Rester concret et graphique, en reliant constamment équation de droite, résolution graphique de systèmes linéaires et lecture de droites économiques (coût/recette). Produit scalaire, projection et homothétie sont hors programme en TCL.",
    prerequisites:
      "- Repère dans le plan et équation réduite (3AC).\n- Systèmes d'équations (TCL S1).",
    extensions:
      "- Programmation linéaire et analyse (1BAC Lettres / Économie).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Tracer dans un repère la droite $y = 2x - 1$",
          tissageEnseignant:
            "- Réactiver le coefficient directeur $m = \\frac{y_B - y_A}{x_B - x_A}$ et passer à l'équation cartésienne $ax + by + c = 0$\n- Traiter les droites parallèles aux axes ($x = k$ et $y = k$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équation d'une droite et tracé :")}\n${green("- Équation réduite ($y = mx + p$) et cas particuliers :")}\n${green("- Équation cartésienne ($ax + by + c = 0$) :")}`,
          evalEnseignant:
            "- Proposer des recherches d'équations de droites et tests d'alignement de points",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthonormé, on place $A(1; 3)$ et $B(3; -1)$.\n` +
            "1) Calculer le coefficient directeur $m$ et l'ordonnée à l'origine $p$ de $(AB)$.\n" +
            "2) Vérifier que $(AB)$ s'écrit aussi $2x + y - 5 = 0$. Le point $C(4; -3)$ appartient-il à $(AB)$ ?",
          `${red("Application :")} 1) Déterminer l'équation réduite puis cartésienne de la droite $(EF)$ avec $E(-2; 1)$ et $F(4; 4)$.\n` +
            "2) Tracer les droites $(D_1) : y = -x + 3$, $(D_2) : 2x - 3y + 6 = 0$ et $(D_3) : x = 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équation d'une droite dans le plan :")}`,
          "• Toute droite non verticale admet une **équation réduite** $y = mx + p$ avec $m = \\frac{y_B - y_A}{x_B - x_A}$ (pente) et $p$ l'ordonnée à l'origine.\n" +
            "• Une droite verticale passant par $x_0$ a pour équation **$x = x_0$** ; une droite horizontale a pour équation **$y = y_0$**.\n" +
            "• Plus généralement, toute droite admet une **équation cartésienne** $ax + by + c = 0$ ($a$ et $b$ non tous deux nuls).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Trouver la pente de la parallèle à $y = 3x - 2$ passant par $(0; 4)$",
          tissageEnseignant:
            "- Énoncer les critères de parallélisme ($m=m'$) et de perpendicularité ($mm'=-1$)\n- Relier graphiquement l'intersection de deux droites aux systèmes $2 \\times 2$ et le demi-plan aux inéquations",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Positions relatives et interprétation d'un système :")}\n${green("- Parallélisme ($m = m'$) et perpendicularité ($mm' = -1$) :")}\n${green("- Système et régionnement du plan :")}`,
          evalEnseignant:
            "- Proposer un exercice liant résolution graphique d'un système et régionnement par inéquations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On trace $(D_1) : 2x + y = 5$ et $(D_2) : x - y = 1$.` +
            ggbBlock({
              type: "plot",
              caption: "Intersection de (D1): y=5-2x et (D2): y=x-1 en I(2; 1)",
              xMin: -1,
              xMax: 5,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "5 - 2*x", label: "D1", color: "#2563eb" },
                { expr: "x - 1", label: "D2", color: "#dc2626" },
              ],
            }) +
            "1) Lire les coordonnées du point d'intersection $I$ et vérifier qu'elles résolvent le système.\n" +
            "2) Tester le point $O(0;0)$ dans $2x + y - 5 < 0$ pour identifier le demi-plan solution.",
          `${red("Application :")} 1) Déterminer l'équation de la droite $(D')$ perpendiculaire à $(D): y = 2x + 1$ passant par $A(4; 3)$.\n` +
            "2) Résoudre graphiquement $\\begin{cases} x + y = 4 \\\\ x - 2y = 1 \\end{cases}$, puis hachurer la région $x + y \\le 4$ et $y \\ge 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Parallélisme, perpendicularité et systèmes :")}`,
          "Soient $(D) : y = mx + p$ et $(D') : y = m'x + p'$ :\n" +
            "• **$(D) // (D') \\iff m = m'$** (même coefficient directeur).\n" +
            "• **$(D) \\perp (D') \\iff m \\times m' = -1$** (produit des pentes égal à $-1$).",
          `${green("Systèmes et régionnement :")}\n` +
            "• Les solutions d'un système de 2 équations sont les coordonnées des points d'intersection des deux droites associées.\n" +
            "• Pour $ax + by + c \\ge 0$, on trace la droite frontière $(D)$ puis on teste un point (ex : $O(0;0)$) pour identifier le demi-plan solution.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner l'équation réduite de la parallèle à $y = -\\frac{1}{2}x + 4$ passant par $A(2; 5)$, puis de la perpendiculaire passant par $B(1; -3)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $A(1; 2)$, $B(4; 5)$ et $C(7; 8)$. Déterminer $(AB)$ et vérifier si $C$ est aligné avec $A$ et $B$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un repère orthonormé, tracer les droites $(D_1) : x + 2y = 8$ et $(D_2) : 2x + y = 7$. Trouver leur intersection $I$, puis déterminer graphiquement la région vérifiant $x \\ge 0, y \\ge 0, x+2y \\le 8, 2x+y \\le 7$.",
        ].join("<br><br>")
      ),
    ],
  },
];
