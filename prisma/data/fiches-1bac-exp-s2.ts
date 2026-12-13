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

export const FICHES_1BAC_EXP_S2: FicheSeedRecord[] = [
  // =========================================================================
  // 1EXP-S2-01 : La rotation dans le plan (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La rotation dans le plan",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire l'image d'un point, d'un segment, d'une droite ou d'un cercle par une rotation $r(\\Omega, \\theta)$.\n- Exploiter les propriétés de conservation (distances, angles orientés, milieux, alignement) pour résoudre des problèmes géométriques.",
    programContents:
      "- Définition d'une rotation $r(\\Omega; \\theta)$ dans le plan orienté et réciproque.\n- Propriété caractéristique : $M' = r(M)$ et $N' = r(N) \\implies MN = M'N'$ et $(\\overrightarrow{MN}, \\overrightarrow{M'N'}) \\equiv \\theta\\;[2\\pi]$.\n- Conservation (distances, alignement, milieu, angles orientés, orthogonalité) et images des figures usuelles (droite, segment, cercle).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la rotation est présentée de manière géométrique (sans nombres complexes, vus en 2BAC). On utilisera abondamment le triangle équilatéral et le carré pour entraîner les élèves à reconnaître le centre et l'angle d'une rotation.",
    prerequisites: "- Transformations du plan (TC), mesures d'angles orientés et trigonométrie (1BAC S1).",
    extensions: "- Écriture complexe d'une rotation et géométrie plane (2BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment orienter un angle de vecteurs $(\\overrightarrow{\\Omega A}, \\overrightarrow{\\Omega B})$ dans le sens direct ?",
          tissageEnseignant:
            "- Définir la rotation $r(\\Omega; \\theta)$ ($\\Omega$ fixe ; $\\Omega M' = \\Omega M$ et $(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M'}) \\equiv \\theta\\;[2\\pi]$)\n- Identifier les cas particuliers : $\\theta \\equiv 0\\;[2\\pi]$ (identité) et $\\theta \\equiv \\pi\\;[2\\pi]$ (symétrie centrale)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition et propriétés caractéristiques :")}\n${green("- Définition de $r(\\Omega;\\theta)$ et réciproque :")}\n${green("- Conservation de la distance et angle $(\\overrightarrow{MN}, \\overrightarrow{M'N'})$ :")}`,
          evalEnseignant: "- Faire construire l'image d'un point et reconnaître une rotation sur un triangle équilatéral",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $OAB$ un triangle équilatéral direct et $OCD$ un triangle équilatéral direct de sommet commun $O$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Rotation r(O, pi/3) transformant A en B et C en D",
              xRange: [-2.8, 3.2],
              yRange: [-1.2, 3.2],
              ggbCommands: [
                "O=(0,0)",
                "A=(2,0)",
                "B=(1,1.732)",
                "C=(-0.6,2.1)",
                "D=(-2.12,0.53)",
                "Polygon(O,A,B)",
                "Polygon(O,C,D)",
                "Segment(A,C)",
                "Segment(B,D)",
                "ShowLabel(O,true)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(D,true)",
              ],
            }) +
            "1) Préciser la rotation $r$ telle que $r(A) = B$ et $r(C) = D$.\n" +
            "2) En déduire que $AC = BD$ et calculer une mesure de l'angle $(\\overrightarrow{AC}, \\overrightarrow{BD})$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition et propriété caractéristique :")}`,
          `${green("1) Définition :")} Soient $\\Omega$ un point du plan et $\\theta \\in \\mathbb{R}$. La **rotation** de centre $\\Omega$ et d'angle $\\theta$, notée $r(\\Omega; \\theta)$, associe à tout point $M$ le point $M'$ tel que :\n` +
            "• si $M = \\Omega$, alors $M' = \\Omega$ ($\\Omega$ est invariant) ;\n" +
            "• si $M \\neq \\Omega$, alors **$\\Omega M' = \\Omega M$** et **$\\left(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M'}\\right) \\equiv \\theta \\;[2\\pi]$**.\n" +
            "La réciproque de $r(\\Omega; \\theta)$ est $r^{-1} = r(\\Omega; -\\theta)$.",
          `${green("2) Propriété caractéristique :")}\n` +
            "Si $r(\\Omega; \\theta)$ transforme $M$ en $M'$ et $N$ en $N'$ ($M \\neq N$), alors :\n" +
            "$$M'N' = MN \\qquad \\text{et} \\qquad \\left(\\overrightarrow{MN}, \\overrightarrow{M'N'}\\right) \\equiv \\theta \\;[2\\pi]$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Une rotation conserve-t-elle le milieu et le parallélisme ?",
          tissageEnseignant:
            "- Énoncer la conservation (alignement, barycentre, orthogonalité, aires)\n- Déterminer l'image d'une droite, d'une demi-droite, d'un segment et d'un cercle par $r(\\Omega; \\theta)$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Conservation et images des figures usuelles :")}\n${green("- Image d'un segment, d'une droite et d'un cercle :")}\n${green("- Construction du centre $\\Omega$ :")}`,
          evalEnseignant: "- Faire construire l'image d'un cercle et d'une droite par une rotation donnée",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A$ et $B$ deux points distincts et $(D)$ la médiatrice de $[AB]$. Soit $(\\mathcal{C})$ le cercle de centre $A$ et de rayon $2\\text{ cm}$.\n` +
            "1) Construire l'image $(\\mathcal{C}')$ de $(\\mathcal{C})$ et l'image $(D')$ de $(D)$ par $r\\left(B; \\frac{\\pi}{2}\\right)$.\n" +
            "2) Montrer que $(D')$ passe par $A'$ et qu'elle est perpendiculaire à $(D)$.",
          `${red("Application :")} $ABCD$ est un carré direct de centre $O$. Préciser la rotation transformant $A$ en $B$ et $B$ en $C$, puis trouver l'image de la droite $(AC)$ par cette rotation.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Conservation et images des figures usuelles :")}`,
          `${green("1) Propriétés de conservation :")}\n` +
            "La rotation est une **isométrie** (conserve les distances) qui conserve aussi : l'**alignement**, le **milieu** (et tout barycentre), le **parallélisme**, l'**orthogonalité** et les **angles orientés**.",
          `${green("2) Images des figures usuelles par $r(\\Omega; \\theta)$ :")}\n` +
            "• L'image du segment $[AB]$ est le segment $[A'B']$ de même longueur.\n" +
            "• L'image d'une droite $(D)$ est une droite $(D')$ telle que $\\left((D), (D')\\right) \\equiv \\theta \\;[\\pi]$ (si $\\theta \\equiv \\pm\\frac{\\pi}{2}\\;[\\pi]$, alors $(D') \\perp (D)$).\n" +
            "• L'image du cercle $\\mathcal{C}(I; R)$ est le cercle $\\mathcal{C}'(I'; R)$ où $I' = r(I)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Soit $ABC$ un triangle rectangle isocèle direct en $A$. On note $I$ le milieu de $[BC]$.\n` +
            "Déterminer l'image de $B$, $A$ et de la droite $(AC)$ par $r\\left(I; \\frac{\\pi}{2}\\right)$.",
          `${blue("Exercice 2 :")} Sur les côtés $[AB]$ et $[AC]$ d'un triangle $ABC$, on construit à l'extérieur deux triangles équilatéraux $ABD$ et $ACE$. Montrer par une rotation de centre $A$ que $CD = BE$.`,
          `${blue("Exercice 3 :")} Construire l'image du cercle de centre $O(0;0)$ et rayon $2$ par la rotation de centre $A(2;0)$ et d'angle $-\\frac{\\pi}{2}$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ne jamais utiliser l'écriture complexe $z' - \\omega = e^{i\\theta}(z - \\omega)$ (hors programme 1BAC).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-02 : Limites d'une fonction (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites d'une fonction",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites finies et infinies de fonctions polynômes, rationnelles, irrationnelles et trigonométriques en un point $x_0$ (à droite/à gauche) et en $\\pm\\infty$.\n- Lever les formes indéterminées usuelles (factorisation, expression conjuguée) et utiliser les théorèmes de comparaison et d'encadrement.",
    programContents:
      "- Limites de référence en $0$ et en $\\pm\\infty$ ($x^n$, $\\frac{1}{x^n}$, $\\sqrt{x}$).\n- Opérations sur les limites et formes indéterminées ($\\frac{0}{0}, \\frac{\\infty}{\\infty}, +\\infty-\\infty, 0\\times\\infty$).\n- Limites à droite et à gauche ; limites trigonométriques ($\\frac{\\sin x}{x}, \\frac{\\tan x}{x}, \\frac{1-\\cos x}{x^2}$) et théorèmes de comparaison / gendarmes.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la notion de limite est introduite de manière intuitive et illustrée graphiquement (SANS la définition formelle avec $(\\varepsilon, \\alpha)$ réservée à 1BAC SM). Mettre l'accent sur la maîtrise technique du calcul et la levée des formes indéterminées.",
    prerequisites: "- Généralités sur les fonctions, factorisation de polynômes et trigonométrie (1BAC S1).",
    extensions: "- Dérivation, représentation graphique (1BAC S2) et continuité (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Observer le comportement de $\\frac{1}{x}$ et $x^2$ lorsque $x$ devient très grand ou très proche de $0$",
          tissageEnseignant:
            "- Donner les limites usuelles en $0$ et en $\\pm\\infty$ et les règles sur les polynômes et fractions rationnelles en $\\pm\\infty$\n- Définir limite à droite et limite à gauche en $x_0$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites usuelles, limites à droite et à gauche :")}\n${green("- Limites de référence et théorème du terme dominant :")}\n${green("- Limite en $x_0$ (à droite / à gauche) :")}`,
          evalEnseignant: "- Faire calculer des limites de polynômes et de fonctions rationnelles en $x_0$ et en $\\pm\\infty$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer les limites suivantes :\n` +
            "1) $\\lim_{x\\to -\\infty} (-2x^3 + 5x^2 - 1)$ ; $\\qquad$ 2) $\\lim_{x\\to +\\infty} \\frac{3x^2 - x + 4}{2x^2 + 5}$ ;\n" +
            "3) $\\lim_{x\\to 1^+} \\frac{2x + 1}{x - 1}$ et $\\lim_{x\\to 1^-} \\frac{2x + 1}{x - 1}$.",
          `${red("Application :")} Soit $f(x) = \\frac{|x - 2|}{x - 2}$. Étudier $\\lim_{x\\to 2^+} f(x)$ et $\\lim_{x\\to 2^-} f(x)$. $f$ admet-elle une limite en $2$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites usuelles et opérations :")}`,
          `${green("1) Limites de référence :")} Pour tout $n \\in \\mathbb{N}^*$ :\n` +
            "• $\\lim_{x\\to +\\infty} x^n = +\\infty$ ; $\\lim_{x\\to +\\infty} \\sqrt{x} = +\\infty$ ; $\\lim_{x\\to \\pm\\infty} \\frac{1}{x^n} = 0$ ; $\\lim_{x\\to 0} x^n = 0$.\n" +
            "• $\\lim_{x\\to 0^+} \\frac{1}{x} = +\\infty$ ; $\\lim_{x\\to 0^-} \\frac{1}{x} = -\\infty$.",
          `${green("2) Règle des termes de plus haut degré (en $\\pm\\infty$ uniquement) :")}\n` +
            "• Un polynôme a la même limite en $\\pm\\infty$ que son monôme de plus haut degré.\n" +
            "• Une fraction rationnelle $\\frac{P(x)}{Q(x)}$ a la même limite en $\\pm\\infty$ que le quotient des monômes dominants.",
          `${green("3) Limite en $x_0$ :")} $\\lim_{x\\to x_0} f(x) = \\ell \\iff \\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = \\ell$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelles sont les quatre formes indéterminées ?",
          tissageEnseignant:
            "- Enseigner les techniques pour lever les formes indéterminées : factorisation par $(x - x_0)$, factorisation par le terme dominant, expression conjuguée\n- Insister sur la vigilance sur le signe de $x$ dans $\\sqrt{x^2} = |x|$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Opérations et levée des formes indéterminées :")}\n${green("- Les 4 FI et les méthodes de transformation :")}`,
          evalEnseignant: "- Faire traiter des FI rationnelles et irrationnelles en $x_0$ et en $\\pm\\infty$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer après avoir levé l'indétermination :\n` +
            "1) $\\lim_{x\\to 2} \\frac{x^2 - 4}{x^2 - 3x + 2}$ ; $\\qquad$ 2) $\\lim_{x\\to 1} \\frac{\\sqrt{x + 3} - 2}{x - 1}$ ;\n" +
            "3) $\\lim_{x\\to +\\infty} \\left(\\sqrt{x^2 + 3x} - x\\right)$ ; $\\qquad$ 4) $\\lim_{x\\to -\\infty} \\left(\\sqrt{4x^2 + x} + 2x\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Formes indéterminées et méthodes de levée :")}`,
          `${green("Les quatre formes indéterminées :")} **$+\\infty - \\infty$**, **$0 \\times \\infty$**, **$\\frac{0}{0}$** et **$\\frac{\\infty}{\\infty}$**.\n` +
            "• **FI $\\frac{0}{0}$ avec polynômes en $x_0$ :** factoriser numérateur et dénominateur par $(x - x_0)$ (division euclidienne ou identités remarquables) puis simplifier.\n" +
            "• **FI avec racines carrées :** multiplier et diviser par l'**expression conjuguée** $\\sqrt{A} + \\sqrt{B}$.\n" +
            "• **FI en $\\pm\\infty$ avec radicaux :** factoriser sous le radical par $x^2$ et utiliser **$\\sqrt{x^2} = |x|$** ($= x$ en $+\\infty$ et $= -x$ en $-\\infty$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Encadrer $\\sin(x)$ et $\\cos(x)$ pour tout $x \\in \\mathbb{R}$",
          tissageEnseignant:
            "- Présenter les théorèmes de comparaison et d'encadrement (gendarmes)\n- Donner les limites trigonométriques usuelles en $0$ : $\\frac{\\sin x}{x}$, $\\frac{\\tan x}{x}$ et $\\frac{1-\\cos x}{x^2}$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Théorèmes d'ordre et limites trigonométriques :")}\n${green("- Comparaison et gendarmes :")}\n${green("- Limites trigonométriques en $0$ :")}`,
          evalEnseignant: "- Faire calculer des limites par encadrement et par changement de variable trigonométrique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer que $\\lim_{x\\to +\\infty} \\frac{2x + \\sin x}{x + 1} = 2$ par encadrement.\n` +
            "2) En admettant $\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$, calculer $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2}$ à l'aide de $1 - \\cos x = 2\\sin^2\\frac{x}{2}$.",
          `${red("Application :")} Calculer :\n` +
            "• $\\lim_{x\\to 0} \\frac{\\sin(3x)}{5x}$ ; $\\qquad$ • $\\lim_{x\\to 0} \\frac{\\tan(2x) - \\sin x}{x}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Théorèmes de comparaison et limites trigonométriques :")}`,
          `${green("1) Comparaison et gendarmes (au voisinage de $x_0$ ou de $\\pm\\infty$) :")}\n` +
            "• Si $f(x) \\ge u(x)$ et $\\lim u(x) = +\\infty$, alors $\\lim f(x) = +\\infty$.\n" +
            "• Si $f(x) \\le v(x)$ et $\\lim v(x) = -\\infty$, alors $\\lim f(x) = -\\infty$.\n" +
            "• **Théorème des gendarmes :** si $u(x) \\le f(x) \\le v(x)$ et $\\lim u(x) = \\lim v(x) = \\ell \\in \\mathbb{R}$, alors **$\\lim f(x) = \\ell$**.",
          `${green("2) Limites trigonométriques fondamentales en $0$ :")}\n` +
            "$$\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1 \\qquad ; \\qquad \\lim_{x\\to 0} \\frac{\\tan x}{x} = 1 \\qquad ; \\qquad \\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to 3} \\frac{x^3 - 27}{x^2 - 9}$ et $\\lim_{x\\to 0} \\frac{\\sqrt{1+x} - \\sqrt{1-x}}{x}$.`,
          `${blue("Exercice 2 :")} Calculer $\\lim_{x\\to -\\infty} \\left(\\sqrt{x^2 + 2x} + x\\right)$ et $\\lim_{x\\to +\\infty} \\frac{\\sqrt{x^2+1} + x}{2x - 3}$.`,
          `${blue("Exercice 3 :")} Calculer $\\lim_{x\\to 0} \\frac{1 - \\cos(4x)}{x\\sin(2x)}$ et $\\lim_{x\\to +\\infty} \\frac{x^2 + \\cos x}{x + 1}$.`,
          `${blue("Exercice 4 :")} Étudier la limite à droite et à gauche en $1$ de $f(x) = \\frac{x^2 - 1}{|x - 1|}$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à éviter la règle de L'Hôpital et les définitions en $(\\varepsilon, \\alpha)$ (hors programme 1BAC Sc. Exp).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-03 : Dérivation (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivation",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé $f'(a)$ (à droite/gauche) et écrire l'équation de la tangente ou des demi-tangentes.\n- Calculer la fonction dérivée des fonctions usuelles et composées ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$, $f(ax+b)$).\n- Relier le signe de $f'$ aux variations et extrema de $f$.",
    programContents:
      "- Dérivabilité en un point, nombre dérivé $f'(a)$, interprétation géométrique (tangente) ; dérivabilité à droite/à gauche (demi-tangentes, tangente verticale).\n- Dérivée des fonctions usuelles et opérations ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$, $x\\mapsto u(ax+b)$).\n- Application aux variations, extrema et approximation affine.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la dérivation de la composée générale $g\\circ f$ et des fonctions réciproques relève de la 2BAC : se limiter en 1BAC à $u^n$, $\\sqrt{u}$ ($u>0$) et $x\\mapsto f(ax+b)$. Le théorème des valeurs intermédiaires, Rolle et TAF sont hors programme.",
    prerequisites: "- Limites d'une fonction (1BAC Sc. Exp S2).",
    extensions: "- Représentation graphique (1BAC S2) et étude approfondie des fonctions (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment déterminer le coefficient directeur d'une sécante $(AM)$ lorsque $M \\to A$ ?",
          tissageEnseignant:
            "- Définir le nombre dérivé $f'(a) = \\lim_{x\\to a} \\frac{f(x)-f(a)}{x-a}$ et l'équation de la tangente\n- Étudier la dérivabilité à droite/à gauche (point anguleux) et le cas d'une limite infinie (tangente verticale)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivabilité en un point et interprétation géométrique :")}\n${green("- Nombre dérivé, tangente et approximation affine :")}\n${green("- Dérivabilité à droite/gauche et demi-tangentes :")}`,
          evalEnseignant: "- Faire étudier la dérivabilité en un point pour $\\sqrt{x}$ ou $|x^2 - 1|$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $f(x) = x^2 - 3x + 4$ et $g(x) = \\sqrt{x - 1}$.\n` +
            "1) Calculer $f'(2)$ par la définition et écrire l'équation de la tangente à $\\mathcal{C}_f$ au point d'abscisse $2$.\n" +
            "2) Étudier la dérivabilité de $g$ à droite en $1$ et interpréter géométriquement le résultat.",
          `${red("Application :")} Soit $h(x) = |x^2 - 4|$. Étudier sa dérivabilité à droite et à gauche en $2$ ; en donner l'interprétation géométrique.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivabilité en un point :")}`,
          `${green("1) Nombre dérivé et tangente :")} $f$ est **dérivable en $a$** si $\\lim_{x\\to a} \\frac{f(x) - f(a)}{x - a} = \\ell \\in \\mathbb{R}$. On note $f'(a) = \\ell$.\n` +
            "• La tangente à $\\mathcal{C}_f$ en $A(a; f(a))$ a pour équation : **$y = f'(a)(x - a) + f(a)$**.\n" +
            "• Approximation affine au voisinage de $a$ : $f(a+h) \\approx f(a) + h f'(a)$.",
          `${green("2) Dérivabilité à droite et à gauche :")}\n` +
            "• $f$ est dérivable en $a$ ssi $f'_d(a) = f'_g(a) \\in \\mathbb{R}$ ; si $f'_d(a) \\neq f'_g(a)$, $\\mathcal{C}_f$ admet deux demi-tangentes (point anguleux).\n" +
            "• Si $\\lim_{x\\to a^+} \\frac{f(x)-f(a)}{x-a} = \\pm\\infty$, $f$ n'est pas dérivable en $a$ et $\\mathcal{C}_f$ admet une **demi-tangente verticale**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $x^3$, $\\frac{1}{x}$ et $\\sqrt{x}$ ?",
          tissageEnseignant:
            "- Établir le tableau des dérivées usuelles et les règles opératoires ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$, $u(ax+b)$)\n- Insister sur le domaine de dérivabilité (notamment $\\sqrt{u}$ dérivable où $u > 0$)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Fonction dérivée et opérations :")}\n${green("- Tableau des dérivées usuelles :")}\n${green("- Dérivées de $u^n$, $\\sqrt{u}$ et $f(ax+b)$ :")}`,
          evalEnseignant: "- Faire dériver des fonctions rationnelles, irrationnelles et trigonométriques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $f'(x)$ en précisant le domaine de dérivabilité pour :\n` +
            "1) $f_1(x) = \\frac{2x - 1}{x^2 + 1}$ ; $\\quad$ 2) $f_2(x) = \\sqrt{x^2 - 4x + 5}$ ; $\\quad$ 3) $f_3(x) = (3x - 2)^4$ ; $\\quad$ 4) $f_4(x) = \\cos(2x - \\frac{\\pi}{3})$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Fonctions dérivées usuelles et opérations :")}`,
          `<table class="fiche-table"><thead><tr><th>Fonction $f(x)$</th><th>Dérivée $f'(x)$</th><th>Domaine de dérivabilité</th></tr></thead><tbody>` +
            `<tr><td>$k$ ; $x^n$ ($n\\in\\mathbb{Z}^*$)</td><td>$0$ ; $n\\, x^{n-1}$</td><td>$\\mathbb{R}$ (ou $\\mathbb{R}^*$ si $n<0$)</td></tr>` +
            `<tr><td>$\\sqrt{x}$ ; $\\sqrt{u(x)}$</td><td>$\\frac{1}{2\\sqrt{x}}$ ; $\\frac{u'(x)}{2\\sqrt{u(x)}}$</td><td>$]0;+\\infty[$ ; $\\{x \\mid u(x) > 0\\}$</td></tr>` +
            `<tr><td>$\\sin x$ ; $\\cos x$ ; $\\tan x$</td><td>$\\cos x$ ; $-\\sin x$ ; $1+\\tan^2 x$</td><td>$\\mathbb{R}$ ; $\\mathbb{R}\\setminus\\{\\frac{\\pi}{2}+k\\pi\\}$</td></tr>` +
            `<tr><td>$u \\cdot v$ ; $\\frac{u}{v}$ ; $u^n$ ; $f(ax+b)$</td><td>$u'v+uv'$ ; $\\frac{u'v-uv'}{v^2}$ ; $nu'u^{n-1}$ ; $af'(ax+b)$</td><td>Là où $u, v$ dérivables ($v\\neq 0$)</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Que dire de la tangente en un sommet de parabole ?",
          tissageEnseignant:
            "- Relier le signe de $f'(x)$ sur un intervalle $I$ au sens de variation de $f$\n- Énoncer la condition nécessaire et suffisante d'extremum local en un point intérieur",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Variations et extrema d'une fonction :")}\n${green("- Lien entre signe de $f'$ et monotonie :")}\n${green("- Extrema et application aux inégalités :")}`,
          evalEnseignant: "- Faire dresser le tableau de variations complet d'une fonction rationnelle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^2 + 3}{x + 1}$ définie sur $D_f = \\mathbb{R} \\setminus \\{-1\\}$.\n` +
            "1) Calculer $f'(x)$, étudier son signe et dresser le tableau de variations complet de $f$ (avec les limites).\n" +
            "2) Préciser les extrema locaux de $f$.\n" +
            "3) En déduire que pour tout $x > 0$, $\\sin x \\le x$ (via l'étude de $g(x) = x - \\sin x$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. Dérivée, sens de variation et extrema :")}`,
          `${green("1) Théorème de monotonie :")} Soit $f$ dérivable sur un intervalle $I$ :\n` +
            "• $f$ est croissante (resp. décroissante) sur $I$ ssi $\\forall x \\in I$, $f'(x) \\ge 0$ (resp. $f'(x) \\le 0$).\n" +
            "• Si $f'$ est strictement positive (resp. négative) sauf éventuellement en des points isolés où $f'(x)=0$, alors $f$ est strictement croissante (resp. décroissante) sur $I$.",
          `${green("2) Extrema locaux :")} Si $f$ est dérivable sur un ouvert $I$ et si $f'$ s'annule en $x_0 \\in I$ en **changeant de signe**, alors $f(x_0)$ est un **extremum local** de $f$ (et la tangente en $x_0$ est horizontale : $y = f(x_0)$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Étudier la dérivabilité de $f(x) = x\\sqrt{x - 1}$ en $1^+$ et donner l'équation de la tangente en $x_0 = 2$.`,
          `${blue("Exercice 2 :")} Dériver $g(x) = \\frac{2x^2 - 3x + 1}{x - 2}$ et $h(x) = \\sin^2(3x)$ sur leur ensemble de dérivabilité.`,
          `${blue("Exercice 3 :")} Dresser le tableau de variations de $f(x) = x + \\frac{4}{x}$ sur $\\mathbb{R}^*$ et trouver ses extrema locaux.`,
          `${blue("Exercice 4 :")} Montrer que la fonction $u(x) = x^3 - 3x + 5$ admet un minimum sur $[0; +\\infty[$ et en déduire que $\\forall x \\ge 0,\\; x^3 + 5 \\ge 3x$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien préciser l'intervalle d'étude pour le lien entre signe de $f'$ et variations (jamais sur une réunion disjointe d'intervalles).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-04 : Représentation graphique (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Représentation graphique",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer toutes les branches infinies d'une courbe (asymptotes verticales, horizontales, obliques et branches paraboliques).\n- Étudier la concavité, la convexité et les points d'inflexion à l'aide de $f''$.\n- Conduire une étude complète et tracer avec soin la courbe représentative.",
    programContents:
      "- Asymptotes horizontales, verticales et obliques ($y = ax + b$).\n- Branches paraboliques de direction $(Ox)$, $(Oy)$ ou la droite $y = ax$.\n- Concavité, convexité, point d'inflexion via $f''$ ; éléments de symétrie et plan d'étude complet d'une fonction.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la représentation graphique couronne l'étude des limites et de la dérivation : les élèves doivent systématiquement analyser les branches infinies, les tangentes remarquables, les symétries éventuelles et la concavité avant le tracé soigné de $\\mathcal{C}_f$.",
    prerequisites: "- Limites et dérivation (1BAC Sc. Exp S2).",
    extensions: "- Étude complète des fonctions (2BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est l'interprétation géométrique de $\\lim_{x\\to 2} f(x) = +\\infty$ et $\\lim_{x\\to +\\infty} f(x) = 3$ ?",
          tissageEnseignant:
            "- Construire le schéma décisionnel complet des branches infinies :\n  1) Asymptotes verticale et horizontale\n  2) Calcul de $\\lim_{x\\to\\pm\\infty} \\frac{f(x)}{x}$ : $0$, $\\pm\\infty$, ou $a \\neq 0$ puis $\\lim [f(x) - ax]$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Asymptotes et branches infinies :")}\n${green("- Asymptotes V, H, obliques et branches paraboliques :")}`,
          evalEnseignant: "- Faire identifier les asymptotes et branches paraboliques sur 4 fonctions types",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer toutes les branches infinies des courbes des fonctions suivantes :\n` +
            "1) $f_1(x) = \\frac{2x^2 - 3x + 2}{x - 1}$ (écrire $f_1(x) = ax + b + \\frac{c}{x-1}$) ;\n" +
            "2) $f_2(x) = x\\sqrt{x}$ et $f_3(x) = \\sqrt{x + 2}$ en $+\\infty$ ;\n" +
            "3) $f_4(x) = 2x - \\sqrt{x}$ en $+\\infty$.",
          `${red("Application :")} Montrer que la droite $(D): y = 2x - 1$ est asymptote oblique à $\\mathcal{C}_f$ avec $f(x) = \\frac{2x^2 - 3x + 4}{x - 1}$ et étudier la position relative de $\\mathcal{C}_f$ et $(D)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Asymptotes et branches infinies :")}`,
          `${green("1) Asymptotes verticale et horizontale :")}\n` +
            "• Si $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty$, la droite **$x = a$** est **asymptote verticale**.\n" +
            "• Si $\\lim_{x\\to \\pm\\infty} f(x) = b \\in \\mathbb{R}$, la droite **$y = b$** est **asymptote horizontale** au voisinage de $\\pm\\infty$.",
          `${green("2) Branches infinies lorsque $\\lim_{x\\to \\pm\\infty} f(x) = \\pm\\infty$ :")}\n` +
            "On calcule **$\\lim_{x\\to \\pm\\infty} \\frac{f(x)}{x}$** :\n" +
            "• Si $= 0$ : **branche parabolique** de direction l'axe des abscisses $(Ox)$.\n" +
            "• Si $= \\pm\\infty$ : **branche parabolique** de direction l'axe des ordonnées $(Oy)$.\n" +
            "• Si $= a \\in \\mathbb{R}^*$, on calcule $\\lim_{x\\to \\pm\\infty} [f(x) - ax]$ :\n" +
            "  - si $= b \\in \\mathbb{R}$, la droite **$y = ax + b$** est **asymptote oblique** ;\n" +
            "  - si $= \\pm\\infty$, **branche parabolique** de direction la droite $y = ax$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle différence d'allure entre la courbe de $x^2$ et celle de $\\sqrt{x}$ sur $[0; +\\infty[$ ?",
          tissageEnseignant:
            "- Définir concavité, convexité et point d'inflexion à l'aide du signe de la dérivée seconde $f''$\n- Rappeler les éléments de symétrie ($x=a$ axe de symétrie, $\\Omega(a;b)$ centre de symétrie)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Concavité, inflexion et symétries :")}\n${green("- Signe de $f''$ et point d'inflexion :")}\n${green("- Axe et centre de symétrie :")}`,
          evalEnseignant: "- Faire trouver les intervalles de convexité/concavité et les points d'inflexion",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 - 3x^2 + 2$.\n` +
            "1) Calculer $f'(x)$ et $f''(x)$, étudier la concavité de $\\mathcal{C}_f$ et déterminer le point d'inflexion $I$.\n" +
            "2) Vérifier que $I(1; 0)$ est un centre de symétrie de $\\mathcal{C}_f$ en calculant $f(2 - x) + f(x)$.",
          `${red("Application :")} Montrer que la droite $x = 2$ est un axe de symétrie de la courbe de $g(x) = \\frac{1}{(x-2)^2 + 1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Concavité, points d'inflexion et éléments de symétrie :")}`,
          `${green("1) Concavité et point d'inflexion :")} Soit $f$ deux fois dérivable sur un intervalle $I$ :\n` +
            "• Si $\\forall x \\in I$, $f''(x) \\ge 0$ : $\\mathcal{C}_f$ est **convexe** (au-dessus de ses tangentes).\n" +
            "• Si $\\forall x \\in I$, $f''(x) \\le 0$ : $\\mathcal{C}_f$ est **concave** (en dessous de ses tangentes).\n" +
            "• Si $f''$ s'annule et **change de signe** en $x_0$, $I(x_0; f(x_0))$ est un **point d'inflexion** (la courbe traverse sa tangente).",
          `${green("2) Éléments de symétrie :")} (avec $x \\in D_f \\iff 2a - x \\in D_f$)\n` +
            "• Axe de symétrie $x = a$ : $f(2a - x) = f(x)$.\n" +
            "• Centre de symétrie $\\Omega(a; b)$ : $f(2a - x) + f(x) = 2b$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Citer dans l'ordre les étapes d'une étude complète de fonction",
          tissageEnseignant:
            "- Conduire une étude complète pas à pas et tracer avec soin asymptotes, tangentes et points remarquables",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Plan d'étude et tracé d'une courbe :")}`,
          evalEnseignant: "- Vérifier la cohérence du tableau de variations avec le tracé graphique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Conduire l'étude complète et tracer $\\mathcal{C}_f$ pour $f(x) = \\frac{x^3}{x^2 - 1}$ :\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x^3/(x^2 - 1), asymptote oblique y=x et asymptotes x = +-1",
              xMin: -4.5,
              xMax: 4.5,
              yMin: -6,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "x^3 / (x^2 - 1)", label: "Cf", color: "#2563eb" },
                { expr: "x", label: "y=x", color: "#dc2626", dashed: true },
              ],
            }) +
            "1) Domaine, parité et limites aux bornes.\n" +
            "2) Montrer que $y = x$ est asymptote oblique et étudier $f'(x) = \\frac{x^2(x^2-3)}{(x^2-1)^2}$.\n" +
            "3) Dresser le tableau de variations et tracer $\\mathcal{C}_f$ avec les extrema en $\\pm\\sqrt{3}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Plan d'étude d'une fonction numérique :")}`,
          `${green("Les 6 étapes systématiques :")}\n` +
            "1. Ensemble de définition $D_f$, parité / périodicité / symétrie.\n" +
            "2. Limites aux bornes de $D_f$ et détermination de toutes les **branches infinies**.\n" +
            "3. Calcul de $f'(x)$, étude de son signe et **tableau de variations** complet.\n" +
            "4. Calcul éventuel de $f''(x)$ (concavité et points d'inflexion).\n" +
            "5. Points d'intersection avec les axes et tangentes particulières.\n" +
            "6. Tracé soigné (asymptotes en pointillés, tangentes horizontales aux extrema, points clés).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Étudier et tracer la courbe de $f(x) = x - 1 + \\frac{4}{x - 2}$.`,
          `${blue("Exercice 2 :")} Étudier les variations, la concavité, le point d'inflexion et tracer $\\mathcal{C}_g$ pour $g(x) = x^3 - 3x + 1$.`,
          `${blue("Exercice 3 :")} Soit $h(x) = \\sqrt{x^2 - 2x}$. Déterminer $D_h$, ses asymptotes obliques en $+\\infty$ et $-\\infty$, ses variations et sa courbe.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ce que la courbe ne coupe pas les asymptotes verticales et tende progressivement vers les asymptotes horizontales/obliques.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-05 : Vecteurs de l'espace (4h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Vecteurs de l'espace",
    duration: "4h",
    textbook: TEXTBOOK,
    capacities:
      "- Étendre les opérations vectorielles à l'espace.\n- Reconnaître et démontrer la colinéarité et la coplanarité de vecteurs et de quatre points dans l'espace.",
    programContents:
      "- Extension des vecteurs du plan à l'espace (égalité, somme, produit par un réel, relation de Chasles).\n- Colinéarité de deux vecteurs ; caractérisation vectorielle d'une droite de l'espace.\n- Coplanarité de trois vecteurs et caractérisation vectorielle d'un plan $(A; \\vec{u}; \\vec{v})$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, ce court chapitre (4h) assure la transition entre la géométrie vectorielle plane (TC) et la géométrie analytique de l'espace (chapitre suivant). Travailler sur des solides usuels (cube, parallélépipède, tétraèdre) pour démontrer alignement, parallélisme et coplanarité.",
    prerequisites: "- Géométrie dans l'espace (TC) et calcul vectoriel dans le plan.",
    extensions: "- Géométrie analytique de l'espace (1BAC S2) et produit scalaire dans l'espace (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "1 h 30",
        planification: makePlanif({
          warmup: "- Comment exprimer l'alignement de trois points $A, B, C$ avec des vecteurs ?",
          tissageEnseignant:
            "- Étendre les opérations vectorielles et la colinéarité à l'espace\n- Caractériser une droite $D(A;\\vec{u})$ et montrer le parallélisme de deux droites de l'espace",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Calcul vectoriel et colinéarité dans l'espace :")}\n${green("- Règles de calcul et droite $D(A;\\vec{u})$ :")}`,
          evalEnseignant: "- Faire démontrer un alignement ou un parallélisme dans un tétraèdre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un tétraèdre. On note $I, J, K, L$ les milieux respectifs des arêtes $[AB], [BC], [CD]$ et $[DA]$.\n` +
            "1) Exprimer $\\overrightarrow{IJ}$ et $\\overrightarrow{LK}$ en fonction de $\\overrightarrow{AC}$.\n" +
            "2) En déduire la nature du quadrilatère $IJKL$.",
          `${red("Application :")} Dans un parallélépipède $ABCDEFGH$, soit $M$ tel que $\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AG}$ et $N$ le centre de la face $EFGH$. Montrer que $\\overrightarrow{EM}$ et $\\overrightarrow{EC}$ ou que $E, M, N$? Vérifier la relation de colinéarité sur $\\overrightarrow{EN}$ et $\\overrightarrow{EM}$ ($\\overrightarrow{EM} = \\frac{2}{3}\\overrightarrow{EN}$).`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Opérations vectorielles et colinéarité dans l'espace :")}`,
          `${green("1) Extension des règles :")} La relation de Chasles ($\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$), les opérations sur les combinaisons linéaires et la colinéarité s'étendent à l'identique dans l'espace.\n` +
            "• Deux vecteurs $\\vec{u}, \\vec{v}$ sont **colinéaires** s'il existe $k\\in\\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$ (ou $\\vec{u}=\\vec{0}$).\n" +
            "• La droite $D(A;\\vec{u})$ est l'ensemble des points $M$ de l'espace tels que $\\overrightarrow{AM} = t\\vec{u}$ ($t \\in \\mathbb{R}$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "1 h 30",
        planification: makePlanif({
          warmup: "- Un vecteur peut-il toujours s'écrire comme combinaison linéaire de deux vecteurs non colinéaires dans l'espace ?",
          tissageEnseignant:
            "- Définir la coplanarité de trois vecteurs : $\\vec{w} = \\alpha\\vec{u} + \\beta\\vec{v}$\n- Caractériser un plan $P(A;\\vec{u};\\vec{v})$ et démontrer la coplanarité de quatre points ou le parallélisme droite/plan",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Vecteurs coplanaires et plan dans l'espace :")}\n${green("- Coplanarité et caractérisation de $P(A;\\vec{u};\\vec{v})$ :")}`,
          evalEnseignant: "- Faire vérifier qu'un vecteur s'exprime comme combinaison linéaire de deux autres dans un cube",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCDEFGH$ un cube.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Cube ABCDEFGH : vecteurs coplanaires et droite parallèle à un plan",
              xRange: [-1, 5.2],
              yRange: [-1, 5],
              ggbCommands: [
                "A=(0,0)",
                "B=(2.8,0)",
                "C=(3.8,1.1)",
                "D=(1,1.1)",
                "E=(0,2.8)",
                "F=(2.8,2.8)",
                "G=(3.8,3.9)",
                "H=(1,3.9)",
                "Segment(A,B)",
                "Segment(B,C)",
                "Segment(C,D)",
                "Segment(D,A)",
                "Segment(E,F)",
                "Segment(F,G)",
                "Segment(G,H)",
                "Segment(H,E)",
                "Segment(A,E)",
                "Segment(B,F)",
                "Segment(C,G)",
                "Segment(D,H)",
                "Segment(A,C)",
                "Segment(E,G)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(E,true)",
                "ShowLabel(G,true)",
              ],
            }) +
            "1) Montrer que $\\overrightarrow{EG}$ est combinaison linéaire de $\\overrightarrow{AB}$ et $\\overrightarrow{AD}$. Que déduire pour $(EG)$ et $(ABC)$ ?\n" +
            "2) Soit $I$ le milieu de $[BF]$. Les points $A, C, H$ et $I$ sont-ils coplanaires ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Coplanarité de vecteurs et de points :")}`,
          `${green("1) Plan engendré :")} Un plan $P(A; \\vec{u}; \\vec{v})$ ($\vec{u}, \\vec{v}$ non colinéaires) est l'ensemble des points $M$ tels que **$\\overrightarrow{AM} = x\\vec{u} + y\\vec{v}$** ($x, y \\in \\mathbb{R}$).\n` +
            "• Quatre points $A, B, C, D$ (avec $A, B, C$ non alignés) sont **coplanaires** ssi $\\overrightarrow{AD}$ est combinaison linéaire de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$.\n" +
            "• Trois vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** ssi il existe $(\\alpha, \\beta, \\gamma) \\neq (0,0,0)$ tel que $\\alpha\\vec{u} + \\beta\\vec{v} + \\gamma\\vec{w} = \\vec{0}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Dans un tétraèdre $ABCD$, on pose $\\overrightarrow{AE} = \\frac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{AF} = \\overrightarrow{AD} - \\frac{1}{2}\\overrightarrow{AB}$. Exprimer $\\overrightarrow{EF}$ en fonction de $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$.`,
          `${blue("Exercice 2 :")} Dans le cube $ABCDEFGH$, montrer que la droite $(FD)$ et les vecteurs $\\overrightarrow{AC}, \\overrightarrow{BG}$ ne sont pas coplanaires.`,
          `${blue("Exercice 3 :")} Montrer que les points $I$ (milieu de $[AB]$), $J$ (milieu de $[AC]$) et $K, L$ tels que $\\overrightarrow{DK} = \\frac{1}{3}\\overrightarrow{DB}$ et $\\overrightarrow{DL} = \\frac{1}{3}\\overrightarrow{DC}$ sont coplanaires.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien vérifier au préalable que les deux vecteurs générateurs du plan ne sont pas colinéaires.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-06 : Géométrie analytique de l'espace (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie analytique de l'espace",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les coordonnées d'un point ou d'un vecteur dans un repère de l'espace.\n- Écrire une représentation paramétrique d'une droite et d'un plan, et déterminer l'équation cartésienne d'un plan.\n- Étudier analytiquement le parallélisme et l'intersection de droites et plans.",
    programContents:
      "- Repère de l'espace $(O;\\vec{i};\\vec{j};\\vec{k})$, coordonnées d'un point, d'un vecteur, du milieu ; condition de colinéarité et déterminant de trois vecteurs (coplanarité).\n- Représentations paramétriques d'une droite et d'un plan ; équation cartésienne d'un plan ($ax + by + cz + d = 0$).\n- Positions relatives : parallélisme et intersection de deux droites, d'une droite et d'un plan, de deux plans.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sc. Exp, la géométrie analytique en 1ère année repose sur les coordonnées, le déterminant de trois vecteurs et les systèmes linéaires (sans produit scalaire dans l'espace ni produit vectoriel ni sphère, qui sont au programme de 2BAC).",
    prerequisites: "- Vecteurs de l'espace (1BAC Sc. Exp S2) et systèmes linéaires.",
    extensions: "- Produit scalaire dans l'espace, sphère et distances (2BAC Sc. Exp).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment tester la colinéarité de deux vecteurs dans le plan à l'aide des coordonnées ?",
          tissageEnseignant:
            "- Définir les coordonnées dans un repère de l'espace $(O;\\vec{i};\\vec{j};\\vec{k})$\n- Énoncer le test de colinéarité (annulation des 3 déterminants extraits) et le déterminant d'ordre 3 pour tester la coplanarité",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Coordonnées, colinéarité et coplanarité :")}\n${green("- Coordonnées dans l'espace et colinéarité :")}\n${green("- Déterminant de 3 vecteurs :")}`,
          evalEnseignant: "- Faire tester si 3 points sont alignés et si 4 points sont coplanaires",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O;\\vec{i};\\vec{j};\\vec{k})$, on donne $A(1; 0; 2)$, $B(3; -2; 4)$, $C(2; 1; 1)$ et $D(0; 3; -1)$.\n` +
            "1) Calculer $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ; sont-ils colinéaires ?\n" +
            "2) Calculer $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$ par développement ou règle de Sarrus. Que conclure ?",
          `${red("Application :")} Pour quelle valeur de $m$ les vecteurs $\\vec{u}(1; 2; -1)$, $\\vec{v}(2; 1; 3)$ et $\\vec{w}(1; m; 8)$ sont-ils coplanaires ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Coordonnées, colinéarité et coplanarité analytique :")}`,
          `${green("1) Coordonnées et colinéarité :")} Pour $A(x_A; y_A; z_A)$ et $B(x_B; y_B; z_B)$, $\\overrightarrow{AB}(x_B-x_A; y_B-y_A; z_B-z_A)$.\n` +
            "Deux vecteurs $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ sont **colinéaires** ssi les trois déterminants extraits sont nuls : $xy'-x'y = 0$, $xz'-x'z = 0$ et $yz'-y'z = 0$ (proportionnalité des coordonnées).",
          `${green("2) Déterminant et coplanarité :")} Soient $\\vec{u}(x;y;z)$, $\\vec{v}(x';y';z')$, $\\vec{w}(x'';y'';z'')$ :\n` +
            "$$\\det(\\vec{u},\\vec{v},\\vec{w}) = x(y'z'' - y''z') - y(x'z'' - x''z') + z(x'y'' - x''y')$$\n" +
            "• $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** ssi **$\\det(\\vec{u},\\vec{v},\\vec{w}) = 0$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment passer d'une représentation paramétrique d'une droite du plan à son équation cartésienne ?",
          tissageEnseignant:
            "- Écrire une représentation paramétrique d'une droite $D(A;\\vec{u})$ et d'un plan $P(A;\\vec{u};\\vec{v})$\n- Obtenir l'équation cartésienne $ax+by+cz+d=0$ d'un plan via $\\det(\\overrightarrow{AM},\\vec{u},\\vec{v}) = 0$\n- Étudier les intersections (droite/plan, deux plans, deux droites) via systèmes linéaires",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Représentations paramétriques, équation d'un plan et intersections :")}`,
          evalEnseignant: "- Faire trouver l'équation d'un plan par 3 points et l'intersection d'une droite et d'un plan",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(1; 0; -1)$, $B(2; 1; 0)$ et $C(0; 2; 1)$.\n` +
            "1) Écrire une représentation paramétrique du plan $(ABC)$, puis déterminer son équation cartésienne.\n" +
            "2) Soit $(D)$ la droite passant par $E(3; -1; 2)$ et dirigée par $\\vec{u}(1; 2; -1)$. Déterminer $(D) \\cap (ABC)$.",
          `${red("Application :")} Étudier l'intersection des deux plans $(P_1): x + 2y - z + 1 = 0$ et $(P_2): 2x - y + z - 3 = 0$ en donnant une représentation paramétrique de leur droite d'intersection.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Droite, plan et positions relatives :")}`,
          `${green("1) Représentations d'une droite et d'un plan :")}\n` +
            "• **Droite $D(A;\\vec{u})$ :** $\\begin{cases} x = x_A + at \\\\ y = y_A + bt \\\\ z = z_A + ct \\end{cases}$ ($t \\in \\mathbb{R}$).\n" +
            "• **Plan $P(A;\\vec{u};\\vec{v})$ :** $\\begin{cases} x = x_A + at + a's \\\\ y = y_A + bt + b's \\\\ z = z_A + ct + c's \\end{cases}$ ($t, s \\in \\mathbb{R}$).\n" +
            "• **Équation cartésienne d'un plan :** $ax + by + cz + d = 0$ avec $(a,b,c) \\neq (0,0,0)$, obtenue par $\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$.",
          `${green("2) Positions relatives :")}\n` +
            "• Deux plans $ax+by+cz+d=0$ et $a'x+b'y+c'z+d'=0$ sont **parallèles** ssi $(a,b,c)$ et $(a',b',c')$ sont proportionnels ; sinon ils sont sécants suivant une droite.\n" +
            "• Pour trouver $D \\cap P$, on injecte les équations paramétriques de $D$ dans $ax+by+cz+d=0$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Vérifier que $A(1;1;0)$, $B(2;0;1)$ et $C(0;2;1)$ définissent un plan et trouver son équation cartésienne.`,
          `${blue("Exercice 2 :")} Soit $(P) : 2x - y + 3z - 4 = 0$ et $(D) : x = 1 + t,\\; y = 2 - t,\\; z = 1 - t$ ($t\\in\\mathbb{R}$). Montrer que $(D)$ perce $(P)$ en un point $I$ dont on calculera les coordonnées.`,
          `${blue("Exercice 3 :")} Montrer que les plans $(P_1): x + y - 2z + 3 = 0$ et $(P_2): -2x - 2y + 4z + 1 = 0$ sont strictement parallèles.`,
          `${blue("Exercice 4 :")} Donner une représentation paramétrique de la droite d'intersection des plans $x + y + z - 2 = 0$ et $2x - y + z + 1 = 0$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ne pas utiliser de vecteur normal à un plan de l'espace en 1BAC (produit scalaire dans l'espace vu en 2BAC).",
        ].join("<br><br>")
      ),
    ],
  },
];
