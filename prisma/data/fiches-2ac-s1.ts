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

export const FICHES_2AC_S1: FicheSeedRecord[] = [
  // 2AC-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les nombres rationnels (Présentation)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la définition d'un nombre rationnel $\\frac{a}{b}$ ($a\\in\\mathbb{Z}$, $b\\in\\mathbb{Z}^*$).\n- Déterminer le signe d'un nombre rationnel et simplifier une écriture fractionnaire.\n- Utiliser l'égalité $\\frac{a}{b}=\\frac{c}{d} \\iff ad=bc$, réduire au même dénominateur et comparer deux nombres rationnels.",
    programContents:
      "- Introduction des nombres rationnels.\n- Signe d'un nombre rationnel.\n- Égalité de deux nombres rationnels ($\\frac{a}{b}=\\frac{c}{d} \\iff ad=bc$) et simplification.\n- Réduction au même dénominateur et comparaison.",
    pedagogicalGuidelines:
      "Montrer que tout nombre entier relatif ou décimal relatif est un nombre rationnel. Ne pas aborder les nombres irrationnels (réservés à la 3AC).",
    prerequisites:
      "- Fractions et nombres décimaux relatifs (1AC).\n- Règle des signes d'un quotient de deux entiers relatifs.",
    extensions:
      "- Opérations sur les nombres rationnels.\n- Équations et inéquations.\n- Proportionnalité et théorème de Thalès.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Proposer une activité introduisant des quotients d'entiers relatifs (températures moyennes, bilans).\n- Faire découvrir la définition et le signe d'un rationnel.",
          tracesEnseignant: `- Présenter la leçon :\n${red("1) Définition d'un nombre rationnel :")}\n${red("2) Signe d'un nombre rationnel :")}`,
          evalEnseignant:
            "- Proposer l'application sur l'identification et le signe des rationnels.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter les pointillés par le nombre relatif qui convient :\n` +
            "$4 \\times (\\dots) = -12$ ; $(-5) \\times (\\dots) = 35$ ; $(-3) \\times (\\dots) = -7$.\n" +
            "Peut-on écrire $-0{,}75$ et $-5$ sous la forme $\\frac{a}{b}$ avec $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$ ?",
          `${red("Application :")} 1) Écrire les nombres suivants sous forme $\\frac{a}{b}$ ($a \\in \\mathbb{Z}, b \\in \\mathbb{Z}^*$) : $-7$ ; $0{,}35$ ; $-2{,}4$ ; $0$.\n` +
            "2) Déterminer le signe de chacun des rationnels : $\\frac{-5}{7}$ ; $\\frac{-4}{-9}$ ; $\\frac{11}{-3}$ ; $-\\frac{-2}{5}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition d'un nombre rationnel :")}`,
          `${green("Définition :")} Un **nombre rationnel** est le quotient d'un entier relatif $a$ par un entier relatif non nul $b$ ($b \\neq 0$). Il se note $\\frac{a}{b}$ ($a$ est le numérateur et $b$ est le dénominateur).`,
          `${green("Remarques :")} • Tout nombre entier relatif $n$ est un rationnel car $n = \\frac{n}{1}$.\n` +
            "• Tout nombre décimal relatif est un rationnel (par exemple : $-1{,}25 = \\frac{-125}{100} = \\frac{-5}{4}$).\n" +
            "• Il n'existe pas de division par $0$ ($b$ est toujours non nul).",
          `${red("2) Signe d'un nombre rationnel :")}`,
          `${green("Propriété :")} Soit $\\frac{a}{b}$ un nombre rationnel ($b \\neq 0$) :\n` +
            "• Si $a$ et $b$ ont **le même signe**, alors $\\frac{a}{b}$ est **positif** : $\\frac{-a}{-b} = \\frac{a}{b}$.\n" +
            "• Si $a$ et $b$ ont **des signes contraires**, alors $\\frac{a}{b}$ est **négatif** : $\\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b}$.\n" +
            `${green("Exemples :")} $\\frac{-3}{-8} = \\frac{3}{8} > 0$ ; $\\frac{7}{-5} = \\frac{-7}{5} = -\\frac{7}{5} < 0$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire comparer des quotients par produits en croix et par mise au même dénominateur.\n- Dégager la règle d'égalité et la méthode de simplification.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Égalité et simplification :")}\n${red("4) Réduction au même dénominateur et comparaison :")}`,
          evalEnseignant:
            "- Proposer les applications sur l'égalité, la simplification et le rangement de rationnels.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Vérifier que $\\frac{-6}{8} = \\frac{9}{-12}$ et calculer $(-6)\\times(-12)$ puis $8\\times 9$. Que remarque-t-on ?\n` +
            "2) Réduire au même dénominateur positif les nombres $\\frac{-5}{6}$ et $\\frac{7}{-9}$, puis les comparer.",
          `${red("Application :")} 1) Déterminer $x$ dans chaque cas : $\\frac{x}{12} = \\frac{-5}{4}$ ; $\\frac{-7}{x} = \\frac{21}{-15}$.\n` +
            "2) Simplifier : $\\frac{-24}{36}$ ; $\\frac{-45}{-75}$.\n" +
            "3) Comparer : $\\frac{-7}{12}$ et $\\frac{-5}{8}$ ; $\\frac{3}{-4}$ et $\\frac{-11}{16}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Égalité et simplification :")} ${green("Propriété fondamentale :")}\n` +
            "Pour tout $a, c \\in \\mathbb{Z}$ et $b, d \\in \\mathbb{Z}^*$ :\n" +
            "$$\\frac{a}{b} = \\frac{c}{d} \\iff a \\times d = b \\times c$$\n" +
            `${green("Règle de simplification :")} Pour tout $k \\in \\mathbb{Z}^*$ : $\\frac{a \\times k}{b \\times k} = \\frac{a}{b}$ et $\\frac{a \\div k}{b \\div k} = \\frac{a}{b}$.\n` +
            `${green("Exemple :")} $\\frac{-36}{48} = \\frac{-3 \\times 12}{4 \\times 12} = -\\frac{3}{4}$ (fraction irréductible).`,
          `${red("4) Réduction au même dénominateur et comparaison :")}\n` +
            `${green("Méthode :")} Pour comparer deux rationnels :\n` +
            "1) S'ils sont de signes contraires, le nombre positif est le plus grand.\n" +
            "2) On les écrit avec un **même dénominateur positif** (de préférence le PPCM des dénominateurs), puis on compare leurs numérateurs.\n" +
            `${green("Exemple :")} Comparons $\\frac{-5}{6}$ et $\\frac{-7}{9}$. Le PPCM de $6$ et $9$ est $18$ : $\\frac{-5}{6} = \\frac{-15}{18}$ et $\\frac{-7}{9} = \\frac{-14}{18}$. Comme $-15 < -14$, alors $\\frac{-5}{6} < \\frac{-7}{9}$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer une série d'exercices gradués sur la droite graduée, les égalités par produits en croix, la simplification et le classement de nombres rationnels."
      ),
    ],
  },

  // 2AC-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les nombres rationnels (Somme/Différence)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Additionner et soustraire deux nombres rationnels de même dénominateur ou de dénominateurs différents.\n- Utiliser la commutativité, l'associativité et l'opposé d'un nombre rationnel.\n- Calculer des sommes algébriques et supprimer les parenthèses.",
    programContents:
      "- Somme et différence de deux nombres rationnels (dénominateurs égaux puis différents).\n- Propriétés de l'addition et opposé d'un rationnel.\n- Somme algébrique de plusieurs rationnels.",
    pedagogicalGuidelines:
      "Privilégier la recherche du plus petit multiple commun (PPCM) des dénominateurs pour simplifier les calculs avant de réduire. Éviter les expressions inutilement longues.",
    prerequisites:
      "- Présentation et comparaison des nombres rationnels.\n- Addition et soustraction des nombres décimaux relatifs (1AC).",
    extensions:
      "- Produit et quotient des rationnels.\n- Calcul littéral et équations.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Réactiver l'addition des fractions positives (1AC) et l'étendre aux nombres négatifs.\n- Dégager la règle d'addition avec dénominateurs identiques puis différents.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Addition de deux nombres rationnels :")}\n${red("2) Propriétés et opposé d'un rationnel :")}`,
          evalEnseignant:
            "- Donner des applications directes avec dénominateurs multiples ou premiers entre eux.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un élève dépense $\\frac{1}{3}$ de son argent de poche le matin et $\\frac{1}{4}$ l'après-midi. Quelle fraction a-t-il dépensée au total ?\n` +
            "2) Calculer $\\frac{-5}{7} + \\frac{2}{7}$ puis proposer une méthode pour calculer $\\frac{-2}{3} + \\frac{5}{4}$.",
          `${red("Application :")} Calculer et simplifier le résultat :\n` +
            "$A = \\frac{-7}{9} + \\frac{4}{9}$ ; $B = \\frac{-5}{6} + \\frac{7}{8}$ ; $C = -2 + \\frac{5}{3}$ ; $D = \\frac{3}{-5} + \\frac{-7}{10}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Addition de deux nombres rationnels :")}`,
          `${green("Règle 1 (même dénominateur) :")} Pour tous entiers $a, c \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$ :\n` +
            "$$\\frac{a}{b} + \\frac{c}{b} = \\frac{a + c}{b}$$",
          `${green("Règle 2 (dénominateurs différents) :")} On réduit d'abord les deux nombres rationnels au **même dénominateur positif**, puis on applique la règle 1 :\n` +
            "$$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}$$\n" +
            `${green("Exemple :")} $\\frac{-5}{6} + \\frac{7}{8} = \\frac{-20}{24} + \\frac{21}{24} = \\frac{1}{24}$ (en utilisant $\\text{PPCM}(6;8) = 24$).`,
          `${red("2) Propriétés de l'addition et opposé :")}\n` +
            "• L'addition est **commutative** ($x + y = y + x$) et **associative** ($(x+y)+z = x+(y+z)$).\n" +
            "• Tout rationnel $\\frac{a}{b}$ admet un unique **opposé** noté $-\\frac{a}{b} = \\frac{-a}{b} = \\frac{a}{-b}$ tel que $\\frac{a}{b} + \\left(-\\frac{a}{b}\\right) = 0$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Montrer que soustraire un rationnel revient à ajouter son opposé.\n- Travailler le regroupement astucieux et la suppression des parenthèses.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Soustraction de deux nombres rationnels :")}\n${red("4) Somme algébrique et parenthèses :")}`,
          evalEnseignant:
            "- Proposer des calculs enchaînés avec parenthèses et simplifications.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $x = \\frac{5}{6} - \\frac{7}{6}$ et $y = \\frac{5}{6} + \\left(-\\frac{7}{6}\\right)$. Conclure.\n` +
            "Calculer astucieusement $S = \\frac{3}{7} - \\left(\\frac{3}{7} - \\frac{5}{9}\\right)$.",
          `${red("Application :")} Calculer et simplifier :\n` +
            "$E = \\frac{5}{12} - \\frac{7}{8}$ ; $F = -\\frac{3}{4} - \\left(-\\frac{5}{6}\\right)$ ; $G = \\left(\\frac{4}{5} - \\frac{2}{3}\\right) - \\left(\\frac{1}{3} - \\frac{1}{5}\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Soustraction de deux nombres rationnels :")}`,
          `${green("Propriété :")} Soustraire un nombre rationnel revient à **ajouter son opposé** :\n` +
            "$$\\frac{a}{b} - \\frac{c}{d} = \\frac{a}{b} + \\left(-\\frac{c}{d}\\right)$$\n" +
            "En particulier, au même dénominateur : $\\frac{a}{b} - \\frac{c}{b} = \\frac{a - c}{b}$.\n" +
            `${green("Exemple :")} $-\\frac{3}{4} - \\left(-\\frac{5}{6}\\right) = -\\frac{3}{4} + \\frac{5}{6} = \\frac{-9 + 10}{12} = \\frac{1}{12}$.`,
          `${red("4) Suppression des parenthèses :")}\n` +
            "• Si une parenthèse est précédée du signe $+$, on la supprime sans changer les signes intérieurs.\n" +
            "• Si une parenthèse est précédée du signe $-$, on la supprime en **opposant chaque terme** à l'intérieur : $-(x - y + z) = -x + y - z$.\n" +
            `${green("Exemple :")} $\\frac{4}{5} - \\left(\\frac{4}{5} - \\frac{2}{9}\\right) = \\frac{4}{5} - \\frac{4}{5} + \\frac{2}{9} = \\frac{2}{9}$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de calcul de sommes algébriques, de résolution d'équations simples du type $x + \\frac{a}{b} = \\frac{c}{d}$ et des problèmes de partage."
      ),
    ],
  },

  // 2AC-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les nombres rationnels (Produit/Quotient)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit de deux ou plusieurs nombres rationnels en simplifiant avant de multiplier.\n- Déterminer l'inverse d'un nombre rationnel non nul.\n- Diviser deux nombres rationnels et respecter les priorités opératoires sur les quatre opérations.",
    programContents:
      "- Produit de deux nombres rationnels.\n- Inverse d'un nombre rationnel non nul.\n- Quotient de deux nombres rationnels.\n- Enchaînement des quatre opérations.",
    pedagogicalGuidelines:
      "Insister sur la différence entre opposé ($-a$, somme nulle) et inverse ($\\frac{1}{a}$, produit égal à $1$). Habituer l'élève à gérer d'abord le signe, puis simplifier avant d'effectuer les produits.",
    prerequisites:
      "- Addition et soustraction des nombres rationnels.\n- Multiplication et division des fractions positives (1AC).",
    extensions:
      "- Les puissances d'exposant négatif.\n- Calcul littéral et résolution d'équations.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire retrouver la règle de multiplication des fractions et l'associer à la règle des signes.\n- Montrer l'intérêt de la simplification croisée.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Produit de deux nombres rationnels :")}\n${red("2) Propriétés du produit :")}`,
          evalEnseignant:
            "- Proposer des produits de 2 et 3 facteurs rationnels avec simplification avant calcul.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un terrain rectangulaire a pour dimensions $\\frac{7}{4}\\text{ hm}$ et $\\frac{2}{5}\\text{ hm}$.\n` +
            "1) Calculer son aire.\n2) En appliquant la règle des signes, calculer $\\frac{-3}{5} \\times \\frac{10}{-9}$ et $\\left(-\\frac{4}{7}\\right) \\times 14$.",
          `${red("Application :")} Calculer et donner le résultat sous forme irréductible :\n` +
            "$A = \\frac{-15}{8} \\times \\frac{12}{-25}$ ; $B = (-18) \\times \\frac{5}{27}$ ; $C = \\frac{-7}{12} \\times \\frac{9}{14} \\times \\frac{-8}{3}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Produit de deux nombres rationnels :")}`,
          `${green("Règle :")} Le produit de deux nombres rationnels $\\frac{a}{b}$ et $\\frac{c}{d}$ ($b \\neq 0, d \\neq 0$) est le nombre rationnel égal au produit des numérateurs sur le produit des dénominateurs :\n` +
            "$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$\n" +
            `${green("Méthode efficace :")} 1) Déterminer d'abord le signe final du produit. 2) Simplifier les facteurs communs au numérateur et au dénominateur **avant** de multiplier.\n` +
            `${green("Exemple :")} $\\frac{-15}{8} \\times \\frac{12}{-25} = +\\frac{3 \\times 5 \\times 4 \\times 3}{4 \\times 2 \\times 5 \\times 5} = \\frac{9}{10}$.`,
          `${red("2) Propriétés :")}\n` +
            "• La multiplication est commutative et associative.\n" +
            "• $x \\times 1 = x$ ($1$ est neutre) ; $x \\times 0 = 0$ ($0$ est absorbant) ; $x \\times (-1) = -x$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire l'inverse par des produits égaux à $1$.\n- Établir la règle du quotient et calculer des fractions étagées.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Inverse d'un nombre rationnel non nul :")}\n${red("4) Quotient de deux nombres rationnels :")}`,
          evalEnseignant:
            "- Proposer des quotients, des écritures fractionnaires et des priorités des quatre opérations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter : $\\frac{3}{7} \\times \\dots = 1$ ; $(-5) \\times \\dots = 1$ ; $\\frac{-4}{9} \\times \\dots = 1$.\n` +
            "Comment passer d'une division par $\\frac{3}{4}$ à une multiplication ?",
          `${red("Application :")} 1) Donner l'inverse puis l'opposé de : $\\frac{-5}{8}$ ; $-4$ ; $0{,}2$.\n` +
            "2) Calculer : $D = \\frac{-7}{10} \\div \\frac{21}{-15}$ ; $E = \\frac{\\frac{2}{3} - 1}{\\frac{1}{2} + \\frac{1}{4}}$ ; $F = \\frac{3}{4} - \\frac{5}{4} \\times \\frac{8}{15}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Inverse d'un nombre rationnel non nul :")}`,
          `${green("Définition :")} Deux nombres rationnels non nuls sont **inverses** l'un de l'autre lorsque leur produit est égal à $1$.\n` +
            "L'inverse de $\\frac{a}{b}$ ($a \\neq 0, b \\neq 0$) est $\\frac{b}{a}$ ; l'inverse de $a$ ($a \\neq 0$) est $\\frac{1}{a}$.\n" +
            `${green("Attention :")} $0$ n'a pas d'inverse ! Ne pas confondre opposé ($-\\frac{2}{3}$) et inverse ($\\frac{3}{2}$) de $\\frac{2}{3}$.`,
          `${red("4) Quotient de deux nombres rationnels :")}`,
          `${green("Règle :")} Diviser par un nombre rationnel non nul revient à **multiplier par son inverse** :\n` +
            "$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{\\frac{a}{b}}{\\frac{c}{d}} = \\frac{a}{b} \\times \\frac{d}{c} \\quad (b \\neq 0, c \\neq 0, d \\neq 0)$$\n" +
            `${green("Exemple :")} $\\frac{-7}{10} \\div \\frac{21}{-15} = \\frac{-7}{10} \\times \\frac{-15}{21} = +\\frac{7 \\times 3 \\times 5}{2 \\times 5 \\times 3 \\times 7} = \\frac{1}{2}$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant les quatre opérations avec parenthèses, fractions composées et problèmes concrets."
      ),
    ],
  },

  // 2AC-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les puissances",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la puissance d'exposant entier relatif ($n \\in \\mathbb{Z}$) d'un nombre rationnel.\n- Connaître et appliquer les cinq propriétés opératoires des puissances.\n- Déterminer le signe d'une puissance selon la parité de l'exposant.\n- Écrire un nombre décimal en écriture scientifique $a \\times 10^p$ ($1 \\le |a| < 10$ ou $1 \\le a < 10$).",
    programContents:
      "- Puissance d'un nombre rationnel à exposant positif puis négatif ($a^{-n} = \\frac{1}{a^n}$).\n- Signe d'une puissance.\n- Propriétés des puissances.\n- Puissances de $10$ et écriture scientifique.",
    pedagogicalGuidelines:
      "Lier l'écriture scientifique aux grandeurs physiques (distances astronomiques, masse d'un atome). Les exposants rationnels ou réels sont strictement hors programme.",
    prerequisites:
      "- Puissances d'exposant positif (1AC).\n- Produit, quotient et inverse d'un nombre rationnel (2AC).",
    extensions:
      "- Calcul littéral et identités remarquables.\n- Racines carrées et calcul numérique en 3AC.\n- Sciences physiques (ordre de grandeur).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Rappeler les puissances positives et introduire $a^0$ et $a^{-n}$ via la division par $a$ ($10^2, 10^1, 10^0, 10^{-1}, 10^{-2}$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Puissance à exposant positif et négatif :")}\n${red("2) Signe d'une puissance :")}`,
          evalEnseignant:
            "- Proposer des calculs directs de puissances positives et négatives de rationnels.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Observer la suite : $2^3 = 8$ ; $2^2 = 4$ ; $2^1 = 2$. En divisant chaque fois par $2$, que vaut $2^0$, $2^{-1}$, $2^{-2}$ ?\n` +
            "Comparer $(-3)^2$ et $-3^2$ ; puis calculer $\\left(\\frac{2}{3}\\right)^{-2}$.",
          `${red("Application :")} Calculer :\n` +
            "$\\left(-\\frac{3}{4}\\right)^2$ ; $\\left(-\\frac{2}{5}\\right)^3$ ; $5^{-2}$ ; $\\left(\\frac{4}{7}\\right)^{-1}$ ; $\\left(-\\frac{3}{2}\\right)^{-3}$ ; $(-2025)^0$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Puissance à exposant entier relatif :")}`,
          `${green("Définition :")} Soit $a$ un nombre rationnel et $n$ un entier naturel.\n` +
            "• Si $n \\ge 2$ : $a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n \\text{ facteurs}}$ ; $a^1 = a$ ; et pour $a \\neq 0$, $a^0 = 1$.\n" +
            "• Si $a \\neq 0$ et $n \\ge 1$, la puissance d'exposant négatif est l'**inverse** de $a^n$ :\n" +
            "$$a^{-n} = \\frac{1}{a^n} \\qquad \\text{et} \\qquad \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n \\quad (a \\neq 0, b \\neq 0)$$",
          `${red("2) Signe d'une puissance :")}\n` +
            "• Si $a > 0$, alors $a^n > 0$ pour tout $n \\in \\mathbb{Z}$.\n" +
            "• Si $a < 0$, alors $a^n$ est **positif** si $n$ est **pair**, et **négatif** si $n$ est **impair**.\n" +
            `${green("Attention :")} $(-3)^4 = 81$, mais $-3^4 = -81$ !`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire conjecturer les cinq lois des puissances sur des exemples numériques avant de généraliser aux exposants dans $\\mathbb{Z}$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Propriétés des puissances :")}`,
          evalEnseignant:
            "- Entraîner à simplifier des expressions complexes du type $\\frac{a^m \\times a^n}{a^p}$ et $(ab)^n$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Écrire sous forme d'une seule puissance : $2^3 \\times 2^4$ ; $\\frac{5^7}{5^3}$ ; $(3^2)^4$ ; $2^3 \\times 5^3$.\n` +
            "2) Vérifier si ces règles restent vraies pour des exposants négatifs : $10^5 \\times 10^{-2}$ et $\\frac{3^{-2}}{3^{-5}}$.",
          `${red("Application :")} Écrire sous forme d'une seule puissance :\n` +
            "$A = (-7)^5 \\times (-7)^{-2}$ ; $B = \\frac{x^{-4} \\times x^7}{x^{-2}}$ ; $C = \\left(a^{-3}\\right)^2 \\times a^8$ ; $D = \\frac{12^4}{4^4}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Propriétés des puissances :")}`,
          `${green("Propriétés :")} Pour tous nombres rationnels non nuls $a, b$ et tous entiers relatifs $m, n \\in \\mathbb{Z}$ :\n` +
            "1) **Produit de même base :** $a^m \\times a^n = a^{m+n}$\n" +
            "2) **Quotient de même base :** $\\frac{a^m}{a^n} = a^{m-n}$\n" +
            "3) **Puissance d'une puissance :** $(a^m)^n = a^{m \\times n}$\n" +
            "4) **Produit de même exposant :** $a^n \\times b^n = (a \\times b)^n$\n" +
            "5) **Quotient de même exposant :** $\\frac{a^n}{b^n} = \\left(\\frac{a}{b}\\right)^n$",
          `${green("Mise en garde :")} Il n'existe **aucune règle** similaire pour la somme : en général $a^n + a^m \\neq a^{n+m}$ (ex. $2^2 + 2^3 = 12 \\neq 2^5 = 32$).`,
        ].join("<br><br>"),
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Travailler sur les puissances de $10$ et le passage à l'écriture scientifique à partir d'exemples de physique et d'astronomie.",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("4) Puissances de 10 et écriture scientifique :")}`,
          evalEnseignant:
            "- Proposer des conversions en écriture scientifique et des calculs avec puissances de $10$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} La distance Terre-Soleil est environ $150\\,000\\,000\\text{ km}$ et la taille d'un virus est environ $0{,}000\\,000\\,12\\text{ m}$. Écrire ces deux grandeurs à l'aide d'un nombre compris entre $1$ et $10$ (exclu) multiplié par une puissance de $10$.`,
          `${red("Application :")} 1) Donner l'écriture scientifique de : $45\\,200$ ; $0{,}000\\,73$ ; $-890 \\times 10^{-5}$.\n` +
            "2) Calculer et donner l'écriture scientifique de $E = \\frac{3{,}6 \\times 10^5 \\times 2 \\times 10^{-3}}{1{,}2 \\times 10^{-4}}$.",
        ].join("<br><br>"),
        cours: [
          `${red("4) Puissances de 10 et écriture scientifique :")}`,
          `${green("Propriété :")} Pour $n \\in \\mathbb{N}^*$ : $10^n = 1\\underbrace{00\\dots 0}_{n \\text{ zéros}}$ et $10^{-n} = \\underbrace{0{,}00\\dots 0}_{n \\text{ zéros}}1$.`,
          `${green("Définition (Écriture scientifique) :")} L'**écriture scientifique** d'un nombre décimal non nul est de la forme :\n` +
            "$$a \\times 10^p \\quad \\text{avec } 1 \\le |a| < 10 \\text{ et } p \\in \\mathbb{Z}$$\n" +
            `${green("Exemples :")} $150\\,000\\,000 = 1{,}5 \\times 10^8$ ; $-0{,}0047 = -4{,}7 \\times 10^{-3}$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de simplification littérale avec des puissances ($\\frac{a^{-2} b^3}{a^4 b^{-1}}$) et des problèmes scientifiques utilisant l'écriture scientifique."
      ),
    ],
  },

  // 2AC-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Droites remarquables dans un triangle",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et démontrer que les trois médiatrices d'un triangle sont concourantes au centre du cercle circonscrit.\n- Connaître la propriété caractéristique des bissectrices et démontrer qu'elles concourent au centre du cercle inscrit.\n- Connaître les hauteurs et l'orthocentre, les médianes et le centre de gravité $G$ ($AG = \\frac{2}{3}AA'$).",
    programContents:
      "- Médiatrices d'un triangle et cercle circonscrit.\n- Bissectrices d'un triangle et cercle inscrit.\n- Hauteurs d'un triangle et orthocentre.\n- Médianes d'un triangle et centre de gravité.",
    pedagogicalGuidelines:
      "Utiliser GeoGebra ou la symétrie / les propriétés d'équidistance pour démontrer le concours des médiatrices et des bissectrices. Le barycentre pondéré est hors programme (1BAC).",
    prerequisites:
      "- Médiatrice d'un segment, hauteur et bissectrice d'un angle (1AC).\n- Symétrie axiale et cercle.",
    extensions:
      "- Théorème de la droite des milieux.\n- Triangle rectangle et cercle circonscrit.\n- Barycentre (1BAC).",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire tracer les médiatrices puis les bissectrices d'un triangle et démontrer leur concours par équidistance.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Médiatrices et cercle circonscrit :")}\n${red("2) Bissectrices et cercle inscrit :")}`,
          evalEnseignant:
            "- Proposer des constructions de cercles circonscrits et inscrits dans différents triangles.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$, puis les médiatrices $(D_1)$ de $[AB]$ et $(D_2)$ de $[BC]$, sécantes en $O$.\n` +
            "1) Montrer que $OA = OB$ et $OB = OC$. En déduire que $O$ appartient à la médiatrice de $[AC]$.\n" +
            "2) Que représente le cercle de centre $O$ et de rayon $OA$ pour le triangle $ABC$ ?",
          `${red("Application :")} Tracer un triangle $EFG$ tel que $EF = 6\\text{ cm}$, $EG = 5\\text{ cm}$ et $FG = 4{,}5\\text{ cm}$. Construire son cercle circonscrit puis son cercle inscrit.` +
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
          `${red("1) Médiatrices et cercle circonscrit :")}`,
          `${green("Propriété (Rappel) :")} Tout point $M$ appartient à la médiatrice de $[AB]$ si et seulement si $MA = MB$.`,
          `${green("Théorème :")} Les trois médiatrices des côtés d'un triangle $ABC$ sont **concourantes** en un unique point $O$ qui est le **centre du cercle circonscrit** au triangle (cercle passant par $A$, $B$ et $C$).`,
          `${red("2) Bissectrices et cercle inscrit :")}`,
          `${green("Propriété :")} Tout point de la bissectrice d'un angle est équidistant des deux côtés de cet angle.`,
          `${green("Théorème :")} Les trois bissectrices des angles d'un triangle sont **concourantes** en un point $I$ intérieur au triangle, qui est le **centre du cercle inscrit** dans le triangle (tangent aux trois côtés).`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire l'orthocentre et le centre de gravité. Faire mesurer et vérifier la relation $AG = \\frac{2}{3} AA'$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Hauteurs et orthocentre :")}\n${red("4) Médianes et centre de gravité :")}`,
          evalEnseignant:
            "- Proposer des exercices de reconnaissance des droites remarquables et de calcul de longueurs avec $G$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer un triangle $ABC$ et placer les milieux $A'$, $B'$, $C'$ respectivement de $[BC]$, $[AC]$ et $[AB]$.\n` +
            "1) Tracer les segments $[AA']$, $[BB']$ et $[CC']$. Que remarque-t-on ?\n" +
            "2) Mesurer $AG$ et $AA'$ (où $G$ est le point d'intersection) puis calculer $\\frac{AG}{AA'}$.",
          `${red("Application :")} Dans un triangle $MNP$, $G$ est le centre de gravité et $I$ est le milieu de $[NP]$. Sachant que $MI = 9\\text{ cm}$, calculer $MG$ et $GI$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Hauteurs et orthocentre :")}`,
          `${green("Définition :")} Une **hauteur** d'un triangle est la droite passant par un sommet et perpendiculaire au côté opposé.`,
          `${green("Théorème :")} Les trois hauteurs d'un triangle sont **concourantes** en un point $H$ appelé **orthocentre** du triangle.\n` +
            `${green("Remarque :")} Si le triangle a un angle obtus, l'orthocentre $H$ se situe à l'extérieur du triangle ; s'il est rectangle, $H$ est le sommet de l'angle droit.`,
          `${red("4) Médianes et centre de gravité :")}`,
          `${green("Définition :")} Une **médiane** d'un triangle est la droite (ou le segment) joignant un sommet au **milieu** du côté opposé.`,
          `${green("Théorème :")} Les trois médianes d'un triangle $ABC$ sont **concourantes** en un point $G$ appelé **centre de gravité** du triangle, situé aux deux tiers de chaque médiane à partir du sommet :\n` +
            "$$AG = \\frac{2}{3} AA' \\quad ; \\quad BG = \\frac{2}{3} BB' \\quad ; \\quad CG = \\frac{2}{3} CC'$$" +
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
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de démonstration (par exemple montrer qu'une droite passe par un sommet ou est perpendiculaire à un côté grâce à l'orthocentre, et utiliser les propriétés dans un triangle isocèle ou équilatéral)."
      ),
    ],
  },

  // 2AC-S1-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Théorème de la droite des milieux",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître et démontrer le théorème relatif à la droite passant par les milieux de deux côtés d'un triangle (parallélisme et longueur moitié).\n- Appliquer le théorème sur la droite passant par le milieu d'un côté parallèlement à un autre.\n- Utiliser le théorème de la droite parallèle à un côté dans un triangle (initiation à Thalès : $\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$).",
    programContents:
      "- Droite passant par les milieux de deux côtés d'un triangle.\n- Longueur du segment joignant les milieux de deux côtés.\n- Droite passant par le milieu d'un côté et parallèle à un deuxième côté.\n- Droite parallèle à un côté d'un triangle (proportionnalité des longueurs).",
    pedagogicalGuidelines:
      "Démontrer le théorème direct des milieux à l'aide de la symétrie centrale et du parallélogramme. La configuration papillon de Thalès est réservée à la 3AC.",
    prerequisites:
      "- Symétrie centrale et parallélogramme (1AC).\n- Médianes d'un triangle.",
    extensions:
      "- Théorème de Thalès et réciproque (3AC).\n- Agrandissement et réduction.",
    didacticTools: TOOLS_COLLEGE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Faire conjecturer le parallélisme et le rapport $\\frac{1}{2}$ puis guider la démonstration à l'aide du symétrique de $I$ par rapport à $J$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Droite des milieux (Théorème direct et longueur) :")}\n${green("- Démonstration :")}`,
          evalEnseignant:
            "- Proposer des exercices pour démontrer qu'un quadrilatère est un parallélogramme (théorème de Varignon) ou calculer des longueurs.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle, $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$. Soit $K$ le symétrique de $I$ par rapport à $J$.\n` +
            "1) Montrer que $AKCI$ est un parallélogramme. En déduire que $(AI)//(CK)$ et $AI = CK$.\n" +
            "2) En déduire que $IBCK$ est un parallélogramme, puis conclure sur $(IJ)$ et $(BC)$, et comparer $IJ$ et $BC$." +
            ggbBlock({
              type: "geometry",
              caption: "Théorème de la droite des milieux dans ABC",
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
            }),
          `${red("Application :")} Dans un triangle $EFG$, $M$ est le milieu de $[EF]$, $N$ est le milieu de $[EG]$ et $FG = 7{,}6\\text{ cm}$.\n` +
            "1) Montrer que $(MN) // (FG)$.\n2) Calculer la longueur $MN$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Droite passant par les milieux de deux côtés :")}`,
          `${green("Théorème 1 (Parallélisme) :")} Dans un triangle, la droite qui passe par les **milieux de deux côtés** est **parallèle** au troisième côté.\n` +
            "Autrement dit : dans un triangle $ABC$, si $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$, alors $(IJ) // (BC)$.",
          `${green("Théorème 2 (Longueur) :")} Dans un triangle, la longueur du segment joignant les milieux de deux côtés est égale à la **moitié** de la longueur du troisième côté :\n` +
            "$$IJ = \\frac{1}{2} BC$$",
          `${green("Démonstration (synthèse) :")} Soit $K$ le symétrique de $I$ par rapport à $J$. Comme $J$ est le milieu commun de $[AC]$ et $[IK]$, $AKCI$ est un parallélogramme, donc $(AK)//(CK)$ et $KC = AI = IB$. Ainsi $IBCK$ est un parallélogramme, d'où $(IK)//(BC)$, soit $(IJ)//(BC)$, et $IK = BC$, donc $IJ = \\frac{1}{2}IK = \\frac{1}{2}BC$.`,
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Traiter le théorème réciproque partiel (milieu + parallèle) puis l'élargir au cas général d'une parallèle quelconque à un côté du triangle.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Milieu d'un côté et parallèle à un autre côté :")}\n${red("3) Parallèle à un côté dans un triangle :")}`,
          evalEnseignant:
            "- Proposer des calculs de rapports de longueurs et des démonstrations qu'un point est milieu.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un triangle $ABC$, $I$ est le milieu de $[AB]$. La droite parallèle à $(BC)$ passant par $I$ coupe $(AC)$ en $J$. Que semble être $J$ pour $[AC]$ ?\n` +
            "Plus généralement, si $M \\in [AB]$ et $N \\in [AC]$ avec $(MN)//(BC)$, mesurer $AM, AB, AN, AC, MN, BC$ et comparer les quotients $\\frac{AM}{AB}$, $\\frac{AN}{AC}$ et $\\frac{MN}{BC}$.",
          `${red("Application :")} Soit $ABC$ un triangle avec $AB = 6\\text{ cm}$, $AC = 9\\text{ cm}$ et $BC = 7{,}5\\text{ cm}$. Soit $M \\in [AB]$ tel que $AM = 2\\text{ cm}$. La parallèle à $(BC)$ passant par $M$ coupe $[AC]$ en $N$. Calculer $AN$ et $MN$.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Milieu et parallèle :")}`,
          `${green("Théorème 3 :")} Dans un triangle, si une droite passe par le **milieu d'un côté** et est **parallèle à un deuxième côté**, alors elle passe par le **milieu du troisième côté**.\n` +
            "Dans $ABC$ : si $I$ est milieu de $[AB]$, $J \\in (AC)$ et $(IJ)//(BC)$, alors $J$ est le milieu de $[AC]$.",
          `${red("3) Parallèle à un côté dans un triangle :")}`,
          `${green("Propriété (Thalès dans le triangle) :")} Dans un triangle $ABC$, si $M \\in (AB)$, $N \\in (AC)$ (ou sur les côtés $[AB]$ et $[AC]$) et $(MN) // (BC)$, alors les longueurs des côtés des triangles $AMN$ et $ABC$ sont proportionnelles :\n` +
            "$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$" +
            `${green("Exemple :")} Avec $AM = 2$, $AB = 6$, $AC = 9$ : $\\frac{2}{6} = \\frac{AN}{9}$, donc $AN = \\frac{2 \\times 9}{6} = 3\\text{ cm}$.`,
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des problèmes géométriques mobilisant successivement la droite des milieux, les parallélogrammes et l'égalité des rapports de longueurs dans le triangle."
      ),
    ],
  },
];
