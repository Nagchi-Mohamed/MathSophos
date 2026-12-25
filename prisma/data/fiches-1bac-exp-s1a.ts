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
const STREAM = "SC_EXPERIMENTAL";
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC Sc. Exp";

export const FICHES_1BAC_EXP_S1A: FicheSeedRecord[] = [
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
          warmup: "- Dire si « $x^2 + 1 > 0$ » (pour $x \\in \\mathbb{R}$) et « $2x - 6 = 0$ » sont toujours vraies",
          tissageEnseignant:
            "- Distinguer proposition et fonction propositionnelle ; introduire $\\forall$ et $\\exists$ et montrer pourquoi l'ordre $\\forall x\\,\\exists y$ vs $\\exists y\\,\\forall x$ change le sens\n- Définir les connecteurs $\\neg, \\land, \\lor, \\implies, \\iff$ et la négation de $\\forall$, $\\exists$, $\\land$, $\\lor$, $\\implies$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions, quantificateurs et connecteurs logiques :")}\n${green("- Quantificateurs ($\\forall, \\exists$) et négation :")}\n${green("- Connecteurs ($\\land, \\lor, \\implies, \\iff$) et lois de Morgan :")}`,
          evalEnseignant:
            "- Proposer des traductions d'énoncés français en écriture quantifiée, leur valeur de vérité et leur négation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Comparer le sens et la valeur de vérité de :\n` +
            "$P_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; x + y = 0$ $\\quad$ et $\\quad$ $P_2 : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}),\\; x + y = 0$.\n" +
            "Laquelle est vraie ? Quelle est la négation de chacune ?",
          `${red("Application 1 :")} Écrire avec les quantificateurs, donner la valeur de vérité puis la négation :\n` +
            "1) « Tout réel positif admet une racine carrée réelle » ;\n" +
            "2) « Il existe un réel $x$ tel que $x^2 - 5x + 6 = 0$ » ;\n" +
            "3) « Pour tout $x \\in \\mathbb{R}$, $(x > 2 \\implies x^2 > 4)$ ».",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions, quantificateurs et connecteurs :")}`,
          `${green("Définitions :")} • Une **proposition** $P$ est un énoncé mathématique qui est soit Vrai ($V$), soit Faux ($F$).\n` +
            "• Une **fonction propositionnelle** $P(x)$ ($x \\in E$) devient une proposition lorsqu'on quantifie $x$ par :\n" +
            "  — **Quantificateur universel ($\\forall$) :** $(\\forall x \\in E),\\; P(x)$ (« pour tout $x$ dans $E$ ») ;\n" +
            "  — **Quantificateur existentiel ($\\exists$) :** $(\\exists x \\in E),\\; P(x)$ (« il existe au moins un $x$ dans $E$ »).",
          `${green("Négation et lois de Morgan :")} • $\\overline{(\\forall x \\in E),\\; P(x)} \\iff (\\exists x \\in E),\\; \\overline{P(x)}$ et $\\overline{(\\exists x \\in E),\\; P(x)} \\iff (\\forall x \\in E),\\; \\overline{P(x)}$.\n` +
            "• $\\overline{P \\land Q} \\iff \\overline{P} \\lor \\overline{Q}$ et $\\overline{P \\lor Q} \\iff \\overline{P} \\land \\overline{Q}$.",
          `${green("Implication et équivalence :")} • $P \\implies Q$ signifie « si $P$ est vraie, alors $Q$ est vraie » (équivalent à $\\overline{P} \\lor Q$ et à sa **contraposée** $\\overline{Q} \\implies \\overline{P}$).\n` +
            "• **Négation d'une implication :** $\\overline{P \\implies Q} \\iff P \\land \\overline{Q}$.\n" +
            "• **Équivalence :** $(P \\iff Q) \\iff [(P \\implies Q) \\land (Q \\implies P)]$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Inverser $\\forall x\\,\\exists y$ et $\\exists y\\,\\forall x$ (le sens et la valeur de vérité changent !).\n" +
          "• Croire que la négation de $P \\implies Q$ est $P \\implies \\overline{Q}$ (NON : c'est $P \\land \\overline{Q}$ !).",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Donner un contre-exemple montrant que « $\\forall x \\in \\mathbb{R}, x^2 \\ge x$ » est fausse",
          tissageEnseignant:
            "- Illustrer les 6 modes de raisonnement exigibles sur des énoncés concrets de 1BAC Sc. Exp : contre-exemple, contraposition, disjonction des cas, absurde, équivalences et récurrence",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Les modes de raisonnement mathématique :")}\n${green("- Contre-exemple, contraposition, disjonction des cas, absurde :")}\n${green("- Principe de récurrence et exemples rédigés :")}`,
          evalEnseignant:
            "- Faire rédiger chaque raisonnement (dont disjonction des cas avec valeur absolue et récurrence sur une somme / divisibilité)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On veut montrer les trois énoncés suivants :\n` +
            "1) $x \\neq 2 \\text{ et } y \\neq 2 \\implies xy - 2x - 2y + 4 \\neq 0$ *(penser au produit $(x-2)(y-2)$ et à la contraposée)*.\n" +
            "2) $\\forall x \\in \\mathbb{R},\\; \\sqrt{x^2 + 1} > x$ *(disjonction des cas $x < 0$ et $x \\ge 0$)*.\n" +
            "3) $\\forall n \\in \\mathbb{N}^*,\\; 1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$ *(récurrence)*.",
          `${red("Application 2 :")} 1) *(Absurde)* Montrer que $\\sqrt{2} \\notin \\mathbb{Q}$ (ou si $a, b \\in \\mathbb{R}^+$ vérifient $\\frac{a}{1+b}=\\frac{b}{1+a}$, alors $a=b$).\n` +
            "2) *(Récurrence)* Montrer que $\\forall n \\in \\mathbb{N},\\; 4^n - 1$ est divisible par $3$, puis que $\\forall n \\in \\mathbb{N}^*,\\; \\sum_{k=1}^n (2k-1) = n^2$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Les raisonnements mathématiques :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:left;">' +
            '<tr style="background:#dbeafe;"><th>Raisonnement</th><th>Principe de rédaction</th><th>Exemple type</th></tr>' +
            "<tr><td><b>Contre-exemple</b></td><td>Pour nier $\\forall x, P(x)$, exhiber $x_0$ tel que $\\overline{P(x_0)}$</td><td>Pour $x = \\frac{1}{2}$, $\\left(\\frac{1}{2}\\right)^2 < \\frac{1}{2}$</td></tr>" +
            "<tr><td><b>Contraposition</b></td><td>Pour prouver $P \\implies Q$, prouver $\\overline{Q} \\implies \\overline{P}$</td><td>$n^2$ pair $\\implies n$ pair (via $n$ impair $\\implies n^2$ impair)</td></tr>" +
            "<tr><td><b>Absurde</b></td><td>Supposer $\\overline{P}$ vraie et aboutir à une contradiction</td><td>Preuve de $\\sqrt{2} \\notin \\mathbb{Q}$</td></tr>" +
            "<tr><td><b>Disjonction des cas</b></td><td>Découper le domaine ($x < 0$ / $x \\ge 0$, $n$ pair / impair)</td><td>Résolution de $|x - 2| + |x + 1| = 5$</td></tr>" +
            "<tr><td><b>Récurrence</b></td><td>1) Initialisation ($n_0$) ; 2) Hérédité ($P(n)\\implies P(n+1)$) ; 3) Conclusion</td><td>$3 \\mid (4^n - 1)$ et sommes $\\sum k$</td></tr>" +
            "</table>",
          `${green("Démonstration rédigée (Application 2-2 : $3 \\mid (4^n - 1)$) :")} • *Initialisation ($n=0$) :* $4^0 - 1 = 0 = 3 \\times 0$, vrai.\n` +
            "• *Hérédité :* Soit $n \\in \\mathbb{N}$. Supposons $4^n - 1 = 3k$ ($k \\in \\mathbb{N}$), soit $4^n = 3k + 1$. Alors $4^{n+1} - 1 = 4(3k+1) - 1 = 12k + 3 = 3(4k+1)$, multiple de $3$. Donc $\\forall n \\in \\mathbb{N},\\; 3 \\mid (4^n - 1)$.",
          `${green("Remarque :")} Pour résoudre une équation irrationnelle par équivalences : $\\sqrt{A} = B \\iff (B \\ge 0 \\land A = B^2)$ *(toujours imposer $B \\ge 0$ !)*`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 1 : « Notions de logique »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Notions de logique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Notions de logique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Donner la valeur de vérité et la négation de : $\\forall x \\in \\mathbb{R},\\; x^2 + x + 1 > 0$ ; $\\exists x \\in \\mathbb{R},\\; 2x^2 - 3x + 2 = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 (Équivalences) :** Résoudre dans $\\mathbb{R}$ : $\\sqrt{x + 3} = x - 3$ et montrer que $\\forall x, y \\in \\mathbb{R},\\; |x| < 1 \\land |y| < 1 \\implies |x + y| < |1 + xy|$.\n" +
            "• **Exercice 3 (Disjonction des cas & Contraposition) :** Montrer que $\\forall n \\in \\mathbb{N}$, $n(n+1)(n+2)$ est pair et multiple de $3$, et que $(x \\neq y \\text{ et } xy \\neq 1) \\implies \\frac{x}{x^2+x+1} \\neq \\frac{y}{y^2+y+1}$.",
          `${red("3. Problème de synthèse (Récurrence) :")}\n` +
            "• **Exercice 4 :** Démontrer par récurrence que $\\forall n \\in \\mathbb{N}^*,\\; \\sum_{k=1}^n k(k+1) = \\frac{n(n+1)(n+2)}{3}$ et que $\\forall n \\ge 5,\\; 2^n > n^2$.",
        ].join("<br><br>"),
          }
        ]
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
          warmup: "- Résoudre $f(x) = g(x)$ et $f(x) \\ge g(x)$ à partir de deux courbes tracées au tableau",
          tissageEnseignant:
            "- Définir fonction majorée, minorée, bornée et distinguer majorant / maximum\n- Comparer deux fonctions par étude de $f(x) - g(x)$ et relier à la position relative de $\\mathcal{C}_f$ et $\\mathcal{C}_g$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonctions majorées, minorées, bornées et comparaison :")}\n${green("- Définitions et extrema :")}\n${green("- Position relative de deux courbes :")}`,
          evalEnseignant:
            "- Faire montrer qu'une fonction rationnelle est bornée sur $\\mathbb{R}$ et étudier $\\mathcal{C}_f$ / $\\mathcal{C}_g$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^2 + 3}{x^2 + 1}$ et $g(x) = \\frac{2x}{x^2 + 1}$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              title: "Fonction bornée g(x) = 2x / (x^2 + 1)",
              caption: "Courbe encadrée entre ses extrema $-1$ et $+1$ : $\\forall x \\in \\mathbb{R},\\; -1 \\le g(x) \\le 1$",
              xMin: -5,
              xMax: 5,
              yMin: -1.4,
              yMax: 1.4,
              grid: true,
              functions: [{ expr: "(2*x)/(x^2 + 1)", label: "g(x)", color: "#2563eb" }],
              asymptotes: [
                { axis: "y", value: 1, label: "Max y=1", color: "#dc2626" },
                { axis: "y", value: -1, label: "Min y=-1", color: "#059669" },
              ],
            }) +
            "1) Écrire $f(x) = 1 + \\frac{2}{x^2+1}$. En déduire que $\\forall x \\in \\mathbb{R},\\; 1 < f(x) \\le 3$.\n" +
            "2) Étudier le signe de $1 - g(x)$ et $1 + g(x)$ pour montrer que $g$ est bornée.",
          `${red("Application 1 :")} Soient $u(x) = x^2$ et $v(x) = 2x + 3$. Étudier algébriquement puis graphiquement la position relative de $\\mathcal{C}_u$ et $\\mathcal{C}_v$, et résoudre $u(x) \\le v(x)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonctions bornées et comparaison :")}`,
          `${green("Définitions ($I \\subset D_f$) :")} • $f$ est **majorée** sur $I$ si $\\exists M \\in \\mathbb{R},\\; \\forall x \\in I,\\; f(x) \\le M$.\n` +
            "• $f$ est **minorée** sur $I$ si $\\exists m \\in \\mathbb{R},\\; \\forall x \\in I,\\; f(x) \\ge m$.\n" +
            "• $f$ est **bornée** sur $I$ si elle est majorée et minorée : $\\exists K \\ge 0,\\; \\forall x \\in I,\\; |f(x)| \\le K$.",
          `${green("Extrema & Comparaison :")} • $M$ est un **maximum** sur $I$ s'il est majorant **et atteint** ($\\exists x_0 \\in I,\\; f(x_0) = M$).\n` +
            "• $f(x) \\ge g(x)$ sur $I \\iff f(x) - g(x) \\ge 0 \\iff \\mathcal{C}_f$ est **au-dessus** de $\\mathcal{C}_g$ sur $I$.",
          `${green("Remarque :")} Un minorant strict (comme $1 < f(x)$ dans l'activité) n'est **pas** un minimum car $f(x) = 1$ n'a pas de solution.`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Confondre **majorant** (tout réel $M \\ge f(x)$) et **maximum** (un majorant effectivement atteint : $\\exists x_0,\\; f(x_0) = M$).\n" +
          "• Oublier la condition $f(I) \\subset J$ avant d'appliquer le théorème de monotonie de la composée $g \\circ f$.",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler comment on obtient la courbe de $f(x - a)$ à partir de celle de $f(x)$",
          tissageEnseignant:
            "- Définir la composée $g \\circ f$ ($D_{g\\circ f}$) et énoncer le théorème de monotonie de $g \\circ f$\n- Définir la périodicité ($f(x+T)=f(x)$) et étudier $x \\mapsto \\sqrt{x+a}$ et $x \\mapsto ax^3$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Composée de deux fonctions $g \\circ f$ et monotonie :")}\n${red("III. Périodicité et fonctions $x \\mapsto \\sqrt{x+a}$, $x \\mapsto ax^3$ :")}`,
          evalEnseignant:
            "- Faire décomposer des fonctions en $g \\circ f$ pour en déduire les variations, et tracer $\\sqrt{x+a}$ et $ax^3$",
        }),
        tissageEvaluation: [`${red("Activité :")} On donne $f(x) = x^2 - 4x + 5$ et $g(x) = \\sqrt{x}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbes de u(x) = sqrt(x+2) et v(x) = 0.5*x^3",
              xMin: -3,
              xMax: 4,
              yMin: -3,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "sqrt(x + 2)", label: "sqrt(x+2)", color: "#2563eb", domain: [-2, 4] },
                { expr: "0.5 * x^3", label: "0.5x^3", color: "#dc2626" },
              ],
            }) +
            "1) Écrire $h(x) = (g \\circ f)(x)$ et vérifier que $D_h = \\mathbb{R}$.\n" +
            "2) En utilisant les variations de $f$ sur $]-\\infty; 2]$ et $[2; +\\infty[$ et la croissance de $g$ sur $\\mathbb{R}^+$, déduire les variations de $h$."].join("<br><br>"),
        cours: [`${red("II. Composée $g \\circ f$ et monotonie :")}`,
          `${green("Définition :")} $(g \\circ f)(x) = g(f(x))$ définie sur $D_{g \\circ f} = \\{x \\in D_f \\mid f(x) \\in D_g\\}$.`,
          `${green("Théorème (Monotonie) :")} Soient $f$ monotone sur $I$ ($f(I) \\subset J$) et $g$ monotone sur $J$ :\n` +
            "• Si $f$ et $g$ ont le **même sens de variation**, alors **$g \\circ f$ est croissante sur $I$**.\n" +
            "• Si $f$ et $g$ ont des **sens de variation contraires**, alors **$g \\circ f$ est décroissante sur $I$**."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 2 :")} 1) Montrer que $x \\mapsto \\cos(3x)$ est $\\frac{2\\pi}{3}$-périodique.\n` +
            "2) Dresser le tableau de variations et tracer les courbes de $u(x) = \\sqrt{x + 2}$ sur $[-2; +\\infty[$ et $v(x) = -x^3$ sur $\\mathbb{R}$."].join("<br><br>"),
        cours: [`${red("III. Périodicité et fonctions de référence :")}`,
          "• **$T$-périodicité ($T > 0$) :** $\\forall x \\in D_f,\\; (x \\pm T) \\in D_f$ et $f(x + T) = f(x)$. On peut réduire l'étude à un intervalle de longueur $T$ puis translater parallèlement à $(Ox)$ de $kT\\vec{i}$.\n" +
            "• **$f(x) = \\sqrt{x + a}$ :** définie et croissante sur $[-a; +\\infty[$, image de $\\sqrt{x}$ par translation de vecteur $-a\\vec{i}$.\n" +
            "• **$g(x) = ax^3$ ($a \\neq 0$) :** définie sur $\\mathbb{R}$, **impaire**, croissante si $a > 0$, décroissante si $a < 0$."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 2 : « Généralités sur les fonctions »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Généralités sur les fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Généralités sur les fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $f(x) = \\frac{3x - 1}{x + 2}$ et $g(x) = \\sqrt{x + 1}$. Déterminer $D_{g\\circ f}$, $D_{f\\circ g}$ et leurs expressions.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $h(x) = \\frac{x^2}{x^2 + 4}$ sur $\\mathbb{R}$. Montrer que $0 \\le h(x) < 1$ et étudier le sens de variation de $h$ sur $[0; +\\infty[$ et $]-\\infty; 0]$.\n" +
            "• **Exercice 3 :** Étudier les variations de $u(x) = \\sqrt{x - 1}$ et $v(x) = 2x - 1$, comparer graphiquement puis résoudre $\\sqrt{x - 1} \\ge 2x - 1$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soient $f(x) = \\frac{2x + 3}{x + 1}$ et $g(x) = x^2 - 2x$.\n" +
            "  1) Vérifier que $f(x) = 2 + \\frac{1}{x+1}$ et étudier $f$ sur $]-1; +\\infty[$.\n" +
            "  2) En utilisant le théorème de monotonie de la composée, déterminer les variations de $h(x) = \\frac{2g(x)+3}{g(x)+1}$ sur $]1+\\sqrt{2}; +\\infty[$.",
        ].join("<br><br>"),
          }
        ]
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Calculer $u_1, u_2, u_3$ pour $u_0 = 2$ et $u_{n+1} = 3u_n - 4$",
          tissageEnseignant:
            "- Définir suite explicite / récurrente, majorée, minorée, bornée\n- Entraîner à prouver une majoration/minoration par récurrence et à déterminer la monotonie par $u_{n+1} - u_n$ ou $\\frac{u_{n+1}}{u_n}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Généralités, bornage par récurrence et monotonie :")}\n${green("- Modes de génération et bornage :")}\n${green("- Étude de la monotonie :")}`,
          evalEnseignant:
            "- Proposer une suite récurrente à borner par récurrence puis en déduire la monotonie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{1}{3}u_n + 2$.` +
            ggbBlock({
              type: "plot",
              title: "Suite récurrente u_{n+1} = (1/3)u_n + 2",
              caption: "Les termes $(u_n)$ croissent tout en restant strictement majorés par $3$ (intersection avec $y=x$)",
              xMin: 0,
              xMax: 4,
              yMin: 0,
              yMax: 4,
              grid: true,
              functions: [
                { expr: "x/3 + 2", label: "g(x)", color: "#2563eb", domain: [0, 4] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
              points: [
                { x: 1, y: 2.33, label: "u0=1->u1", color: "#d97706" },
                { x: 3, y: 3, label: "Majorant 3", color: "#059669" },
              ],
            }) +
            "1) Calculer $u_1, u_2, u_3$ et conjecturer le sens de variation et un majorant.\n" +
            "2) Démontrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n < 3$, puis étudier le signe de $u_{n+1} - u_n$.",
          `${red("Application 1 :")} Soit $a_n = \\frac{3n + 1}{n + 2}$ ($n \\in \\mathbb{N}$) et $b_0 = 1,\\; b_{n+1} = \\frac{2b_n}{b_n + 2}$.\n` +
            "1) Montrer que $(a_n)$ est croissante et bornée ($\\frac{1}{2} \\le a_n < 3$).\n" +
            "2) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; b_n > 0$ et étudier la monotonie de $(b_n)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Suites numériques : généralités, bornage et monotonie :")}`,
          `${green("Définitions :")} • $(u_n)$ est **majorée** si $\\exists M, \\forall n, u_n \\le M$ ; **minorée** si $\\exists m, \\forall n, u_n \\ge m$ ; **bornée** si $m \\le u_n \\le M$.\n` +
            "• $(u_n)$ est **croissante** ssi $\\forall n, u_{n+1} - u_n \\ge 0$ ; **décroissante** ssi $u_{n+1} - u_n \\le 0$.\n" +
            "• Si $\\forall n, u_n > 0$ : $(u_n)$ croissante $\\iff \\frac{u_{n+1}}{u_n} \\ge 1$.",
          `${green("Démonstration rédigée (Activité) :")} *Initialisation ($n=0$) :* $u_0 = 1 < 3$, vrai. *Hérédité :* si $u_n < 3$, alors $u_{n+1} = \\frac{1}{3}u_n + 2 < \\frac{1}{3}(3) + 2 = 3$. Donc $\\forall n \\in \\mathbb{N},\\; u_n < 3$. De plus, $u_{n+1} - u_n = \\frac{6 - 2u_n}{3} = \\frac{2(3 - u_n)}{3} > 0$, donc $(u_n)$ est strictement croissante.`,
          `${green("Remarque :")} La limite $\\lim_{n\\to +\\infty} u_n$ n'est pas au programme de 1BAC : on se limite à l'expression de $u_n$ en fonction de $n$, au bornage et aux sommes.`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Utiliser le critère $\\frac{u_{n+1}}{u_n} \\ge 1$ sans vérifier d'abord que $u_n > 0$ pour tout $n$ (si $u_n < 0$, le sens s'inverse !).\n" +
          "• Confondre le nombre de termes de $u_p$ à $u_n$ : il y a **$n - p + 1$** termes (et non $n - p$).",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la somme $1 + 2 + 4 + 8 + \\dots + 2^{10}$ ?",
          tissageEnseignant:
            "- Rappeler et démontrer terme général et somme pour les suites arithmétiques et géométriques\n- Appliquer la méthode de la suite auxiliaire $v_n$ aux suites $u_{n+1} = au_n + b$ et $u_{n+1} = \\frac{au_n+b}{cu_n+d}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Suites arithmétiques et géométriques :")}\n${red("III. Suites récurrentes et suite auxiliaire $v_n$ :")}`,
          evalEnseignant:
            "- Faire déterminer $v_n$, $u_n$ et $S_n = \\sum_{k=0}^n u_k$ sur un exemple complet de niveau devoir surveillé",
        }),
        tissageEvaluation: [`${red("Activité :")} Soit $u_0 = 2$ et $u_{n+1} = 3u_n - 4$. On pose $v_n = u_n - 2$.\n` +
            "1) Calculer $v_0$ et montrer que $v_{n+1} = 3v_n$.\n" +
            "2) En déduire $v_n$, puis $u_n$ en fonction de $n$, et calculer $S_n = \\sum_{k=0}^n u_k$."].join("<br><br>"),
        cours: [`${red("II. Suites arithmétiques et géométriques :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Type</th><th>Relation</th><th>Terme général ($n \\ge p$)</th><th>Somme $\\sum_{k=p}^n$</th></tr>' +
            "<tr><td><b>Arithmétique</b></td><td>$u_{n+1}-u_n=r$</td><td>$u_n = u_p + (n-p)r$</td><td>$\\frac{(n-p+1)(u_p+u_n)}{2}$</td></tr>" +
            "<tr><td><b>Géométrique ($q\\neq 1$)</b></td><td>$v_{n+1}=q\\,v_n$</td><td>$v_n = v_p\\,q^{n-p}$</td><td>$v_p\\frac{1-q^{n-p+1}}{1-q}$</td></tr>" +
            "</table>"].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 2 (Homographique) :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{5u_n - 4}{u_n + 1}$. *(On admet ou démontre $u_n > 2$ pour $u_0=3$ ; prenons $u_0 = 3$)*.\n` +
            "1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n > 2$.\n" +
            "2) Poser $v_n = \\frac{1}{u_n - 2}$. Montrer que $(v_n)$ est arithmétique de raison $\\frac{1}{3}$, puis exprimer $u_n$ en fonction de $n$."].join("<br><br>"),
        cours: [`${red("III. Suite auxiliaire pour suites récurrentes :")}`,
          `${green("Méthode (Arithmético-géométrique $u_{n+1} = au_n + b$, $a \\neq 1$) :")} On résout $\\ell = a\\ell + b$, puis on pose **$v_n = u_n - \\ell$** : $(v_n)$ est géométrique de raison $a$, d'où $u_n = \\ell + (u_0 - \\ell)a^n$.`,
          `${green("Démonstration (Application 2) :")} $v_{n+1} = \\frac{1}{u_{n+1}-2} = \\frac{u_n + 1}{5u_n - 4 - 2u_n - 2} = \\frac{u_n + 1}{3(u_n - 2)} = \\frac{(u_n-2)+3}{3(u_n-2)} = \\frac{1}{3} + v_n$. Donc $(v_n)$ est arithmétique de raison $\\frac{1}{3}$, $v_n = 1 + \\frac{n}{3}$ et $u_n = 2 + \\frac{3}{n+3}$.`].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 3 : « Les suites numériques »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $(u_n)$ est arithmétique avec $u_5 = 14$ et $u_{12} = 35$. Trouver $r$, $u_0$ et $\\sum_{k=0}^{15} u_k$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $u_0 = 4$ et $u_{n+1} = \\frac{1}{2}u_n + 3$.\n" +
            "  1) Montrer par récurrence que $u_n < 6$ (ou $> 6$ selon $u_0$: ici $u_0=4 \\implies u_n < 6$) et que $(u_n)$ est croissante.\n" +
            "  2) Poser $v_n = u_n - 6$. Exprimer $v_n$, $u_n$ et $S_n = \\sum_{k=0}^n u_k$ en fonction de $n$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $u_0 = 2$ et $u_{n+1} = \\frac{3u_n - 1}{u_n + 1}$.\n" +
            "  1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n > 1$, et étudier la monotonie de $(u_n)$.\n" +
            "  2) On pose $v_n = \\frac{1}{u_n - 1}$. Montrer que $(v_n)$ est arithmétique, puis calculer $u_{10}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
