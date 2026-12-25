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
const STREAM = "TC_SCIENCES";
const TEXTBOOK = "An-Najah / Al Moufid en Mathématiques TCS";

export const FICHES_TC_S1B: FicheSeedRecord[] = [
  // =========================================================================
  // TC-S1-05 : L'ordre dans R (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "L'ordre dans R",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Comparer deux réels par étude du signe de $a-b$ ou comparaison des carrés/racines/inverses.\n- Maîtriser les opérations sur les inégalités et encadrer $x+y, x-y, x\\times y, \\frac{x}{y}$ et $\\sqrt{x}$.\n- Représenter les intervalles ($\\cap, \\cup$), manipuler la valeur absolue $|x|$ ($|x|\\le r$, $|x|\\ge r$, distance $d(x,a)$) et trouver des valeurs approchées ($10^{-n}$).",
    programContents:
      "- Ordre et opérations dans $\\mathbb{R}$ (addition, multiplication, passage aux carrés, racines, inverses) et comparaison de deux réels.\n- Encadrement d'expressions (somme, différence, produit, quotient).\n- Intervalles de $\\mathbb{R}$ (bornés, non bornés, réunion, intersection, centre et rayon).\n- Valeur absolue, distance sur la droite réelle et approximations décimales ($10^{-n}$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, l'encadrement de $x - y$ et $\\frac{x}{y}$ doit passer par $x + (-y)$ et $x \\times \\frac{1}{y}$ avec vigilance absolue sur les signes des bornes (ne jamais soustraire ou diviser membre à membre des inégalités de même sens !). Relier $|x - a| \\le r$ à l'intervalle $[a-r; a+r]$.",
    prerequisites: "- Ordre et opérations (3AC), ensembles de nombres (TCS).",
    extensions: "- Résolution d'équations/inéquations avec $|x|$ et étude de fonctions.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comparer $\\frac{4}{7}$ et $\\frac{5}{9}$, puis $2\\sqrt{5}$ et $3\\sqrt{2}$",
          tissageEnseignant:
            "- Définir $a \\le b \\iff b - a \\ge 0$ et établir toutes les règles de compatibilité avec $+$, $\\times$, carré, racine et inverse\n- Mettre en garde contre la soustraction/division membre à membre et formaliser la méthode d'encadrement",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Ordre et opérations dans $\\mathbb{R}$ :")}\n${green("- Définition et règles de comparaison :")}\n${green("- Encadrements ($a+b$, $a-b$, $ab$, $a/b$) :")}`,
          evalEnseignant: "- Proposer des comparaisons ($\\sqrt{a+b}$ vs $\\sqrt{a}+\\sqrt{b}$) et des encadrements complets (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $a > 0$ et $b > 0$. On veut comparer $\\sqrt{a+b}$ et $\\sqrt{a} + \\sqrt{b}$.\n` +
            "1) Comparer leurs carrés $(\\sqrt{a+b})^2$ et $(\\sqrt{a}+\\sqrt{b})^2$.\n" +
            "2) En déduire le plus grand des deux nombres.\n" +
            "3) Soit $x \\in [1; 3]$ et $y \\in [-5; -2]$. Encadrer $-y$ et $\\frac{1}{y}$ avant d'encadrer $x - y$ et $\\frac{x}{y}$.",
          `${red("Application 1 :")} 1) Comparer $A = \\sqrt{7} + \\sqrt{3}$ et $B = \\sqrt{10 + 2\\sqrt{21}}$ ; puis $X = \\frac{a}{a+1}$ et $Y = \\frac{a+1}{a+2}$ ($a > 0$).\n` +
            "2) Comparer $(1 + x)^2$ et $1 + 2x$ pour tout $x \\in \\mathbb{R}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Ordre dans $\\mathbb{R}$ et encadrements :")}`,
          `${green("1) Définition :")} Soient $a, b \\in \\mathbb{R}$. **$a \\le b \\iff b - a \\in \\mathbb{R}_+$** (c.-à-d. $b - a \\ge 0$).\n` +
            `${green("2) Opérations sur les inégalités :")}\n` +
            "• **Addition :** $a \\le b \\implies a + c \\le b + c$ et ($a \\le b$ et $c \\le d \\implies a + c \\le b + d$).\n" +
            "• **Multiplication :** Si $c > 0$, $a \\le b \\implies ac \\le bc$ ; si **$c < 0$**, **$a \\le b \\implies ac \\ge bc$** (on change le sens !).\n" +
            "• **Carrés et racines ($a, b \\ge 0$) :** $a \\le b \\iff a^2 \\le b^2 \\iff \\sqrt{a} \\le \\sqrt{b}$. *(Si $a, b \\le 0$, $a \\le b \\iff a^2 \\ge b^2$.)*\n" +
            "• **Inverses ($a, b$ de même signe et non nuls) :** $a \\le b \\iff \\frac{1}{a} \\ge \\frac{1}{b}$.",
        ].join("<br><br>"),
        notes:
          "Piège majeur : on ne soustrait ni ne divise jamais deux inégalités membre à membre. Toujours passer par $x + (-y)$ et $x \\times \\frac{1}{y}$ avec bornes positives.",
        continuations: [
          {
            tissageEvaluation: [
              `${red("Application 2 :")} Soient $x \\in [2; 5]$ et $y \\in [-4; -1]$.\n` +
                "1) Encadrer $2x + 3y$, $x - y$, $x^2$, $y^2$, $x\\cdot y$ et $\\frac{x + 1}{y - 1}$.\n" +
                "2) Soit $A = \\frac{2x - 1}{x + 3}$ avec $x \\in [1; 4]$. Encadrer $A$ de deux façons (directe et via $A = 2 - \\frac{7}{x+3}$) et comparer l'amplitude des deux encadrements !",
            ].join("<br><br>"),
            cours: [
              `${green("3) Règles d'or pour l'encadrement :")}\n` +
                "• **Soustraction :** pour encadrer $x - y$, on encadre d'abord $-y$, puis on additionne : **$x - y = x + (-y)$**.\n" +
                "• **Produit :** pour multiplier membre à membre $a \\le x \\le b$ et $c \\le y \\le d$, **toutes les bornes doivent être positives** ! *(Si un facteur est négatif, encadrer d'abord son opposé $-y > 0$, multiplier, puis multiplier par $-1$.)*\n" +
                "• **Quotient :** écrire **$\\frac{x}{y} = x \\times \\frac{1}{y}$** (encadrer $\\frac{1}{y}$ puis multiplier avec bornes positives).\n" +
                "• **Astuce (réduire l'occurrence d'une variable) :** Écrire $\\frac{2x-1}{x+3} = 2 - \\frac{7}{x+3}$ donne un encadrement beaucoup plus précis !",
            ].join("<br><br>"),
            notes: "",
          },
        ],
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Représenter sur la droite graduée les réels $x$ tels que $-2 < x \\le 3$",
          tissageEnseignant:
            "- Définir les 8 types d'intervalles (fermé, ouvert, semi-ouvert, infinis) et les opérations $I \\cap J$ et $I \\cup J$\n- Introduire centre, rayon et amplitude d'un intervalle borné $[a; b]$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Intervalles de $\\mathbb{R}$ :")}\n${green("- Les 8 types d'intervalles, centre, rayon, amplitude :")}\n${green("- Intersection $\\cap$ et réunion $\\cup$ :")}`,
          evalEnseignant: "- Proposer des déterminations graphiques d'intersections et réunions d'intervalles (Application 3)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer une droite graduée puis représenter les ensembles :\n` +
            "$I = [-3; 4]$, $J = ]1; 6[$ et $K = ]-\\infty; 2]$. Déterminer $I \\cap J$, $I \\cup J$, $I \\cap K$ et $J \\cup K$." +
            ggbBlock({
              type: "numberline",
              title: "Intervalles I = [-3 ; 4] et J = ]1 ; 6[",
              min: -4,
              max: 7,
              step: 1,
              intervals: [
                { from: -3, to: 4, leftClosed: true, rightClosed: true, color: "#2563eb", label: "I = [-3 ; 4]" },
                { from: 1, to: 6, leftClosed: false, rightClosed: false, color: "#dc2626", label: "J = ]1 ; 6[" },
              ],
            }),
          `${red("Application 3 :")} 1) Écrire sous forme d'intervalle :\n` +
            "$A = \\{x \\in \\mathbb{R} \\mid -2 \\le x < 5\\}$ ; $B = \\{x \\in \\mathbb{R} \\mid x > -1\\}$ ; $\\mathbb{R}_+$ ; $\\mathbb{R}^*$.\n" +
            "2) Déterminer le centre, le rayon et l'amplitude de $[3; 11]$ et $[-5; 1]$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Intervalles de $\\mathbb{R}$ :")}`,
          `<table class="fiche-table"><thead><tr><th>Inégalité</th><th>Intervalle</th><th>Type</th></tr></thead><tbody>` +
            `<tr><td>$a \\le x \\le b$</td><td>$[a; b]$</td><td>Segment (fermé borné)</td></tr>` +
            `<tr><td>$a < x < b$</td><td>$]a; b[$</td><td>Ouvert borné</td></tr>` +
            `<tr><td>$a \\le x < b$ / $a < x \\le b$</td><td>$[a; b[$ / $]a; b]$</td><td>Semi-ouvert</td></tr>` +
            `<tr><td>$x \\ge a$ / $x > a$</td><td>$[a; +\\infty[$ / $]a; +\\infty[$</td><td>Fermé / ouvert à droite infini</td></tr>` +
            `<tr><td>$x \\le b$ / $x < b$</td><td>$]-\\infty; b]$ / $]-\\infty; b[$</td><td>Fermé / ouvert à gauche infini</td></tr></tbody></table>`,
          `${green("Centre, rayon et opérations :")}\n` +
            "• Pour $[a; b]$ ($a < b$) : **amplitude** $b - a$, **centre** $c = \\frac{a+b}{2}$, **rayon** $r = \\frac{b-a}{2}$.\n" +
            "• $x \\in I \\cap J \\iff x \\in I$ **et** $x \\in J$ ; $x \\in I \\cup J \\iff x \\in I$ **ou** $x \\in J$.",
        ].join("<br><br>"),
        notes:
          "Ne pas confondre $\\cap$ (intersection : éléments communs) et $\\cup$ (réunion : tous les éléments des deux intervalles).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Calculer $|5|$, $|-7|$ et $|1 - \\sqrt{2}|$",
          tissageEnseignant:
            "- Définir la valeur absolue $|x|$, ses propriétés algébriques, la distance $d(x; a) = |x - a|$ et l'équivalence $|x - a| \\le r \\iff a - r \\le x \\le a + r$\n- Définir valeurs approchées par défaut / par excès et approximation à $10^{-n}$ près",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Valeur absolue et distance :")}\n${red("IV. Valeurs approchées et approximations décimales :")}`,
          evalEnseignant: "- Proposer des équations/inéquations avec $|x|$ et des encadrements à $10^{-n}$ près (Applications 4 et 5)",
        }),
        tissageEvaluation: [
          `${red("Application 4 :")} Résoudre dans $\\mathbb{R}$ (algébriquement et géométriquement sur la droite réelle) :\n` +
            "1) $|x - 3| = 2$ ; $\\qquad$ 2) $|2x + 1| = |x - 4|$ ;\n" +
            "3) $|x - 2| \\le 3$ ; $\\qquad$ 4) $|x + 1| > 4$.",
          `${red("Application 5 :")} Sachant que $1{,}732 < \\sqrt{3} < 1{,}733$ :\n` +
            "1) Donner une approximation de $\\sqrt{3}$ par défaut et par excès à $10^{-2}$ près.\n" +
            "2) Soit $x$ tel que $|x - 2{,}5| \\le 0{,}2$. En déduire un encadrement de $2x - 1$ et préciser une valeur approchée et sa précision.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Valeur absolue et distance sur $\\mathbb{R}$ :")}`,
          `${green("1) Définition et propriétés :")} $|x| = x$ si $x \\ge 0$ et $|x| = -x$ si $x \\le 0$.\n` +
            "• $|x| \\ge 0$ ; $|-x| = |x|$ ; $\\sqrt{x^2} = |x|$ ; $|xy| = |x||y|$ ; $|\\frac{x}{y}| = \\frac{|x|}{|y|}$ ; $|x+y| \\le |x|+|y|$ (inégalité triangulaire).\n" +
            "• $|x| = |y| \\iff x = y \\text{ ou } x = -y$.\n" +
            `${green("2) Distance et inéquations ($r > 0$) :")} La distance entre $A(a)$ et $M(x)$ est $AM = |x - a|$.\n` +
            "• **$|x - a| \\le r \\iff a - r \\le x \\le a + r \\iff x \\in [a - r; a + r]$**.\n" +
            "• **$|x - a| \\ge r \\iff x \\le a - r \\text{ ou } x \\ge a + r \\iff x \\in ]-\\infty; a - r] \\cup [a + r; +\\infty[$**.",
          `${red("IV. Valeurs approchées :")}`,
          `${green("Définition :")} Si $a \\le x \\le b$ avec $b - a \\le \\varepsilon$ ($\\varepsilon > 0$), $a$ est une valeur approchée de $x$ **par défaut** à $\\varepsilon$ près, $b$ **par excès** à $\\varepsilon$ près ; si $|x - c| \\le r$, $c$ est une valeur approchée de $x$ à $r$ près.`,
        ].join("<br><br>"),
        notes:
          "Piège : $|x - a| = r$ donne deux solutions ($a-r$ et $a+r$) si $r > 0$, une seule ($a$) si $r = 0$, et aucune si $r < 0$.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 5 : « L'ordre dans R »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « L'ordre dans R »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « L'ordre dans R »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Comparer $5\\sqrt{2}$ et $3\\sqrt{5}$, puis $\\sqrt{6} + \\sqrt{2}$ et $\\sqrt{5} + \\sqrt{3}$.\n" +
            "• **Exercice 2 :** Calculer $I \\cap J$ et $I \\cup J$ pour $I = ]-4; 3]$ et $J = [0; +\\infty[$ ; puis $I = ]-\\infty; -1[$ et $J = [2; 5]$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Soient $x \\in [-2; 3]$ et $y \\in [1; 4]$. Encadrer $x + y$, $x - y$, $x\\cdot y$, $\\frac{x}{y}$ et $\\frac{x - y}{x^2 + 1}$.\n" +
            "• **Exercice 4 :** Résoudre dans $\\mathbb{R}$ : $|3x - 6| \\le 9$ et $|x - 1| + |x + 2| = 5$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soient $x, y \\in \\mathbb{R}$ tels que $|x - 2| < \\frac{1}{2}$ et $|y + 1| < \\frac{1}{3}$. Montrer que $|2x + 3y - 1| < 2$ et en déduire un encadrement de $2x + 3y$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S1-06 : Les polynômes (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les polynômes",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître un polynôme, déterminer son degré et identifier les coefficients de deux polynômes égaux.\n- Effectuer somme, différence et produit de deux polynômes et la division euclidienne de $P(x)$ par $(x - a)$.\n- Reconnaître une racine $a$ ($P(a) = 0 \\iff (x-a) \\mid P(x)$) et factoriser un polynôme par division ou identification.",
    programContents:
      "- Notion de polynôme, coefficients, monôme dominant, degré ($\\deg(P+Q)$, $\\deg(PQ)$) et égalité de deux polynômes.\n- Opérations sur les polynômes ; racine d'un polynôme.\n- Division euclidienne d'un polynôme $P(x)$ par $(x - a)$ et critère de divisibilité par $(x - a)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, l'outil clé est la divisibilité par $(x - a)$ lorsque $P(a) = 0$, effectuée soit par **division euclidienne** posée, soit par **identification des coefficients** (ou schéma de Horner en remarque). Se limiter aux polynômes de degré raisonnable ($\\le 4$).",
    prerequisites: "- Développement, factorisation et identités remarquables (Collège).",
    extensions: "- Équations de degré $2$ et $3$, limites et levée des formes indéterminées $\\frac{0}{0}$ (1BAC/2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Parmi $2x^3 - 5x + 1$, $\\sqrt{x} + 3$ et $\\frac{1}{x} + x^2$, lesquels sont des expressions polynomiales ?",
          tissageEnseignant:
            "- Définir polynôme, terme de plus haut degré, degré $\\deg(P)$ et égalité de deux polynômes\n- Énoncer le degré d'une somme et d'un produit de polynômes et la méthode d'identification",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Généralités et opérations sur les polynômes :")}\n${green("- Définition, degré et égalité :")}\n${green("- Somme, produit et identification :")}`,
          evalEnseignant: "- Proposer des recherches de paramètres par identification de deux polynômes (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $P(x) = 2x^3 - 3x^2 + 5x - 1$ et $Q(x) = -2x^3 + ax^2 + bx + c$.\n` +
            "1) Quel est le degré de $P(x)$ ? Que vaut $P(0)$ et $P(1)$ ?\n" +
            "2) Déterminer $a, b, c$ pour que $\\deg(P + Q) = 1$, puis pour que $P(x) + Q(x) = x^2 - 1$.",
          `${red("Application 1 :")} Trouver les réels $a, b, c$ tels que pour tout $x \\in \\mathbb{R}$ :\n` +
            "$x^3 - 4x^2 + x + 6 = (x + 1)(ax^2 + bx + c)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Généralités et opérations sur les polynômes :")}`,
          `${green("1) Définition et degré :")} On appelle **polynôme** toute fonction $P : \\mathbb{R} \\to \\mathbb{R}$ de la forme $P(x) = a_n x^n + a_{n-1}x^{n-1} + \\dots + a_1 x + a_0$ où $n \\in \\mathbb{N}$ et $a_0, \\dots, a_n \\in \\mathbb{R}$.\n` +
            "• Si $a_n \\neq 0$, $n$ est le **degré** de $P$ (noté $\\deg(P) = n$). Le polynôme nul ($P(x) = 0$ pour tout $x$) n'a pas de degré.\n" +
            `${green("2) Égalité de deux polynômes :")} Deux polynômes $P$ et $Q$ sont **égaux** ssi ils ont même degré et mêmes coefficients de même rang ($a_k = b_k$ pour tout $k$).\n` +
            `${green("3) Degré des opérations :")} Pour $P, Q$ non nuls :\n` +
            "• $\\deg(P \\times Q) = \\deg(P) + \\deg(Q)$ ;\n" +
            "• $\\deg(P + Q) \\le \\max(\\deg(P), \\deg(Q))$ *(strictement inférieur si les termes dominants s'annulent)*.",
        ].join("<br><br>"),
        notes:
          "Piège : le polynôme nul n'a pas de degré, et $\\deg(P + Q)$ peut être strictement inférieur à $\\max(\\deg P, \\deg Q)$ si les monômes dominants se simplifient.",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Calculer $P(2)$ pour $P(x) = x^3 - 4x^2 + x + 6$",
          tissageEnseignant:
            "- Définir une racine $a$ de $P$ ($P(a) = 0$) et énoncer le théorème de division euclidienne de $P(x)$ par $(x - a)$\n- Pratiquer la technique de division posée (euclidienne) et la factorisation complète jusqu'au degré 1",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Racine et divisibilité par $(x - a)$ :")}\n${green("- Théorème de la division euclidienne et critère de divisibilité :")}\n${green("- Exemple complet de division posée :")}`,
          evalEnseignant: "- Faire effectuer des divisions euclidiennes et factoriser des polynômes de degré 3 et 4 (Applications 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $P(x) = 2x^3 - 3x^2 - 8x - 3$.\n` +
            "1) Calculer $P(-1)$ et $P(3)$.\n" +
            "2) Effectuer la division euclidienne de $P(x)$ par $(x + 1)$ puis par $(x - 3)$ pour factoriser complètement $P(x)$.\n" +
            "3) Quel est le reste de la division euclidienne de $P(x)$ par $(x - 2)$ ?",
          `${red("Application 2 :")} 1) Montrer que $2$ est racine de $P(x) = x^3 - 7x + 6$, effectuer la division euclidienne par $(x - 2)$ puis factoriser totalement $P(x)$.\n` +
            "2) Déterminer $m$ pour que $Q(x) = x^3 + mx^2 - 5x + 6$ soit divisible par $(x - 2)$, puis factoriser $Q(x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Racine d'un polynôme et division par $(x - a)$ :")}`,
          `${green("1) Racine d'un polynôme :")} Un réel $a$ est une **racine** (ou zéro) de $P$ si et seulement si **$P(a) = 0$**.\n` +
            `${green("2) Division euclidienne par $(x - a)$ :")} Pour tout polynôme $P$ de degré $n \\ge 1$ et tout réel $a$, il existe un unique polynôme $Q$ (quotient, de degré $n - 1$) tel que :\n` +
            "$$P(x) = (x - a)\\, Q(x) + P(a)$$\n" +
            `${green("3) Théorème fondamental de divisibilité :")} $P(x)$ est **divisible par $(x - a)$** ssi **$P(a) = 0$** (il existe alors $Q$ tel que $P(x) = (x - a)Q(x)$).`,
          `${green("Exemple détaillé :")} Soit $P(x) = x^3 - 6x^2 + 11x - 6$. Comme $P(1) = 1 - 6 + 11 - 6 = 0$, $P(x)$ est divisible par $(x-1)$.\n` +
            "Par division posée (ou identification), $P(x) = (x - 1)(x^2 - 5x + 6) = (x - 1)(x - 2)(x - 3)$." +
            ggbBlock({
              type: "plot",
              caption: "Courbe de P(x) = x³ - 6x² + 11x - 6 : les 3 racines réelles sont 1, 2 et 3",
              xMin: 0,
              xMax: 4,
              yMin: -2.5,
              yMax: 2.5,
              grid: true,
              functions: [{ expr: "x^3 - 6*x^2 + 11*x - 6", label: "P(x)", color: "#2563eb" }],
              points: [
                { x: 1, y: 0, label: "1", color: "#dc2626" },
                { x: 2, y: 0, label: "2", color: "#dc2626" },
                { x: 3, y: 0, label: "3", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Astuce : le reste de la division euclidienne de $P(x)$ par $(x - a)$ vaut toujours $P(a)$. Ainsi, $a$ est racine ssi le reste est nul.",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 6 : « Les polynômes »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 6 : « Les polynômes » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $P(x) = (2x-1)^3 - (x+2)^2$. Développer $P(x)$, donner son degré et ses coefficients.\n" +
            "• **Exercice 2 :** Déterminer $a$ et $b$ pour que $P(x) = (a-2)x^3 + (b+1)x^2 + 3x$ soit égal à $Q(x) = 3x$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Effectuer la division euclidienne de $P(x) = 2x^3 + x^2 - 13x + 6$ par $(x - 2)$, puis factoriser $P(x)$ en produit de facteurs du 1er degré.\n" +
            "• **Exercice 4 :** Soit $R(x) = x^4 - 5x^2 + 4$. Calculer $R(1)$ et $R(-1)$, puis factoriser complètement $R(x)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $P(x) = x^3 - (m+2)x^2 + (2m+1)x - m$ ($m\\in\\mathbb{R}$). Vérifier que $1$ est racine de $P(x)$ pour tout $m$, puis factoriser $P(x)$ et résoudre $P(x) = 0$ selon les valeurs de $m$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S1-07 : Équations, inéquations et systèmes (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre équations et inéquations du 1er degré (y compris avec valeur absolue) et dresser le tableau de signes de $ax+b$.\n- Résoudre $ax^2+bx+c = 0$ ($\\Delta$), factoriser le trinôme, utiliser somme/produit des racines et le signe du trinôme.\n- Résoudre un système linéaire $2\\times 2$ (méthode du déterminant) et modéliser géométriquement une inéquation $ax+by+c \\ge 0$ (régionnement du plan).",
    programContents:
      "- Équations et inéquations du 1er degré dans $\\mathbb{R}$, signe de $ax + b$, équations/inéquations avec $|x|$.\n- Équations du 2nd degré $ax^2 + bx + c = 0$ (forme canonique, discriminant $\\Delta$, factorisation, somme $S$ et produit $P$), signe du trinôme et inéquations du 2nd degré.\n- Systèmes linéaires $2\\times 2$ : déterminant $D$, méthodes algébriques et interprétation graphique ; équations/inéquations du 1er degré à deux inconnues (régionnement du plan).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, justifier la résolution de $ax^2+bx+c=0$ par la forme canonique et entraîner systématiquement aux tableaux de signes (produits, quotients, trinômes) ainsi qu'au régionnement graphique du plan pour $ax+by+c \\le 0$.",
    prerequisites: "- Équations du 1er degré et systèmes (3AC), polynômes et ordre dans $\\mathbb{R}$ (TCS).",
    extensions: "- Programmation linéaire (1BAC Éco), fonctions du 2nd degré et dérivées (1BAC/2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Résoudre $3x - 7 = x + 5$ et dresser le tableau de signes de $-2x + 6$",
          tissageEnseignant:
            "- Consolider la résolution d'équations et inéquations du 1er degré (et produit/quotient nul, valeurs interdites)\n- Traiter les équations et inéquations comportant une valeur absolue",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations et inéquations du 1er degré :")}\n${green("- Signe de $ax + b$ et tableaux de signes :")}\n${green("- Cas avec valeur absolue :")}`,
          evalEnseignant: "- Proposer des résolutions d'inéquations quotients et d'équations avec $|\\cdot|$ (Application 1)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre dans $\\mathbb{R}$ :\n` +
            "1) $\\frac{2x - 4}{x + 1} \\ge 1$ *(attention à bien passer $1$ à gauche et réduire au même dénominateur !)* ;\n" +
            "2) $|2x - 3| = x + 1$.",
          `${red("Application 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $(3x - 6)(-x + 4) \\le 0$ et $\\frac{x + 2}{3 - x} > 0$.\n` +
            "2) Résoudre par disjonction des cas : $|x - 1| + |x + 2| = 5$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Premier degré, signe de $ax + b$ et valeur absolue :")}`,
          `${green("1) Signe du binôme $ax + b$ ($a \\neq 0$) :")}\n` +
            "Le binôme $ax + b$ s'annule en $x_0 = -\\frac{b}{a}$ ; il est du **signe de $a$ pour $x > -\\frac{b}{a}$** (à droite de la racine) et du **signe contraire ($-a$) pour $x < -\\frac{b}{a}$**.\n" +
            `${green("2) Méthode pour une inéquation quotient ou produit :")}\n` +
            "1. Déterminer le domaine (valeurs interdites annulant les dénominateurs) ; 2. Tout transposer dans un membre pour comparer à **$0$** ; 3. Factoriser et dresser le **tableau de signes** (double barre sur les valeurs interdites).\n" +
            `${green("3) Avec valeur absolue :")} $|A(x)| = B(x) \\iff B(x) \\ge 0 \\text{ et } (A(x) = B(x) \\text{ ou } A(x) = -B(x))$.`,
        ].join("<br><br>"),
        notes:
          "Piège : ne jamais supprimer le dénominateur $B(x)$ dans une inéquation sans connaître son signe ; toujours transposer et utiliser un tableau de signes.",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Mettre $x^2 - 6x + 5$ sous forme canonique $(x - 3)^2 - \\dots$",
          tissageEnseignant:
            "- Établir la forme canonique de $ax^2+bx+c$ ($a\\neq 0$), le discriminant $\\Delta = b^2 - 4ac$ et les 3 cas de résolution\n- Établir factorisation, relations Somme/Produit ($S=-\\frac{b}{a}$, $P=\\frac{c}{a}$) et **signe du trinôme**",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Équations et inéquations du 2nd degré :")}\n${green("- Forme canonique, discriminant $\\Delta$ et factorisation :")}\n${green("- Somme/Produit et signe du trinôme :")}`,
          evalEnseignant: "- Proposer des équations, inéquations du 2nd degré et équations bicarrées / irrationnelles (Applications 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Écrire $P(x) = 2x^2 - 8x + 6$ sous la forme $a\\left[(x + \\frac{b}{2a})^2 - \\frac{\\Delta}{4a^2}\\right]$ et en déduire ses racines.\n` +
            "2) Vérifier la somme et le produit des deux racines.",
          `${red("Application 2 :")} Résoudre dans $\\mathbb{R}$ :\n` +
            "1) $2x^2 - 5x - 3 = 0$ ; $x^2 - 6x + 9 = 0$ ; $3x^2 + 2x + 1 = 0$.\n" +
            "2) $-x^2 + 5x - 4 \\ge 0$ ; $\\frac{x^2 - 3x + 2}{x^2 - 1} \\le 0$.\n" +
            "3) Équation bicarrée : $x^4 - 5x^2 + 4 = 0$ (poser $X = x^2 \\ge 0$).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Second degré : $\\Delta$, factorisation, somme/produit et signe :")}`,
          `${green("1) Forme canonique et discriminant :")} Pour $P(x) = ax^2 + bx + c$ ($a \\neq 0$), en posant $\\Delta = b^2 - 4ac$ :\n` +
            "$$P(x) = a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right]$$\n" +
            `<table class="fiche-table"><thead><tr><th>Cas</th><th>Solutions de $ax^2+bx+c=0$</th><th>Factorisation</th><th>Signe de $P(x)$</th></tr></thead><tbody>` +
            `<tr><td>$\\Delta < 0$</td><td>$S = \\emptyset$</td><td>Non factorisable dans $\\mathbb{R}$</td><td>Toujours du signe de $a$</td></tr>` +
            `<tr><td>$\\Delta = 0$</td><td>$x_0 = -\\frac{b}{2a}$</td><td>$a(x - x_0)^2$</td><td>Signe de $a$ (nul en $x_0$)</td></tr>` +
            `<tr><td>$\\Delta > 0$</td><td>$x_1 = \\frac{-b-\\sqrt{\\Delta}}{2a},\\; x_2 = \\frac{-b+\\sqrt{\\Delta}}{2a}$</td><td>$a(x - x_1)(x - x_2)$</td><td>Signe de $a$ à l'extérieur, $-a$ entre $x_1$ et $x_2$</td></tr></tbody></table>`,
          `${green("2) Somme et produit :")} Lorsque $\\Delta \\ge 0$, **$S = x_1 + x_2 = -\\frac{b}{a}$** et **$P = x_1 x_2 = \\frac{c}{a}$**. *(Deux réels ont somme $S$ et produit $P$ ssi ce sont les racines de $X^2 - SX + P = 0$.)*` +
            ggbBlock({
              type: "plot",
              caption: "Parabole y = 2x² - 5x - 3 : Δ > 0, racines -0,5 et 3, signe de a à l'extérieur",
              xMin: -2,
              xMax: 4.5,
              yMin: -7,
              yMax: 6,
              grid: true,
              functions: [{ expr: "2*x^2 - 5*x - 3", label: "P(x)", color: "#2563eb" }],
              points: [
                { x: -0.5, y: 0, label: "-0,5", color: "#dc2626" },
                { x: 3, y: 0, label: "3", color: "#dc2626" },
              ],
            }),
        ].join("<br><br>"),
        notes:
          "Astuce : si $a + b + c = 0$, alors $1$ est racine évidente et l'autre vaut $\\frac{c}{a}$. Si $a - b + c = 0$, $-1$ est racine évidente."
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre et exploiter les activités / applications avec les apprenants\n- Corriger et expliquer les difficultés observées",
          tracesEnseignant: "- Poursuivre et structurer la trace écrite du cours (suite de la séance 2)",
          evalEnseignant: "- Proposer les applications aux apprenants\n- Corriger collectivement et consolider les acquis (la séance 2 — suite)",
        }),
        tissageEvaluation: [
              `${red("Application 3 :")} 1) Sachant que $2$ est racine de $x^2 - 7x + c = 0$, trouver $c$ et l'autre racine sans calculer $\\Delta$.\n` +
                "2) Déterminer deux réels dont la somme vaut $11$ et le produit vaut $28$.\n" +
                "3) Résoudre dans $\\mathbb{R}$ : $\\sqrt{x + 6} = x$ *(rappel : $\\sqrt{A} = B \\iff B \\ge 0 \\text{ et } A = B^2$)*. ",
            ].join("<br><br>"),
        cours: [
              `${green("3) Équations se ramenant au 2nd degré :")}\n` +
                "• **Équation bicarrée** $ax^4 + bx^2 + c = 0$ : poser $X = x^2 \\ge 0$, résoudre $aX^2 + bX + c = 0$, ne garder que $X \\ge 0$ puis résoudre $x = \\pm\\sqrt{X}$.\n" +
                "• **Équation irrationnelle** $\\sqrt{A(x)} = B(x)$ : résoudre sous la condition **$B(x) \\ge 0$** puis élever au carré $A(x) = (B(x))^2$.",
            ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment tester si le point $O(0;0)$ vérifie l'inéquation $2x - y + 3 \\ge 0$ ?",
          tissageEnseignant:
            "- Enseigner la méthode du **déterminant** (Cramer) pour un système $2\\times 2$ et discuter les cas $D \\neq 0$ et $D = 0$\n- Enseigner la résolution graphique des inéquations du 1er degré à deux inconnues (régionnement du plan par demi-plans)",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Systèmes linéaires $2\\times 2$ et régionnement du plan :")}`,
          evalEnseignant: "- Faire résoudre un système par déterminant et représenter graphiquement un système d'inéquations (Application 4)",
        }),
        tissageEvaluation: [
          `${red("Application 4 :")} 1) Résoudre par la méthode du déterminant :\n` +
            "$(S_1): \\begin{cases} 3x - 2y = 7 \\\\ 5x + y = 3 \\end{cases}$ $\\quad$ et $\\quad$ $(S_2): \\begin{cases} 2x - 4y = 6 \\\\ -x + 2y = 1 \\end{cases}$.\n" +
            ggbBlock({
              type: "geometry",
              caption: "Régionnement du plan pour le système x + y <= 4, x >= 0, y >= 0",
              xRange: [-1, 5.5],
              yRange: [-1, 5.5],
              ggbCommands: [
                "O=(0,0)",
                "A=(4,0)",
                "B=(0,4)",
                "Polygon(O,A,B)",
                "Line(A,B)",
                "ShowLabel(O,true)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
              ],
            }) +
            "2) Représenter graphiquement l'ensemble des points $M(x; y)$ tels que $\\begin{cases} x + y - 4 \\le 0 \\\\ x \\ge 0 \\\\ y \\ge 0 \\end{cases}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Systèmes $2\\times 2$ et régionnement du plan :")}`,
          `${green("1) Méthode du déterminant (Cramer) :")} Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, on calcule :\n` +
            "$D = \\begin{vmatrix} a & b \\\\ a' & b' \\end{vmatrix} = ab' - a'b$, $D_x = \\begin{vmatrix} c & b \\\\ c' & b' \\end{vmatrix} = cb' - c'b$, $D_y = \\begin{vmatrix} a & c \\\\ a' & c' \\end{vmatrix} = ac' - a'c$.\n" +
            "• Si **$D \\neq 0$** : unique solution $(x; y) = \\left(\\frac{D_x}{D}; \\frac{D_y}{D}\\right)$ *(droites sécantes)*.\n" +
            "• Si **$D = 0$** : si $D_x \\neq 0$ ou $D_y \\neq 0$, alors $S = \\emptyset$ *(parallèles strictes)* ; si $D_x = D_y = 0$, infinité de solutions *(confondues)*.\n" +
            `${green("2) Régionnement du plan :")} La droite $(D): ax+by+c=0$ partage le plan en deux demi-plans ouverts où $ax+by+c$ garde un signe constant (déterminé en testant un point hors $(D)$, souvent $O(0;0)$).`,
        ].join("<br><br>"),
        notes:
          "Piège : ne pas tester $O(0;0)$ si la droite passe par l'origine ($c = 0$) ; choisir alors un autre point comme $A(1;0)$.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 7 : « Équations, inéquations et systèmes »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Équations, inéquations et systèmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Équations, inéquations et systèmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{R}$ : $3x^2 + 5x - 2 = 0$, $-2x^2 + 4x - 5 > 0$ et $(x^2 - 9)(2x^2 - x - 1) \\le 0$.\n" +
            "• **Exercice 2 :** Résoudre par déterminant le système $\\begin{cases} 4x + 3y = 1 \\\\ 2x - 5y = 7 \\end{cases}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Pour quelle valeur de $m$ l'équation $x^2 - (m+1)x + m = 0$ admet-elle une racine double ? Calculer les racines si $m = 3$.\n" +
            "• **Exercice 4 :** Représenter graphiquement les solutions du système d'inéquations $\\begin{cases} 2x + y - 6 \\le 0 \\\\ x - y + 1 \\ge 0 \\\\ y \\ge 0 \\end{cases}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Un jardin rectangulaire a une aire de $84\\text{ m}^2$ et un périmètre de $38\\text{ m}$. En posant un système avec somme et produit, déterminer la longueur et la largeur du jardin.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
