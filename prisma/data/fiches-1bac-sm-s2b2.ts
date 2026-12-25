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
const TEXTBOOK = "Al Moufid / Dimamaths en Mathématiques 1BAC SM";

export const FICHES_1BAC_SM_S2B2: FicheSeedRecord[] = [
  // =========================================================================
  // 1SM-S2-16 : Produit scalaire dans l'espace (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Produit scalaire dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique $\\vec{u}\\cdot\\vec{v} = xx'+yy'+zz'$ et la norme $\\|\\vec{u}\\|$ dans un repère orthonormé de l'espace.\n- Utiliser le vecteur normal $\\vec{n}(a; b; c)$ pour déterminer l'équation d'un plan, l'orthogonalité et la distance d'un point à un plan $d(A, (P)) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$.\n- Déterminer l'équation cartésienne d'une sphère $(x-a)^2+(y-b)^2+(z-c)^2=R^2$ (ou $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$) et reconnaître $x^2+y^2+z^2+ax+by+cz+d=0$.\n- Étudier les positions relatives d'une sphère avec un plan (plan tangent, cercle d'intersection avec rayon $r = \\sqrt{R^2 - d^2}$) et avec une droite.",
    programContents:
      "- Produit scalaire dans l'espace, expression analytique et norme.\n- Vecteur normal à un plan et distance d'un point à un plan.\n- Étude analytique de la sphère.\n- Positions relatives sphère–plan et sphère–droite.",
    pedagogicalGuidelines:
      "Faire le parallèle complet avec le chapitre « Produit scalaire dans le plan » (S1) : remplacement du cercle par la sphère et de la droite par le plan. Insister sur le calcul du centre $H$ et du rayon $r = \\sqrt{R^2 - d^2}$ du cercle d'intersection d'une sphère et d'un plan sécant.",
    prerequisites:
      "- Produit scalaire dans le plan et géométrie analytique de l'espace (1BAC SM).",
    extensions:
      "- Produit vectoriel (1BAC SM) et géométrie analytique au Baccalauréat (2BAC SM / PC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Dans le plan, quel vecteur est normal à $2x - 3y + 5 = 0$ ? Qu'en déduit-on dans l'espace ?",
          tissageEnseignant:
            "- Définir le produit scalaire dans l'espace et son expression analytique $xx'+yy'+zz'$ dans un repère orthonormé\n- Caractériser un plan par un point $A$ et un vecteur normal $\\vec{n}(a;b;c)$, puis démontrer la distance $d(A, (P))$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit scalaire dans l'espace :")}\n${red("II. Vecteur normal à un plan et distance point–plan :")}`,
          evalEnseignant:
            "- Faire déterminer des équations de plans médiateurs/perpendiculaires et des projetés orthogonaux $H$",
        }),
        tissageEvaluation: [`${red("Activité :")} Dans un R.O.N. $(O;\\vec{i};\\vec{j};\\vec{k})$, soit $(P)$ passant par $A(x_A; y_A; z_A)$ de vecteur normal $\\vec{n}(a; b; c)$.\n` +
            "1) Traduire $\\overrightarrow{AM}\\cdot\\vec{n} = 0$ en coordonnées.\n" +
            "2) En considérant le projeté orthogonal $H$ de $M_0$ sur $(P)$, démontrer que $M_0H = \\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$."].join("<br><br>"),
        cours: [`${red("I. Produit scalaire dans l'espace :")}`,
          `${green("Définition & Expression analytique :")} Dans un R.O.N. $(O;\\vec{i};\\vec{j};\\vec{k})$, pour $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ :\n` +
            "• $\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\vec{u},\\vec{v}) = xx' + yy' + zz'$ ;\n" +
            "• $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$ et $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' + zz' = 0$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 1 :")} 1) Donner l'équation du plan $(P)$ passant par $A(1; -2; 3)$ et normal à $\\vec{n}(2; -1; 4)$.\n` +
            "2) Calculer $d(B, (P))$ pour $B(4; 0; -1)$, puis déterminer les coordonnées du projeté orthogonal $H$ de $B$ sur $(P)$."].join("<br><br>"),
        cours: [`${red("II. Vecteur normal à un plan et distance :")}`,
          `${green("Propriétés :")} • Le plan $(P) : ax + by + cz + d = 0$ admet pour **vecteur normal** $\\vec{n}(a; b; c)$ *(orthogonal à tout vecteur du plan)*.\n` +
            "• $(P) \\perp (P') \\iff \\vec{n}\\cdot\\vec{n'} = 0$ ; $(P) // (P') \\iff \\vec{n}$ et $\\vec{n'}$ sont colinéaires.\n" +
            "• **Distance d'un point $A(x_A; y_A; z_A)$ à $(P)$ :**\n" +
            "$$d(A, (P)) = \\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$$",
          `${green("Démonstration (Distance) :")} La droite $(AH)$ est dirigée par $\\vec{n}$, donc $\\overrightarrow{HA} = t\\vec{n}$ et $d(A,(P)) = |t|\\|\\vec{n}\\|$. Or $\\overrightarrow{HA}\\cdot\\vec{n} = t\\|\\vec{n}\\|^2 = ax_A+by_A+cz_A - (ax_H+by_H+cz_H) = ax_A+by_A+cz_A+d$, d'où $|t| = \\frac{|ax_A+by_A+cz_A+d|}{\\|\\vec{n}\\|^2}$ et le résultat.`].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Rappeler l'équation d'un cercle de diamètre $[AB]$ et de centre $\\Omega(a;b)$",
          tissageEnseignant:
            "- Établir les équations d'une sphère (centre–rayon, diamètre $[AB]$, forme canonique) et son ensemble des points\n- Étudier les positions relatives sphère–plan ($d < R \\implies$ cercle d'intersection de centre $H$ et rayon $r=\\sqrt{R^2-d^2}$) et sphère–droite",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Étude analytique de la sphère :")}\n${red("IV. Positions relatives sphère–plan et sphère–droite :")}`,
          evalEnseignant:
            "- Faire trouver le centre et le rayon du cercle d'intersection sphère–plan, plan tangent et intersection sphère–droite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(\\mathcal{S})$ la sphère de centre $\\Omega(1; 2; -1)$ et de rayon $R = 5$, et $(P) : 2x + 2y + z - 8 = 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Coupe méridienne d'une sphère (S) et d'un plan sécant (P) : r^2 + d^2 = R^2",
              xRange: [-3, 3],
              yRange: [-2.6, 3.2],
              animation: {
                slider: "d",
                min: 0,
                max: 2.2,
                step: 0.1,
                defaultValue: 1.4,
                autoPlay: true,
                description: "Faire varier la distance d du plan (P) au centre Omega",
              },
              points: {
                Omega: { x: 0, y: 0, color: "#2563eb", offset: [-14, -10] },
                H: { x: 0, y: 1.4, color: "#dc2626", offset: [-12, 8] },
                M: { x: 1.72, y: 1.4, color: "#15803d", offset: [6, 6] },
              },
              circles: [{ center: "Omega", radius: 2.22, color: "#2563eb" }],
              lines: [{ through: ["H", "M"], color: "#dc2626" }],
              segments: [
                { from: "Omega", to: "H", color: "#dc2626" },
                { from: "Omega", to: "M", dashed: true, color: "#15803d" },
              ],
            }) +
            "1) Écrire l'équation cartésienne de $(\\mathcal{S})$, puis calculer $d = d(\\Omega, (P))$.\n" +
            "2) Vérifier que $(P)$ coupe $(\\mathcal{S})$ selon un cercle $(\\mathcal{C})$ dont on calculera le rayon $r = \\sqrt{R^2 - d^2}$ et le centre $H$ (projeté orthogonal de $\\Omega$ sur $(P)$).",
          `${red("Application 2 :")} 1) Montrer que $x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0$ est une sphère $(\\mathcal{S})$.\n` +
            "2) Déterminer l'équation du plan tangent à $(\\mathcal{S})$ au point $A(4; -1; 5)$ (ou parallèlement à $x+2y+2z=0$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. La sphère dans l'espace :")}`,
          `${green("Équations de $(\\mathcal{S}(\\Omega(a;b;c); R))$ :")}\n` +
            "• **Cartésienne :** $(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$.\n" +
            "• **Diamétrale ($[AB]$) :** $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0 \\iff (x-x_A)(x-x_B) + (y-y_A)(y-y_B) + (z-z_A)(z-z_B) = 0$.\n" +
            "• **Paramétrique :** $\\begin{cases} x = a + R\\sin\\varphi\\cos\\theta \\\\ y = b + R\\sin\\varphi\\sin\\theta \\\\ z = c + R\\cos\\varphi \\end{cases}$ *(avec $\\theta\\in\\mathbb{R}, \\varphi\\in[0;\\pi]$)*.\n" +
            "• **Forme développée :** $x^2+y^2+z^2+ax+by+cz+d=0$ est une sphère ssi $a^2+b^2+c^2 - 4d > 0$ *(rayon $\\frac{\\sqrt{a^2+b^2+c^2-4d}}{2}$)*.",
          `${red("IV. Positions relatives sphère–plan et sphère–droite :")}`,
          `${green("Sphère $(\\mathcal{S}(\\Omega; R))$ et Plan $(P)$ :")} Soit $d = d(\\Omega, (P))$ et $H$ le projeté orthogonal de $\\Omega$ sur $(P)$ :\n` +
            "• **Si $d > R$ :** $(P) \\cap (\\mathcal{S}) = \\emptyset$.\n" +
            "• **Si $d = R$ :** $(P)$ est **tangent** à $(\\mathcal{S})$ en $H$ *(et réciproquement, le plan tangent en $A \\in (\\mathcal{S})$ a pour équation $\\overrightarrow{AM}\\cdot\\overrightarrow{\\Omega A} = 0$)*.\n" +
            "• **Si $d < R$ :** $(P) \\cap (\\mathcal{S})$ est le **cercle** contenu dans $(P)$, de **centre $H$** et de **rayon $r = \\sqrt{R^2 - d^2}$**.\n" +
            `${green("Sphère et Droite $(D)$ :")} En injectant la représentation paramétrique de $(D)$ dans l'équation de $(\\mathcal{S})$, on obtient une équation du 2nd degré en $t$ ($\\Delta > 0 \\implies 2$ points ; $\\Delta = 0 \\implies$ tangente ; $\\Delta < 0 \\implies \\emptyset$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 16 : « Produit scalaire dans l'espace »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 16 : « Produit scalaire dans l'espace »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 16 : « Produit scalaire dans l'espace »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 16 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer l'équation de la sphère de diamètre $[AB]$ avec $A(1; -2; 3)$ et $B(5; 4; -1)$, puis vérifier si $O(0;0;0)$ est à l'intérieur ou à l'extérieur de la sphère.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $(\\mathcal{S}) : x^2+y^2+z^2-2x+4y-6z-11=0$ et $(P) : x - 2y + 2z - 5 = 0$.\n" +
            "  1) Montrer que $(P)$ coupe $(\\mathcal{S})$ selon un cercle $(\\mathcal{C})$ dont on précisera le centre $H$ et le rayon $r$.\n" +
            "  2) Déterminer les deux plans tangents à $(\\mathcal{S})$ parallèles à $(P)$.\n" +
            "• **Exercice 3 :** Étudier l'intersection de $(\\mathcal{S})$ avec la droite $D(E(5; 0; 1); \\vec{u}(1; -1; 2))$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Pour tout $m \\in \\mathbb{R}$, on considère $(\\mathcal{S}_m) : x^2+y^2+z^2 - 2mx + 2(m-1)y - 4z + 2m^2 - 2m = 0$.\n" +
            "  1) Discuter selon $m$ la nature de $(\\mathcal{S}_m)$. 2) Quel est le lieu géométrique des centres $\\Omega_m$ ?\n" +
            "  3) Montrer que lorsque $(\\mathcal{S}_m)$ est une sphère, elle coupe le plan $z = 2$ selon un cercle de rayon constant (ou déterminer $m$ pour qu'elle soit tangente au plan $xOy$).",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1SM-S2-17 : Produit vectoriel (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Produit vectoriel",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître l'orientation de l'espace (règle de la main droite, repère orthonormé direct $(O;\\vec{i};\\vec{j};\\vec{k})$).\n- Définir le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ (direction, sens, norme $\\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$) et maîtriser ses propriétés (antisymétrie $\\vec{v}\\wedge\\vec{u} = -\\vec{u}\\wedge\\vec{v}$, bilinéarité).\n- Calculer $\\vec{u} \\wedge \\vec{v}$ analytiquement dans un repère orthonormé direct.\n- Utiliser le produit vectoriel pour caractériser la colinéarité, déterminer un vecteur normal à $(ABC)$, calculer l'aire d'un triangle/parallélogramme et la distance d'un point à une droite $d(M, D(A; \\vec{u})) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$.",
    programContents:
      "- Orientation de l'espace et repère orthonormé direct.\n- Définition géométrique et propriétés du produit vectoriel $\\vec{u} \\wedge \\vec{v}$.\n- Expression analytique de $\\vec{u} \\wedge \\vec{v}$.\n- Applications : colinéarité, vecteur normal à $(ABC)$, aire d'un triangle et distance point–droite.",
    pedagogicalGuidelines:
      "Préciser soigneusement la convention d'orientation de la base orthonormée directe ($\\vec{i} \\wedge \\vec{j} = \\vec{k}$, permutation circulaire). Insister sur le double avantage du produit vectoriel : obtenir en un seul calcul un vecteur normal à $(ABC)$ et calculer $d(M, (AB)) = \\frac{\\|\\overrightarrow{AM} \\wedge \\overrightarrow{AB}\\|}{AB}$ sans chercher le projeté orthogonal $H$.",
    prerequisites:
      "- Géométrie analytique et produit scalaire dans l'espace (1BAC SM).",
    extensions:
      "- Géométrie dans l'espace au Baccalauréat (2BAC SM et PC/SVT).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment orienter un repère $(O; \\vec{i}; \\vec{j}; \\vec{k})$ à l'aide de la main droite ?",
          tissageEnseignant:
            "- Définir l'orientation de l'espace (règle de la main droite / bonhomme d'Ampère) et la définition géométrique de $\\vec{u} \\wedge \\vec{v}$\n- Établir les propriétés algébriques (antisymétrie, bilinéarité, colinéarité) et démontrer l'expression analytique de $\\vec{u} \\wedge \\vec{v}$ dans une base orthonormée directe",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Orientation de l'espace et définition de $\\vec{u} \\wedge \\vec{v}$ :")}\n${red("II. Propriétés algébriques et expression analytique :")}`,
          evalEnseignant:
            "- Faire calculer des produits vectoriels analytiquement et vérifier l'orthogonalité au couple $(\\vec{u}, \\vec{v})$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans une base orthonormée directe $(\\vec{i}, \\vec{j}, \\vec{k})$ où $\\vec{i}\\wedge\\vec{j}=\\vec{k}$, $\\vec{j}\\wedge\\vec{k}=\\vec{i}$ et $\\vec{k}\\wedge\\vec{i}=\\vec{j}$.\n` +
            "1) Que vaut $\\vec{j}\\wedge\\vec{i}$ et $\\vec{i}\\wedge\\vec{i}$ ?\n" +
            "2) Par bilinéarité et antisymétrie, développer $(x\\vec{i} + y\\vec{j} + z\\vec{k}) \\wedge (x'\\vec{i} + y'\\vec{j} + z'\\vec{k})$.",
          `${red("Application 1 :")} Soient $\\vec{u}(2; -1; 3)$ et $\\vec{v}(1; 4; -2)$.\n` +
            "1) Calculer $\\vec{w} = \\vec{u} \\wedge \\vec{v}$ puis vérifier que $\\vec{w}\\cdot\\vec{u} = 0$ et $\\vec{w}\\cdot\\vec{v} = 0$.\n" +
            "2) Calculer $\\sin(\\vec{u}, \\vec{v})$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition géométrique du produit vectoriel :")}`,
          `${green("Définition :")} Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs de l'espace orienté :\n` +
            "• Si $\\vec{u}$ et $\\vec{v}$ sont **colinéaires**, alors **$\\vec{u} \\wedge \\vec{v} = \\vec{0}$**.\n" +
            "• Sinon, $\\vec{w} = \\vec{u} \\wedge \\vec{v}$ est l'unique vecteur tel que :\n" +
            "  1) $\\vec{w} \\perp \\vec{u}$ et $\\vec{w} \\perp \\vec{v}$ *(direction normale au plan $(\\vec{u},\\vec{v})$)* ;\n" +
            "  2) $(\\vec{u}, \\vec{v}, \\vec{w})$ est une **base directe** *(règle de la main droite)* ;\n" +
            "  3) **$\\|\\vec{u} \\wedge \\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$** où $\\theta = \\widehat{(\\vec{u}, \\vec{v})} \\in ]0; \\pi[$.",
          `${red("II. Propriétés algébriques et expression analytique :")}`,
          `${green("Propriétés :")} • **Antisymétrie :** $\\vec{v} \\wedge \\vec{u} = -(\\vec{u} \\wedge \\vec{v})$ *(Attention : non commutatif !)*.\n` +
            "• **Bilinéarité :** $(\\alpha\\vec{u} + \\beta\\vec{v}) \\wedge \\vec{w} = \\alpha(\\vec{u}\\wedge\\vec{w}) + \\beta(\\vec{v}\\wedge\\vec{w})$.\n" +
            "• **Expression analytique (R.O.N.D) :** Pour $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ :\n" +
            "$$\\vec{u} \\wedge \\vec{v} = \\begin{vmatrix} y & y' \\\\ z & z' \\end{vmatrix}\\vec{i} - \\begin{vmatrix} x & x' \\\\ z & z' \\end{vmatrix}\\vec{j} + \\begin{vmatrix} x & x' \\\\ y & y' \\end{vmatrix}\\vec{k} = \\begin{pmatrix} yz' - zy' \\\\ zx' - xz' \\\\ xy' - yx' \\end{pmatrix}$$",
          `${green("Remarque (Produit mixte) :")} $(\\vec{u} \\wedge \\vec{v}) \\cdot \\vec{w} = \\det(\\vec{u}, \\vec{v}, \\vec{w})$ : sa valeur absolue est le **volume du parallélépipède** construit sur $\\vec{u}, \\vec{v}, \\vec{w}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle relation géométrique relie $\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$ à l'aire du triangle $ABC$ ?",
          tissageEnseignant:
            "- Démontrer les 4 applications géométriques majeures : colinéarité/alignement, vecteur normal à $(ABC)$, aire d'un triangle/parallélogramme et distance d'un point à une droite $d(M, D(A;\\vec{u}))$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Applications géométriques du produit vectoriel :")}\n${green("- Vecteur normal à un plan $(ABC)$ et aire :")}\n${green("- Distance d'un point à une droite :")}`,
          evalEnseignant:
            "- Faire résoudre un problème complet combinant sphère, plan $(ABC)$, aire de $ABC$, volume d'un tétraèdre et distance point–droite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $D(A; \\vec{u})$ une droite et $M$ un point quelconque de l'espace, de projeté orthogonal $H$ sur $(D)$.` +
            ggbBlock({
              type: "geometry",
              title: "Produit vectoriel u ∧ v et orientation directe",
              caption: "Vecteur normal $\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ orthogonal au plan $(ABC)$ ; $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\vec{n}\\|$",
              xRange: [-1, 4.5],
              yRange: [-0.8, 3.6],
              showGrid: false,
              showAxes: false,
              points: {
                A: { x: 0, y: 0, color: "#1e293b", offset: [-12, -10] },
                B: { x: 3, y: 0, color: "#1e293b", offset: [6, -10] },
                C: { x: 1.2, y: 1.8, color: "#1e293b", offset: [-12, 8] },
                D: { x: 4.2, y: 1.8, color: "#64748b", offset: [6, 8] },
                N: { x: 0, y: 3.1, label: "AB∧AC", color: "#dc2626", offset: [8, 0] },
              },
              polygons: [{ points: ["A", "B", "D", "C"], fill: "#dbeafe", fillOpacity: 0.45, stroke: "#2563eb" }],
              vectors: [
                { from: "A", to: "B", color: "#2563eb" },
                { from: "A", to: "C", color: "#059669" },
                { from: "A", to: "N", color: "#dc2626" },
              ],
              rightAngles: [{ a: "N", vertex: "A", c: "B" }],
            }) +
            "1) Écrire $\\overrightarrow{AM} = \\overrightarrow{AH} + \\overrightarrow{HM}$ et calculer $\\overrightarrow{AM} \\wedge \\vec{u}$.\n" +
            "2) En justifiant que $\\overrightarrow{AH} \\wedge \\vec{u} = \\vec{0}$ et $\\overrightarrow{HM} \\perp \\vec{u}$, démontrer que $MH = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$.",
          `${red("Application 2 :")} On donne $A(1; 0; 2)$, $B(2; 1; 0)$, $C(0; 3; 1)$ et $D(3; 2; 4)$.\n` +
            "1) Vérifier que $A, B, C$ ne sont pas alignés, donner l'équation du plan $(ABC)$ via $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$, puis calculer l'aire de $ABC$.\n" +
            "2) Calculer $d(D, (AB))$ et le volume du tétraèdre $ABCD$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Applications géométriques du produit vectoriel :")}`,
          `${green("1) Colinéarité et équation d'un plan $(ABC)$ :")}\n` +
            "• $A, B, C$ sont **alignés** $\\iff \\overrightarrow{AB} \\wedge \\overrightarrow{AC} = \\vec{0}$.\n" +
            "• Si $A, B, C$ ne sont pas alignés, **$\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$** est un vecteur normal non nul au plan $(ABC)$.",
          `${green("2) Aires et volume :")}\n` +
            "• **Aire du parallélogramme $ABDC$ :** $\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n" +
            "• **Aire du triangle $ABC$ :** $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n" +
            "• **Volume du tétraèdre $ABCD$ :** $V_{ABCD} = \\frac{1}{6}|(\\overrightarrow{AB} \\wedge \\overrightarrow{AC})\\cdot\\overrightarrow{AD}|$.",
          `${green("3) Distance d'un point $M$ à une droite $D(A; \\vec{u})$ :")}\n` +
            "$$d(M, D(A; \\vec{u})) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$$",
          `${green("Démonstration (Distance point–droite) :")} $\\overrightarrow{AM} \\wedge \\vec{u} = (\\overrightarrow{AH} + \\overrightarrow{HM}) \\wedge \\vec{u} = \\overrightarrow{HM} \\wedge \\vec{u}$ (car $\\overrightarrow{AH} // \\vec{u}$). Comme $\\overrightarrow{HM} \\perp \\vec{u}$, $\\|\\overrightarrow{HM} \\wedge \\vec{u}\\| = HM \\cdot \\|\\vec{u}\\| \\sin\\frac{\\pi}{2} = HM\\|\\vec{u}\\|$, d'où le résultat.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 17 : « Produit vectoriel »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 17 : « Produit vectoriel » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 17 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ pour $A(1;2;-1), B(3;0;2), C(2;1;1)$, en déduire l'aire de $ABC$ et la hauteur issue de $C$ dans $ABC$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $(D)$ la droite passant par $A(1; 1; 0)$ et dirigée par $\\vec{u}(2; -1; 2)$, et $(\\mathcal{S})$ la sphère de centre $\\Omega(3; 2; 4)$ et de rayon $R = 4$. Calculer $d(\\Omega, (D))$ par produit vectoriel et en déduire la position relative de $(D)$ et $(\\mathcal{S})$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un R.O.N.D., soit $A(2; 0; 1)$, $B(0; 2; 1)$, $C(1; 1; 3)$ et $(\\mathcal{S}) : x^2+y^2+z^2-2x-4y+2z-11=0$.\n" +
            "  1) Déterminer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et une équation cartésienne du plan $(ABC)$.\n" +
            "  2) Étudier la position relative de $(ABC)$ et $(\\mathcal{S})$ (centre et rayon du cercle d'intersection éventuel).\n" +
            "  3) Calculer la distance du centre $\\Omega$ de $(\\mathcal{S})$ à la droite $(AB)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
