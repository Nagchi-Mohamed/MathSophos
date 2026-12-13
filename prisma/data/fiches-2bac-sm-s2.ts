import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S2: FicheSeedRecord[] = [
  // 2SM-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Nombres complexes (Partie 2)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les racines carrées d'un nombre complexe non nul et résoudre dans $\\mathbb{C}$ les équations du second degré à coefficients complexes.\n- Déterminer les racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un complexe non nul $Z$.\n- Traduire et caractériser par les complexes : translation ($z'=z+b$), homothétie ($z'-\\omega=k(z-\\omega)$), rotation ($z'-\\omega=e^{i\\theta}(z-\\omega)$) et similitude directe ($z'=az+b$, $a\\in\\mathbb{C}^*$).",
    programContents:
      "- Équations du second degré à coefficients complexes (racines carrées algébriques).\n- Racines $n$-ièmes d'un complexe non nul et racines $n$-ièmes de l'unité $\\mathbb{U}_n$.\n- Écritures complexes des transformations : translation, homothétie, rotation, similitudes directes ($z' = az + b$).",
    pedagogicalGuidelines: "Chapitre spécifique aux Sciences Mathématiques : traiter systématiquement les racines $n$-ièmes et la classification des similitudes directes.",
    prerequisites: "- Nombres complexes (Partie 1), rotation (1BAC SM).",
    extensions: "- Équations différentielles du 2nd ordre et géométrie plane (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Résoudre $z^2 = a + ib$ par identification ($x^2-y^2=a, x^2+y^2=|z|, 2xy=b$) pour résoudre $az^2+bz+c=0$ dans $\\mathbb{C}$, puis déterminer $\\mathbb{U}_n$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Racines carrées et équations du 2nd degré dans $\\mathbb{C}$ :")}\n${red("2) Racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un complexe :")}`,
          evalEnseignant: "- Proposer des équations $z^2 + (1-3i)z - 4 = 0$ et des sommes de racines $n$-ièmes de l'unité.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer les racines carrées de $\\delta = 3 - 4i$, puis résoudre dans $\\mathbb{C}$ : $z^2 - (3 + 2i)z + 2i + 2 = 0$.\n` +
            "Calculer les racines $4$-ièmes de l'unité et les placer sur le cercle trigonométrique.",
          `${red("Application :")} Résoudre $z^3 = 8i$ sous forme exponentielle puis algébrique, et vérifier que la somme des racines vaut $0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Équation $az^2 + bz + c = 0$ ($a \\neq 0$, $a,b,c \\in \\mathbb{C}$) :")}`,
          "On calcule $\\Delta = b^2 - 4ac \\in \\mathbb{C}$ et on cherche une racine carrée $\\delta$ de $\\Delta$ ($\\delta^2 = \\Delta$). Les solutions sont $z_1 = \\frac{-b - \\delta}{2a}$ et $z_2 = \\frac{-b + \\delta}{2a}$.",
          `${red("2) Racines $n$-ièmes ($n \\ge 2$) :")}`,
          "• **De l'unité ($z^n = 1$) :** $\\mathbb{U}_n = \\left\\{e^{i\\frac{2k\\pi}{n}} \\;/\\; k \\in \\{0, 1, \\dots, n-1\\}\\right\\}$ (somme nulle, sommets d'un polygone régulier inscrit).\n" +
            "• **D'un complexe $Z = r e^{i\\alpha}$ :** $z_k = \\sqrt[n]{r}\\, e^{i\\frac{\\alpha + 2k\\pi}{n}}$ ($0 \\le k \\le n-1$).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Classer toutes les transformations affines $z' = az + b$ ($a \\in \\mathbb{C}^*$) : translation ($a=1$), homothétie ($a\\in\\mathbb{R}^*\\setminus\\{1\\}$), rotation ($|a|=1, a\\neq 1$) et similitude directe.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Écritures complexes des transformations :")}`,
          evalEnseignant: "- Proposer des reconnaissances et compositions de rotations/homothéties/similitudes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f$ définie par $z' = (1 + i)z + 2 - i$. Déterminer le point fixe $\\omega$ ($\\omega = (1+i)\\omega + 2 - i$), mettre sous la forme $z' - \\omega = r e^{i\\theta}(z - \\omega)$ et identifier la transformation.`,
          `${red("Application :")} Donner l'écriture complexe de la rotation $r(\\Omega(1+i), -\\frac{\\pi}{2})$, puis déterminer la nature de $z' = \\sqrt{3}i z + 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Transformations du plan complexe ($z' = az + b$, $a \\in \\mathbb{C}^*$) :")}`,
          "• **$a = 1$ :** Translation de vecteur d'affixe $b$.\n" +
            "• **$a \\neq 1$ :** Point invariant $\\omega = \\frac{b}{1 - a}$ et écriture réduite $z' - \\omega = a(z - \\omega)$. C'est la **similitude directe** de centre $\\Omega(\\omega)$, de rapport $k = |a|$ et d'angle $\\theta \\equiv \\arg(a) \\,[2\\pi]$ ($s = h(\\Omega, k) \\circ r(\\Omega, \\theta)$). Si $|a| = 1$, c'est une **rotation** ; si $a \\in \\mathbb{R}^*$, c'est une **homothétie**.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices complets du Bac SM sur complexes, racines $n$-ièmes et similitudes directes composées."),
    ],
  },

  // 2SM-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions primitives et calcul intégral",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les primitives des fonctions usuelles et composées.\n- Calculer une intégrale définie (linéarité, Chasles, positivité, valeur moyenne), appliquer l'intégration par parties et le changement de variable.\n- Utiliser les sommes de Riemann ($\\frac{b-a}{n}\\sum f(a+k\\frac{b-a}{n}) \\to \\int_a^b f(t)dt$), calculer aires et volumes de révolution, et étudier $F(x) = \\int_a^{u(x)} f(t)dt$.",
    programContents:
      "- Primitives d'une fonction continue sur un intervalle.\n- Intégrale d'une fonction continue : propriétés, encadrement, valeur moyenne.\n- Techniques : intégration par parties, changement de variable.\n- Sommes de Riemann, aires planes, volumes de révolution et fonctions définies par une intégrale.",
    pedagogicalGuidelines: "Les sommes de Riemann et le changement de variable sont spécifiques aux Sciences Mathématiques. Les intégrales généralisées sur $[a; +\\infty[$ sont hors programme.",
    prerequisites: "- Dérivation, $\\ln$, $\\exp$, suites (2BAC SM).",
    extensions: "- Équations différentielles (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter primitives usuelles, intégrale définie, relation de Chasles et valeur moyenne, puis pratiquer l'intégration par parties et le changement de variable.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Primitives et propriétés de l'intégrale :")}\n${red("2) Intégration par parties et changement de variable :")}`,
          evalEnseignant: "- Proposer des calculs d'intégrales par IPP et changement de variable ($t = \\sin x, e^x, \\sqrt{x}$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $I = \\int_1^e x\\ln x\\,dx$ par parties, et $J = \\int_0^1 \\frac{dx}{1 + e^x}$ via le changement de variable $t = e^x$.`,
          `${red("Application :")} Calculer $\\int_0^{\\pi/2} e^x\\cos x\\,dx$ et $\\int_0^1 \\sqrt{1 - x^2}\\,dx$ (poser $x = \\sin t$).`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Primitives et intégrale :")}`,
          "Si $f$ est continue sur $I$, elle admet des primitives et $\\int_a^b f(x)dx = [F(x)]_a^b = F(b) - F(a)$.\n" +
            "• **Valeur moyenne :** $\\mu = \\frac{1}{b-a}\\int_a^b f(x)dx$.",
          `${red("2) Techniques d'intégration :")}`,
          "• **Intégration par parties :** $\\int_a^b u'(x)v(x)\\,dx = [u(x)v(x)]_a^b - \\int_a^b u(x)v'(x)\\,dx$.\n" +
            "• **Changement de variable ($x = \\varphi(t)$, $\\varphi$ de classe $\\mathcal{C}^1$) :** $\\int_{\\varphi(\\alpha)}^{\\varphi(\\beta)} f(x)dx = \\int_\\alpha^\\beta f(\\varphi(t))\\varphi'(t)\\,dt$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir la convergence des sommes de Riemann pour les fonctions continues, le calcul d'aires/volumes et la dérivation de $\\int_{u(x)}^{v(x)} f(t)dt$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Sommes de Riemann, aires et volumes :")}\n${red("4) Fonctions définies par une intégrale :")}`,
          evalEnseignant: "- Proposer une limite de somme via Riemann, une aire entre deux courbes et l'étude de $F(x) = \\int_x^{2x} f(t)dt$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer $\\lim_{n\\to +\\infty} \\sum_{k=1}^n \\frac{n}{n^2 + k^2}$ en factorisant par $\\frac{1}{n}$ pour reconnaître une somme de Riemann.` +
            ggbBlock({
              type: "plot",
              caption: "Aire sous la courbe de f(x) = 1/(1+x^2) entre 0 et 1 égale à pi/4",
              xMin: -0.5,
              xMax: 2.5,
              yMin: -0.2,
              yMax: 1.5,
              grid: true,
              functions: [{ expr: "1/(1 + x^2)", label: "1/(1+x^2)", color: "#2563eb" }],
              integrals: [{ expr: "1/(1 + x^2)", from: 0, to: 1, color: "#3b82f6", label: "pi/4" }],
            }),
          `${red("Application :")} Soit $F(x) = \\int_x^{2x} \\frac{e^{-t}}{t}\\,dt$ ($x > 0$). Montrer que $F$ est dérivable et calculer $F'(x)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Sommes de Riemann, aires et volumes :")}`,
          "• **Somme de Riemann :** Si $f$ est continue sur $[a; b]$, $\\lim_{n\\to+\\infty} \\frac{b-a}{n}\\sum_{k=0}^{n-1} f\\left(a + k\\frac{b-a}{n}\\right) = \\int_a^b f(x)dx$.\n" +
            "• **Aire entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ :** $\\mathcal{A} = \\left(\\int_a^b |f(x) - g(x)|\\,dx\\right) \\times u.a.$. • **Volume de révolution :** $V = \\pi \\int_a^b [f(x)]^2\\,dx \\times u.v.$.",
          `${red("4) Dérivation sous intégrale :")}`,
          "Si $G$ est une primitive de $f$ continue, alors $F(x) = \\int_{u(x)}^{v(x)} f(t)dt = G(v(x)) - G(u(x))$ a pour dérivée $F'(x) = v'(x)f(v(x)) - u'(x)f(u(x))$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes de suites d'intégrales $I_n = \\int_0^1 x^n e^x dx$, encadrements et sommes de Riemann."),
    ],
  },

  // 2SM-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations différentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre l'équation différentielle linéaire du 1er ordre $y' = ay + b$ et $y' + ay = f(x)$ (solution particulière donnée ou à chercher).\n- Résoudre l'équation linéaire du 2nd ordre à coefficients constants $ay'' + by' + cy = 0$ (3 cas selon $\\Delta$ de l'équation caractéristique).\n- Déterminer l'unique solution vérifiant des conditions initiales.",
    programContents:
      "- Équations différentielles du 1er ordre : $y' = ay$ et $y' = ay + b$.\n- Équations différentielles du 2nd ordre : $ay'' + by' + cy = 0$ (racines réelles distinctes, double, complexes conjuguées).\n- Problème de Cauchy (conditions initiales).",
    pedagogicalGuidelines: "Relier aux applications physiques (charge/décharge RC, oscillateur RLC). Les équations non linéaires ou d'ordre $\\ge 3$ sont hors programme.",
    prerequisites: "- Primitives, exponentielle et nombres complexes (2BAC SM).",
    extensions: "- Physique (électricité/mécanique) et études supérieures.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Résoudre $y' = ay$ puis $y' = ay + b$ (par changement $z = y + \\frac{b}{a}$) et traiter l'équation du 2nd ordre via l'équation caractéristique $ar^2 + br + c = 0$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équations différentielles du 1er ordre :")}\n${red("2) Équations différentielles du 2nd ordre :")}`,
          evalEnseignant: "- Proposer des résolutions avec conditions initiales (y compris $y'' + \\omega^2 y = 0$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre $(E_1) : 2y' + 4y = 12$ avec $y(0) = 5$.\n` +
            "2) Chercher les solutions de $(E_2) : y'' - 3y' + 2y = 0$ de la forme $y(x) = e^{rx}$. En déduire l'équation caractéristique.",
          `${red("Application :")} Résoudre :\n` +
            "$a)\\; y'' + 4y' + 4y = 0$ avec $y(0)=1, y'(0)=0$ ; $b)\\; y'' - 2y' + 5y = 0$ ; $c)\\; y'' + 9y = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Équation du 1er ordre $y' = ay + b$ ($a \\neq 0$) :")}`,
          "La solution générale sur $\\mathbb{R}$ est **$y(x) = \\lambda e^{ax} - \\frac{b}{a}$** ($\\lambda \\in \\mathbb{R}$).",
          `${red("2) Équation du 2nd ordre $ay'' + by' + cy = 0$ ($a \\neq 0$) :")}`,
          "On résout l'équation caractéristique **$ar^2 + br + c = 0$** de discriminant $\\Delta = b^2 - 4ac$ :\n" +
            "• **$\\Delta > 0$** (racines réelles $r_1 \\neq r_2$) : $y(x) = \\alpha e^{r_1 x} + \\beta e^{r_2 x}$.\n" +
            "• **$\\Delta = 0$** (racine double $r_0$) : $y(x) = (\\alpha x + \\beta)e^{r_0 x}$.\n" +
            "• **$\\Delta < 0$** (racines $p \\pm iq$) : $y(x) = e^{px}(\\alpha\\cos(qx) + \\beta\\sin(qx))$ ($\\alpha, \\beta \\in \\mathbb{R}$).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices avec second membre (fonction particulière guidée) et applications aux oscillateurs."),
    ],
  },

  // 2SM-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Arithmétique",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer l'identité et le théorème de Bézout ($a \\wedge b = 1 \\iff \\exists u,v \\in \\mathbb{Z},\\; au+bv=1$) et le théorème de Gauss.\n- Résoudre complètement les équations diophantiennes $ax + by = c$.\n- Utiliser le théorème fondamental de l'arithmétique, le petit théorème de Fermat ($a^{p-1} \\equiv 1 \\,[p]$), les systèmes de congruences et la numération en base $b$.",
    programContents:
      "- Théorème de Bézout, théorème de Gauss et corollaires.\n- Équations diophantiennes $ax + by = c$.\n- Nombres premiers, décomposition unique et infinité des nombres premiers.\n- Petit théorème de Fermat, inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$ et systèmes de congruences.\n- Systèmes de numération en base $b \\ge 2$.",
    pedagogicalGuidelines: "Inclure l'étude de l'inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$ (inversible $\\iff x \\wedge n = 1$) et les applications cryptographiques (RSA simple guidé).",
    prerequisites: "- Arithmétique dans $\\mathbb{Z}$ (1BAC SM S2).",
    extensions: "- Structures algébriques (anneaux $\\mathbb{Z}/n\\mathbb{Z}$ en 2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Démontrer Bézout (à partir du plus petit élément positif de $\{au+bv\}$) et Gauss, puis systématiser la résolution de $ax + by = c$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Théorèmes de Bézout et de Gauss :")}\n${red("2) Équations diophantiennes $ax + by = c$ :")}`,
          evalEnseignant: "- Proposer des résolutions d'équations diophantiennes via Euclide étendu.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer par l'algorithme d'Euclide que $17$ et $12$ sont premiers entre eux et trouver $u, v \\in \\mathbb{Z}$ tels que $17u + 12v = 1$.\n` +
            "2) En déduire une solution particulière puis toutes les solutions dans $\\mathbb{Z}^2$ de $17x + 12y = 5$.",
          `${red("Application :")} Résoudre dans $\\mathbb{Z}^2$ : $15x - 24y = 9$ puis $7x - 5y = 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Bézout et Gauss :")}`,
          "• **Bézout :** $a \\wedge b = 1 \\iff \\exists (u;v) \\in \\mathbb{Z}^2,\\; au + bv = 1$ (plus généralement $d = a \\wedge b \\implies d = au + bv$).\n" +
            "• **Gauss :** Si $a \\mid bc$ et $a \\wedge b = 1$, alors **$a \\mid c$**.\n" +
            "• **Corollaire :** Si $a \\mid c$, $b \\mid c$ et $a \\wedge b = 1$, alors $ab \\mid c$.",
          `${red("2) Équation $ax + by = c$ dans $\\mathbb{Z}^2$ :")}`,
          "1) Elle admet des solutions ssi $d = (a \\wedge b)$ divise $c$. 2) Diviser par $d$ pour se ramener au cas premier entre eux. 3) Trouver $(x_0; y_0)$ particulière, puis soustraire et appliquer Gauss.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Démontrer le petit théorème de Fermat, caractériser les éléments inversibles de $\\mathbb{Z}/n\\mathbb{Z}$ et travailler sur la numération en base $b$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Petit théorème de Fermat et inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$ :")}\n${red("4) Numération en base $b$ :")}`,
          evalEnseignant: "- Proposer des équations modulo $p$ via Fermat et des conversions de bases.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $p$ un nombre premier et $a \\not\\equiv 0 \\,[p]$. Montrer que les $p-1$ restes de $a, 2a, \\dots, (p-1)a$ modulo $p$ sont deux à deux distincts et non nuls, puis en multiplier les congruences pour déduire $a^{p-1} \\equiv 1 \\,[p]$.`,
          `${red("Application :")} 1) Déterminer le reste de $2^{2026}$ modulo $11$.\n` +
            "2) Résoudre dans $\\mathbb{Z}$ le système $\\begin{cases} x \\equiv 2 \\,[5] \\\\ x \\equiv 3 \\,[7] \\end{cases}$ et convertir $\\overline{134}^{(5)}$ en base $10$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Petit théorème de Fermat :")}`,
          "Si $p$ est **premier** :\n" +
            "• Pour tout $a \\in \\mathbb{Z}$ : $a^p \\equiv a \\,[p]$.\n" +
            "• Si de plus $p \\nmid a$ ($a \\wedge p = 1$) : **$a^{p-1} \\equiv 1 \\,[p]$**.\n" +
            "• Dans $\\mathbb{Z}/n\\mathbb{Z}$, $\\bar{a}$ est inversible ssi $a \\wedge n = 1$ (donc $\\mathbb{Z}/p\\mathbb{Z}$ est un corps ssi $p$ est premier).",
          `${red("4) Numération en base $b \\ge 2$ :")}`,
          "Tout $N \\in \\mathbb{N}^*$ s'écrit de manière unique $N = \\overline{a_k a_{k-1}\\dots a_0}^{(b)} = \\sum_{i=0}^k a_i b^i$ avec $0 \\le a_i < b$ et $a_k \\neq 0$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes d'arithmétique typés Bac SM (Fermat, inverses modulo $p$, restes chinois et cryptographie affine)."),
    ],
  },

  // 2SM-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Structures algébriques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier une loi de composition interne (associativité, commutativité, neutre, symétrique) et ses propriétés.\n- Démontrer qu'un ensemble muni d'une loi est un groupe ou un sous-groupe, et utiliser les morphismes de groupes.\n- Reconnaître et étudier les structures d'anneau (unitaire, commutatif, intègre) et de corps sur $\\mathbb{Z}/n\\mathbb{Z}$, $M_2(\\mathbb{R})$ et $\\mathbb{C}$.",
    programContents:
      "- Loi de composition interne (LCI), partie stable, loi induite.\n- Structure de groupe et caractérisation d'un sous-groupe ($x \\cdot y^{-1} \\in H$).\n- Morphismes (homomorphismes) de groupes et isomorphismes.\n- Anneaux et corps : $(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$, $(M_2(\\mathbb{R}), +, \\times)$ et corps des nombres complexes.",
    pedagogicalGuidelines: "Appuyer fortement l'étude des structures sur les matrices $2\\times 2$, les complexes et $\\mathbb{Z}/n\\mathbb{Z}$. La théorie de Galois et les groupes quotients formels sont hors programme.",
    prerequisites: "- Logique, ensembles et applications, arithmétique (1BAC/2BAC SM).",
    extensions: "- Espaces vectoriels (2BAC SM S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir LCI, associativité, neutre, symétrique, groupe et morphisme de groupes, puis pratiquer sur des lois sur $\\mathbb{R}$ ou matrices.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Loi de composition interne et groupe :")}\n${red("2) Sous-groupes et morphismes de groupes :")}`,
          evalEnseignant: "- Proposer des preuves de structure de groupe (ex. $x * y = xy + x + y$ sur $\\mathbb{R}\\setminus\\{-1\\}$) et isomorphismes ($\\exp : (\\mathbb{R},+) \\to (\\mathbb{R}_+^*,\\times)$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On munit $G = ]-1; 1[$ de la loi $x * y = \\frac{x + y}{1 + xy}$.\n` +
            "1) Montrer que $*$ est une LCI associative et commutative dans $G$.\n2) Vérifier que $(G, *)$ est un groupe abélien.",
          `${red("Application :")} Soit $f : (\\mathbb{R}, +) \\to (\\mathbb{C}^*, \\times)$ définie par $f(x) = e^{ix}$. Montrer que $f$ est un morphisme de groupes et déterminer son noyau et son image.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Structure de groupe $(G, *)$ :")}`,
          "$(G, *)$ est un **groupe** ssi $*$ est une LCI sur $G$, **associative**, possédant un **élément neutre $e$**, et telle que **tout $x \\in G$ admet un symétrique $x'$** ($x * x' = x' * x = e$). Il est **commutatif (abélien)** si $x*y=y*x$.",
          `${red("2) Sous-groupe et morphisme :")}`,
          "• **Sous-groupe ($H \\subset G$) :** $H \\neq \\emptyset$ et $\\forall x, y \\in H,\\; x * y^{-1} \\in H$.\n" +
            "• **Morphisme :** $f : (G, *) \\to (G', \\top)$ tel que $\\forall x, y \\in G,\\; f(x * y) = f(x) \\top f(y)$ (transporte neutre et symétrique).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir anneau et corps, insister sur les diviseurs de zéro dans $M_2(\\mathbb{R})$ et $\\mathbb{Z}/n\\mathbb{Z}$ pour distinguer anneau intègre et corps.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Structures d'anneau et de corps :")}\n${red("4) Exemples fondamentaux : $M_2(\\mathbb{R})$ et $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          evalEnseignant: "- Proposer l'étude d'un sous-anneau ou sous-corps de matrices $M_2(\\mathbb{R})$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $M(a,b) = \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}$ ($a,b \\in \\mathbb{R}$) et $E = \\{M(a,b) / a,b \\in \\mathbb{R}\\}$. Montrer que $(E, +, \\times)$ est un anneau commutatif unitaire, et même un corps isomorphe à $\\mathbb{C}$ via $\\varphi(a+ib) = M(a,b)$.`,
          `${red("Application :")} Dans $(M_2(\\mathbb{R}), +, \\times)$, trouver deux matrices non nulles $A$ et $B$ telles que $AB = 0$. Qu'en déduit-on sur l'intégrité de $M_2(\\mathbb{R})$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Anneau et Corps $(A, +, \\times)$ :")}`,
          "• **Anneau :** $(A, +)$ est un groupe abélien, $\\times$ est associative et distributive par rapport à $+$. Il est **unitaire** s'il a un $1_A$, **intègre** s'il est sans diviseurs de zéro ($xy = 0 \\implies x=0 \\text{ ou } y=0$).\n" +
            "• **Corps :** Anneau unitaire ($1_K \\neq 0_K$) dont tout élément non nul est **inversible** pour $\\times$. (Tout corps commutatif est intègre).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices classiques du Bac SM : sous-anneaux matriciels, isomorphismes de groupes et arithmétique dans $\\mathbb{Z}/p\\mathbb{Z}$."),
    ],
  },

  // 2SM-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Espaces vectoriels",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître et prouver qu'un ensemble est un $\\mathbb{R}$-espace vectoriel ou un sous-espace vectoriel ($F \\neq \\emptyset$, $\\forall \\alpha,\\beta \\in \\mathbb{K},\\; \\alpha u + \\beta v \\in F$).\n- Étudier la liberté, le caractère générateur et extraire une base d'un espace vectoriel de dimension finie.\n- Déterminer les coordonnées d'un vecteur dans une base donnée et la dimension d'un sous-espace.",
    programContents:
      "- Définition d'un $\\mathbb{K}$-espace vectoriel ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$).\n- Sous-espaces vectoriels et combinaisons linéaires.\n- Familles libres, familles liées, familles génératrices.\n- Bases et dimension d'un espace vectoriel.",
    pedagogicalGuidelines: "Travailler notamment sur $\\mathbb{R}^2$, $\\mathbb{R}^3$, $M_2(\\mathbb{R})$ et les espaces de polynômes ou de fonctions/suites. La diagonalisation relève des CPGE/Université.",
    prerequisites: "- Structures algébriques, vecteurs de l'espace (1BAC/2BAC SM).",
    extensions: "- Algèbre linéaire dans l'enseignement supérieur (CPGE / Licence).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Formaliser les $8$ axiomes de $\\mathbb{K}$-espace vectoriel et le critère efficace de sous-espace vectoriel.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition d'un $\\mathbb{K}$-espace vectoriel :")}\n${red("2) Sous-espaces vectoriels :")}`,
          evalEnseignant: "- Proposer des preuves de sous-espaces vectoriels dans $\\mathbb{R}^3$, $M_2(\\mathbb{R})$ et $\\mathbb{R}_n[X]$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les ensembles suivants sont-ils des sous-espaces vectoriels de $\\mathbb{R}^3$ ?\n` +
            "$F_1 = \\{(x,y,z) \\in \\mathbb{R}^3 / 2x - y + 3z = 0\\}$ ; $F_2 = \\{(x,y,z) \\in \\mathbb{R}^3 / x + y = 1\\}$ ; $F_3 = \\{(x,y,z) / x^2 + y^2 = 0\\}$.",
          `${red("Application :")} Montrer que l'ensemble $S$ des matrices symétriques $2\\times 2$ et l'ensemble $E$ des suites vérifiant $u_{n+2} = u_{n+1} + u_n$ sont des $\\mathbb{R}$-espaces vectoriels.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Espace vectoriel $(E, +, \\cdot)$ sur $\\mathbb{K}$ :")}`,
          "$(E, +)$ est un groupe abélien, et la loi externe $\\mathbb{K} \\times E \\to E$ vérifie distributivité des deux côtés, associativité mixte $(\\alpha\\beta)\\cdot u = \\alpha\\cdot(\\beta\\cdot u)$ et $1 \\cdot u = u$.",
          `${red("2) Caractérisation d'un sous-espace vectoriel $F \\subset E$ :")}`,
          "$F$ est un **sous-espace vectoriel** de $E$ ssi : 1) $0_E \\in F$ (donc $F \\neq \\emptyset$) ; 2) $\\forall (\\alpha, \\beta) \\in \\mathbb{K}^2,\\; \\forall (u, v) \\in F^2,\\; \\alpha u + \\beta v \\in F$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir famille libre/liée, famille génératrice, base et dimension finie, avec calcul de composantes.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Familles libres, génératrices, bases et dimension :")}`,
          evalEnseignant: "- Proposer des tests de liberté dans $\\mathbb{R}^3$, $M_2(\\mathbb{R})$ et espaces de fonctions ($e^x, e^{2x}$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $F = \\{(x,y,z) \\in \\mathbb{R}^3 / x + 2y - z = 0\\}$. Trouver deux vecteurs $u_1, u_2 \\in F$ formant une famille génératrice, vérifier qu'elle est libre et en déduire $\\dim(F)$.`,
          `${red("Application :")} Montrer que $\\mathcal{B} = \\left(M_1 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}, M_2 = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}, M_3 = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\right)$ est libre dans $M_2(\\mathbb{R})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Liberté, génératrice et base :")}`,
          "• **Libre :** $\\sum_{i=1}^p \\lambda_i e_i = 0_E \\implies \\lambda_1 = \\dots = \\lambda_p = 0$.\n" +
            "• **Génératrice :** tout $x \\in E$ s'écrit $\\sum \\lambda_i e_i$.\n" +
            "• **Base :** à la fois libre et génératrice (décomposition **unique**). Le nombre d'éléments d'une base est la **dimension** $\\dim(E)$ (ex. $\\dim(\\mathbb{R}^n) = n$, $\\dim(M_2(\\mathbb{R})) = 4$).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices couplant structures algébriques matricielles, bases de sous-espaces de $M_2(\\mathbb{R})$ et espaces de fonctions."),
    ],
  },

  // 2SM-S2-13
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la probabilité d'événements en situation d'équiprobabilité à l'aide du dénombrement.\n- Calculer une probabilité conditionnelle $P_A(B)$, utiliser les arbres pondérés et la formule des probabilités totales.\n- Étudier l'indépendance de deux événements et d'épreuves répétées.\n- Déterminer la loi de probabilité d'une variable aléatoire discrète ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale $\\mathcal{B}(n; p)$.",
    programContents:
      "- Expérience aléatoire, probabilité sur un univers fini, équiprobabilité.\n- Probabilité conditionnelle $P_A(B) = \\frac{P(A\\cap B)}{P(A)}$ et formule des probabilités totales.\n- Indépendance de deux événements ($P(A\\cap B) = P(A)P(B)$).\n- Variables aléatoires discrètes : loi, fonction de répartition, espérance, variance, écart-type.\n- Épreuves répétées de Bernoulli et loi binomiale.",
    pedagogicalGuidelines: "Distinguer clairement les épreuves indépendantes (avec remise) des tirages successifs sans remise. Les lois continues (normale, exponentielle) ne font pas partie du programme marocain.",
    prerequisites: "- Dénombrement (1BAC SM S2).",
    extensions: "- Statistiques inférentielles et probabilités supérieures.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Poser les axiomes de probabilité sur un univers fini $\\Omega$, traiter l'équiprobabilité et formaliser probabilités conditionnelles, probabilités totales et indépendance.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Probabilité sur un univers fini et équiprobabilité :")}\n${red("2) Probabilités conditionnelles, totales et indépendance :")}`,
          evalEnseignant: "- Proposer des problèmes d'urnes (tirages conditionnés / deux urnes) et d'arbres pondérés.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On dispose de deux urnes : $U_1$ ($3$ rouges, $2$ noires) et $U_2$ ($2$ rouges, $4$ noires). On choisit une urne au hasard et on tire une boule.\n` +
            "Calculer la probabilité de tirer une boule rouge, puis sachant qu'elle est rouge, la probabilité qu'elle provienne de $U_1$.",
          `${red("Application :")} Une urne contient $4$ boules blanches et $6$ boules vertes. On tire simultanément $3$ boules. Calculer la probabilité des événements : $A$ : « $2$ blanches et $1$ verte » ; $B$ : « au moins $1$ blanche ».`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Espace probabilisé fini :")}`,
          "• $P(\\Omega) = 1$, $P(\\emptyset) = 0$, $P(\\bar{A}) = 1 - P(A)$, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.\n" +
            "• **Équiprobabilité :** $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$.",
          `${red("2) Conditionnement et indépendance :")}`,
          "• **Conditionnelle ($P(A) > 0$) :** $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.\n" +
            "• **Probabilités totales :** Si $(A_1, \\dots, A_n)$ est une partition de $\\Omega$, $P(B) = \\sum_{i=1}^n P(A_i) P_{A_i}(B)$.\n" +
            "• **Indépendance :** $A$ et $B$ indépendants $\\iff P(A \\cap B) = P(A) \\times P(B)$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Définir variable aléatoire discrète $X$, calculer $E(X), V(X), \\sigma(X)$, puis caractériser la loi binomiale $\\mathcal{B}(n; p)$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Variables aléatoires discrètes ($E(X), V(X), \\sigma(X)$) :")}\n${red("4) Loi binomiale :")}`,
          evalEnseignant: "- Proposer des déterminations de lois de variables aléatoires et des applications du schéma de Bernoulli.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $5$ boules ($2$ rouges portant le $1$, $3$ noires portant le $2$). On tire simultanément $2$ boules et on note $X$ la somme des numéros obtenus. Déterminer la loi de $X$ et calculer $E(X)$ et $V(X)$.`,
          `${red("Application :")} On répète $5$ fois de façon indépendante l'expérience précédente en comptant le nombre $Y$ de fois où l'on obtient $2$ boules rouges. Quelle loi suit $Y$ ? Calculer $P(Y \\ge 1)$, $E(Y)$ et $\\sigma(Y)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Variables aléatoires discrètes :")}`,
          "• **Loi de $X$ :** donner $X(\\Omega) = \\{x_1, \\dots, x_m\\}$ et $p_i = P(X = x_i)$ ($\\sum p_i = 1$).\n" +
            "• **Espérance :** $E(X) = \\sum_{i=1}^m x_i p_i$.\n" +
            "• **Variance et écart-type :** $V(X) = E(X^2) - (E(X))^2 = \\sum x_i^2 p_i - (E(X))^2$ et $\\sigma(X) = \\sqrt{V(X)}$.",
          `${red("4) Loi binomiale $X \\sim \\mathcal{B}(n; p)$ :")}`,
          "En répétant $n$ épreuves de Bernoulli indépendantes de probabilité de succès $p$ :\n" +
            "$$P(X = k) = C_n^k p^k (1 - p)^{n - k} \\quad (0 \\le k \\le n) \\qquad ; \\qquad E(X) = np \\quad ; \\quad V(X) = np(1 - p)$$",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des sujets complets de probabilités du Baccalauréat National Sciences Mathématiques."),
    ],
  },
];
