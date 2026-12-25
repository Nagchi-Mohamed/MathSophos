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

export const FICHES_2AC_S1: FicheSeedRecord[] = [
  // =========================================================================
  // 2AC-S1-01 : Les nombres rationnels (Présentation) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les nombres rationnels (Présentation)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la définition d'un nombre rationnel $\\frac{a}{b}$ ($a\\in\\mathbb{Z}$, $b\\in\\mathbb{Z}^*$) et reconnaître que tout entier ou décimal relatif est un rationnel.\n- Déterminer le signe d'un nombre rationnel et écrire tout rationnel avec un dénominateur positif.\n- Utiliser la propriété fondamentale d'égalité $\\frac{a}{b}=\\frac{c}{d} \\text{ équivaut à } ad=bc$ pour trouver une inconnue ou vérifier une égalité.\n- Simplifier un nombre rationnel pour obtenir sa forme irréductible.\n- Réduire deux nombres rationnels au même dénominateur et les comparer.",
    programContents:
      "- Introduction et définition d'un nombre rationnel ($\\frac{a}{b}$, $a \\in \\mathbb{Z}, b \\in \\mathbb{Z}^*$).\n- Signe d'un nombre rationnel et nombres rationnels opposés.\n- Égalité de deux nombres rationnels ($\\frac{a}{b}=\\frac{c}{d} \\text{ équivaut à } ad=bc$) et simplification.\n- Réduction au même dénominateur positif et comparaison.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de la 2AC, motiver l'extension des fractions positives aux nombres rationnels à l'aide de quotients d'entiers relatifs et de la résolution de $b \\cdot x = a$. Montrer que tout entier relatif et tout décimal relatif est un rationnel. Respecter strictement la limite du programme : les nombres irrationnels ($\\sqrt{2}$, $\\pi$) relèvent de la 3AC.",
    prerequisites:
      "- Nombres en écriture fractionnaire (1AC).\n- Règle des signes du quotient de deux décimaux relatifs.\n- Comparaison et simplification de fractions positives.",
    extensions:
      "- Opérations ($+$, $-$, $\\times$, $\\div$) sur les nombres rationnels (2AC S1).\n- Équations dans $\\mathbb{Q}$ et ordre des rationnels (2AC S2).\n- Nombres réels et théorème de Thalès (3AC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $\\frac{-12}{4}$ ; $\\frac{-15}{-3}$ ; écrire $0{,}25$ sous forme de fraction",
          tissageEnseignant:
            "- Proposer l'activité sur les quotients d'entiers relatifs et l'écriture de décimaux relatifs en fractions\n- Définir un nombre rationnel $\\frac{a}{b}$ ($b \\neq 0$) et souligner les cas particuliers (entiers, décimaux, $0$)\n- Dégager la règle du signe d'un rationnel",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Notion de nombre rationnel :")}\n${green("- Définition et notation :")}\n${green("- Remarques (entiers et décimaux sont rationnels) :")}\n${red("II. Signe d'un nombre rationnel :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'écriture fractionnaire de décimaux et la détermination des signes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Compléter par le nombre qui convient :\n` +
            "$4 \\times (\\dots) = -12$ ; $(-5) \\times (\\dots) = 35$ ; $(-3) \\times (\\dots) = -7$.\n" +
            "2) Peut-on écrire les nombres $-6$, $0{,}75$ et $-1{,}25$ sous la forme $\\frac{a}{b}$ avec $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$ ?",
          `${red("Application :")} 1) Écrire chacun des nombres suivants sous forme $\\frac{a}{b}$ ($a \\in \\mathbb{Z}, b \\in \\mathbb{Z}^*$) :\n` +
            "$-7$ ; $0{,}35$ ; $-2{,}4$ ; $0$ ; $12{,}5$.\n" +
            "2) Déterminer le signe de chacun des rationnels puis réécrire avec un dénominateur positif :\n" +
            "$\\frac{-5}{7}$ ; $\\frac{-4}{-9}$ ; $\\frac{11}{-3}$ ; $-\\frac{-2}{5}$ ; $\\frac{-8}{-13}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Notion de nombre rationnel :")}`,
          `${green("Définition :")} Un **nombre rationnel** est le quotient d'un entier relatif $a$ par un entier relatif non nul $b$ ($b \\neq 0$). Il s'écrit $\\frac{a}{b}$ ($a$ est le **numérateur**, $b$ le **dénominateur**).`,
          `${green("Remarques essentielles :")}\n` +
            "• Tout entier relatif $n$ est un nombre rationnel car $n = \\frac{n}{1}$ (ex : $-5 = \\frac{-5}{1}$).\n" +
            "• Tout nombre décimal relatif est un nombre rationnel (ex : $-1{,}25 = \\frac{-125}{100} = \\frac{-5}{4}$).\n" +
            "• **La division par $0$ est impossible :** le dénominateur $b$ n'est jamais nul.",
          `${red("II. Signe d'un nombre rationnel :")}`,
          `${green("Propriété :")} Soit $\\frac{a}{b}$ un nombre rationnel ($b \\neq 0$) :\n` +
            "• Si $a$ et $b$ ont **le même signe**, alors $\\frac{a}{b} \\ge 0$ : $\\frac{-a}{-b} = \\frac{a}{b}$.\n" +
            "• Si $a$ et $b$ ont **des signes contraires**, alors $\\frac{a}{b} \\le 0$ : $\\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b}$.\n" +
            `${green("Exemples :")} $\\frac{-3}{-8} = \\frac{3}{8} > 0$ ; $\\frac{7}{-5} = \\frac{-7}{5} = -\\frac{7}{5} < 0$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Simplifier $\\frac{24}{36}$ et réécrire $\\frac{5}{-8}$ avec dénominateur positif",
          tissageEnseignant:
            "- Faire conjecturer la propriété d'égalité par produits en croix ($ad = bc$)\n- Formaliser la simplification par un diviseur commun non nul $k$ jusqu'à la forme irréductible",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Égalité et simplification de deux rationnels :")}\n${green("- Propriété fondamentale ($\\frac{a}{b}=\\frac{c}{d} \\text{ équivaut à } ad=bc$) :")}\n${green("- Règle de simplification et exemples :")}`,
          evalEnseignant:
            "- Proposer des recherches d'inconnue $x$ par produit en croix et des simplifications complètes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Vérifier que $\\frac{-6}{8} = -0{,}75$ et $\\frac{9}{-12} = -0{,}75$. Calculer $(-6)\\times(-12)$ puis $8\\times 9$. Que constate-t-on ?\n` +
            "2) Diviser numérateur et dénominateur de $\\frac{-42}{56}$ par un même entier pour obtenir le plus petit dénominateur positif possible.",
          `${red("Application :")} 1) Déterminer le nombre $x$ dans chaque cas : $\\frac{x}{12} = \\frac{-5}{4}$ ; $\\frac{-7}{x} = \\frac{21}{-15}$ ; $\\frac{6}{-9} = \\frac{-10}{x}$.\n` +
            "2) Simplifier pour rendre irréductible : $\\frac{-24}{36}$ ; $\\frac{-45}{-75}$ ; $\\frac{28 \\times (-15)}{-35 \\times 12}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Égalité et simplification :")}`,
          `${green("Propriété fondamentale (Produit en croix) :")} Pour tous entiers $a, c \\in \\mathbb{Z}$ et $b, d \\in \\mathbb{Z}^*$ :\n` +
            "$$\\frac{a}{b} = \\frac{c}{d} \\text{ équivaut à } a \\times d = b \\times c$$\n" +
            `${green("Exemple :")} Si $\\frac{x}{12} = \\frac{-5}{4}$, alors $4 \\times x = 12 \\times (-5) = -60$, donc $x = \\frac{-60}{4} = -15$.`,
          `${green("Règle de simplification :")} Un nombre rationnel ne change pas si on multiplie ou divise son numérateur et son dénominateur par un **même nombre entier relatif non nul $k$** :\n` +
            "$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k} = \\frac{a \\div k}{b \\div k}$$\n" +
            `${green("Exemples :")} $\\frac{-36}{48} = \\frac{-36 \\div 12}{48 \\div 12} = \\frac{-3}{4}$ ; $\\frac{-45}{-75} = \\frac{45 \\div 15}{75 \\div 15} = \\frac{3}{5}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Placer $\\frac{-3}{2}$ et $\\frac{1}{2}$ sur une droite graduée",
          tissageEnseignant:
            "- Faire comparer des rationnels de signes contraires, puis de même signe via la mise au même dénominateur positif\n- Travailler le repérage sur une droite graduée",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Réduction au même dénominateur et comparaison :")}\n${green("- Méthode en 3 cas :")}\n${green("- Droite graduée et exemples :")}`,
          evalEnseignant:
            "- Proposer des classements dans l'ordre croissant/décroissant de rationnels négatifs",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne les nombres rationnels : $\\frac{-5}{6}$ ; $\\frac{7}{-9}$ ; $\\frac{1}{3}$ ; $\\frac{-3}{2}$.` +
            ggbBlock({
              type: "numberline",
              caption: "Placement et ordre des nombres rationnels sur une droite graduée",
              min: -2,
              max: 1.5,
              step: 0.5,
              points: [
                { value: -1.5, label: "-3/2", color: "#dc2626" },
                { value: -0.833, label: "-5/6", color: "#2563eb" },
                { value: -0.778, label: "-7/9", color: "#15803d" },
                { value: 0.333, label: "1/3", color: "#9333ea" },
              ],
            }) +
            "1) Écrire $\\frac{-5}{6}$ et $\\frac{7}{-9}$ avec un dénominateur positif égal à $18$, puis les comparer.\n" +
            "2) Ranger les quatre rationnels dans l'ordre croissant.",
          `${red("Application :")} 1) Comparer : $\\frac{-7}{12}$ et $\\frac{-5}{8}$ ; $\\frac{3}{-4}$ et $\\frac{-11}{16}$ ; $-1{,}4$ et $\\frac{-7}{5}$.\n` +
            "2) Ranger dans l'ordre décroissant : $\\frac{-2}{3}$ ; $\\frac{5}{-6}$ ; $\\frac{1}{4}$ ; $\\frac{-7}{12}$ ; $-1$.",
        ].join("<br><br>"),
        cours: [
          `${red("IV. Réduction au même dénominateur et comparaison :")}`,
          `${green("Méthode de comparaison :")}\n` +
            "1) **Signes contraires :** tout rationnel positif est strictement supérieur à tout rationnel négatif.\n" +
            "2) **Même signe :** on écrit les deux rationnels avec un **même dénominateur positif** (de préférence le plus petit multiple commun), puis on les range dans le **même ordre que leurs numérateurs**.",
          `${green("Exemples résolus :")}\n` +
            "• Comparons $\\frac{-7}{12}$ et $\\frac{-5}{8}$ : le PPCM de $12$ et $8$ est $24$. On a $\\frac{-7}{12} = \\frac{-14}{24}$ et $\\frac{-5}{8} = \\frac{-15}{24}$. Or $-14 > -15$, donc $\\frac{-7}{12} > \\frac{-5}{8}$.\n" +
            "• Comme $\\frac{3}{-4} = \\frac{-12}{16}$ et $-12 < -11$, on a $\\frac{3}{-4} < \\frac{-11}{16}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 1 : « Les nombres rationnels (Présentation) »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Les nombres rationnels (Présentation) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 1 : « Les nombres rationnels (Présentation) »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Les nombres rationnels (Présentation) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Simplifier au maximum : $A = \\frac{-54}{72}$ ; $B = \\frac{-84}{-126}$ ; $C = \\frac{125}{-200}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer l'entier relatif $x$ dans chaque égalité : $\\frac{x}{18} = \\frac{-7}{6}$ ; $\\frac{24}{x} = \\frac{-8}{5}$ ; $\\frac{x - 1}{4} = \\frac{-9}{12}$.\n" +
            "• **Exercice 3 :** Ranger dans l'ordre croissant : $\\frac{-5}{4}$ ; $\\frac{7}{-6}$ ; $\\frac{-13}{12}$ ; $\\frac{2}{-3}$ ; $0$ ; $-\\frac{4}{3}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Trouver une fraction égale à $\\frac{-3}{5}$ dont la somme du numérateur et du dénominateur vaut $14$. *(Indice : poser $\\frac{-3k}{5k}$.)*",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S1-02 : Les nombres rationnels (Somme/Différence) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les nombres rationnels (Somme/Différence)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Additionner et soustraire deux nombres rationnels de même dénominateur ou de dénominateurs différents.\n- Utiliser l'opposé d'un nombre rationnel et calculer une somme algébrique.\n- Utiliser la commutativité et l'associativité de l'addition pour regrouper astucieusement des termes.\n- Supprimer des parenthèses ou des crochets dans une somme algébrique de rationnels.",
    programContents:
      "- Addition de deux nombres rationnels (dénominateurs égaux puis différents).\n- Opposé d'un nombre rationnel et propriétés de l'addition.\n- Soustraction de deux nombres rationnels.\n- Sommes algébriques et suppression des parenthèses.",
    pedagogicalGuidelines:
      "Habituer les élèves à simplifier d'abord chaque rationnel (et rendre positifs les dénominateurs) avant de calculer le plus petit dénominateur commun. Éviter les sommes inutilement lourdes.",
    prerequisites:
      "- Présentation et comparaison des nombres rationnels (2AC).\n- Addition et soustraction des décimaux relatifs (1AC).",
    extensions:
      "- Produit et quotient des nombres rationnels.\n- Équations dans $\\mathbb{Q}$ et calcul littéral.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer : $\\frac{3}{5} + \\frac{4}{5}$ ; $\\frac{5}{6} - \\frac{1}{3}$ ; $-7 + 12$",
          tissageEnseignant:
            "- Étendre la règle d'addition des fractions aux nombres négatifs (même dénominateur puis dénominateurs différents)\n- Insister sur la mise au dénominateur positif minimal",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Addition de deux nombres rationnels :")}\n${green("- Cas 1 : même dénominateur :")}\n${green("- Cas 2 : dénominateurs différents :")}`,
          evalEnseignant:
            "- Proposer des additions avec dénominateurs multiples ou premiers entre eux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un réservoir perd $\\frac{2}{5}$ de sa capacité le matin et reçoit $\\frac{1}{4}$ l'après-midi. Traduire la variation par $\\frac{-2}{5} + \\frac{1}{4}$ et calculer cette somme.\n` +
            "2) Calculer $\\frac{-5}{7} + \\frac{2}{7}$ puis proposer une règle pour $\\frac{a}{b} + \\frac{c}{b}$ et $\\frac{a}{b} + \\frac{c}{d}$.",
          `${red("Application :")} Calculer et simplifier le résultat :\n` +
            "$A = \\frac{-7}{9} + \\frac{4}{9}$ ; $B = \\frac{-5}{6} + \\frac{7}{8}$ ; $C = -2 + \\frac{5}{3}$ ; $D = \\frac{3}{-5} + \\frac{-7}{10}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Addition de deux nombres rationnels :")}`,
          `${green("Règle 1 (Même dénominateur) :")} Pour tous entiers $a, c \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$ :\n` +
            "$$\\frac{a}{b} + \\frac{c}{b} = \\frac{a + c}{b}$$",
          `${green("Règle 2 (Dénominateurs différents) :")} On commence par écrire les deux rationnels avec un **même dénominateur positif** (de préférence le PPCM des dénominateurs), puis on applique la règle 1 :\n` +
            "$$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$$\n" +
            `${green("Exemples résolus :")}\n` +
            "* $\\frac{-5}{6} + \\frac{7}{8} = \\frac{-20}{24} + \\frac{21}{24} = \\frac{1}{24}$ ($\\text{PPCM}(6; 8) = 24$).\n" +
            "* $-2 + \\frac{5}{3} = \\frac{-6}{3} + \\frac{5}{3} = \\frac{-1}{3}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Donner l'opposé de $\\frac{-3}{7}$ et calculer $\\frac{5}{4} + \\left(-\\frac{5}{4}\\right)$",
          tissageEnseignant:
            "- Définir l'opposé d'un rationnel et la soustraction comme addition de l'opposé\n- Entraîner à la commutativité et associativité pour le regroupement astucieux",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Opposé et soustraction de deux rationnels :")}\n${green("- Propriétés de l'addition (commutativité, associativité, opposé) :")}\n${green("- Règle de soustraction et exemples :")}`,
          evalEnseignant:
            "- Proposer des soustractions avec signes $-$ et des regroupements astucieux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer $x = \\frac{5}{6} - \\frac{7}{6}$ et $y = \\frac{5}{6} + \\left(-\\frac{7}{6}\\right)$. Que remarque-t-on ?\n` +
            "2) Calculer astucieusement : $S = \\frac{3}{7} + \\frac{5}{9} + \\left(-\\frac{3}{7}\\right) + \\frac{4}{9}$.",
          `${red("Application :")} Calculer et simplifier :\n` +
            "$E = \\frac{5}{12} - \\frac{7}{8}$ ; $F = -\\frac{3}{4} - \\left(-\\frac{5}{6}\\right)$ ; $G = \\frac{7}{11} - 3$ ; $H = -\\frac{2}{5} + \\frac{3}{4} + \\frac{7}{5} - \\frac{11}{4}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Propriétés de l'addition et soustraction :")}`,
          `${green("Propriétés :")} Pour tous nombres rationnels $x, y, z$ :\n` +
            "• $x + y = y + x$ (commutativité) et $(x + y) + z = x + (y + z)$ (associativité) et $x + 0 = x$.\n" +
            "• Tout rationnel $\\frac{a}{b}$ admet un unique **opposé** noté $-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b}$ tel que $\\frac{a}{b} + \\left(-\\frac{a}{b}\\right) = 0$.",
          `${green("Règle (Soustraction) :")} Soustraire un nombre rationnel revient à **ajouter son opposé** :\n` +
            "$$\\frac{a}{b} - \\frac{c}{d} = \\frac{a}{b} + \\left(-\\frac{c}{d}\\right) = \\frac{ad - bc}{bd}$$\n" +
            `${green("Exemple :")} $-\\frac{3}{4} - \\left(-\\frac{5}{6}\\right) = -\\frac{3}{4} + \\frac{5}{6} = \\frac{-9 + 10}{12} = \\frac{1}{12}$.` +
            ggbBlock({
              type: "numberline",
              title: "Addition de rationnels : -3/4 + 5/6 = 1/12",
              min: -1,
              max: 0.5,
              step: 0.25,
              points: [
                { value: -0.75, label: "-3/4", color: "#dc2626" },
                { value: 0, label: "0", color: "#0f172a" },
                { value: 0.083, label: "+1/12", color: "#15803d" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Piège classique : on n'additionne jamais les dénominateurs ($\\frac{a}{b} + \\frac{c}{d} \\neq \\frac{a+c}{b+d}$). Toujours réduire d'abord au même dénominateur positif.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Réduire : $-(x - 3) + (2x - 5)$",
          tissageEnseignant:
            "- Travailler la suppression des parenthèses précédées de $+$ ou $-$ sur des sommes algébriques de rationnels\n- Traiter les expressions à parenthèses emboîtées",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Somme algébrique et parenthèses :")}\n${green("- Règles de suppression :")}\n${green("- Méthode et exemples :")}`,
          evalEnseignant:
            "- Proposer des simplifications de sommes algébriques par deux méthodes (calcul intérieur puis suppression)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer deux méthodes pour calculer $K = \\frac{4}{5} - \\left(\\frac{4}{5} - \\frac{2}{9}\\right)$ et $L = -\\frac{7}{3} + \\left(\\frac{1}{4} + \\frac{7}{3}\\right)$.\n` +
            "Dans quel cas la suppression des parenthèses rend-elle le calcul plus rapide ?",
          `${red("Application :")} Calculer astucieusement :\n` +
            "$M = \\frac{5}{8} - \\left(\\frac{3}{4} + \\frac{5}{8}\\right)$ ; $N = \\left(\\frac{2}{3} - \\frac{5}{7}\\right) - \\left(\\frac{2}{7} - \\frac{1}{3}\\right)$ ; $P = \\frac{3}{2} - \\left[1 - \\left(\\frac{1}{2} - \\frac{1}{3}\\right)\\right]$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Somme algébrique et suppression des parenthèses :")}`,
          `${green("Règles :")} Pour tous nombres rationnels $a, b, c$ :\n` +
            "• **Signe $+$ devant la parenthèse :** $a + (b - c) = a + b - c$ (on conserve les signes).\n" +
            "• **Signe $-$ devant la parenthèse :** $a - (b - c) = a - b + c$ (on change le signe de chaque terme à l'intérieur).\n" +
            `${green("Exemple résolu :")} $\\left(\\frac{2}{3} - \\frac{5}{7}\\right) - \\left(\\frac{2}{7} - \\frac{1}{3}\\right) = \\frac{2}{3} - \\frac{5}{7} - \\frac{2}{7} + \\frac{1}{3} = \\left(\\frac{2}{3} + \\frac{1}{3}\\right) - \\left(\\frac{5}{7} + \\frac{2}{7}\\right) = 1 - 1 = 0$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 2 : « Les nombres rationnels (Somme/Différence) »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Les nombres rationnels (Somme/Différence) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 2 : « Les nombres rationnels (Somme/Différence) »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Les nombres rationnels (Somme/Différence) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer : $A = \\frac{-3}{8} + \\frac{5}{12}$ ; $B = \\frac{7}{15} - \\frac{4}{5}$ ; $C = -\\frac{5}{9} - \\frac{7}{6}$ ; $D = 3 - \\frac{7}{4}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Calculer en supprimant les parenthèses puis en regroupant : $E = \\frac{11}{13} - \\left(\\frac{5}{4} + \\frac{11}{13}\\right) + \\frac{9}{4}$.\n" +
            "• **Exercice 3 :** Sachant que $a = -\\frac{2}{3}$, $b = \\frac{5}{6}$ et $c = -\\frac{3}{4}$, calculer $a + b - c$ et $a - (b + c)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Un réservoir contient de l'eau : on en retire $\\frac{1}{3}$ le matin puis $\\frac{2}{5}$ l'après-midi.\n" +
            "  $1)$ Quelle fraction de la capacité totale a été retirée ?\n" +
            "  $2)$ Quelle fraction reste-t-il le soir ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S1-03 : Les nombres rationnels (Produit/Quotient) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les nombres rationnels (Produit/Quotient)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit de deux ou plusieurs nombres rationnels en gérant le signe et en simplifiant avant de multiplier.\n- Connaître la définition et l'existence de l'inverse d'un rationnel non nul, et distinguer inverse et opposé.\n- Calculer le quotient de deux nombres rationnels et simplifier une fraction étagée.\n- Respecter les priorités opératoires dans un enchaînement des quatre opérations sur les rationnels.",
    programContents:
      "- Produit de deux et plusieurs nombres rationnels ; propriétés de la multiplication.\n- Inverse d'un nombre rationnel non nul.\n- Quotient de deux nombres rationnels.\n- Enchaînement des quatre opérations et fractions composées.",
    pedagogicalGuidelines:
      "Insister fortement sur la distinction entre l'opposé ($-a$, somme nulle) et l'inverse ($\\frac{1}{a}$, produit égal à $1$, qui n'existe que pour $a \\neq 0$). Entraîner systématiquement à déterminer le signe du produit dès le début puis à factoriser pour simplifier avant de multiplier.",
    prerequisites:
      "- Somme et différence des rationnels (2AC).\n- Multiplication et division des fractions positives (1AC).\n- Règle des signes.",
    extensions:
      "- Les puissances d'exposant entier relatif (2AC).\n- Calcul littéral et équations dans $\\mathbb{Q}$ (2AC S2).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Simplifier : $\\frac{14}{21}$ ; donner le signe de $(-3)\\times 5 \\times (-2)$",
          tissageEnseignant:
            "- Étendre la multiplication des fractions aux relatifs\n- Enseigner la stratégie en 3 temps : Signe $\\to$ Simplification $\\to$ Produit\n- Rappeler les propriétés ($1$, $0$, $-1$, commutativité)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit de nombres rationnels :")}\n${green("- Règle et méthode de simplification croisée :")}\n${green("- Produit de plusieurs facteurs et propriétés :")}`,
          evalEnseignant:
            "- Proposer des produits de 2 et 3 rationnels nécessitant une décomposition préalable",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un champ rectangulaire mesure $\\frac{7}{4}\\text{ hm}$ sur $\\frac{2}{5}\\text{ hm}$. Calculer son aire.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Aire du rectangle : (7/4) × (2/5) = 14/20 = 7/10 hm²",
              xRange: [-0.4, 2.3],
              yRange: [-0.3, 0.9],
              points: {
                A: { x: 0, y: 0, hidden: true },
                B: { x: 1.75, y: 0, hidden: true },
                C: { x: 1.75, y: 0.4, hidden: true },
                D: { x: 0, y: 0.4, hidden: true },
              },
              polygons: [{ points: ["A", "B", "C", "D"], fill: "#bfdbfe", fillOpacity: 0.55, stroke: "#1d4ed8" }],
              segments: [
                { from: [0, 0.55], to: [1.75, 0.55], arrowBoth: true, label: "7/4 hm" },
                { from: [-0.2, 0], to: [-0.2, 0.4], arrowBoth: true, label: "2/5 hm" },
              ],
            }) +
            "2) En appliquant la règle des signes, calculer $\\frac{-3}{5} \\times \\frac{10}{-9}$ et $(-14) \\times \\frac{-3}{21}$.",
          `${red("Application :")} Calculer et donner sous forme irréductible :\n` +
            "$A = \\frac{-15}{8} \\times \\frac{12}{-25}$ ; $B = (-18) \\times \\frac{5}{27}$ ; $C = \\frac{-7}{12} \\times \\frac{9}{14} \\times \\frac{-8}{3}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit de nombres rationnels :")}`,
          `${green("Règle :")} Le produit de deux nombres rationnels $\\frac{a}{b}$ et $\\frac{c}{d}$ ($b \\neq 0, d \\neq 0$) est :\n` +
            "$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$",
          `${green("Méthode efficace (Signe + Simplification) :")} 1) Compter les facteurs négatifs pour fixer le signe du produit. 2) Décomposer et simplifier haut/bas **avant** de multiplier.\n` +
            `${green("Exemples résolus :")}\n` +
            "* $A = \\frac{-15}{8} \\times \\frac{12}{-25} = +\\frac{3 \\times 5 \\times 4 \\times 3}{4 \\times 2 \\times 5 \\times 5} = \\frac{9}{10}$.\n" +
            "* $B = (-18) \\times \\frac{5}{27} = -\\frac{9 \\times 2 \\times 5}{9 \\times 3} = -\\frac{10}{3}$.",
          `${green("Propriétés :")} La multiplication est commutative et associative. De plus : $x \\times 1 = x$, $x \\times 0 = 0$ et $x \\times (-1) = -x$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Compléter : $4 \\times \\dots = 1$ ; $\\frac{-2}{5} \\times \\dots = 1$",
          tissageEnseignant:
            "- Introduire l'inverse et clarifier le tableau comparatif Opposé / Inverse\n- Établir la règle du quotient et traiter les écritures à deux étages $\\frac{\\frac{a}{b}}{\\frac{c}{d}}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Inverse et quotient de deux nombres rationnels :")}\n${green("- Définition de l'inverse :")}\n${green("- Règle du quotient et fractions étagées :")}`,
          evalEnseignant:
            "- Proposer des calculs d'inverses et des divisions sous les deux écritures ($\\div$ et barre de fraction)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Trouver $x$ tel que $\\frac{3}{7} \\times x = 1$, $(-5) \\times x = 1$ et $\\frac{-4}{9} \\times x = 1$.\n` +
            "2) Comparer $\\frac{-2}{3} \\div \\frac{5}{4}$ et $\\frac{-2}{3} \\times \\frac{4}{5}$.",
          `${red("Application :")} 1) Donner l'opposé puis l'inverse de : $\\frac{-5}{8}$ ; $-4$ ; $0{,}25$ ; $\\frac{1}{7}$.\n` +
            "2) Calculer : $D = \\frac{-7}{10} \\div \\frac{21}{-15}$ ; $E = (-6) \\div \\frac{9}{4}$ ; $F = \\frac{\\frac{-8}{9}}{4}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Inverse et quotient :")}`,
          `${green("Définition (Inverse) :")} Deux rationnels non nuls sont **inverses** lorsque leur produit vaut **$1$**. L'inverse de $\\frac{a}{b}$ ($a\\neq 0, b\\neq 0$) est $\\frac{b}{a}$ ; l'inverse de $a \\neq 0$ est $\\frac{1}{a}$. *(Le nombre $0$ n'a pas d'inverse.)*`,
          `${green("Règle du quotient :")} Diviser par un nombre rationnel non nul revient à **multiplier par son inverse** :\n` +
            "$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} \\times \\frac{d}{c} \\quad (b \\neq 0, c \\neq 0, d \\neq 0)$$\n" +
            `${green("Exemple :")} $D = \\frac{-7}{10} \\div \\frac{21}{-15} = \\frac{-7}{10} \\times \\frac{-15}{21} = +\\frac{7 \\times 3 \\times 5}{2 \\times 5 \\times 3 \\times 7} = \\frac{1}{2}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Donner l'ordre de priorité dans $\\frac{1}{2} + \\frac{3}{4} \\times \\frac{2}{9}$",
          tissageEnseignant:
            "- Mobiliser les quatre opérations et la distributivité $k(a+b) = ka+kb$ dans $\\mathbb{Q}$\n- Calculer des expressions contenant des barres de fractions composées",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Enchaînement des quatre opérations et distributivité :")}\n${green("- Priorités opératoires dans $\\mathbb{Q}$ :")}\n${green("- Exemples de fractions composées :")}`,
          evalEnseignant:
            "- Proposer des calculs enchaînés complets mêlant additions, produits et divisions",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un élève veut calculer $G = \\frac{3}{4} - \\frac{5}{4} \\times \\frac{8}{15}$ et $H = \\frac{\\frac{2}{3} - 1}{\\frac{1}{2} + \\frac{1}{4}}$.\n` +
            "Quelles opérations doit-il effectuer en premier ?",
          `${red("Application :")} Calculer et simplifier :\n` +
            "$G = \\frac{3}{4} - \\frac{5}{4} \\times \\frac{8}{15}$ ; $H = \\frac{\\frac{2}{3} - 1}{\\frac{1}{2} + \\frac{1}{4}}$ ; $I = \\left(\\frac{5}{6} - \\frac{1}{3}\\right) \\div \\left(\\frac{1}{4} + 1\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Priorités opératoires et distributivité :")}`,
          `${green("Rappel des priorités :")} Dans une suite d'opérations avec rationnels :\n` +
            "1) On calcule d'abord à l'intérieur des **parenthèses** (et séparément le numérateur et le dénominateur d'une grande fraction).\n" +
            "2) On effectue les **multiplications et divisions** de gauche à droite.\n" +
            "3) On termine par les **additions et soustractions**.",
          `${green("Exemple résolu :")} $H = \\frac{\\frac{2}{3} - 1}{\\frac{1}{2} + \\frac{1}{4}} = \\frac{\\frac{2-3}{3}}{\\frac{2+1}{4}} = \\frac{-\\frac{1}{3}}{\\frac{3}{4}} = -\\frac{1}{3} \\times \\frac{4}{3} = -\\frac{4}{9}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 3 : « Les nombres rationnels (Produit/Quotient) »",
        "3 h",
        "Séances d’exercices (3 × 1 h)",
        [
          {
            etape: "Séance 4 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Les nombres rationnels (Produit/Quotient) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 3 : « Les nombres rationnels (Produit/Quotient) »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Les nombres rationnels (Produit/Quotient) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer : $A = \\frac{-9}{14} \\times \\frac{21}{-12}$ ; $B = \\frac{-5}{6} \\div \\frac{15}{4}$ ; $C = (-12) \\div \\frac{-8}{3}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Calculer en respectant les priorités :\n" +
            "  $D = \\frac{2}{5} + \\frac{3}{5} \\times \\left(-\\frac{10}{9}\\right)$ ; $E = \\left(\\frac{3}{4} - \\frac{5}{6}\\right) \\times \\left(\\frac{2}{5} + \\frac{3}{2}\\right)$ ; $F = \\frac{1 - \\frac{2}{3}}{1 + \\frac{2}{3}}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Un terrain a une superficie de $1200\\text{ m}^2$. On cède les $\\frac{2}{5}$ à un acheteur, puis les $\\frac{3}{4}$ du **reste** à un second. Calculer l'aire de chaque parcelle et la fraction restante.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S1-04 : Les puissances (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les puissances",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la puissance d'exposant entier relatif ($n \\in \\mathbb{Z}$) d'un nombre rationnel non nul.\n- Déterminer le signe d'une puissance selon le signe de la base et la parité de l'exposant.\n- Connaître et appliquer les cinq propriétés des puissances (même base, même exposant, puissance d'une puissance).\n- Écrire tout nombre décimal positif ou négatif en écriture scientifique $a \\times 10^p$ ($1 \\le |a| < 10, p \\in \\mathbb{Z}$) et donner son ordre de grandeur.",
    programContents:
      "- Puissance d'un rationnel à exposant entier positif puis négatif ($a^{-n} = \\frac{1}{a^n}$).\n- Signe d'une puissance.\n- Les cinq propriétés opératoires des puissances.\n- Puissances de $10$ et écriture scientifique.",
    pedagogicalGuidelines:
      "Lier l'écriture scientifique aux grandeurs physiques (distances astronomiques, taille d'atomes ou de cellules). Mettre en garde contre l'erreur classique $a^n + a^m = a^{n+m}$ et contre la confusion $(-a)^n$ vs $-a^n$. Les exposants non entiers (fractionnaires/réels) sont strictement hors programme.",
    prerequisites:
      "- Puissances d'exposant naturel (1AC).\n- Inverse et produit de nombres rationnels (2AC S1).",
    extensions:
      "- Puissances de nombres réels et écriture scientifique avec racines carrées (3AC).\n- Calcul littéral et identités remarquables.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer $(-3)^2$ ; $-3^2$ ; $\\left(\\frac{2}{5}\\right)^2$ ; $2025^0$",
          tissageEnseignant:
            "- Introduire l'exposant négatif via la suite $2^3, 2^2, 2^1, 2^0, 2^{-1}, 2^{-2}$ et la notion d'inverse\n- Établir $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$ et le tableau des signes",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Puissance à exposant entier relatif :")}\n${green("- Définitions ($a^n$, $a^0$, $a^{-n}$) :")}\n${green("- Signe d'une puissance :")}`,
          evalEnseignant:
            "- Proposer des calculs directs de puissances négatives d'entiers et de rationnels",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Observer la suite : $2^3 = 8$ ; $2^2 = 4$ ; $2^1 = 2$. En divisant à chaque étape par $2$, compléter $2^0 = \\dots$, $2^{-1} = \\dots$, $2^{-2} = \\dots$.\n` +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Puissances de 2 (exposants négatifs et positifs)",
              caption: "Passage de 2ⁿ à 2ⁿ⁻¹ en divisant par 2",
              labels: ["2⁻²", "2⁻¹", "2⁰", "2¹", "2²", "2³"],
              values: [0.25, 0.5, 1, 2, 4, 8],
              xLabel: "Puissance",
              yLabel: "Valeur",
              color: "#7c3aed",
            }) +
            "2) Vérifier que $2^3 \\times 2^{-3} = 1$, puis calculer l'inverse de $\\left(\\frac{2}{3}\\right)^2$.",
          `${red("Application :")} Calculer :\n` +
            "$\\left(-\\frac{3}{4}\\right)^2$ ; $\\left(-\\frac{2}{5}\\right)^3$ ; $5^{-2}$ ; $\\left(\\frac{4}{7}\\right)^{-1}$ ; $\\left(-\\frac{3}{2}\\right)^{-3}$ ; $(-2025)^0$ ; $-2^4$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Puissance à exposant entier relatif :")}`,
          `${green("Définitions :")} Soit $a$ un rationnel et $n$ un entier naturel :\n` +
            "• Pour $n \\ge 2$ : $a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n \\text{ facteurs}}$ ; $a^1 = a$ ; et pour $a \\neq 0$ : $a^0 = 1$.\n" +
            "• Pour $a \\neq 0$ et $n \\ge 1$, **$a^{-n}$ est l'inverse de $a^n$** :\n" +
            "$$a^{-n} = \\frac{1}{a^n} \\qquad \\text{et} \\qquad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n \\quad (a, b \\neq 0)$$",
          `${green("Signe de $a^n$ ($n \\in \\mathbb{Z}$) :")} • Si $a > 0$, $a^n > 0$. • Si $a < 0$, $a^n > 0$ si $n$ est **pair**, et $a^n < 0$ si $n$ est **impair**.\n` +
            `${green("Exemples :")} $\\left(-\\frac{3}{2}\\right)^{-3} = \\left(-\\frac{2}{3}\\right)^3 = -\\frac{8}{27}$ ; $5^{-2} = \\frac{1}{5^2} = \\frac{1}{25}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer $3^{-2}$ et $\\left(\\frac{5}{2}\\right)^{-2}$",
          tissageEnseignant:
            "- Généraliser les cinq lois des puissances aux exposants négatifs dans $\\mathbb{Z}$\n- Entraîner à simplifier des quotients littéraux $\\frac{a^m b^n}{a^p b^q}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Propriétés opératoires des puissances :")}\n${green("- Les 5 lois dans $\\mathbb{Z}$ :")}\n${green("- Exemples de simplification et mise en garde :")}`,
          evalEnseignant:
            "- Proposer des simplifications numériques et littérales utilisant simultanément les 5 règles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Écrire sous forme d'une seule puissance : $10^5 \\times 10^{-2}$ (en passant par $\\frac{1}{10^2}$) et $\\frac{3^{-2}}{3^{-5}}$.\n` +
            "2) Vérifier de même $(2^{-3})^2 = 2^{-6}$ et $4^{-2} \\times 5^{-2} = 20^{-2}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Propriétés des puissances :")}`,
          `${green("Propriétés :")} Pour tous rationnels non nuls $a, b$ et tous entiers relatifs $m, n \\in \\mathbb{Z}$ :\n` +
            "1) **Produit de même base :** $a^m \\times a^n = a^{m+n}$\n" +
            "2) **Quotient de même base :** $\\frac{a^m}{a^n} = a^{m-n}$\n" +
            "3) **Puissance d'une puissance :** $(a^m)^n = a^{m \\times n}$\n" +
            "4) **Produit de même exposant :** $a^n \\times b^n = (a \\times b)^n$\n" +
            "5) **Quotient de même exposant :** $\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n$",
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
            `${red("Application :")} Simplifier sous forme d'une puissance ou d'un produit de puissances ($a, b \\neq 0$) :\n` +
              "$A = (-7)^5 \\times (-7)^{-8}$ ; $B = \\frac{x^{-4} \\times x^7}{x^{-2}}$ ; $C = (a^{-3})^2 \\times a^8$ ;\n" +
              "$D = \\frac{12^4}{4^4}$ ; $E = \\frac{(a^2 b^{-3})^2 \\times a^{-1}}{a^5 b^{-4}}$.",
          ].join("<br><br>"),
        cours: [
            `${green("Exemples résolus :")}\n` +
              "* $A = (-7)^{5 + (-8)} = (-7)^{-3}$.\n" +
              "* $B = \\frac{x^{-4+7}}{x^{-2}} = \\frac{x^3}{x^{-2}} = x^{3 - (-2)} = x^5$.\n" +
              "* $E = \\frac{a^4 b^{-6} \\times a^{-1}}{a^5 b^{-4}} = a^{4 - 1 - 5} b^{-6 - (-4)} = a^{-2} b^{-2} = (ab)^{-2}$.",
            `${green("Mise en garde :")} Il n'existe **aucune règle** similaire pour la somme : $a^n + a^m \\neq a^{n+m}$ (ex : $2^2 + 2^3 = 4 + 8 = 12 \\neq 2^5 = 32$).`,
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer $10^4 \\times 10^{-7}$ et $3{,}45 \\times 10^{-3}$",
          tissageEnseignant:
            "- Introduire les puissances négatives de $10$ et l'écriture scientifique $a \\times 10^p$\n- Relier à des grandeurs scientifiques (atome, soleil-Terre)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Puissances de 10 et écriture scientifique :")}\n${green("- Puissances de $10$ ($10^n$ et $10^{-n}$) :")}\n${green("- Écriture scientifique et exemples :")}`,
          evalEnseignant:
            "- Proposer des conversions et des calculs fractionnaires à mettre en écriture scientifique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} La distance Terre–Soleil vaut $150\\,000\\,000\\text{ km}$ et le rayon d'un atome d'hydrogène vaut environ $0{,}000\\,000\\,000\\,053\\text{ m}$.\n` +
            "Écrire chacune de ces deux longueurs sous la forme $a \\times 10^p$ avec $1 \\le a < 10$ et $p \\in \\mathbb{Z}$.",
          `${red("Application :")} 1) Donner l'écriture scientifique de : $45\\,200$ ; $0{,}000\\,73$ ; $-890 \\times 10^{-5}$.\n` +
            "2) Calculer et donner l'écriture scientifique de $F = \\frac{3{,}6 \\times 10^5 \\times 2 \\times 10^{-3}}{1{,}2 \\times 10^{-4}}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Puissances de 10 et écriture scientifique :")}`,
          `${green("Propriété :")} Pour tout entier naturel $n \\ge 1$ :\n` +
            "$$10^n = 1\\underbrace{00\\dots 0}_{n\\text{ zéros}} \\qquad \\text{et} \\qquad 10^{-n} = \\frac{1}{10^n} = \\underbrace{0{,}00\\dots 0}_{n\\text{ zéros}}1$$",
          `${green("Définition (Écriture scientifique) :")} L'**écriture scientifique** d'un nombre décimal non nul est son écriture sous la forme :\n` +
            "$$a \\times 10^p \\quad \\text{avec } 1 \\le |a| < 10 \\text{ et } p \\in \\mathbb{Z}$$\n" +
            `${green("Exemples résolus :")} • $0{,}000\\,73 = 7{,}3 \\times 10^{-4}$ ; • $-890 \\times 10^{-5} = -8{,}9 \\times 10^2 \\times 10^{-5} = -8{,}9 \\times 10^{-3}$.\n` +
            "• $F = \\frac{3{,}6 \\times 2}{1{,}2} \\times \\frac{10^{5-3}}{10^{-4}} = 6 \\times 10^{2 - (-4)} = 6 \\times 10^6$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Les puissances »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Les puissances »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 4 : « Les puissances »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 4 : « Les puissances »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Les puissances »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer : $(-3)^{-2}$ ; $\\left(-\\frac{2}{3}\\right)^{-3}$ ; $\\left(\\frac{1}{4}\\right)^{-2} + (-2)^3$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Écrire sous forme de produit de puissances ($x, y \\neq 0$) : $G = \\frac{(x^3 y^{-2})^{-2} \\times x^4}{x^{-2} y^5}$.\n" +
            "• **Exercice 3 :** Donner l'écriture scientifique de $H = \\frac{0{,}0045 \\times 80\\,000}{0{,}012 \\times 10^3}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** La vitesse de la lumière est $3 \\times 10^8\\text{ m/s}$ et la distance Soleil–Terre est $1{,}5 \\times 10^{11}\\text{ m}$. Calculer en secondes (puis en minutes) la durée mise par la lumière pour parcourir cette distance.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S1-05 : Droites remarquables dans un triangle (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Droites remarquables dans un triangle",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la propriété d'équidistance de la médiatrice et démontrer que les trois médiatrices sont concourantes au centre du cercle circonscrit.\n- Connaître la propriété caractéristique de la bissectrice et démontrer que les trois bissectrices concourent au centre du cercle inscrit.\n- Construire les trois hauteurs d'un triangle et reconnaître l'orthocentre.\n- Construire les trois médianes et utiliser les propriétés du centre de gravité $G$ ($AG = \\frac{2}{3}AA'$ et $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$ hors programme en 2AC).",
    programContents:
      "- Médiatrices d'un triangle et cercle circonscrit (démonstration du concours).\n- Bissectrices d'un triangle et cercle inscrit.\n- Hauteurs d'un triangle et orthocentre.\n- Médianes d'un triangle et centre de gravité ($AG = \\frac{2}{3}AA'$).",
    pedagogicalGuidelines:
      "Démontrer rigoureusement le concours des médiatrices puis celui des bissectrices. Faire construire les quatre points remarquables dans des triangles variés (acutangle, rectangle, obtusangle) et observer leur alignement particulier dans un triangle isocèle. Le barycentre pondéré relève de la 1BAC.",
    prerequisites:
      "- Médiatrice, hauteur et bissectrice (1AC).\n- Cercle, tangente à un cercle et distance d'un point à une droite.",
    extensions:
      "- Théorème de la droite des milieux (2AC).\n- Triangle rectangle et cercle circonscrit (2AC S2).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler la propriété d'équidistance d'un point sur la médiatrice d'un segment",
          tissageEnseignant:
            "- Faire démontrer le concours des 3 médiatrices en un point $O$\n- Rappeler la propriété de la bissectrice et établir le concours au centre $I$ du cercle inscrit",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Médiatrices et cercle circonscrit :")}\n${red("II. Bissectrices et cercle inscrit :")}`,
          evalEnseignant:
            "- Proposer des constructions du cercle circonscrit et du cercle inscrit",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$, puis les médiatrices $(D_1)$ de $[AB]$ et $(D_2)$ de $[BC]$, sécantes en $O$.\n` +
            "1) En utilisant la propriété de la médiatrice, montrer que $OA = OB$ et $OB = OC$.\n" +
            "2) En déduire que $OA = OC$, puis conclure que $O$ appartient à la médiatrice de $[AC]$." +
            ggbBlock({
              type: "geometry",
              caption: "Médiatrices concourantes en O et cercle circonscrit à ABC",
              xRange: [-2.8, 3.8],
              yRange: [-2.4, 3.6],
              ggbCommands: [
                "A=(-1.5,-1)",
                "B=(2.8,-0.6)",
                "C=(0.5,2.4)",
                "t = Polygon(A,B,C)",
                "O = Circle(A,B,C)",
                "d1 = PerpendicularBisector(A,B)",
                "d2 = PerpendicularBisector(B,C)",
                "d3 = PerpendicularBisector(A,C)",
                "SetColor(d1,\"#dc2626\")",
                "SetColor(d2,\"#dc2626\")",
                "SetColor(d3,\"#dc2626\")",
                "SetColor(O,\"#2563eb\")",
              ],
            }),
        ].join("<br><br>"),
        cours: [
          `${red("I. Médiatrices et cercle circonscrit :")}`,
          `${green("Propriété caractéristique :")} $M$ appartient à la médiatrice de $[AB]$ si et seulement si $MA = MB$.`,
          `${green("Théorème :")} Les trois médiatrices des côtés d'un triangle $ABC$ sont **concourantes** en un point $O$ qui est le **centre du cercle circonscrit** au triangle (cercle passant par $A, B, C$).`,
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
            `${red("Application :")} Construire un triangle $EFG$ avec $EF = 6\\text{ cm}$, $EG = 5\\text{ cm}$, $FG = 4{,}5\\text{ cm}$.\n` +
              "1) Tracer ses bissectrices au compas et placer le centre $I$ du cercle inscrit.\n" +
              "2) Tracer le projeté orthogonal $H$ de $I$ sur $(EF)$, puis tracer le cercle inscrit.",
          ].join("<br><br>"),
        cours: [
            `${red("II. Bissectrices et cercle inscrit :")}`,
            `${green("Propriété caractéristique :")} Tout point de la bissectrice d'un angle est équidistant des deux côtés de cet angle.`,
            `${green("Théorème :")} Les trois bissectrices des angles d'un triangle sont **concourantes** en un point $I$ intérieur au triangle, qui est le **centre du cercle inscrit** dans le triangle (tangent aux trois côtés).`,
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Tracer la hauteur issue de $A$ dans un triangle ayant un angle obtus en $B$",
          tissageEnseignant:
            "- Réactiver les hauteurs (1AC) et démontrer le concours à l'orthocentre $H$ (ou le constater par les parallèles)\n- Étudier la position de $H$ (aigu, rectangle, obtus)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Hauteurs et orthocentre d'un triangle :")}\n${green("- Définition et théorème :")}\n${green("- Position de l'orthocentre :")}`,
          evalEnseignant:
            "- Proposer des exercices de reconnaissance de l'orthocentre pour prouver une perpendicularité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$. Par chacun des sommets $A, B, C$, tracer la parallèle au côté opposé ; elles forment un grand triangle $MNP$.\n` +
            "Que représentent les hauteurs de $ABC$ pour les côtés de $MNP$ ? En déduire qu'elles sont concourantes.",
          `${red("Application :")} Soit $EFG$ un triangle d'orthocentre $H$.\n` +
            "1) Sachant que $(EH) \\perp (FG)$ et $(FH) \\perp (EG)$, quelle droite est perpendiculaire à $(EF)$ ? Justifier.\n" +
            "2) Quel est l'orthocentre d'un triangle $IJK$ rectangle en $I$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Hauteurs et orthocentre :")}`,
          `${green("Définition :")} Une **hauteur** d'un triangle est la droite passant par un sommet et perpendiculaire à la droite portant le côté opposé.`,
          `${green("Théorème :")} Les trois hauteurs d'un triangle sont **concourantes** en un point $H$ appelé **orthocentre** du triangle.\n` +
            `${green("Cas particuliers :")}\n` +
            "• Si les trois angles sont aigus, $H$ est à l'**intérieur** du triangle.\n" +
            "• Si le triangle est rectangle en $A$, l'orthocentre $H$ est le **sommet $A$**.\n" +
            "• Si un angle est obtus, $H$ est à l'**extérieur** du triangle.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Placer le milieu de chaque côté d'un triangle $ABC$",
          tissageEnseignant:
            "- Définir une médiane et faire découvrir le concours au centre de gravité $G$ et la relation $AG = \\frac{2}{3}AA'$\n- Montrer les droites remarquables confondues dans un triangle isocèle et équilatéral",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("IV. Médianes et centre de gravité :")}\n${green("- Définition et théorème ($AG = \\frac{2}{3}AA'$) :")}\n${green("- Tableau récapitulatif et cas du triangle isocèle :")}`,
          evalEnseignant:
            "- Proposer des calculs de longueurs avec $G$ et des reconnaissances de points remarquables",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$, placer les milieux $A'$, $B'$, $C'$ de $[BC]$, $[AC]$, $[AB]$, puis tracer les segments $[AA']$, $[BB']$, $[CC']$.\n` +
            "Mesurer $AG$ et $AA'$ puis calculer $\\frac{AG}{AA'}$ et $\\frac{GA'}{AA'}$." +
            ggbBlock({
              type: "geometry",
              caption: "Médianes et centre de gravité G du triangle ABC",
              xRange: [-1, 6.2],
              yRange: [-0.8, 4.2],
              ggbCommands: [
                "A=(0,0)",
                "B=(5.2,0)",
                "C=(1.8,3.4)",
                "t = Polygon(A,B,C)",
                "M_a = Midpoint(B,C)",
                "M_b = Midpoint(A,C)",
                "M_c = Midpoint(A,B)",
                "m1 = Segment(A,M_a)",
                "m2 = Segment(B,M_b)",
                "m3 = Segment(C,M_c)",
                "G = Intersect(m1,m2)",
                "SetColor(m1,\"#16a34a\")",
                "SetColor(m2,\"#16a34a\")",
                "SetColor(m3,\"#16a34a\")",
              ],
            }),
          `${red("Application :")} Dans un triangle $MNP$, $G$ est le centre de gravité et $I$ le milieu de $[NP]$. Sachant que $MI = 9\\text{ cm}$ et $NG = 4{,}8\\text{ cm}$ ($J$ milieu de $[MP]$), calculer $MG$, $GI$ et $NJ$.`,
        ].join("<br><br>"),
        cours: [
          `${red("IV. Médianes et centre de gravité :")}`,
          `${green("Définition :")} Une **médiane** d'un triangle est la droite (ou le segment) joignant un sommet au **milieu** du côté opposé.`,
          `${green("Théorème :")} Les trois médianes d'un triangle $ABC$ sont **concourantes** en un point $G$ appelé **centre de gravité**, situé aux deux tiers de chaque médiane à partir du sommet :\n` +
            "$$AG = \\frac{2}{3} AA' \\quad ; \\quad GA' = \\frac{1}{3} AA' \\quad ; \\quad AG = 2 GA'$$",
          `${green("Remarque (Triangle isocèle / équilatéral) :")} Dans un triangle isocèle en $A$, la médiatrice, la hauteur, la médiane et la bissectrice issues de $A$ sont **confondues** en une seule droite (axe de symétrie).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 5 : « Droites remarquables dans un triangle »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Droites remarquables dans un triangle »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 5 : « Droites remarquables dans un triangle »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 5 : « Droites remarquables dans un triangle »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Droites remarquables dans un triangle »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $ABC$ est un triangle tel que $BC = 6\\text{ cm}$. $M$ est le milieu de $[BC]$, $G$ est le centre de gravité et $AG = 5\\text{ cm}$. Calculer $AM$ et $GM$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Dans un triangle $EFG$, les hauteurs issues de $E$ et $F$ se coupent en $H$. La droite $(GH)$ coupe $(EF)$ en $K$. Calculer $\\widehat{EKG}$.\n" +
            "• **Exercice 3 :** $ABC$ est isocèle en $A$ avec $\\widehat{BAC} = 40^\\circ$. La bissectrice issue de $A$ coupe $[BC]$ en $M$. Que représente $(AM)$ pour $[BC]$ ? Calculer $BM$ si $BC = 7\\text{ cm}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $ABC$ un triangle, $I$ le centre de son cercle inscrit et $O$ le centre de son cercle circonscrit.\n" +
            "  $1)$ Montrer que si $O = I$, alors $(AO)$ est à la fois médiatrice et bissectrice, donc $AB = AC$.\n" +
            "  $2)$ En déduire la nature du triangle $ABC$ lorsque $O$ et $I$ sont confondus.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2AC-S1-06 : Théorème de la droite des milieux (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Théorème de la droite des milieux",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et démontrer le théorème de la droite passant par les milieux de deux côtés d'un triangle (parallélisme et longueur moitié).\n- Utiliser le théorème réciproque partiel (milieu d'un côté + parallèle à un deuxième côté $ \\text{ donc } $ milieu du troisième côté).\n- Utiliser la proportionnalité des longueurs pour une parallèle à un côté dans un triangle ($\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$).\n- Démontrer qu'un quadrilatère est un parallélogramme ou calculer une longueur inconnue.",
    programContents:
      "- Droite passant par les milieux de deux côtés d'un triangle (Théorème 1 : parallélisme, Théorème 2 : longueur moitié).\n- Démonstration par la symétrie centrale et le parallélogramme.\n- Droite passant par le milieu d'un côté parallèlement à un autre (Théorème 3).\n- Droite parallèle à un côté d'un triangle (proportionnalité des longueurs dans un triangle).",
    pedagogicalGuidelines:
      "Démontrer rigoureusement les théorèmes 1 et 2 en construisant le symétrique $K$ de $I$ par rapport à $J$ pour former les parallélogrammes $AKCI$ et $IBCK$. Respecter les limites du programme : la configuration papillon et la réciproque complète de Thalès relèvent de la 3AC.",
    prerequisites:
      "- Symétrie centrale et propriétés du parallélogramme (1AC).\n- Médianes d'un triangle et proportionnalité.",
    extensions:
      "- Théorème de Thalès et réciproque (3AC).\n- Agrandissement et réduction dans l'espace (3AC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "1 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Citer deux critères pour montrer qu'un quadrilatère est un parallélogramme",
          tissageEnseignant:
            "- Faire conjecturer $(IJ)//(BC)$ et $IJ = \\frac{1}{2}BC$\n- Guider la démonstration complète à l'aide du symétrique $K$ de $I$ par rapport à $J$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Droite des milieux (Théorèmes directs 1 et 2) :")}\n${green("- Énoncés des théorèmes 1 et 2 :")}\n${green("- Démonstration complète :")}`,
          evalEnseignant:
            "- Proposer des applications directes de calcul de longueur et de démonstration de parallélisme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle, $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$. On note $K$ le symétrique de $I$ par rapport à $J$.` +
            ggbBlock({
              type: "geometry",
              caption: "Droite parallèle à (BC) dans ABC : cas particulier des milieux (k = 0,5)",
              xRange: [-0.8, 6.2],
              yRange: [-0.8, 3.8],
              ggbCommands: [
                "A=(2,3.2)",
                "B=(0,0)",
                "C=(5.2,0)",
                "t = Polygon(A,B,C)",
                "I = Midpoint(A,B)",
                "J = Midpoint(A,C)",
                "s1 = Segment(I,J)",
                "SetColor(s1,\"#dc2626\")",
              ],
              animation: {
                slider: "k",
                min: 0.2,
                max: 0.85,
                step: 0.05,
                speed: 0.75,
                defaultValue: 0.5,
                autoPlay: true,
                description: "Faites varier k = AI/AB : pour k = 0,5 on retrouve la droite des milieux, et pour tout k, (IJ)//(BC)",
              },
            }) +
            "1) Montrer que $AKCI$ est un parallélogramme, donc $(AI)//(CK)$ et $AI = CK$.\n" +
            "2) En déduire que $IBCK$ est un parallélogramme, puis comparer $(IJ)$ à $(BC)$ et $IJ$ à $BC$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Droite passant par les milieux de deux côtés :")}`,
          `${green("Théorème 1 (Parallélisme) :")} Dans un triangle, la droite qui passe par les **milieux de deux côtés** est **parallèle** au troisième côté.\n` +
            "*Autrement dit :* dans $ABC$, si $I$ est milieu de $[AB]$ et $J$ milieu de $[AC]$, alors **$(IJ) // (BC)$**.",
          `${green("Théorème 2 (Longueur) :")} Dans un triangle, la longueur du segment joignant les milieux de deux côtés est égale à la **moitié** de la longueur du troisième côté : **$IJ = \\frac{1}{2} BC$**.`,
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
            `${red("Application :")} Dans un triangle $EFG$, $M$ est le milieu de $[EF]$, $N$ est le milieu de $[EG]$ et $FG = 7{,}6\\text{ cm}$, $EM = 3\\text{ cm}$.\n` +
              "1) Montrer que $(MN) // (FG)$ et calculer $MN$.\n" +
              "2) Soit $P$ le milieu de $[FG]$. Montrer que $MNPE$ est un parallélogramme et calculer son périmètre si $EG = 8\\text{ cm}$.",
          ].join("<br><br>"),
        cours: [
            `${green("Démonstration (à retenir) :")} Soit $K$ le symétrique de $I$ par rapport à $J$.\n` +
              "• $J$ est le milieu commun des diagonales $[AC]$ et $[IK]$, donc $AKCI$ est un parallélogramme ; par suite $(AI)//(CK)$ et $KC = AI$.\n" +
              "• Comme $I$ est le milieu de $[AB]$, on a $IB = AI = KC$ et $(IB)//(KC)$ ; donc $IBCK$ est un parallélogramme.\n" +
              "• D'où $(IK)//(BC)$, soit $(IJ)//(BC)$, et $IK = BC$, soit $IJ = \\frac{1}{2}IK = \\frac{1}{2}BC$.",
          ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Dans $ABC$, $I$ milieu de $[AB]$, $J$ milieu de $[AC]$, $BC = 11\\text{ cm}$. Trouver $IJ$",
          tissageEnseignant:
            "- Établir le théorème 3 (milieu d'un côté + parallèle à un 2e côté $ \\text{ donc } $ milieu du 3e côté)\n- Montrer comment enchaîner les théorèmes 1 et 3 dans une figure",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Milieu d'un côté et parallèle à un deuxième côté :")}\n${green("- Théorème 3 :")}\n${green("- Exemple rédigé :")}`,
          evalEnseignant:
            "- Proposer des démonstrations où l'on prouve qu'un point est milieu d'un segment",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle, $I$ le milieu de $[AB]$. On trace par $I$ la droite parallèle à $(BC)$ qui coupe $(AC)$ en $J$.\n` +
            "1) Construire la figure et mesurer $AJ$ et $JC$. Que conjecture-t-on ?\n" +
            "2) *(Justification)* Soit $J'$ le milieu de $[AC]$. D'après le théorème 1, $(IJ')//(BC)$. Par unicité de la parallèle, que conclure pour $J$ et $J'$ ?",
          `${red("Application :")} Soit $ABCD$ un parallélogramme de centre $O$. La parallèle à $(BC)$ passant par $O$ coupe $[AB]$ en $M$.\n` +
            "1) Montrer que $M$ est le milieu de $[AB]$.\n" +
            "2) En déduire que $OM = \\frac{1}{2}BC$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Milieu d'un côté et parallèle à un deuxième côté :")}`,
          `${green("Théorème 3 :")} Dans un triangle, si une droite passe par le **milieu d'un côté** et est **parallèle à un deuxième côté**, alors elle passe par le **milieu du troisième côté**.\n` +
            "Autrement dit, dans $ABC$ : si $I$ est le milieu de $[AB]$, $J \\in (AC)$ et $(IJ) // (BC)$, alors **$J$ est le milieu de $[AC]$**.",
          `${green("Exemple rédigé :")} Dans le triangle $ABC$ de centre de parallélogramme $O$ : $O$ est le milieu de $[AC]$ et $(OM)//(BC)$ avec $M \\in [AB]$ ; d'après le Théorème 3 dans $ABC$, $M$ est le milieu de $[AB]$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Résoudre $\\frac{3}{9} = \\frac{x}{12}$",
          tissageEnseignant:
            "- Généraliser à un point $M \\in [AB]$ quelconque (autre que le milieu) avec $(MN)//(BC)$\n- Énoncer la propriété de proportionnalité des longueurs dans un triangle",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Droite parallèle à un côté dans un triangle (proportionnalité) :")}\n${green("- Propriété :")}\n${green("- Méthode et exemple de calcul de longueurs :")}`,
          evalEnseignant:
            "- Proposer des calculs de longueurs à l'aide de l'égalité des trois quotients",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un triangle $ABC$, on place $M \\in [AB]$ tel que $AM = \\frac{1}{3}AB$, et la parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$.\n` +
            "En prenant $AB = 6\\text{ cm}$, $AC = 9\\text{ cm}$ et $BC = 7{,}5\\text{ cm}$, mesurer $AN$ et $MN$, puis calculer les trois quotients $\\frac{AM}{AB}$, $\\frac{AN}{AC}$ et $\\frac{MN}{BC}$.",
          `${red("Application :")} Dans un triangle $EFG$, on donne $EF = 8\\text{ cm}$, $EG = 10\\text{ cm}$ et $FG = 6\\text{ cm}$.\n` +
            "Soit $R \\in [EF]$ avec $ER = 2\\text{ cm}$. La parallèle à $(FG)$ passant par $R$ coupe $[EG]$ en $S$. Calculer $ES$ et $RS$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Parallèle à un côté d'un triangle :")}`,
          `${green("Propriété (Proportionnalité dans le triangle) :")} Dans un triangle $ABC$, si $M \\in [AB]$, $N \\in [AC]$ (ou sur les demi-droites $[AB)$ et $[AC)$) et **$(MN) // (BC)$**, alors les longueurs des côtés des triangles $AMN$ et $ABC$ sont **proportionnelles** :\n` +
            "$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$",
          `${green("Exemple résolu (sur l'application) :")} Dans $EFG$, $R \\in [EF]$, $S \\in [EG]$ et $(RS)//(FG)$, donc $\\frac{ER}{EF} = \\frac{ES}{EG} = \\frac{RS}{FG}$, soit $\\frac{2}{8} = \\frac{ES}{10} = \\frac{RS}{6}$.\n` +
            "D'où $ES = \\frac{2 \\times 10}{8} = 2{,}5\\text{ cm}$ et $RS = \\frac{2 \\times 6}{8} = 1{,}5\\text{ cm}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 6 : « Théorème de la droite des milieux »",
        "4 h",
        "Séances d’exercices (4 × 1 h)",
        [
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Théorème de la droite des milieux »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (1 h)",
            apprenant: "- Résoudre les exercices d'entraînement en autonomie ou en binôme\n- Comparer les démarches et justifier chaque étape de calcul ou de démonstration",
            methodologie: "Binôme / Collectif",
            enseignant: "- Exploiter les exercices d'entraînement et de consolidation de la série N° 6 : « Théorème de la droite des milieux »\n- Repérer les blocages fréquents et guider les élèves",
          },
          {
            etape: "Séance 7 (1 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 6 : « Théorème de la droite des milieux »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 8 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Théorème de la droite des milieux »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $ABC$ est un triangle tel que $AB = 5\\text{ cm}$, $AC = 7\\text{ cm}$, $BC = 8\\text{ cm}$. $I, J, K$ sont les milieux respectifs de $[AB]$, $[AC]$ et $[BC]$. Calculer le périmètre du triangle $IJK$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 (Théorème de Varignon) :** Soit $ABCD$ un quadrilatère quelconque. $I, J, K, L$ sont les milieux respectifs de $[AB]$, $[BC]$, $[CD]$ et $[DA]$. Démontrer que $IJKL$ est un parallélogramme.\n" +
            "• **Exercice 3 :** Dans un triangle $MNP$, $A \\in [MN]$ avec $MA = 3\\text{ cm}$, $MN = 9\\text{ cm}$ et $MP = 12\\text{ cm}$. La parallèle à $(NP)$ passant par $A$ coupe $[MP]$ en $B$. Calculer $MB$ et $BP$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $ABC$ un triangle, $I$ le milieu de $[AB]$ et $D$ le symétrique de $B$ par rapport à $C$. La droite $(DI)$ coupe $[AC]$ en $M$. Tracer la parallèle à $(AB)$ passant par $C$ coupant $(DI)$ en $N$ et montrer que $MC = MN$ puis relier $AI$ et $CN$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
