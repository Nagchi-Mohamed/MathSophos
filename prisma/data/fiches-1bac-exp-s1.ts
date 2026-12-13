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
const STREAM = "SC_EXPERIMENTAL";
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC Sc. Exp";

export const FICHES_1BAC_EXP_S1: FicheSeedRecord[] = [
  // =========================================================================
  // 1EXP-S1-01 : Notions de logique (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser les quantificateurs ($\\forall, \\exists$) et les connecteurs logiques ($\\neg, \\land, \\lor, \\implies, \\iff$) et déterminer la négation d'une proposition.\n- Pratiquer les modes de raisonnement usuels : déduction directe, contre-exemple, contraposition, disjonction des cas, absurde et récurrence.",
    programContents:
      "- Propositions, fonctions propositionnelles, quantificateurs ($\\forall, \\exists$).\n- Opérations logiques : négation, conjonction, disjonction, implication, équivalence et lois de Morgan.\n- Raisonnements : déduction directe, équivalences successives, contre-exemple, contraposition, disjonction des cas, absurde et récurrence.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de la 1ère Bac Sc. Expérimentales, la logique doit être abordée comme un outil de rigueur et de rédaction à travers des exemples mathématiques concrets (calcul algébrique, ordre, géométrie). On évitera tout exposé axiomatique ou théorique abstrait sur les tables de vérité complexes.",
    prerequisites: "- Calcul algébrique, équations et ordre dans $\\mathbb{R}$ (TC).",
    extensions:
      "- Suites numériques (raisonnement par récurrence), étude de fonctions, trigonométrie et géométrie.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Déterminer la valeur de vérité de : « $\\sqrt{9} = 3$ » et « Pour tout $x \\in \\mathbb{R}$, $x^2 > 0$ »",
          tissageEnseignant:
            "- Introduire proposition, fonction propositionnelle et les quantificateurs $\\forall$ et $\\exists$\n- Énoncer la règle de négation d'une proposition quantifiée et l'importance de l'ordre",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions et quantificateurs :")}\n${green("- Proposition et fonction propositionnelle :")}\n${green("- Quantificateurs $\\forall, \\exists$ et négation :")}`,
          evalEnseignant: "- Faire traduire des phrases françaises en écriture quantifiée puis les nier",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer le sens et la valeur de vérité des deux propositions :\n` +
            "$(P) : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; y > x$ $\\quad$ et $\\quad$ $(Q) : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}),\\; y > x$.\n" +
            "Que conclure sur la permutation de $\\forall$ et $\\exists$ ?",
          `${red("Application :")} 1) Écrire à l'aide des quantificateurs puis donner la valeur de vérité :\n` +
            "• « Tout réel positif admet une racine carrée réelle » ;\n" +
            "• « L'équation $x^2 - 4x + 5 = 0$ admet au moins une solution réelle ».\n" +
            "2) Donner la négation de : $(\\forall x \\in \\mathbb{R})(\\exists n \\in \\mathbb{N}),\\; x < n$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions et quantificateurs :")}`,
          `${green("1) Définitions :")} Une **proposition** est un énoncé mathématique qui a un sens et qui est soit Vrai ($V$), soit Faux ($F$), jamais les deux à la fois.\n` +
            "Une **fonction propositionnelle** $P(x)$ dépend d'une variable $x \\in E$ et devient une proposition dès qu'on fixe $x$ ou qu'on quantifie $x$ :\n" +
            "• **Quantificateur universel ($\\forall$) :** $(\\forall x \\in E),\\; P(x)$ se lit « pour tout $x \\in E$, $P(x)$ ».\n" +
            "• **Quantificateur existentiel ($\\exists$) :** $(\\exists x \\in E),\\; P(x)$ se lit « il existe au moins un $x \\in E$ tel que $P(x)$ » ; $\\exists !$ signifie « il existe un unique ».",
          `${green("2) Négation et ordre des quantificateurs :")}\n` +
            "• La négation de $(\\forall x \\in E),\\; P(x)$ est $(\\exists x \\in E),\\; \\overline{P(x)}$.\n" +
            "• La négation de $(\\exists x \\in E),\\; P(x)$ est $(\\forall x \\in E),\\; \\overline{P(x)}$.\n" +
            "• On peut permuter deux $\\forall$ ou deux $\\exists$, mais jamais $\\forall x \\exists y$ et $\\exists y \\forall x$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Donner la négation de : $(\\forall x \\in \\mathbb{R}),\\; x^2 + 1 \\ge 2$",
          tissageEnseignant:
            "- Définir les connecteurs $\\neg P$, $P \\land Q$, $P \\lor Q$, $P \\implies Q$ et $P \\iff Q$\n- Préciser condition nécessaire, condition suffisante, réciproque et contraposée",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Opérations logiques :")}\n${green("- Connecteurs $\\neg, \\land, \\lor, \\implies, \\iff$ :")}\n${green("- Lois de Morgan et négation de l'implication :")}`,
          evalEnseignant: "- Vérifier que les élèves savent nier une conjonction, une disjonction et une implication",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Compléter la table de vérité de $P \\implies Q$ et celle de $\\overline{P} \\lor Q$.\n` +
            "En déduire une écriture simple de $\\overline{P \\implies Q}$ et comparer $(P \\implies Q)$ avec $(\\overline{Q} \\implies \\overline{P})$.",
          `${red("Application :")} 1) Déterminer la valeur de vérité de :\n` +
            "• $(2 + 3 = 6) \\implies (4 > 1)$ ; $\\qquad$ • $(\\forall x \\in \\mathbb{R}),\\; (x > 2 \\implies x^2 > 4)$.\n" +
            "2) Donner la négation de : $(\\forall x \\in \\mathbb{R}),\\; (x^2 \\ge 1 \\iff x \\ge 1 \\text{ ou } x \\le -1)$.\n" +
            "3) Résoudre par équivalences successives dans $\\mathbb{R}$ : $\\sqrt{x + 2} = x$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Opérations logiques :")}`,
          `${green("1) Connecteurs fondamentaux :")}\n` +
            "• **Conjonction ($P \\land Q$) :** vraie uniquement lorsque $P$ et $Q$ sont vraies simultanément.\n" +
            "• **Disjonction ($P \\lor Q$) :** fausse uniquement lorsque $P$ et $Q$ sont fausses simultanément.\n" +
            "• **Implication ($P \\implies Q$) :** équivaut à $\\overline{P} \\lor Q$ ; elle n'est fausse que si $P$ est vraie et $Q$ est fausse.\n" +
            "• **Équivalence ($P \\iff Q$) :** vraie lorsque $P$ et $Q$ ont la même valeur de vérité, soit $(P \\implies Q) \\land (Q \\implies P)$.",
          `${green("2) Lois de Morgan et négation d'une implication :")}\n` +
            "• $\\overline{P \\land Q} \\iff (\\overline{P} \\lor \\overline{Q})$ $\\qquad$ • $\\overline{P \\lor Q} \\iff (\\overline{P} \\land \\overline{Q})$.\n" +
            "• $\\overline{P \\implies Q} \\iff (P \\land \\overline{Q})$ $\\qquad$ • Contraposée : $(P \\implies Q) \\iff (\\overline{Q} \\implies \\overline{P})$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Montrer par un exemple que la proposition « $\\forall x \\in \\mathbb{R},\\; \\sqrt{x^2} = x$ » est fausse",
          tissageEnseignant:
            "- Pratiquer les modes de raisonnement : contre-exemple, contraposition, disjonction des cas, absurde\n- Présenter les trois étapes du raisonnement par récurrence",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Modes de raisonnement :")}\n${green("- Contre-exemple, contraposition, disjonction des cas, absurde :")}\n${green("- Raisonnement par récurrence :")}`,
          evalEnseignant: "- Faire rédiger proprement une preuve par contraposition, une par l'absurde et une par récurrence",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer par contraposition que : $(\\forall n \\in \\mathbb{N}),\\; n^2 \\text{ pair} \\implies n \\text{ pair}$.\n` +
            "2) En déduire par l'absurde que $\\sqrt{2} \\notin \\mathbb{Q}$.",
          `${red("Application :")} 1) Résoudre dans $\\mathbb{R}$ par disjonction des cas : $|x - 2| + |x + 1| = 5$.\n` +
            "2) Montrer par l'absurde que pour tout réel $x > 0$, $\\frac{x}{x+1} < 1$.\n" +
            "3) Démontrer par récurrence que pour tout $n \\in \\mathbb{N}^*$ : $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$ et que $4^n - 1$ est divisible par $3$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Principaux modes de raisonnement :")}`,
          `${green("1) Contre-exemple, contraposition, disjonction des cas et absurde :")}\n` +
            "• **Contre-exemple :** pour prouver qu'une proposition $(\\forall x \\in E),\\; P(x)$ est fausse, il suffit d'exhiber un $x_0 \\in E$ tel que $P(x_0)$ soit fausse.\n" +
            "• **Contraposition :** pour prouver $P \\implies Q$, on démontre $\\overline{Q} \\implies \\overline{P}$.\n" +
            "• **Disjonction des cas :** on partage $E$ en cas complémentaires (ex. $x \\ge 0$ et $x < 0$, ou $n$ pair et $n$ impair).\n" +
            "• **Absurde :** pour prouver $P$, on suppose $\\overline{P}$ vraie et on aboutit à une contradiction.",
          `${green("2) Raisonnement par récurrence :")}\n` +
            "Pour démontrer qu'une propriété $P(n)$ est vraie pour tout entier $n \\ge n_0$ :\n" +
            "1. **Initialisation :** vérifier que $P(n_0)$ est vraie.\n" +
            "2. **Hérédité :** fixer $n \\ge n_0$, supposer $P(n)$ vraie (hypothèse de récurrence) et montrer $P(n+1)$.\n" +
            "3. **Conclusion :** d'après le principe de récurrence, $(\\forall n \\ge n_0),\\; P(n)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Donner la valeur de vérité puis la négation de chacune des propositions :\n` +
            "$P_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 - 2x + 3 > 0$ ; $\\quad$ $P_2 : (\\exists x \\in \\mathbb{R}),\\; \\sqrt{x^2 + 1} = x$.",
          `${blue("Exercice 2 :")} Soient $x, y \\in \\mathbb{R}$. Montrer par contraposition :\n` +
            "$(x \\neq 1 \\text{ et } y \\neq 1) \\implies x + y - xy \\neq 1$.",
          `${blue("Exercice 3 :")} Montrer par disjonction des cas que pour tout $n \\in \\mathbb{N}$, $n(n+1)(n+2)$ est divisible par $3$.`,
          `${blue("Exercice 4 :")} Démontrer par récurrence que pour tout $n \\in \\mathbb{N}^*$ :\n` +
            "$\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$.",,
          `${red("Points de vigilance :")} ` + "- Veiller à ne pas écrire des implications sans précision des quantificateurs.",
          "- Insister sur l'équivalence de l'élévation au carré uniquement lorsque les deux membres sont positifs.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S1-02 : Généralités sur les fonctions (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Généralités sur les fonctions",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier si une fonction est majorée, minorée ou bornée et comparer deux fonctions.\n- Déterminer la composée $g \\circ f$ de deux fonctions et étudier sa monotonie.\n- Étudier la périodicité et représenter les fonctions $x \\mapsto \\sqrt{x + a}$ et $x \\mapsto ax^3$.",
    programContents:
      "- Fonctions majorées, minorées, bornées et comparaison de deux fonctions.\n- Composée de deux fonctions numériques et monotonie de $g \\circ f$.\n- Fonctions périodiques ; étude et représentation des fonctions $x \\mapsto \\sqrt{x+a}$ et $x \\mapsto ax^3$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la comparaison géométrique et algébrique de deux fonctions sert à résoudre graphiquement des équations/inéquations ($f(x)=g(x)$, $f(x)\\le g(x)$). L'étude des fonctions $x\\mapsto\\sqrt{x+a}$ et $x\\mapsto ax^3$ prépare l'étude des fonctions usuelles au S2.",
    prerequisites: "- Généralités sur les fonctions, parité, variations et courbes usuelles (TC).",
    extensions: "- Limites, dérivation et représentation graphique de fonctions (1BAC S2 et 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la définition d'un maximum et d'un minimum d'une fonction sur un intervalle $I$",
          tissageEnseignant:
            "- Introduire les notions de fonction majorée, minorée, bornée sur un ensemble $D$\n- Relier l'encadrement $m \\le f(x) \\le M$ à $|f(x)| \\le K$ et à l'existence d'extrema",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonctions majorées, minorées, bornées :")}\n${green("- Définitions et caractérisation par $|f(x)| \\le K$ :")}\n${green("- Comparaison de deux fonctions :")}`,
          evalEnseignant: "- Faire montrer qu'une fonction rationnelle simple est bornée sur $\\mathbb{R}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^2}{x^2 + 1}$ définie sur $\\mathbb{R}$.\n` +
            "1) Montrer que pour tout $x \\in \\mathbb{R}$, $0 \\le f(x) < 1$.\n" +
            "2) $0$ est-il le minimum de $f$ ? $1$ est-il un maximum de $f$ sur $\\mathbb{R}$ ?",
          `${red("Application :")} 1) Montrer que $g(x) = \\frac{2x + 3}{x + 1}$ est majorée par $2$ sur $]-1; +\\infty[$.\n` +
            "2) Soient $u(x) = x^2 - 3x + 2$ et $v(x) = x - 1$. Comparer $u$ et $v$ sur $\\mathbb{R}$ en étudiant le signe de $u(x) - v(x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonctions majorées, minorées, bornées et comparaison :")}`,
          `${green("1) Définitions :")} Soit $f$ une fonction définie sur $D$ et $I \\subset D$ :\n` +
            "• $f$ est **majorée** sur $I$ s'il existe $M \\in \\mathbb{R}$ tel que $\\forall x \\in I,\\; f(x) \\le M$.\n" +
            "• $f$ est **minorée** sur $I$ s'il existe $m \\in \\mathbb{R}$ tel que $\\forall x \\in I,\\; f(x) \\ge m$.\n" +
            "• $f$ est **bornée** sur $I$ si elle est à la fois majorée et minorée sur $I$, c'est-à-dire s'il existe $K \\ge 0$ tel que $\\forall x \\in I,\\; |f(x)| \\le K$.",
          `${green("2) Comparaison :")} On dit que $f \\le g$ sur $I$ si $\\forall x \\in I,\\; f(x) \\le g(x)$ (graphiquement, $\\mathcal{C}_f$ est en dessous de $\\mathcal{C}_g$). On étudie toujours le signe de la différence $f(x) - g(x)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Donner le domaine et le sens de variation de $u(x) = x^2 + 1$ sur $\\mathbb{R}_+$ et sur $\\mathbb{R}_-$",
          tissageEnseignant:
            "- Définir la composée $g \\circ f$, son domaine $D_{g \\circ f}$ et établir sa règle de monotonie\n- Introduire les fonctions périodiques et la réduction du domaine d'étude",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Composée de deux fonctions & Périodicité :")}\n${green("- Domaine et monotonie de $g \\circ f$ :")}\n${green("- Fonction périodique :")}`,
          evalEnseignant: "- Faire décomposer une fonction en $g \\circ f$ pour en déduire ses variations",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On pose $f(x) = x - 2$ et $g(x) = \\sqrt{x}$.\n` +
            "1) Déterminer l'ensemble de définition de $h = g \\circ f$ puis exprimer $h(x)$.\n" +
            "2) Étudier la monotonie de $u(x) = \\frac{1}{x^2 + 1}$ sur $[0; +\\infty[$ et sur $]-\\infty; 0]$ par composition.",
          `${red("Application :")} 1) Soient $f(x) = \\frac{x+1}{x-2}$ et $g(x) = x^2$. Déterminer $D_{g\\circ f}$ et $D_{f\\circ g}$, puis $(g\\circ f)(x)$ et $(f\\circ g)(x)$.\n` +
            "2) Montrer que $p(x) = \\cos(2x) - \\sin^2(x)$ est $\\pi$-périodique.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Composée de deux fonctions et périodicité :")}`,
          `${green("1) Composée $g \\circ f$ :")}\n` +
            "• $D_{g \\circ f} = \\{x \\in D_f \\mid f(x) \\in D_g\\}$ et $(g \\circ f)(x) = g(f(x))$. En général $g \\circ f \\neq f \\circ g$.\n" +
            "• **Monotonie sur un intervalle $I$** (avec $f(I) \\subset J$) :\n" +
            "  - Si $f$ sur $I$ et $g$ sur $J$ ont **même sens de variation**, alors $g \\circ f$ est **croissante** sur $I$.\n" +
            "  - Si $f$ sur $I$ et $g$ sur $J$ ont des **sens contraires**, alors $g \\circ f$ est **décroissante** sur $I$.",
          `${green("2) Périodicité :")}\n` +
            "Une fonction $f$ est **périodique de période $T > 0$** si $\\forall x \\in D_f$, $(x \\pm T \\in D_f)$ et $f(x + T) = f(x)$.\n" +
            "Graphiquement, $\\mathcal{C}_f$ est invariante par la translation de vecteur $k T \\vec{i}$ ($k \\in \\mathbb{Z}$) ; on peut restreindre l'étude à un intervalle d'amplitude $T$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler la courbe de $x \\mapsto x^2$ sur $\\mathbb{R}$ et celle de $x \\mapsto \\sqrt{x}$ sur $[0; +\\infty[$",
          tissageEnseignant:
            "- Étudier et représenter $f(x) = \\sqrt{x + a}$ (par translation de vecteur $-a\\vec{i}$)\n- Étudier et représenter $g(x) = a x^3$ ($a \\neq 0$, parité, monotonie et allure)",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Fonctions de référence $x \\mapsto \\sqrt{x+a}$ et $x \\mapsto ax^3$ :")}\n${green("- Étude complète et courbes représentatives :")}`,
          evalEnseignant: "- Faire tracer $\\mathcal{C}_f$ et $\\mathcal{C}_g$ et résoudre graphiquement $f(x) = g(x)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer dans un repère orthonormé $(O; \\vec{i}; \\vec{j})$ :\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbes de f(x) = sqrt(x + 2) et g(x) = 0.5 x^3",
              xMin: -3.5,
              xMax: 5,
              yMin: -4,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "sqrt(x + 2)", label: "f(x)=sqrt(x+2)", color: "#2563eb" },
                { expr: "0.5 * x^3", label: "g(x)=0.5x^3", color: "#dc2626" },
              ],
            }) +
            "1) Donner le domaine, les variations et quelques points de $f(x) = \\sqrt{x + 2}$.\n" +
            "2) Étudier la parité et le sens de variation de $g(x) = \\frac{1}{2}x^3$, puis résoudre graphiquement $\\sqrt{x+2} \\le \\frac{1}{2}x^3$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Représentation de $x \\mapsto \\sqrt{x+a}$ et $x \\mapsto ax^3$ :")}`,
          `${green("1) Fonction $f(x) = \\sqrt{x + a}$ ($a \\in \\mathbb{R}$) :")}\n` +
            "• $D_f = [-a; +\\infty[$ ; $f$ est strictement **croissante** sur $[-a; +\\infty[$, minorée par $0$ ($f(-a)=0$).\n" +
            "• Sa courbe s'obtient à partir de celle de $x \\mapsto \\sqrt{x}$ par la translation de vecteur $-a\\vec{i}$.",
          `${green("2) Fonction $g(x) = ax^3$ ($a \\in \\mathbb{R}^*$) :")}\n` +
            "• $D_g = \\mathbb{R}$ ; $g(-x) = -g(x)$, donc $g$ est **impaire** ($\mathcal{C}_g$ est symétrique par rapport à $O$).\n" +
            "• Si $a > 0$, $g$ est strictement **croissante** sur $\\mathbb{R}$ ; si $a < 0$, $g$ est strictement **décroissante** sur $\\mathbb{R}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Soit $f(x) = \\frac{2x^2 + 1}{x^2 + 1}$. Montrer que $1 \\le f(x) < 2$ pour tout $x \\in \\mathbb{R}$.`,
          `${blue("Exercice 2 :")} Déterminer $D_{g \\circ f}$ et $(g\\circ f)(x)$ pour $f(x) = x^2 - 4$ et $g(x) = \\sqrt{x}$. Étudier les variations de $g \\circ f$ sur $[2; +\\infty[$ et $]-\\infty; -2]$.`,
          `${blue("Exercice 3 :")} Montrer que $f(x) = \\sin(3x)$ est $\\frac{2\\pi}{3}$-périodique et impaire.`,
          `${blue("Exercice 4 :")} Construire la courbe de $f(x) = \\sqrt{x - 1}$ et celle de $g(x) = -x^3$, puis en déduire le nombre de solutions de l'équation $\\sqrt{x - 1} + x^3 = 0$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien vérifier la condition d'inclusion $f(I) \\subset J$ avant d'appliquer la règle de monotonie de $g \\circ f$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S1-03 : Les suites numériques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les termes d'une suite explicite ou récurrente et démontrer par récurrence qu'elle est majorée, minorée ou bornée.\n- Étudier la monotonie d'une suite.\n- Maîtriser les suites arithmétiques et géométriques (terme général, somme) et utiliser une suite auxiliaire.",
    programContents:
      "- Modes de génération d'une suite : formule explicite $u_n = f(n)$ et relation de récurrence $u_{n+1} = g(u_n)$.\n- Suites majorées, minorées, bornées ; sens de variation d'une suite.\n- Suites arithmétiques et suites géométriques (terme général, somme de termes consécutifs) ; suites homographiques via une suite auxiliaire.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de 1BAC Sc. Exp, la limite d'une suite et les critères de convergence ne sont PAS au programme de 1ère année (ils relèvent de la 2BAC). Insister sur le raisonnement par récurrence pour les suites récurrentes et l'usage d'une suite auxiliaire.",
    prerequisites: "- Notions de logique (raisonnement par récurrence), fonctions (1BAC Sc. Exp).",
    extensions: "- Limites et convergence des suites (2BAC Sc. Exp), probabilités et mathématiques financières.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Pour $f(x) = 2x^2 - 1$, calculer $f(0), f(1), f(2)$ et $f(f(1))$",
          tissageEnseignant:
            "- Définir une suite numérique $(u_n)_{n\\ge n_0}$ (explicite et par récurrence)\n- Définir suite majorée, minorée, bornée et illustrer par récurrence",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Généralités et suites bornées :")}\n${green("- Génération explicite et récurrente :")}\n${green("- Majorant, minorant et preuve par récurrence :")}`,
          evalEnseignant: "- Faire calculer des termes et prouver un encadrement par récurrence",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit la suite $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$.\n` +
            "1) Calculer $u_1$, $u_2$ et $u_3$.\n" +
            "2) Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $u_n < 6$.",
          `${red("Application :")} Soit $(v_n)$ définie par $v_0 = 1$ et $v_{n+1} = \\sqrt{2 + v_n}$.\n` +
            "Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $1 \\le v_n \\le 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Généralités et suites majorées, minorées, bornées :")}`,
          `${green("1) Modes de génération :")}\n` +
            "Une **suite numérique** est une fonction de $\\mathbb{N}$ (ou d'une partie $I = \\{n \\in \\mathbb{N} \\mid n \\ge n_0\\}$) vers $\\mathbb{R}$. Elle peut être donnée par :\n" +
            "• **Formule explicite :** $u_n = f(n)$ (ex. $u_n = \\frac{3n-1}{n+2}$) ;\n" +
            "• **Relation de récurrence :** premier terme $u_0$ et $u_{n+1} = g(u_n)$ (ex. $u_{n+1} = \\sqrt{2+u_n}$).",
          `${green("2) Suites majorées, minorées, bornées :")}\n` +
            "• $(u_n)$ est **majorée** s'il existe $M \\in \\mathbb{R}$ tel que $\\forall n \\ge n_0,\\; u_n \\le M$.\n" +
            "• $(u_n)$ est **minorée** s'il existe $m \\in \\mathbb{R}$ tel que $\\forall n \\ge n_0,\\; u_n \\ge m$.\n" +
            "• $(u_n)$ est **bornée** si elle est à la fois majorée et minorée.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler comment on étudie la monotonie d'une fonction sur $[0; +\\infty[$",
          tissageEnseignant:
            "- Donner les méthodes d'étude de la monotonie d'une suite : signe de $u_{n+1} - u_n$, quotient $\\frac{u_{n+1}}{u_n}$ (si $u_n > 0$), ou variations de $f$ si $u_n = f(n)$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Monotonie d'une suite :")}\n${green("- Croissante, décroissante, constante :")}\n${green("- Trois méthodes pratiques d'étude :")}`,
          evalEnseignant: "- Choisir la méthode la plus adaptée selon le type de suite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier la monotonie des suites suivantes :\n` +
            "1) $u_n = \\frac{2n+1}{n+3}$ pour $n \\in \\mathbb{N}$ ;\n" +
            "2) $v_n = \\frac{3^n}{n+1}$ pour $n \\in \\mathbb{N}$ ;\n" +
            "3) $w_0 = 1$ et $w_{n+1} = \\sqrt{2 + w_n}$ (en utilisant $1 \\le w_n \\le 2$).",
          `${red("Application :")} Pour la suite $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$, exprimer $u_{n+1} - u_n$ en fonction de $u_n$ et en déduire que $(u_n)$ est strictement croissante.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Monotonie d'une suite numérique :")}`,
          `${green("1) Définitions :")} Une suite $(u_n)_{n\\ge n_0}$ est :\n` +
            "• **croissante** (resp. **strictement croissante**) si $\\forall n \\ge n_0,\\; u_{n+1} \\ge u_n$ (resp. $u_{n+1} > u_n$) ;\n" +
            "• **décroissante** si $\\forall n \\ge n_0,\\; u_{n+1} \\le u_n$ ; **constante** si $\\forall n \\ge n_0,\\; u_{n+1} = u_n$.",
          `${green("2) Méthodes d'étude :")}\n` +
            "1. Étudier le signe de la différence **$u_{n+1} - u_n$** (méthode générale).\n" +
            "2. Si $\\forall n, u_n > 0$, comparer le quotient **$\\frac{u_{n+1}}{u_n}$** à $1$.\n" +
            "3. Si $u_n = f(n)$, utiliser le sens de variation de $f$ sur $[n_0; +\\infty[$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la nature de la suite $u_n = 3n + 2$ et celle de $v_n = 5 \\times 2^n$ ?",
          tissageEnseignant:
            "- Synthétiser suites arithmétiques et géométriques : définition, terme général, somme de termes consécutifs\n- Traiter l'étude d'une suite arithmético-géométrique ou homographique via une suite auxiliaire",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Suites arithmétiques et géométriques :")}\n${green("- Tableau comparatif (terme général et somme) :")}\n${green("- Méthode de la suite auxiliaire :")}`,
          evalEnseignant: "- Faire trouver l'expression explicite de $u_n$ à partir d'une suite auxiliaire géométrique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On reprend $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$, et on pose $v_n = u_n - 6$.\n` +
            "1) Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme.\n" +
            "2) Exprimer $v_n$ puis $u_n$ en fonction de $n$, et calculer $S_n = u_0 + u_1 + \\dots + u_n$.",
          `${red("Application :")} Soit $(a_n)$ arithmétique telle que $a_3 = 11$ et $a_8 = 26$. Calculer $r$, $a_0$, $a_n$ et $S = \\sum_{k=0}^{20} a_k$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Suites arithmétiques et suites géométriques :")}`,
          `<table class="fiche-table"><thead><tr><th>Critère</th><th>Suite arithmétique (raison $r$)</th><th>Suite géométrique (raison $q \\neq 0, 1$)</th></tr></thead><tbody>` +
            `<tr><td><strong>Définition</strong></td><td>$u_{n+1} = u_n + r$</td><td>$v_{n+1} = q\\, v_n$</td></tr>` +
            `<tr><td><strong>Terme général</strong></td><td>$u_n = u_p + (n-p)r$</td><td>$v_n = v_p\\, q^{n-p}$</td></tr>` +
            `<tr><td><strong>Somme $S$</strong></td><td>$\\frac{\\text{nb termes} \\times (u_p + u_n)}{2}$</td><td>$v_p \\times \\frac{1 - q^{n-p+1}}{1 - q}$</td></tr></tbody></table>`,
          `${green("Propriété caractéristique :")} $a, b, c$ sont en progression arithmétique ssi $2b = a + c$ ; en progression géométrique ssi $b^2 = ac$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Soit $(u_n)$ définie par $u_0 = 3$ et $u_{n+1} = \\frac{4u_n - 1}{u_n + 2}$.\n` +
            "1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n > 1$.\n" +
            "2) Étudier la monotonie de $(u_n)$.",
          `${blue("Exercice 2 :")} On pose $v_n = \\frac{1}{u_n - 1}$ avec $(u_n)$ de l'exercice 1.\n` +
            "Montrer que $(v_n)$ est arithmétique de raison $\\frac{1}{3}$, puis exprimer $v_n$ et $u_n$ en fonction de $n$.",
          `${blue("Exercice 3 :")} Calculer en fonction de $n$ la somme $S_n = 1 + 2 + 2^2 + \\dots + 2^n$ et $T_n = \\sum_{k=1}^{n} (3k - 2)$.`,
          `${blue("Exercice 4 :")} Une culture bactérienne triple toutes les heures à partir de $500$ bactéries. Modéliser par $(b_n)$ et trouver $b_6$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ce que la limite d'une suite ne soit pas abordée (programme de 2BAC).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S1-04 : Le barycentre dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le barycentre dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer le barycentre de 2 ou 3 points pondérés ($\\alpha+\\beta \\neq 0$, $\\alpha+\\beta+\\gamma \\neq 0$).\n- Utiliser la propriété de réduction, l'associativité et les coordonnées du barycentre pour démontrer l'alignement, le concours ou identifier un ensemble de points simple.",
    programContents:
      "- Barycentre de deux points pondérés : existence, unicité, homogénéité et formule de réduction.\n- Barycentre de trois points pondérés : associativité (barycentre partiel).\n- Coordonnées du barycentre dans un repère ; applications (alignement, concours, ensembles de points).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, privilégier les applications géométriques du barycentre (alignement de trois points, concours de trois droites dont les médianes) et la recherche d'ensembles de points du type $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$ ou $= \\|\\alpha'\\overrightarrow{MA}+\\beta'\\overrightarrow{MB}\\|$.",
    prerequisites: "- Calcul vectoriel et repère dans le plan (TC).",
    extensions: "- Produit scalaire dans le plan et géométrie analytique (1BAC & 2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Interpréter vectoriellement : $I$ est le milieu de $[AB]$",
          tissageEnseignant:
            "- Définir le barycentre de deux points pondérés $(A; \\alpha)$ et $(B; \\beta)$ avec $\\alpha + \\beta \\neq 0$\n- Établir la position $\\overrightarrow{AG} = \\frac{\\beta}{\\alpha+\\beta}\\overrightarrow{AB}$, l'homogénéité et la formule de réduction",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Barycentre de deux points pondérés :")}\n${green("- Définition, unicité, position :")}\n${green("- Propriétés (homogénéité, réduction) :")}`,
          evalEnseignant: "- Faire construire un barycentre $G$ et simplifier des sommes vectorielles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $[AB]$ de longueur $6\\text{ cm}$. Construire $G = \\text{bar}\\{(A; 2), (B; 1)\\}$ et $H = \\text{bar}\\{(A; 3), (B; -1)\\}$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Construction de G = bar{(A;2), (B;1)} et H = bar{(A;3), (B;-1)}",
              xRange: [-4, 7],
              yRange: [-1.2, 1.5],
              ggbCommands: [
                "A=(0,0)",
                "B=(6,0)",
                "G=(2,0)",
                "H=(-3,0)",
                "Line(H,B)",
                "Segment(A,B)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(G,true)",
                "ShowLabel(H,true)",
              ],
            }),
          `${red("Application :")} Déterminer l'ensemble des points $M$ du plan tels que $\\|2\\overrightarrow{MA} + \\overrightarrow{MB}\\| = 9$ (avec $AB=6$).`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Barycentre de deux points pondérés :")}`,
          `${green("1) Théorème et définition :")} Soient $(A; \\alpha)$ et $(B; \\beta)$ deux points pondérés tels que **$\\alpha + \\beta \\neq 0$**.\n` +
            "Il existe un unique point $G$ du plan tel que :\n" +
            "$$\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} = \\vec{0} \\iff \\overrightarrow{AG} = \\frac{\\beta}{\\alpha + \\beta}\\overrightarrow{AB}$$\n" +
            "On note $G = \\text{bar}\\{(A; \\alpha), (B; \\beta)\\}$. Si $\\alpha = \\beta \\neq 0$, $G$ est l'**isobarycentre** (milieu de $[AB]$).",
          `${green("2) Propriétés :")}\n` +
            "• **Homogénéité :** pour tout $k \\in \\mathbb{R}^*$, $\\text{bar}\\{(A; k\\alpha), (B; k\\beta)\\} = G$.\n" +
            "• **Réduction :** pour tout point $M$ du plan, **$\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = (\\alpha + \\beta)\\overrightarrow{MG}$**.\n" +
            "• **Cas $\\alpha + \\beta = 0$ :** si $A \\neq B$, le vecteur $\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = \\beta\\overrightarrow{AB}$ est indépendant de $M$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Exprimer la condition d'existence du barycentre de 3 points $(A;\\alpha),(B;\\beta),(C;\\gamma)$",
          tissageEnseignant:
            "- Étendre la définition, la réduction et les coordonnées dans un repère à 3 points pondérés\n- Démontrer et appliquer la propriété d'associativité (barycentre partiel) pour prouver alignement et concours",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Barycentre de 3 points pondérés & Associativité :")}\n${green("- Définition, réduction et coordonnées :")}\n${green("- Associativité et applications géométriques :")}`,
          evalEnseignant: "- Faire démontrer un alignement et un concours de droites par associativité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle. On note $I$ le milieu de $[BC]$, $J$ tel que $\\overrightarrow{AJ} = \\frac{1}{3}\\overrightarrow{AC}$ et $G = \\text{bar}\\{(A; 2), (B; 1), (C; 1)\\}$.\n` +
            "1) À l'aide du barycentre partiel de $(B;1)$ et $(C;1)$, montrer que $G \\in (AI)$.\n" +
            "2) En regroupant $(A;2)$ et $(C;1)$, montrer que $G = (AI) \\cap (BJ)$.",
          `${red("Application :")} Dans un repère $(O;\\vec{i};\\vec{j})$, soient $A(1;2)$, $B(-3;4)$ et $C(5;-2)$.\n` +
            "1) Calculer les coordonnées de $G = \\text{bar}\\{(A;2),(B;1),(C;-1)\\}$.\n" +
            "2) Déterminer l'ensemble des points $M$ tels que $\\|2\\overrightarrow{MA} + \\overrightarrow{MB} - \\overrightarrow{MC}\\| = \\|2\\overrightarrow{MA} - 2\\overrightarrow{MB}\\|$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Barycentre de 3 points pondérés :")}`,
          `${green("1) Définition, réduction et coordonnées :")}\n` +
            "Si $\\alpha + \\beta + \\gamma \\neq 0$, il existe un unique point $G = \\text{bar}\\{(A;\\alpha), (B;\\beta), (C;\\gamma)\\}$ vérifiant $\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} + \\gamma\\overrightarrow{GC} = \\vec{0}$.\n" +
            "• **Réduction :** $\\forall M$, $\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} + \\gamma\\overrightarrow{MC} = (\\alpha + \\beta + \\gamma)\\overrightarrow{MG}$.\n" +
            "• **Coordonnées :** $x_G = \\frac{\\alpha x_A + \\beta x_B + \\gamma x_C}{\\alpha + \\beta + \\gamma}$ et $y_G = \\frac{\\alpha y_A + \\beta y_B + \\gamma y_C}{\\alpha + \\beta + \\gamma}$.",
          `${green("2) Associativité (barycentre partiel) :")}\n` +
            "Si $\\alpha + \\beta \\neq 0$ et $H = \\text{bar}\\{(A;\\alpha), (B;\\beta)\\}$, alors :\n" +
            "$$G = \\text{bar}\\{(A;\\alpha), (B;\\beta), (C;\\gamma)\\} = \\text{bar}\\{(H; \\alpha + \\beta), (C; \\gamma)\\}$$\n" +
            "Ainsi $G \\in (HC)$ : c'est l'outil privilégié pour montrer qu'un point est à l'intersection de droites.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} $ABC$ est un triangle. Construire $G = \\text{bar}\\{(A;1), (B;2), (C;3)\\}$.`,
          `${blue("Exercice 2 :")} Soit $ABCD$ un parallélogramme et $I$ le milieu de $[CD]$. Montrer que la droite $(BD)$ et la droite $(AI)$ se coupent en un point $K$ vérifiant $\\overrightarrow{AK} = \\frac{2}{3}\\overrightarrow{AI}$.`,
          `${blue("Exercice 3 :")} Déterminer l'ensemble des points $M$ du plan tels que :\n` +
            "1) $\\|\\overrightarrow{MA} + 3\\overrightarrow{MB}\\| = 12$ ; $\\quad$ 2) $\\|2\\overrightarrow{MA} + \\overrightarrow{MB}\\| = \\|\\overrightarrow{MA} - \\overrightarrow{MB}\\|$.",
          `${blue("Exercice 4 :")} Calculer les coordonnées du centre de gravité du triangle $A(2; -1)$, $B(-4; 5)$, $C(8; 2)$.`,,
          `${red("Points de vigilance :")} ` + "- Rappeler que $\\|k\\overrightarrow{MG}\\| = |k|\\, MG$ pour éviter d'oublier la valeur absolue $|k|$.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S1-05 : Le produit scalaire dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Le produit scalaire dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique, le cosinus et le sinus de l'angle orienté de deux vecteurs.\n- Utiliser le vecteur normal $\\vec{n}(a;b)$ et calculer la distance d'un point à une droite.\n- Déterminer l'équation d'un cercle, l'équation de la tangente et étudier l'intersection droite-cercle.",
    programContents:
      "- Expression analytique du produit scalaire dans un repère orthonormé direct ; $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n- Droite dans le plan : vecteur normal, équation cartésienne, distance d'un point à une droite.\n- Équation cartésienne et paramétrique d'un cercle ; cercle défini par un diamètre ; tangente à un cercle ; intersection droite-cercle.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la géométrie analytique dans un repère orthonormé direct unifie le produit scalaire (vu au TC), la droite (vecteur normal, distance) et le cercle (équation cartésienne, tangente, position relative d'une droite et d'un cercle via $d(\\Omega, D)$ et $R$).",
    prerequisites: "- Produit scalaire et droite dans le plan (TC).",
    extensions: "- Produit scalaire dans l'espace (2BAC Sc. Exp), calcul trigonométrique et géométrie.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler l'expression trigonométrique $\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\vec{u},\\vec{v})$",
          tissageEnseignant:
            "- Établir l'expression analytique $\\vec{u}\\cdot\\vec{v} = xx'+yy'$ et les formules de $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$\n- Introduire le vecteur normal $\\vec{n}(a;b)$ à $ax+by+c=0$ et la distance d'un point à une droite",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Étude analytique du produit scalaire et de la droite :")}\n${green("- Expression analytique, cosinus et sinus :")}\n${green("- Vecteur normal et distance point-droite :")}`,
          evalEnseignant: "- Faire calculer l'angle de deux vecteurs et la distance d'un point à une droite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un ROND $(O;\\vec{i};\\vec{j})$, soient $\\vec{u}(2; -1)$ et $\\vec{v}(1; 3)$.\n` +
            "1) Calculer $\\vec{u}\\cdot\\vec{v}$, $\\det(\\vec{u},\\vec{v})$, $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v})$.\n" +
            "2) Déterminer une équation de la droite $(D)$ passant par $A(1; 2)$ et de vecteur normal $\\vec{n}(3; -4)$, puis calculer $d(O, (D))$.",
          `${red("Application :")} Soit $A(-1; 3)$, $B(3; 1)$ et $(\\Delta) : 2x + y - 5 = 0$.\n` +
            "1) Vérifier si $(AB) \\perp (\\Delta)$. 2) Calculer l'aire du triangle $OAB$ via $\\frac{1}{2}|\\det(\\overrightarrow{OA}, \\overrightarrow{OB})|$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Étude analytique du produit scalaire et de la droite :")}`,
          `${green("1) Produit scalaire, norme et angle :")}\n` +
            "Dans un repère orthonormé direct $(O;\\vec{i};\\vec{j})$, pour $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ :\n" +
            "• $\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ; $\\quad$ $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$ ; $\\quad$ $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$.\n" +
            "• $\\cos(\\vec{u},\\vec{v}) = \\frac{xx'+yy'}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ $\\quad$ et $\\quad$ $\\sin(\\vec{u},\\vec{v}) = \\frac{\\det(\\vec{u},\\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|} = \\frac{xy'-x'y}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$.",
          `${green("2) Vecteur normal et distance d'un point à une droite :")}\n` +
            "• Tout vecteur non nul orthogonal aux vecteurs directeurs de $(D): ax+by+c=0$ est un **vecteur normal** ; en particulier $\\vec{n}(a;b)$ est normal à $(D)$.\n" +
            "• La distance du point $M_0(x_0; y_0)$ à $(D): ax+by+c=0$ est : $$d(M_0, D) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment caractériser qu'un point $M(x;y)$ appartient au cercle de centre $\\Omega(a;b)$ et de rayon $R$ ?",
          tissageEnseignant:
            "- Établir l'équation cartésienne du cercle (par centre/rayon et par diamètre $[AB]$)\n- Reconnaître la nature de l'ensemble $x^2+y^2+ax+by+c=0$ par forme canonique\n- Déterminer la représentation paramétrique d'un cercle",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Équations d'un cercle dans le plan :")}\n${green("- Équation cartésienne et forme canonique :")}\n${green("- Cercle de diamètre [AB] et paramétrisation :")}`,
          evalEnseignant: "- Faire identifier le centre et le rayon à partir de $x^2+y^2+ax+by+c=0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Déterminer l'équation cartésienne du cercle $(\\mathcal{C})$ de centre $\\Omega(2; -1)$ et de rayon $R = 3$.\n` +
            "2) Identifier la nature de l'ensemble $(\\Gamma) : x^2 + y^2 - 4x + 6y - 3 = 0$.\n" +
            "3) Écrire l'équation du cercle de diamètre $[AB]$ avec $A(1; 0)$ et $B(5; 4)$ via $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équations du cercle :")}`,
          `${green("1) Équation cartésienne et forme canonique :")}\n` +
            "• Le cercle de centre $\\Omega(a;b)$ et de rayon $R > 0$ a pour équation : **$(x - a)^2 + (y - b)^2 = R^2$**.\n" +
            "• Le cercle de diamètre $[AB]$ est défini par $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$, soit $(x-x_A)(x-x_B) + (y-y_A)(y-y_B) = 0$.\n" +
            "• Pour $x^2 + y^2 + ax + by + c = 0$, en posant $\\Delta = a^2 + b^2 - 4c$ :\n" +
            "  - si $\\Delta > 0$ : cercle de centre $\\Omega(-\\frac{a}{2}; -\\frac{b}{2})$ et rayon $R = \\frac{\\sqrt{\\Delta}}{2}$ ;\n" +
            "  - si $\\Delta = 0$ : le singleton $\\{\\Omega\\}$ ; si $\\Delta < 0$ : l'ensemble vide $\\emptyset$.",
          `${green("2) Représentation paramétrique :")} $\\begin{cases} x = a + R\\cos\\theta \\\\ y = b + R\\sin\\theta \\end{cases}$ ($\\theta \\in \\mathbb{R}$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Combien de points d'intersection une droite et un cercle peuvent-ils avoir ?",
          tissageEnseignant:
            "- Étudier la position relative droite-cercle en comparant $d(\\Omega, D)$ et $R$\n- Écrire l'équation de la tangente en un point $M_0 \\in \\mathcal{C}$ via $\\overrightarrow{\\Omega M_0} \\cdot \\overrightarrow{M_0 M} = 0$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Position relative droite-cercle et tangente :")}\n${green("- Critère par $d(\\Omega, D)$ :")}\n${green("- Équation de la tangente :")}`,
          evalEnseignant: "- Faire trouver les tangentes à un cercle et les points d'intersection avec une droite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(\\mathcal{C}) : (x-2)^2 + (y+1)^2 = 9$ et $(D) : 3x + 4y + 13 = 0$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Cercle de centre (2,-1), rayon 3 et droite D : 3x + 4y + 13 = 0",
              xMin: -3,
              xMax: 6,
              yMin: -5,
              yMax: 3,
              grid: true,
              functions: [{ expr: "(-3*x - 13)/4", label: "D: 3x+4y+13=0", color: "#dc2626" }],
            }) +
            "1) Calculer $d(\\Omega, D)$ et la comparer au rayon $R=3$. Que déduire ?\n" +
            "2) Déterminer une équation de la tangente à $(\\mathcal{C})$ au point $A(2; 2)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Positions relatives d'une droite et d'un cercle :")}`,
          `${green("1) Critère métrique :")}\n` +
            "Soit $\\mathcal{C}(\\Omega; R)$ et $(D)$ une droite du plan. On note $d = d(\\Omega, D)$ :\n" +
            "• Si **$d > R$** : $(D) \\cap \\mathcal{C} = \\emptyset$ (droite extérieure).\n" +
            "• Si **$d = R$** : $(D)$ est **tangente** à $\\mathcal{C}$ en un unique point $H$.\n" +
            "• Si **$d < R$** : $(D)$ coupe $\\mathcal{C}$ en **deux points distincts** $A$ et $B$ ($AB = 2\\sqrt{R^2 - d^2}$).",
          `${green("2) Tangente en un point $M_0 \\in \\mathcal{C}$ :")}\n` +
            "Le point $M$ appartient à la tangente $(T)$ à $\\mathcal{C}(\\Omega, R)$ en $M_0$ si et seulement si **$\\overrightarrow{\\Omega M_0} \\cdot \\overrightarrow{M_0 M} = 0$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Soient $A(1;2)$, $B(4;1)$ et $C(2;5)$. Calculer $\\cos(\\widehat{BAC})$ et l'aire du triangle $ABC$.`,
          `${blue("Exercice 2 :")} Déterminer le centre et le rayon du cercle $(\\mathcal{C}) : x^2 + y^2 - 6x + 2y + 1 = 0$.`,
          `${blue("Exercice 3 :")} Vérifier que $M_0(3; 2) \\in \\mathcal{C}$ (ex. 2) et écrire l'équation de la tangente en $M_0$.`,
          `${blue("Exercice 4 :")} Étudier l'intersection de $(\\mathcal{C})$ avec la droite $(D) : x + y - 4 = 0$ et déterminer les coordonnées des points communs éventuels.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ce que la formule de distance comporte bien la valeur absolue au numérateur.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S1-06 : Calcul trigonométrique (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul trigonométrique",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer les formules d'addition ($\\cos(a\\pm b), \\sin(a\\pm b), \\tan(a\\pm b)$) et de duplication ($\\cos 2a, \\sin 2a$).\n- Transformer $a\\cos x + b\\sin x$ en $r\\cos(x-\\varphi)$ et résoudre les équations et inéquations trigonométriques associées.",
    programContents:
      "- Formules d'addition : $\\cos(a\\pm b)$, $\\sin(a\\pm b)$, $\\tan(a\\pm b)$.\n- Formules de duplication et de linéarisation : $\\cos 2a$, $\\sin 2a$, $\\cos^2 a$, $\\sin^2 a$.\n- Transformation de $a\\cos x + b\\sin x$ ; résolution d'équations et d'inéquations trigonométriques sur $\\mathbb{R}$ ou un intervalle donné.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de 1BAC Sc. Exp, les formules d'addition doivent être établies à partir du produit scalaire sur le cercle trigonométrique. Les formules de transformation somme-produit ne sont exigibles que lorsqu'elles sont guidées ou appliquées directement aux équations de la forme $a\\cos x + b\\sin x = c$.",
    prerequisites: "- Cercle trigonométrique et équations trigonométriques de base (TC).",
    extensions: "- La rotation dans le plan, limites trigonométriques et dérivation (1BAC S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler $\\cos(\\frac{\\pi}{2}-x)$, $\\sin(\\frac{\\pi}{2}-x)$ et les valeurs remarquables",
          tissageEnseignant:
            "- Démontrer $\\cos(a-b) = \\cos a\\cos b + \\sin a\\sin b$ via le produit scalaire $\\vec{u}\\cdot\\vec{v}$\n- En déduire toutes les formules d'addition et les formules de duplication / linéarisation",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Formules d'addition et de duplication :")}\n${green("- $\\cos(a\\pm b)$, $\\sin(a\\pm b)$, $\\tan(a\\pm b)$ :")}\n${green("- Duplication et linéarisation :")}`,
          evalEnseignant: "- Faire calculer des valeurs exactes ($\\frac{\\pi}{12}$, $\\frac{\\pi}{8}$) et simplifier des expressions",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, on considère $\\vec{u}(\\cos a; \\sin a)$ et $\\vec{v}(\\cos b; \\sin b)$.\n` +
            "Calculer $\\vec{u}\\cdot\\vec{v}$ analytiquement puis trigonométriquement, et en déduire $\\cos(a-b)$, puis $\\cos(a+b)$ et $\\sin(a\\pm b)$.",
          `${red("Application :")} 1) Calculer les valeurs exactes de $\\cos\\frac{\\pi}{12}$ et $\\sin\\frac{\\pi}{12}$ en écrivant $\\frac{\\pi}{12} = \\frac{\\pi}{3} - \\frac{\\pi}{4}$.\n` +
            "2) Calculer $\\cos\\frac{\\pi}{8}$ et $\\sin\\frac{\\pi}{8}$ à l'aide de $\\cos\\frac{\\pi}{4} = 2\\cos^2\\frac{\\pi}{8} - 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Formules d'addition, de duplication et de linéarisation :")}`,
          `${green("1) Formules d'addition :")}\n` +
            "• $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$ $\\qquad$ • $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$\n" +
            "• $\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$ $\\qquad$ • $\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b$\n" +
            "• $\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b}$ (sous réserve d'existence).",
          `${green("2) Duplication et linéarisation :")}\n` +
            "• $\\sin(2a) = 2\\sin a\\cos a$ $\\qquad$ • $\\tan(2a) = \\frac{2\\tan a}{1 - \\tan^2 a}$\n" +
            "• $\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$\n" +
            "• Linéarisation : $\\cos^2 a = \\frac{1 + \\cos 2a}{2}$ $\\quad$ et $\\quad$ $\\sin^2 a = \\frac{1 - \\cos 2a}{2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Factoriser par $2$ l'expression $\\cos x + \\sqrt{3}\\sin x$",
          tissageEnseignant:
            "- Établir la transformation $a\\cos x + b\\sin x = \\sqrt{a^2+b^2}\\cos(x - \\varphi)$\n- Appliquer à la résolution d'équations de la forme $a\\cos x + b\\sin x = c$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Transformation de $a\\cos x + b\\sin x$ :")}\n${green("- Forme réduite $r\\cos(x-\\varphi)$ :")}\n${green("- Équations $a\\cos x + b\\sin x = c$ :")}`,
          evalEnseignant: "- Faire transformer et résoudre plusieurs équations avec discussion selon $c$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $E(x) = \\sqrt{3}\\cos x + \\sin x$.\n` +
            "1) Calculer $r = \\sqrt{(\\sqrt{3})^2 + 1^2}$, puis factoriser $E(x)$ par $r$ pour faire apparaître $\\cos(x - \\varphi)$.\n" +
            "2) Résoudre dans $\\mathbb{R}$, puis dans $]-\\pi; \\pi]$, l'équation $\\sqrt{3}\\cos x + \\sin x = \\sqrt{2}$.",
          `${red("Application :")} Résoudre dans $[0; 2\\pi[$ l'équation $\\cos x - \\sin x = 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Transformation de $a\\cos x + b\\sin x$ :")}`,
          `${green("Propriété :")} Pour tous réels $a$ et $b$ non tous deux nuls, en posant $r = \\sqrt{a^2 + b^2}$ :\n` +
            "$$a\\cos x + b\\sin x = r\\left(\\frac{a}{r}\\cos x + \\frac{b}{r}\\sin x\\right) = r\\cos(x - \\varphi)$$\n" +
            "où $\\varphi$ est un réel tel que $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$.",
          `${green("Résolution de $a\\cos x + b\\sin x = c$ :")}\n` +
            "L'équation équivaut à $\\cos(x - \\varphi) = \\frac{c}{r}$.\n" +
            "• Si $|c| > r$, il n'y a **aucune solution**.\n" +
            "• Si $|c| \\le r$, il existe $\\alpha$ tel que $\\cos\\alpha = \\frac{c}{r}$, d'où $x - \\varphi \\equiv \\pm\\alpha\\;[2\\pi]$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Lire sur le cercle trigonométrique les solutions de $\\sin x \\ge \\frac{1}{2}$ sur $[0; 2\\pi[$",
          tissageEnseignant:
            "- Résoudre des inéquations trigonométriques par lecture sur le cercle trigonométrique\n- Traiter des équations/inéquations combinant duplication et transformation",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Équations et inéquations trigonométriques :")}\n${green("- Résolution graphique sur le cercle :")}`,
          evalEnseignant: "- Vérifier le placement correct des bornes et l'inclusion des intervalles sur $[0;2\\pi[$ ou $]-\\pi;\\pi]$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer le cercle trigonométrique et résoudre sur $]-\\pi; \\pi]$ :\n` +
            ggbBlock({
              type: "geometry",
              caption: "Cercle trigonométrique : résolution de cos(x - pi/6) >= sqrt(2)/2",
              xRange: [-1.6, 1.6],
              yRange: [-1.6, 1.6],
              ggbCommands: [
                "O=(0,0)",
                "A=(1,0)",
                "Circle(O,1)",
                "M1=(0.985,-0.174)",
                "M2=(0.342,0.940)",
                "Segment(O,M1)",
                "Segment(O,M2)",
                "Segment(M1,M2)",
                "ShowLabel(O,true)",
                "ShowLabel(M1,true)",
                "ShowLabel(M2,true)",
              ],
            }) +
            "1) $\\sqrt{3}\\cos x + \\sin x \\ge \\sqrt{2}$ sur $]-\\pi; \\pi]$.\n" +
            "2) $\\cos(2x) + \\cos x = 0$ sur $[0; 2\\pi[$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Inéquations trigonométriques :")}`,
          `${green("Méthode :")} Pour résoudre une inéquation trigonométrique sur un intervalle donné $I$ (souvent $[0;2\\pi[$ ou $]-\\pi;\\pi]$) :\n` +
            "1. Ramener l'inéquation à une forme simple ($\\cos X \\ge m$, $\\sin X < m$, $\\tan X \\le m$, ou un produit via un tableau de signes).\n" +
            "2. Résoudre d'abord l'équation associée et placer les points images sur le cercle trigonométrique.\n" +
            "3. Hachurer l'arc convenable en parcourant le cercle dans le sens direct.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Démontrer que pour tout réel $x$, $\\cos^4 x - \\sin^4 x = \\cos(2x)$ et $\\frac{1 - \\cos 2x + \\sin 2x}{1 + \\cos 2x + \\sin 2x} = \\tan x$.`,
          `${blue("Exercice 2 :")} Résoudre dans $[0; 2\\pi[$ : $\\cos(2x) - 3\\cos x + 2 = 0$.`,
          `${blue("Exercice 3 :")} Résoudre dans $]-\\pi; \\pi]$ : $\\cos x + \\sqrt{3}\\sin x = -1$, puis l'inéquation $\\cos x + \\sqrt{3}\\sin x < -1$.`,
          `${blue("Exercice 4 :")} Montrer que $\\sin x + \\sin(3x) = 2\\sin(2x)\\cos x$, puis résoudre $\\sin x + \\sin(2x) + \\sin(3x) = 0$ sur $[0; \\pi]$.`,,
          `${red("Points de vigilance :")} ` + "- Toujours vérifier la compatibilité de l'intervalle final avec le changement de variable $X = ax + b$.",
        ].join("<br><br>")
      ),
    ],
  },
];
