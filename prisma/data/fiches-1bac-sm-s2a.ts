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
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2A: FicheSeedRecord[] = [
  // 1SM-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul trigonométrique",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser et démontrer les formules d'addition $\\cos(a\\pm b), \\sin(a\\pm b), \\tan(a\\pm b)$.\n- Appliquer les formules de duplication, de linéarisation et de transformation sommes $\\leftrightarrow$ produits.\n- Transformer $a\\cos x + b\\sin x$ en $r\\cos(x-\\varphi)$ pour résoudre équations et inéquations trigonométriques.",
    programContents:
      "- Formules d'addition ($\\cos, \\sin, \\tan$).\n- Formules de duplication ($\\cos 2a, \\sin 2a, \\tan 2a$) et de linéarisation ($\\cos^2 a, \\sin^2 a$).\n- Formules en $t = \\tan\\frac{a}{2}$ et transformations sommes-produits.\n- Résolution de $a\\cos x + b\\sin x = c$.",
    pedagogicalGuidelines:
      "Démontrer la formule $\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b$ à l'aide du produit scalaire sur le cercle trigonométrique. Les formules d'Euler complexes relèvent de la 2BAC.",
    prerequisites:
      "- Trigonométrie 1 et 2 (TC), produit scalaire dans le plan (1BAC SM S1).",
    extensions:
      "- Limites et dérivées trigonométriques (1BAC SM S2), nombres complexes (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer $\\cos(a - b)$ par le produit scalaire $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$, puis en déduire $\\cos(a+b), \\sin(a\\pm b)$ et les formules de duplication/linéarisation.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Formules d'addition :")}\n${red("2) Formules de duplication et de linéarisation :")}`,
          evalEnseignant:
            "- Proposer des calculs exacts ($\\cos\\frac{\\pi}{12}, \\cos\\frac{\\pi}{8}$) et des démonstrations d'identités.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur le cercle trigonométrique, placer $A(\\cos a; \\sin a)$ et $B(\\cos b; \\sin b)$.\n` +
            "Calculer $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$ de deux façons (analytiquement et par l'angle orienté $a - b$) pour démontrer $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$.",
          `${red("Application :")} 1) Calculer les valeurs exactes de $\\cos\\frac{\\pi}{12}$, $\\sin\\frac{\\pi}{12}$ et $\\cos\\frac{\\pi}{8}$.\n` +
            "2) Linéariser $\\cos^2 x \\sin^2 x$ et démontrer que $\\frac{1 + \\cos 2x}{\\sin 2x} = \\frac{1}{\\tan x}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Formules d'addition :")}`,
          "• $\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b$ ; $\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b$.\n" +
            "• $\\sin(a + b) = \\sin a \\cos b + \\cos a \\sin b$ ; $\\sin(a - b) = \\sin a \\cos b - \\cos a \\sin b$.\n" +
            "• $\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b}$.",
          `${red("2) Duplication et linéarisation :")}`,
          "• $\\sin(2a) = 2\\sin a\\cos a$ ; $\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$.\n" +
            "• **Linéarisation :** $\\cos^2 a = \\frac{1 + \\cos 2a}{2}$ et $\\sin^2 a = \\frac{1 - \\cos 2a}{2}$.\n" +
            "• Avec $t = \\tan\\frac{a}{2}$ : $\\cos a = \\frac{1 - t^2}{1 + t^2}$, $\\sin a = \\frac{2t}{1 + t^2}$, $\\tan a = \\frac{2t}{1 - t^2}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Établir la factorisation de $a\\cos x + b\\sin x$ par $\\sqrt{a^2+b^2}$ et les formules de transformation somme-produit.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Transformations sommes $\\leftrightarrow$ produits :")}\n${red("4) Équation $a\\cos x + b\\sin x = c$ :")}`,
          evalEnseignant:
            "- Proposer des résolutions d'équations et d'inéquations du type $\\sqrt{3}\\cos x - \\sin x \\le 1$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} En posant $r = \\sqrt{a^2 + b^2} > 0$, écrire $\\left(\\frac{a}{r}\\right)^2 + \\left(\\frac{b}{r}\\right)^2 = 1$, en déduire $\\varphi$ tel que $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$, et factoriser $a\\cos x + b\\sin x$.`,
          `${red("Application :")} Résoudre dans $\\mathbb{R}$ puis sur $]-\\pi; \\pi]$ :\n` +
            "$a)\\; \\cos x + \\sqrt{3}\\sin x = 1$ ; $b)\\; \\sin x + \\sin 2x + \\sin 3x = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Transformations produits $\\leftrightarrow$ sommes :")}`,
          "• $\\cos p + \\cos q = 2\\cos\\frac{p+q}{2}\\cos\\frac{p-q}{2}$ ; $\\cos p - \\cos q = -2\\sin\\frac{p+q}{2}\\sin\\frac{p-q}{2}$.\n" +
            "• $\\sin p + \\sin q = 2\\sin\\frac{p+q}{2}\\cos\\frac{p-q}{2}$ ; $\\sin p - \\sin q = 2\\cos\\frac{p+q}{2}\\sin\\frac{p-q}{2}$.",
          `${red("4) Équation $a\\cos x + b\\sin x = c$ ($(a;b) \\neq (0;0)$) :")}`,
          "On pose $r = \\sqrt{a^2 + b^2}$ : $a\\cos x + b\\sin x = r\\cos(x - \\varphi)$ où $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$.\n" +
            "L'équation devient $\\cos(x - \\varphi) = \\frac{c}{r}$ (elle admet des solutions ssi $|c| \\le \\sqrt{a^2 + b^2}$).",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de transformation d'expressions dans un triangle ($\\cos A + \\cos B + \\cos C$), d'équations avec $\\tan$ et d'inéquations sur $[0; 2\\pi]$."
      ),
    ],
  },

  // 1SM-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La rotation dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Définir et construire l'image d'un point par une rotation $r(\\Omega, \\theta)$.\n- Reconnaître la réciproque d'une rotation et caractériser la rotation par ses propriétés de conservation : $M'N' = MN$ et $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta \\,[2\\pi]$.\n- Déterminer les images des figures usuelles (droite, segment, cercle) et résoudre des problèmes géométriques (alignement, cocyclicité, triangles équilatéraux/rectangles isocèles).",
    programContents:
      "- Définition d'une rotation de centre $\\Omega$ et d'angle $\\theta$ ; réciproque $r^{-1} = r(\\Omega, -\\theta)$.\n- Propriété caractéristique : conservation des distances et décalage angulaire $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta \\,[2\\pi]$.\n- Conservation du milieu, du barycentre, de l'orthogonalité.\n- Images de droites, demi-droites et cercles.",
    pedagogicalGuidelines:
      "Aucune écriture complexe $z' - \\omega = e^{i\\theta}(z - \\omega)$ ne doit être utilisée en 1BAC (réservée à la 2BAC).",
    prerequisites:
      "- Transformations du plan (TC), angles orientés et trigonométrie.",
    extensions:
      "- Nombres complexes et écriture complexe des transformations (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire la rotation $r(\\Omega, \\theta)$ dans le plan orienté, préciser les cas particuliers ($\\theta \\equiv 0, \\pi, \\pm \\frac{\\pi}{2}$) et démontrer la conservation de la distance et de l'angle orienté.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définition et cas particuliers :")}\n${red("2) Propriété caractéristique (distance et angle orienté) :")}`,
          evalEnseignant:
            "- Proposer des constructions d'images et des calculs d'angles orientés de vecteurs transformés.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un carré de sens direct de centre $O$. Déterminer le centre et l'angle de la rotation qui transforme $A$ en $B$ et $B$ en $C$.\n` +
            "Quelle est l'image de $[AD]$ et que vaut $(\\overrightarrow{AB}; \\overrightarrow{BC})$ ?" +
            ggbBlock({
              type: "geometry",
              caption: "Rotation de centre Ω et d'angle θ transformant ABC en A'B'C'",
              xRange: [-1, 6.2],
              yRange: [-0.8, 4.6],
              ggbCommands: [
                "O=(2.5,0.4)",
                "A=(4.8,0.8)",
                "B=(5.2,2.2)",
                "C=(3.8,2.4)",
                "Ap=(1.1,2.4)",
                "Bp=(0.3,3.5)",
                "Cp=(0.1,2.1)",
                "t1 = Polygon(A,B,C)",
                "t2 = Polygon(Ap,Bp,Cp)",
                "s1 = Segment(O,A)",
                "s2 = Segment(O,Ap)",
                "SetColor(t2,\"#dc2626\")",
                "SetColor(s1,\"#2563eb\")",
                "SetColor(s2,\"#2563eb\")",
              ],
            }),
          `${red("Application :")} Soit $ABC$ un triangle équilatéral direct et $r$ la rotation de centre $A$ et d'angle $\\frac{\\pi}{3}$. Quelle est l'image de $B$ ? Soit $M \\in [AB]$ et $N = r(M)$ : comparer $BN$ et $CM$ et déterminer $(\\overrightarrow{CM}; \\overrightarrow{BN})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition d'une rotation :")}`,
          "Soient $\\Omega$ un point fixe et $\\theta \\in \\mathbb{R}$. La **rotation $r(\\Omega, \\theta)$** laisse $\\Omega$ invariant et associe à tout $M \\neq \\Omega$ l'unique point $M'$ tel que :\n" +
            "$$\\Omega M' = \\Omega M \\qquad \\text{et} \\qquad (\\overrightarrow{\\Omega M}; \\overrightarrow{\\Omega M'}) \\equiv \\theta \\;[2\\pi]$$\n" +
            "• Si $\\theta \\equiv 0 [2\\pi]$, $r = \\text{Id}$ ; si $\\theta \\equiv \\pi [2\\pi]$, $r = S_\\Omega$. • Réciproque : $r^{-1} = r(\\Omega, -\\theta)$.",
          `${red("2) Propriété fondamentale :")}`,
          "Si $M' = r(M)$ et $N' = r(N)$ ($M \\neq N$), alors :\n" +
            "$$M'N' = MN \\qquad \\text{et} \\qquad (\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta \\;[2\\pi]$$",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Exploiter la conservation de l'alignement, du barycentre et des longueurs pour trouver les images des droites, segments et cercles.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Conservation et images des figures usuelles :")}`,
          evalEnseignant:
            "- Proposer des problèmes classiques (triangles rectangles isocèles construits extérieurement, points d'intersection orthogonaux).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On construit à l'extérieur d'un triangle $ABC$ deux carrés $ABDE$ et $ACFG$. En utilisant la rotation de centre $A$ et d'angle $\\frac{\\pi}{2}$, montrer que $BF = CE$ et $(BF) \\perp (CE)$.`,
          `${red("Application :")} Soient $(D)$ une droite et $\\Omega \\notin (D)$. Construire l'image de $(D)$ par la rotation $r(\\Omega, \\frac{\\pi}{2})$ puis par $r(\\Omega, \\frac{\\pi}{3})$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Propriétés de conservation et images :")}`,
          "La rotation est une **isométrie** qui conserve : les **distances**, le **barycentre** (donc le milieu), les **angles géométriques et orientés**, l'**alignement**, le **parallélisme**, l'**orthogonalité** et les **aires**.\n" +
            "• L'image d'un segment $[AB]$ est $[A'B']$ de même longueur ; l'image d'une droite $(D)$ est la droite $(D')$ faisant un angle $\\theta$ avec $(D)$ ; l'image d'un cercle $\\mathcal{C}(O, R)$ est $\\mathcal{C}'(r(O), R)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices de détermination du centre et de l'angle d'une rotation transformant un segment $[AB]$ en $[CD]$ ($AB = CD$) et des problèmes de concours/orthogonalité."
      ),
    ],
  },

  // 1SM-S2-09
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites d'une fonction",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la définition formelle ($\\varepsilon, \\alpha$) et opérationnelle des limites finies et infinies en un point $x_0$ (à droite/à gauche) et en $\\pm\\infty$.\n- Calculer les limites des fonctions polynômes, rationnelles, irrationnelles et trigonométriques ($\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$) en levant les formes indéterminées.\n- Appliquer les théorèmes d'ordre, de comparaison et d'encadrement (gendarmes).",
    programContents:
      "- Approche intuitive et définition formelle ($\\varepsilon, \\alpha$) d'une limite.\n- Limites usuelles en $0$, en $x_0$ et en $\\pm\\infty$ ; limite à droite et limite à gauche.\n- Opérations algébriques sur les limites et formes indéterminées ($\\frac{0}{0}, \\frac{\\infty}{\\infty}, +\\infty-\\infty, 0\\times\\infty$).\n- Limites trigonométriques ($\\frac{\\sin x}{x}, \\frac{\\tan x}{x}, \\frac{1-\\cos x}{x^2}$) et théorèmes de comparaison.",
    pedagogicalGuidelines:
      "Ne pas utiliser les fonctions $\\ln$ ou $\\exp$ ni la règle de L'Hôpital. La continuité et le TVI relèvent de la 2BAC.",
    prerequisites:
      "- Généralités sur les fonctions, ordre dans $\\mathbb{R}$, trigonométrie.",
    extensions:
      "- Dérivabilité et étude de fonctions (1BAC SM S2), continuité et fonctions $\\ln/\\exp$ (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Donner la signification géométrique de $\\lim_{x\\to x_0} f(x) = \\ell$ et $\\lim_{x\\to +\\infty} f(x) = \\ell$ avec $(\\varepsilon, \\alpha)$ puis établir les limites de référence.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Définitions formelles et limites à droite / à gauche :")}\n${red("2) Opérations sur les limites et formes indéterminées :")}`,
          evalEnseignant:
            "- Proposer des calculs de limites de polynômes, fractions rationnelles (en $\\infty$ et en $x_0$) et limites à droite/gauche.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier le comportement de $f(x) = \\frac{x^2 - 4}{x - 2}$ lorsque $x$ s'approche de $2$, et de $g(x) = \\frac{2x + 1}{x - 1}$ lorsque $x \\to 1^+$ et $x \\to 1^-$.`,
          `${red("Application :")} Calculer les limites suivantes :\n` +
            "$\\lim_{x\\to -\\infty} (-2x^3 + 5x^2 + 1)$ ; $\\lim_{x\\to 1} \\frac{x^3 - 1}{x^2 - 3x + 2}$ ; $\\lim_{x\\to 2^+} \\frac{x + 3}{x^2 - 4}$.",
        ].join("<br><br>"),
        cours: [
          `${red("1) Définition et limites usuelles :")}`,
          "• $\\lim_{x\\to x_0} f(x) = \\ell \\iff \\forall \\varepsilon > 0,\\; \\exists \\alpha > 0,\\; \\forall x \\in D_f,\\; (0 < |x - x_0| < \\alpha \\implies |f(x) - \\ell| < \\varepsilon)$.\n" +
            "• **Unicité :** Si une limite existe, elle est unique. $\\lim_{x\\to x_0} f(x) = \\ell \\iff \\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = \\ell$.",
          `${red("2) Polynômes, rationnelles et formes indéterminées :")}`,
          "En $\\pm\\infty$, la limite d'un polynôme est celle de son monôme de **plus haut degré**, et la limite d'une fraction rationnelle est celle du **quotient de ses monômes de plus haut degré**.\n" +
            "• **Formes indéterminées (F.I.) :** $+\\infty - \\infty$ ; $0 \\times \\infty$ ; $\\frac{\\infty}{\\infty}$ ; $\\frac{0}{0}$ (levées par factorisation par $(x-x_0)$ ou terme dominant, ou expression conjuguée).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer les théorèmes de comparaison et d'encadrement puis établir par les aires sur le cercle trigonométrique que $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Théorèmes de comparaison et d'encadrement :")}\n${red("4) Limites des fonctions irrationnelles et trigonométriques :")}`,
          evalEnseignant:
            "- Proposer des levées d'indétermination avec radicaux (conjugué) et fonctions trigonométriques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour $x \\in ]0; \\frac{\\pi}{2}[$, comparer les aires des triangles $OIM$, $OIT$ et du secteur angulaire $OIM$ sur le cercle trigonométrique pour établir $\\sin x < x < \\tan x$, puis $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$.`,
          `${red("Application :")} Calculer :\n` +
            "$\\lim_{x\\to +\\infty} \\left(\\sqrt{x^2 + 3x} - x\\right)$ ; $\\lim_{x\\to 0} \\frac{1 - \\cos(3x)}{x^2}$ ; $\\lim_{x\\to +\\infty} \\frac{2x + \\sin x}{x + 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Théorèmes d'ordre et d'encadrement :")}`,
          "• **Gendarmes :** Si $g(x) \\le f(x) \\le h(x)$ au voisinage de $x_0$ (ou $\\infty$) et $\\lim g = \\lim h = \\ell$, alors $\\lim f = \\ell$.\n" +
            "• **Comparaison :** Si $f(x) \\ge g(x)$ et $\\lim g = +\\infty$, alors $\\lim f = +\\infty$.",
          `${red("4) Limites trigonométriques remarquables :")}`,
          "$$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1 \\quad ; \\quad \\lim_{x\\to 0} \\frac{\\tan x}{x} = 1 \\quad ; \\quad \\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$$",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices avec changements de variable ($x \\to a$ posant $h = x - a$), radicaux en $-\\infty$ ($\\sqrt{x^2} = |x| = -x$) et limites trigonométriques en $\\frac{\\pi}{3}$ ou $\\frac{\\pi}{4}$."
      ),
    ],
  },

  // 1SM-S2-10
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivabilité",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé $f'(a)$ (et dérivabilité à droite/à gauche) et déterminer l'équation de la tangente ou des demi-tangentes.\n- Approcher localement $f(a+h) \\approx f(a) + h f'(a)$ (approximation affine).\n- Calculer la fonction dérivée des fonctions usuelles, des opérations algébriques et des composées $(g \\circ f)'$.\n- Utiliser le signe de $f'$ pour étudier la monotonie et déterminer les extrema locaux.",
    programContents:
      "- Nombre dérivé en $a$, interprétation géométrique (tangente) et cinématique.\n- Dérivabilité à droite, à gauche, points anguleux et tangentes verticales.\n- Fonction dérivée sur un intervalle, dérivées usuelles et règles de dérivation (somme, produit, quotient, $u^n$, $\\sqrt{u}$, $g \\circ f$).\n- Lien entre signe de $f'$ et variations ; extrema locaux.",
    pedagogicalGuidelines:
      "Démontrer la dérivée de $x^n$, $\\sqrt{x}$, $\\sin x$ et $\\cos x$. Les théorèmes de Rolle, TAF, IAF et dérivée de $f^{-1}$ relèvent de la 2BAC.",
    prerequisites:
      "- Limites d'une fonction (1BAC SM S2).",
    extensions:
      "- Étude des fonctions (1BAC SM S2), théorème des accroissements finis et primitives (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire le nombre dérivé comme limite du taux d'accroissement (pente de la sécante tendant vers la tangente) et traiter les demi-tangentes verticales/anguleuses.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Nombre dérivé en un point et tangente :")}\n${red("2) Dérivabilité à droite et à gauche :")}`,
          evalEnseignant:
            "- Proposer des études de dérivabilité en $x_0$ avec interprétation géométrique (ex. $\\sqrt{x^2-1}$, $|x^2-4|$).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^2$. Calculer $\\lim_{h\\to 0}\\frac{f(1+h)-f(1)}{h}$ et interpréter géométriquement le résultat sur $(C_f)$ au point $A(1; 1)$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x^2 et sa tangente au point A(1;1) d'équation y = 2x - 1",
              xMin: -1.5,
              xMax: 3,
              yMin: -1,
              yMax: 5,
              grid: true,
              functions: [{ expr: "x^2", label: "f(x)=x^2", color: "#2563eb" }],
              tangents: [{ at: 1, expr: "x^2", label: "T: y=2x-1", color: "#dc2626" }],
              points: [{ x: 1, y: 1, label: "A(1;1)", color: "#16a34a" }],
            }),
          `${red("Application :")} Étudier la dérivabilité de $g(x) = |x^2 - 1|$ en $x_0 = 1$ et de $h(x) = \\sqrt{x - 2}$ à droite en $x_0 = 2$, et interpréter graphiquement.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Nombre dérivé et tangente :")}`,
          "$f$ est **dérivable en $a$** ssi $\\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a} = \\ell \\in \\mathbb{R}$ ; on note $f'(a) = \\ell$.\n" +
            "• **Tangente en $A(a; f(a))$ :** $(T) : y = f'(a)(x - a) + f(a)$.\n" +
            "• **Approximation affine :** Au voisinage de $0$, $f(a + h) \\approx f(a) + h f'(a)$.",
          `${red("2) Dérivabilité à droite/gauche et interprétations :")}`,
          "• $f$ dérivable en $a \\iff f'_d(a) = f'_g(a) \\in \\mathbb{R}$. Si $f'_d(a) \\neq f'_g(a)$, $A$ est un **point anguleux**.\n" +
            "• Si $\\lim_{x\\to a^+} \\frac{f(x)-f(a)}{x-a} = \\pm\\infty$, $(C_f)$ admet en $A$ une **demi-tangente verticale**.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Démontrer les dérivées des fonctions usuelles et les formules opératoires (dont $(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$), puis relier signe de $f'$ et variations.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Fonctions dérivées usuelles et opérations :")}\n${red("4) Dérivée, variations et extrema :")}`,
          evalEnseignant:
            "- Proposer des calculs de dérivées composées et des études de variations avec recherche d'extrema.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} À partir de la définition du nombre dérivé et de $\\lim_{h\\to 0}\\frac{\\sin h}{h}=1$, démontrer que $(\\sin x)' = \\cos x$ et $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$ ($x>0$).`,
          `${red("Application :")} Calculer $f'(x)$ pour :\n` +
            "$f_1(x) = (3x^2 - 1)^4$ ; $f_2(x) = \\frac{x^2 + 1}{2x - 3}$ ; $f_3(x) = \\sqrt{x^2 + 4}$ ; $f_4(x) = \\cos(3x - \\frac{\\pi}{4})$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Tableau des dérivées et opérations :")}`,
          "• $(x^n)' = nx^{n-1}$ ; $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$ ($x>0$) ; $(\\sin x)' = \\cos x$ ; $(\\cos x)' = -\\sin x$ ; $(\\tan x)' = 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$.\n" +
            "• $(uv)' = u'v + uv'$ ; $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$ ; $(u^n)' = n u' u^{n-1}$ ; $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ ; $(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$.",
          `${red("4) Variations et extrema :")}`,
          "Sur un intervalle $I$, si $f' \\ge 0$ (resp. $f' \\le 0$), alors $f$ est croissante (resp. décroissante) sur $I$. Si $f'$ s'annule en $x_0$ **en changeant de signe**, $f(x_0)$ est un extremum local.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant dérivabilité aux bornes, tangentes parallèles à une droite donnée, inégalités établies par étude de fonction et problèmes d'optimisation."
      ),
    ],
  },

  // 1SM-S2-11
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Étude des fonctions",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les branches infinies d'une courbe : asymptotes verticales, horizontales, obliques et branches paraboliques (axes ou $y = ax$).\n- Étudier la concavité, la convexité et les points d'inflexion à l'aide de la dérivée seconde $f''$.\n- Conduire le plan complet d'étude d'une fonction (polynôme, rationnelle, irrationnelle, trigonométrique) et tracer avec précision sa courbe $\\mathcal{C}_f$.",
    programContents:
      "- Branches infinies : asymptotes ($x=a$, $y=b$, $y=ax+b$), directions asymptotiques et branches paraboliques.\n- Position relative d'une courbe et d'une asymptote.\n- Dérivée seconde $f''$, concavité, convexité et points d'inflexion.\n- Plan complet d'étude et représentation graphique.",
    pedagogicalGuidelines:
      "Inclure des études de fonctions rationnelles, irrationnelles et trigonométriques. Les fonctions $\\ln$ et $\\exp$ relèvent de la 2BAC.",
    prerequisites:
      "- Généralités sur les fonctions, limites et dérivabilité (1BAC SM).",
    extensions:
      "- Étude des fonctions continues, $\\ln$, $\\exp$ et intégration (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Systématiser l'organigramme d'analyse d'une branche infinie en $\\pm\\infty$ : calcul de $\\lim f(x)$, puis $\\lim \\frac{f(x)}{x}$, puis $\\lim [f(x) - ax]$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Les asymptotes et branches infinies :")}\n${red("2) Concavité, convexité et points d'inflexion :")}`,
          evalEnseignant:
            "- Proposer des recherches d'asymptotes obliques, de branches paraboliques et de points d'inflexion.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^2 + 3x + 1}{x + 1}$ ($x \\neq -1$).\n` +
            "1) Calculer $\\lim_{x\\to +\\infty} f(x)$, $\\lim_{x\\to +\\infty} \\frac{f(x)}{x}$, puis $\\lim_{x\\to +\\infty} [f(x) - x]$.\n" +
            "2) En déduire l'équation de l'asymptote oblique et étudier sa position par rapport à $(C_f)$." +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = (x^2 + 3x + 1)/(x + 1) avec asymptotes x = -1 et y = x + 2",
              xMin: -6,
              xMax: 5,
              yMin: -6,
              yMax: 8,
              grid: true,
              functions: [
                { expr: "(x^2 + 3*x + 1)/(x + 1)", label: "Cf", color: "#2563eb", domain: [-6, -1.15] },
                { expr: "(x^2 + 3*x + 1)/(x + 1)", color: "#2563eb", domain: [-0.85, 5] },
              ],
              asymptotes: [
                { axis: "x", value: -1, label: "x=-1", color: "#dc2626" },
                { expr: "x + 2", label: "y=x+2", color: "#16a34a" },
              ],
            }),
          `${red("Application :")} Déterminer les branches infinies de $g(x) = \\sqrt{x^2 + 2x} - x$ en $\\pm\\infty$ et les points d'inflexion de $h(x) = x^3 - 3x^2 + 2$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Branches infinies lorsque $x \\to \\pm\\infty$ et $\\lim f(x) = \\pm\\infty$ :")}`,
          "On calcule $\\lim_{x\\to \\pm\\infty} \\frac{f(x)}{x}$ :\n" +
            "• Si elle vaut $0$ : **branche parabolique de direction $(Ox)$**.\n" +
            "• Si elle vaut $\\pm\\infty$ : **branche parabolique de direction $(Oy)$**.\n" +
            "• Si elle vaut $a \\in \\mathbb{R}^*$, on calcule $\\lim_{x\\to\\pm\\infty} [f(x) - ax]$ :\n" +
            "  – Si elle vaut $b \\in \\mathbb{R}$ : la droite **$y = ax + b$ est asymptote oblique** à $(C_f)$.\n" +
            "  – Si elle vaut $\\pm\\infty$ : **branche parabolique de direction la droite $y = ax$**.",
          `${red("2) Concavité et point d'inflexion :")}`,
          "Si $f'' \\ge 0$ sur $I$, $(C_f)$ est **convexe** ($\smile$, au-dessus de ses tangentes) ; si $f'' \\le 0$, elle est **concave** ($\frown$). Si $f''$ s'annule en $x_0$ **en changeant de signe**, $I(x_0; f(x_0))$ est un **point d'inflexion** (la tangente traverse la courbe).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Appliquer le plan complet d'étude (domaine, réduction d'intervalle par parité/périodicité, limites, dérivée, variations, branches infinies, tangentes/inflexion, tracé) sur une fonction irrationnelle et une trigonométrique.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Plan méthodique d'étude d'une fonction :")}`,
          evalEnseignant:
            "- Faire réaliser l'étude complète d'une fonction rationnelle et d'une fonction trigonométrique périodique.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier et tracer la courbe de $f(x) = \\frac{x^3}{x^2 - 1}$ (domaine, parité, limites, $f'(x)$, $f''(x)$, asymptote oblique $y = x$, tracé).`,
          `${red("Application :")} Soit $g(x) = \\cos(2x) - 2\\cos x$. Justifier la réduction de l'étude à $[0; \\pi]$, étudier $g'$ et tracer $(C_g)$ sur $[-\\pi; \\pi]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Plan complet d'étude d'une fonction :")}`,
          "1) **Domaine $D_f$** et réduction d'étude (parité, périodicité, axe/centre de symétrie).\n" +
            "2) **Limites** aux bornes de $D_f$ et **branches infinies**.\n" +
            "3) **Dérivabilité** (dont demi-tangentes aux bornes), calcul de $f'(x)$, signe et **tableau de variations**.\n" +
            "4) **Dérivée seconde** $f''(x)$ (concavité, point d'inflexion) et points remarquables (intersections avec les axes, tangentes).\n" +
            "5) **Construction soignée** de $\\mathcal{C}_f$ et discussion graphique éventuelle $f(x) = m$.",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer deux problèmes complets d'étude de fonctions (une fonction irrationnelle $x + \\sqrt{x^2 - 1}$ et une trigonométrique) avec discussion graphique du nombre de solutions de $f(x) = m$."
      ),
    ],
  },

  // 1SM-S2-12
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le cardinal d'un ensemble fini, de $A \\cup B$ et d'un produit cartésien $A \\times B$, et appliquer le principe multiplicatif.\n- Modéliser et dénombrer les $p$-listes (tirages successifs avec remise), arrangements $A_n^p$ (sans remise), permutations $n!$ et combinaisons $C_n^p$ (tirages simultanés).\n- Relier $A_n^p$ aux injections et $C_n^p$ aux parties à $p$ éléments, utiliser le triangle de Pascal et la formule du binôme de Newton.",
    programContents:
      "- Cardinal d'un ensemble fini ; formule de Poincaré ($\\text{card}(A \\cup B) = \\text{card}(A) + \\text{card}(B) - \\text{card}(A \\cap B)$).\n- Principe fondamental du dénombrement et nombre d'applications $p^n$.\n- Arrangements $A_n^p$ (injections), permutations $n!$ (bijections) et combinaisons $C_n^p = \\binom{n}{p}$ (parties de cardinal $p$).\n- Propriétés de $C_n^p$, triangle de Pascal et formule du binôme de Newton.",
    pedagogicalGuidelines:
      "Relier fortement les formules de dénombrement aux applications vues au S1 ($A_n^p$ = nombre d'injections d'un ensemble à $p$ éléments dans un ensemble à $n$ éléments). Les probabilités relèvent de la 2BAC.",
    prerequisites:
      "- Ensembles et applications (1BAC SM S1).",
    extensions:
      "- Calcul des probabilités et variables aléatoires (2BAC SM).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Formaliser le cardinal et le principe fondamental, puis établir les formules des $p$-listes ($n^p$), arrangements $A_n^p$ et permutations $n!$ via le nombre d'applications / d'injections.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Cardinal et principe fondamental :")}\n${red("2) $p$-listes, arrangements et permutations :")}`,
          evalEnseignant:
            "- Proposer des dénombrements de codes, d'anagrammes et de tirages successifs avec ou sans remise.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $5$ boules numérotées de $1$ à $5$. Combien de codes à $3$ chiffres peut-on former si on tire $3$ boules successivement : 1) avec remise ? 2) sans remise ?`,
          `${red("Application :")} 1) Combien d'applications et d'applications injectives existe-t-il d'un ensemble $E$ à $4$ éléments vers un ensemble $F$ à $7$ éléments ?\n` +
            "2) Combien de mots (avec ou sans sens) peut-on former avec toutes les lettres du mot « MAROC », puis du mot « CASABLANCA » ?",
        ].join("<br><br>"),
        cours: [
          `${red("1) Cardinal et principe fondamental :")}`,
          "• $\\text{card}(A \\cup B) = \\text{card}(A) + \\text{card}(B) - \\text{card}(A \\cap B)$ ; $\\text{card}(E \\times F) = \\text{card}(E) \\times \\text{card}(F)$.\n" +
            "• **Principe multiplicatif :** Si une opération comporte $k$ étapes ayant respectivement $n_1, \\dots, n_k$ choix, le nombre total de résultats est $n_1 \\times n_2 \\times \\dots \\times n_k$.",
          `${red("2) Tirages ordonnés ($p$-listes et arrangements) :")}`,
          "• **Avec remise (ordre important) :** $n^p$ (nombre d'applications d'un ensemble de cardinal $p$ vers un ensemble de cardinal $n$).\n" +
            "• **Sans remise (ordre important, $p \\le n$) :** **$A_n^p = n(n-1)\\dots(n-p+1) = \\frac{n!}{(n-p)!}$** (nombre d'injections).\n" +
            "• **Permutations ($p = n$) :** $n! = n(n-1)\\dots \\times 2 \\times 1$ (avec $0! = 1$, nombre de bijections).",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant:
            "- Introduire les combinaisons $C_n^p$ pour les tirages simultanés (sans ordre), démontrer la formule de Pascal et établir le binôme de Newton par récurrence ou combinatoire.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Combinaisons $C_n^p$ et triangle de Pascal :")}\n${red("4) Formule du binôme de Newton :")}`,
          evalEnseignant:
            "- Proposer des dénombrements mixtes (« au moins », « au plus », parité/couleur) et des applications du binôme de Newton.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Combien y a-t-il de sous-ensembles à $3$ éléments dans $E = \\{a; b; c; d; e\\}$ ? En remarquant que chaque partie de taille $p$ donne $p!$ arrangements, exprimer $C_n^p$ en fonction de $A_n^p$.`,
          `${red("Application :")} 1) Une urne contient $6$ boules blanches et $4$ boules noires. On tire simultanément $3$ boules. Dénombrer les tirages contenant : a) $2$ blanches et $1$ noire ; b) au moins une boule noire.\n` +
            "2) Développer $(2x - 1)^5$ et calculer $\\sum_{k=0}^n C_n^k$ et $\\sum_{k=0}^n (-1)^k C_n^k$.",
        ].join("<br><br>"),
        cours: [
          `${red("3) Combinaisons :")}`,
          "Le nombre de parties (ou tirages simultanés, sans ordre ni répétition) de $p$ éléments parmi $n$ ($0 \\le p \\le n$) est :\n" +
            "$$C_n^p = \\binom{n}{p} = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$$\n" +
            "• **Symétrie :** $C_n^p = C_n^{n-p}$. • **Formule de Pascal :** $C_n^p + C_n^{p+1} = C_{n+1}^{p+1}$.",
          `${red("4) Formule du binôme de Newton :")}`,
          "Pour tous $a, b \\in \\mathbb{R}$ et tout $n \\in \\mathbb{N}^*$ :\n" +
            "$$(a + b)^n = \\sum_{k=0}^n C_n^k a^{n-k} b^k$$",
        ].join("<br><br>"),
      },
      makeExercicesSession(
        "- Proposer des exercices combinant tirages simultanés et successifs (avec/sans remise), équations en $C_n^p$ et identités combinatoires issues du binôme de Newton."
      ),
    ],
  },
];
