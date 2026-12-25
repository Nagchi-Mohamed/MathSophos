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

export const FICHES_TC_S2B: FicheSeedRecord[] = [
  // =========================================================================
  // TC-S2-05 : Transformations du plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Transformations du plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire l'image d'un point, segment, droite ou cercle par une symétrie axiale, une symétrie centrale, une translation et une homothétie $h(\\Omega; k)$.\n- Exploiter les relations vectorielles caractéristiques (isométries vs homothétie $\\overrightarrow{A'B'} = k\\overrightarrow{AB}$) et les propriétés de conservation pour démontrer alignement, parallélisme et calculer longueurs/aires.",
    programContents:
      "- Symétrie axiale $S_{(D)}$, symétrie centrale $S_\\Omega$ et translation $t_{\\vec{u}}$ (caractérisations vectorielles et invariants).\n- Homothétie de centre $\\Omega$ et de rapport $k\\in\\mathbb{R}^*$ : $\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$ et propriété fondamentale $\\overrightarrow{A'B'} = k\\overrightarrow{AB}$.\n- Propriétés de conservation (alignement, parallélisme, orthogonalité, milieu, angles géométriques) et images des figures usuelles (segment, droite, cercle).",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, consolider les transformations vues au collège et centrer l'étude sur l'homothétie vectorielle et géométrique. La rotation orientée $r(\\Omega;\\theta)$ relève de la 1ère Bac.",
    prerequisites: "- Vecteurs, projection dans le plan et théorème de Thalès.",
    extensions: "- La rotation dans le plan (1BAC), similitudes et écritures complexes (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelles transformations géométriques conservent exactement toutes les distances ?",
          tissageEnseignant:
            "- Synthétiser symétrie axiale $S_{(D)}$, symétrie centrale $S_\\Omega$ et translation $t_{\\vec{u}}$ (points invariants, propriété $\\overrightarrow{A'B'} = \\overrightarrow{AB}$ vs $-\\overrightarrow{AB}$)\n- Montrer leurs propriétés d'isométries et les images des figures usuelles",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Symétries et translation (Rappels et caractérisations) :")}`,
          evalEnseignant: "- Proposer des constructions et démonstrations d'alignement/parallélisme via translation et symétrie centrale (Application 1)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un parallélogramme et $E$ le symétrique de $A$ par rapport à $B$.\n` +
            "1) Quelle transformation envoie $D$ sur $C$ et $A$ sur $B$ ?\n" +
            "2) Quelle est l'image du segment $[DC]$ et de la droite $(AD)$ par la symétrie centrale $S_B$ ?\n" +
            "3) Démontrer que $C$ et $E$ sont images par une translation à préciser.",
          `${red("Application 1 :")} Soit $(\\mathcal{C})$ un cercle de centre $O$ et rayon $3\\text{ cm}$, et $(D)$ une droite extérieure. Construire l'image $(\\mathcal{C}')$ de $(\\mathcal{C})$ par $t_{\\vec{u}}$ (avec $\\vec{u} = \\overrightarrow{OA}$) puis par $S_{(D)}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Symétrie axiale, symétrie centrale et translation :")}`,
          `<table class="fiche-table"><thead><tr><th>Transformation</th><th>Définition ($M' = f(M)$)</th><th>Points fixes</th><th>Effet sur $\\overrightarrow{AB}$</th></tr></thead><tbody>` +
            `<tr><td>Symétrie centrale $S_\\Omega$</td><td>$\\overrightarrow{\\Omega M'} = -\\overrightarrow{\\Omega M}$</td><td>Un seul : $\\Omega$</td><td>$\\overrightarrow{A'B'} = -\\overrightarrow{AB}$</td></tr>` +
            `<tr><td>Translation $t_{\\vec{u}}$</td><td>$\\overrightarrow{MM'} = \\vec{u}$</td><td>Aucun si $\\vec{u}\\neq\\vec{0}$</td><td>$\\overrightarrow{A'B'} = \\overrightarrow{AB}$</td></tr>` +
            `<tr><td>Symétrie axiale $S_{(D)}$</td><td>$(D)$ médiatrice de $[MM']$</td><td>Toute la droite $(D)$</td><td>$A'B' = AB$ (retourne l'orientation)</td></tr></tbody></table>`,
          `${green("Propriétés communes (Isométries) :")} Elles conservent toutes les **distances** ($A'B' = AB$), le **milieu**, l'**alignement**, le **parallélisme**, l'**orthogonalité**, la mesure géométrique des **angles** et les **aires**.\n` +
            "• L'image d'un cercle $\\mathcal{C}(I; R)$ est le cercle $\\mathcal{C}'(f(I); R)$ de même rayon.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Que se passe-t-il si l'on applique $\\overrightarrow{\\Omega M'} = 2\\overrightarrow{\\Omega M}$ à tous les sommets d'un triangle ?",
          tissageEnseignant:
            "- Définir l'homothétie $h(\\Omega; k)$ ($k \\in \\mathbb{R}^*$) et sa réciproque $h(\\Omega; \\frac{1}{k})$\n- Démontrer la propriété fondamentale $\\overrightarrow{A'B'} = k\\overrightarrow{AB}$ (multiplication des longueurs par $|k|$ et des aires par $k^2$)\n- Déterminer les images d'une droite, d'un segment et d'un cercle par $h(\\Omega; k)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Homothétie dans le plan :")}\n${green("- Définition, propriété caractéristique et images des figures :")}`,
          evalEnseignant: "- Faire identifier le centre et le rapport d'une homothétie dans des configurations de Thalès (Applications 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle ; on pose $h = h(A; \\frac{1}{2})$ et $B' = h(B)$, $C' = h(C)$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Homothétie h(A, k) transformant BC en B'C'",
              xRange: [-4.5, 6.5],
              yRange: [-3.5, 4.5],
              ggbCommands: [
                "A=(0,0)",
                "B=(4.2,0.4)",
                "C=(1.8,3.2)",
                "Bp=(-2.1,-0.2)",
                "Cp=(-0.9,-1.6)",
                "Polygon(A,B,C)",
                "Polygon(A,Bp,Cp)",
                "Line(B,Bp)",
                "Line(C,Cp)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(Bp,true)",
                "ShowLabel(Cp,true)",
              ],
              animation: {
                slider: "k",
                min: -1.5,
                max: 1.5,
                step: 0.25,
                speed: 0.7,
                defaultValue: -0.5,
                autoPlay: true,
                description: "Faites varier le rapport k : les longueurs sont multipliées par |k| et les aires par k²",
              },
            }) +
            "1) Construire les images de $B$ et $C$ par $h'(A; -\\frac{1}{2})$.\n" +
            "2) Calculer $\\overrightarrow{B'C'}$ en fonction de $\\overrightarrow{BC}$ et comparer les aires de $ABC$ et $AB'C'$.",
          `${red("Application 2 :")} Soient $A(2; 1)$, $B(6; 3)$ et $\\Omega(0; 1)$. Calculer les coordonnées des images $A'$ et $B'$ par $h(\\Omega; -2)$, puis vérifier que $\\overrightarrow{A'B'} = -2\\overrightarrow{AB}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. L'homothétie dans le plan :")}`,
          `${green("1) Définition et réciproque :")} Soient $\\Omega$ un point et $k \\in \\mathbb{R}^*$. L'**homothétie** de centre $\\Omega$ et de rapport $k$, notée $h(\\Omega; k)$, associe à tout point $M$ l'unique point $M'$ tel que **$\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M}$**.\n` +
            "• Si $k = 1$, $h = \\text{Id}$ ; si $k = -1$, $h = S_\\Omega$ ; si $k \\neq 1$, $\\Omega$ est l'unique point invariant.\n" +
            "• Réciproque : $(h(\\Omega; k))^{-1} = h\\left(\\Omega; \\frac{1}{k}\\right)$.",
          `${green("2) Propriété fondamentale et démonstration :")}\n` +
            "Si $A' = h(A)$ et $B' = h(B)$, alors **$\\overrightarrow{A'B'} = k\\overrightarrow{AB}$** (donc $A'B' = |k|\\, AB$).\n" +
            "*Preuve :* $\\overrightarrow{A'B'} = \\overrightarrow{A'\\Omega} + \\overrightarrow{\\Omega B'} = -k\\overrightarrow{\\Omega A} + k\\overrightarrow{\\Omega B} = k(\\overrightarrow{A\\Omega} + \\overrightarrow{\\Omega B}) = k\\overrightarrow{AB}$.",
          `${green("3) Conservation et images :")} L'homothétie conserve l'**alignement**, le **milieu**, le **parallélisme**, l'**orthogonalité** et les **angles**.\n` +
            "• L'image d'une droite $(D)$ est une droite $(D') \\parallel (D)$ ; l'image d'un cercle $\\mathcal{C}(I; R)$ est le cercle $\\mathcal{C}'(h(I); |k|R)$.",
        ].join("<br><br>"),
        notes:
          "Pièges fréquents : une homothétie de rapport $k$ multiplie les **longueurs par $|k|$** (jamais $k$ négatif !) et les **aires par $k^2$**. Si $k = -1$, c'est la symétrie centrale $S_\\Omega$.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 12 : « Transformations du plan »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 12 : « Transformations du plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 12 : « Transformations du plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABC$ un triangle et $I$ le milieu de $[BC]$. Caractériser l'homothétie de centre $A$ transformant le milieu $J$ de $[AB]$ en $B$.\n" +
            "• **Exercice 2 :** Soit $\\mathcal{C}(O; 4)$ et $A \\in \\mathcal{C}$. Quel est le rayon de l'image de $\\mathcal{C}$ par $h(A; \\frac{3}{2})$ ?",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** $ABCD$ est un trapèze ($AB = 3\\, CD$ avec $\\overrightarrow{AB} = 3\\overrightarrow{DC}$). Montrer que les diagonales $(AC)$ et $(BD)$ ainsi que $(AD)$ et $(BC)$ concourent en deux centres d'homothétie que l'on caractérisera.\n" +
            "• **Exercice 4 :** Dans un triangle $ABC$, $G$ est le centre de gravité et $A'$ le milieu de $[BC]$. Donner le rapport de l'homothétie de centre $G$ qui transforme $A$ en $A'$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $\\mathcal{C}(O; R)$ un cercle, $A$ un point fixe de $\\mathcal{C}$ et $M$ un point variable de $\\mathcal{C}$. Quel est l'ensemble décrit par le milieu $I$ de $[AM]$ et par le point $N$ tel que $\\overrightarrow{AN} = 3\\overrightarrow{AM}$ ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S2-06 : Le produit scalaire (plan) (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Le produit scalaire (plan)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire $\\vec{u}\\cdot\\vec{v}$ par projection orthogonale, par angle ($\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta$) et par normes ($\\frac{1}{2}(\\|\\vec{u}+\\vec{v}\\|^2-\\|\\vec{u}\\|^2-\\|\\vec{v}\\|^2)$).\n- Utiliser la bilinéarité, la symétrie et caractériser l'orthogonalité ($\\vec{u}\\cdot\\vec{v} = 0$).\n- Démontrer et appliquer le théorème d'Al-Kashi, le théorème de la médiane, la relation des sinus et l'aire d'un triangle.",
    programContents:
      "- Produit scalaire de deux vecteurs (projection orthogonale, expression trigonométrique, identités de polarisation).\n- Propriétés : symétrie, bilinéarité, orthogonalité ($\\vec{u}\\perp\\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$).\n- Relations métriques dans le triangle : théorème d'Al-Kashi, théorème de la médiane, formule d'aire $\\mathcal{A} = \\frac{1}{2}bc\\sin\\widehat{A}$ et loi des sinus.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, l'étude analytique approfondie du produit scalaire ($xx'+yy'$, vecteur normal, distance point-droite, cercle) relève de la 1ère Bac. En TC, centrer sur la géométrie vectorielle et les relations métriques dans le triangle.",
    prerequisites: "- Calcul vectoriel, projection orthogonale, théorème de Pythagore (3AC) et trigonométrie (TC).",
    extensions: "- Étude analytique du produit scalaire et cercle (1BAC), formules d'addition trigonométriques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler le travail d'une force $\\vec{F}$ sur un déplacement $\\overrightarrow{AB}$ en physique",
          tissageEnseignant:
            "- Introduire les 3 définitions équivalentes du produit scalaire (trigonométrique, projection orthogonale, polarisation avec normes)\n- Énoncer symétrie, bilinéarité, identités remarquables vectorielles et orthogonalité",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition et propriétés du produit scalaire :")}`,
          evalEnseignant: "- Faire calculer des produits scalaires dans des triangles, carrés et rectangles et démontrer une orthogonalité (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCD$ un rectangle tel que $AB = 5$ et $AD = 3$, et soit $E$ le milieu de $[BC]$.\n` +
            "1) Par projection orthogonale, calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, $\\overrightarrow{AB}\\cdot\\overrightarrow{DC}$ et $\\overrightarrow{AB}\\cdot\\overrightarrow{AD}$.\n" +
            "2) En décomposant $\\overrightarrow{DE} = \\overrightarrow{DC} + \\overrightarrow{CE}$ et $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}$, calculer $\\overrightarrow{DE}\\cdot\\overrightarrow{AC}$.",
          `${red("Application 1 :")} 1) Soient $\\vec{u}, \\vec{v}$ tels que $\\|\\vec{u}\\|=4$, $\\|\\vec{v}\\|=3$ et $(\\vec{u}, \\vec{v}) \\equiv \\frac{\\pi}{3}\\;[2\\pi]$. Calculer $\\vec{u}\\cdot\\vec{v}$, $\\|\\vec{u}+\\vec{v}\\|$ et $(2\\vec{u}-\\vec{v})\\cdot(\\vec{u}+3\\vec{v})$.\n` +
            "2) Soit $ABC$ tel que $AB = 6, AC = 4, BC = 5$. Calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ via les normes.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit scalaire : définitions et propriétés :")}`,
          `${green("1) Expressions du produit scalaire de $\\vec{u} = \\overrightarrow{AB}$ et $\\vec{v} = \\overrightarrow{AC}$ :")}\n` +
            "• **Trigonométrique :** $\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\vec{u},\\vec{v})$ *(nul si $\\vec{u}=\\vec{0}$ ou $\\vec{v}=\\vec{0}$)*.\n" +
            "• **Projection orthogonale :** si $H$ est le projeté orthogonal de $C$ sur $(AB)$, alors $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\overrightarrow{AB}\\cdot\\overrightarrow{AH} = \\pm AB \\times AH$ ($+$ si même sens, $-$ sinon).\n" +
            "• **Avec les normes :** $\\vec{u}\\cdot\\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u}+\\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right)$ et **$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\frac{1}{2}(AB^2 + AC^2 - BC^2)$**.",
          `${green("2) Propriétés et orthogonalité :")}\n` +
            "• **Symétrie et bilinéarité :** $\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}$ ; $(k\\vec{u})\\cdot\\vec{v} = k(\\vec{u}\\cdot\\vec{v})$ ; $\\vec{u}\\cdot(\\vec{v}+\\vec{w}) = \\vec{u}\\cdot\\vec{v} + \\vec{u}\\cdot\\vec{w}$.\n" +
            "• **Carré scalaire :** $\\vec{u}^2 = \\vec{u}\\cdot\\vec{u} = \\|\\vec{u}\\|^2$ ; $\\|\\vec{u}\\pm\\vec{v}\\|^2 = \\|\\vec{u}\\|^2 \\pm 2\\vec{u}\\cdot\\vec{v} + \\|\\vec{v}\\|^2$.\n" +
            "• **Orthogonalité :** **$\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment exprimer $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$ pour généraliser le théorème de Pythagore ?",
          tissageEnseignant:
            "- Démontrer le **théorème d'Al-Kashi** à partir de $BC^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2$\n- Démontrer le **théorème de la médiane** ($AB^2 + AC^2 = 2AI^2 + \\frac{BC^2}{2}$)\n- Établir l'aire du triangle $\\frac{1}{2}bc\\sin\\widehat{A}$ et la loi des sinus",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Relations métriques dans le triangle :")}\n${green("- Al-Kashi, théorème de la médiane et loi des sinus :")}`,
          evalEnseignant: "- Proposer des résolutions de triangles et recherches d'ensembles de points (Applications 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} Soit $ABC$ un triangle tel que $AB = 5$, $AC = 8$ et $\\widehat{BAC} = \\frac{\\pi}{3}$ ($60^\\circ$).\n` +
            ggbBlock({
              type: "geometry",
              caption: "Triangle ABC (AB=5, AC=8, angle 60°) : calcul de BC par Al-Kashi et médiane AI",
              xRange: [-0.8, 8.8],
              yRange: [-0.8, 5.2],
              ggbCommands: [
                "A=(0,0)",
                "C=(8,0)",
                "B=(2.5,4.33)",
                "I=(5.25,2.165)",
                "Polygon(A,B,C)",
                "Segment(A,I)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(I,true)",
              ],
            }) +
            "1) Calculer la longueur $BC$ à l'aide du théorème d'Al-Kashi.\n" +
            "2) Calculer la longueur de la médiane $AI$, l'aire $\\mathcal{A}_{ABC}$ et $\\cos(\\widehat{B})$.",
          `${red("Application 3 :")} Soit $[BC]$ de longueur $6$ et $I$ son milieu. Déterminer l'ensemble des points $M$ du plan tels que $MB^2 + MC^2 = 26$, puis tels que $\\overrightarrow{MB}\\cdot\\overrightarrow{MC} = 7$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Relations métriques dans un triangle $ABC$ ($a=BC, b=AC, c=AB$) :")}`,
          `${green("1) Théorème d'Al-Kashi (Pythagore généralisé) :")}\n` +
            "$$a^2 = b^2 + c^2 - 2bc\\cos(\\widehat{A})$$\n" +
            "*Preuve :* $BC^2 = \\|\\overrightarrow{AC} - \\overrightarrow{AB}\\|^2 = AC^2 + AB^2 - 2\\overrightarrow{AC}\\cdot\\overrightarrow{AB}$.",
          `${green("2) Théorème de la médiane :")} Si $I$ est le milieu de $[BC]$, alors :\n` +
            "$$AB^2 + AC^2 = 2AI^2 + \\frac{BC^2}{2} \\qquad \\text{et} \\qquad \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = AI^2 - \\frac{BC^2}{4}$$\n" +
            "*Preuve :* développer $(\\overrightarrow{AI}+\\overrightarrow{IB})^2 + (\\overrightarrow{AI}+\\overrightarrow{IC})^2$ avec $\\overrightarrow{IB}+\\overrightarrow{IC}=\\vec{0}$.",
          `${green("3) Aire et loi des sinus :")} $\\mathcal{A}_{ABC} = \\frac{1}{2}bc\\sin\\widehat{A} = \\frac{1}{2}ac\\sin\\widehat{B} = \\frac{1}{2}ab\\sin\\widehat{C}$, d'où **$\\frac{a}{\\sin\\widehat{A}} = \\frac{b}{\\sin\\widehat{B}} = \\frac{c}{\\sin\\widehat{C}} = 2R$** ($R$ rayon du cercle circonscrit).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 13 : « Le produit scalaire (plan) »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 13 : « Le produit scalaire (plan) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 13 : « Le produit scalaire (plan) »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 13 : « Le produit scalaire (plan) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Dans un triangle équilatéral $ABC$ de côté $4$, calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ et $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}$.\n" +
            "• **Exercice 2 :** Calculer les trois angles (au degré près ou leurs cosinus) d'un triangle de côtés $a=7, b=5, c=8$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Soit $ABCD$ un carré de côté $a$, $I$ le milieu de $[AB]$ et $J$ le milieu de $[BC]$. Montrer par le produit scalaire que $(DI) \\perp (AJ)$.\n" +
            "• **Exercice 4 :** Dans $ABC$, calculer les 3 médianes sachant que $a=6, b=8, c=10$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $ABC$ un triangle rectangle en $A$, $H$ le projeté orthogonal de $A$ sur $(BC)$. En calculant $\\overrightarrow{BA}\\cdot\\overrightarrow{BC}$ et $\\overrightarrow{CA}\\cdot\\overrightarrow{CB}$ de deux façons, démontrer les relations métriques : $AB^2 = BH\\cdot BC$, $AC^2 = CH\\cdot BC$, $AH^2 = HB\\cdot HC$ et $AB\\cdot AC = AH\\cdot BC$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S2-07 : Géométrie dans l'espace (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les positions relatives de droites et de plans dans l'espace (parallèles, sécants, non coplanaires).\n- Appliquer les théorèmes de parallélisme (droite-plan, plan-plan, théorème du toit) et construire des sections planes.\n- Maîtriser l'orthogonalité dans l'espace (droite orthogonale à un plan, deux droites orthogonales, plans perpendiculaires).",
    programContents:
      "- Axiomes d'incidence et positions relatives : deux droites, une droite et un plan, deux plans.\n- Parallélisme dans l'espace : critère droite/plan, critère de deux plans parallèles, théorème du toit.\n- Orthogonalité dans l'espace : droites orthogonales, droite perpendiculaire à un plan (2 sécantes), plans perpendiculaires.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, traiter la géométrie synthétique pure dans l'espace à partir de solides usuels (cube, pavé, tétraèdre, pyramide). Les vecteurs de l'espace et la géométrie analytique de l'espace (repère $(O;\\vec{i};\\vec{j};\\vec{k})$) relèvent de la 1ère Bac.",
    prerequisites: "- Géométrie dans l'espace (3AC : théorèmes de Pythagore/Thalès, solides).",
    extensions: "- Vecteurs et géométrie analytique de l'espace (1BAC), produit scalaire/vectoriel (2BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Deux droites de l'espace qui ne se coupent pas sont-elles forcément parallèles ?",
          tissageEnseignant:
            "- Énoncer les règles d'incidence (3 points non alignés $\\to$ un plan ; droite incluse dans un plan)\n- Classer les positions relatives (droite-droite, droite-plan, plan-plan)\n- Démontrer et appliquer les théorèmes de parallélisme et le **théorème du toit**",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Positions relatives et parallélisme dans l'espace :")}`,
          evalEnseignant: "- Proposer des recherches d'intersections et de parallélismes sur un cube et un tétraèdre (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABCDEFGH$ un cube. On note $I$ le milieu de $[EF]$ et $J$ le milieu de $[FG]$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Cube ABCDEFGH : droites (IJ) et (AC) parallèles et intersection de plans",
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
                "I=(1.4,2.8)",
                "J=(3.3,3.35)",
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
                "Segment(I,J)",
                "Segment(A,C)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(E,true)",
                "ShowLabel(G,true)",
                "ShowLabel(I,true)",
                "ShowLabel(J,true)",
              ],
            }) +
            "1) Montrer que $(IJ) \\parallel (EG)$ puis en déduire $(IJ) \\parallel (ABC)$.\n" +
            "2) Quelle est la position relative des droites $(IJ)$ et $(BF)$ ? Sont-elles coplanaires ?\n" +
            "3) Déterminer l'intersection des plans $(ABF)$ et $(DCG)$, puis des plans $(EIJ)$ et $(ABC)$.",
          `${red("Application 1 :")} Dans un tétraèdre $ABCD$, soit $M \\in [AB]$ et $N \\in [AC]$ tels que $(MN)\\parallel(BC)$. Quelle est la droite d'intersection des plans $(DMN)$ et $(DBC)$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Incidence, positions relatives et parallélisme :")}`,
          `${green("1) Positions relatives :")}\n` +
            "• **Deux droites :** soit **coplanaires** (sécantes ou parallèles), soit **non coplanaires** (ni parallèles, ni sécantes).\n" +
            "• **Une droite $(D)$ et un plan $(P)$ :** $(D) \\subset (P)$, $(D)$ et $(P)$ sécants en $1$ point, ou $(D) \\parallel (P)$.\n" +
            "• **Deux plans $(P)$ et $(Q)$ :** parallèles (confondus ou disjoints) ou sécants suivant une droite $(\\Delta)$.",
          `${green("2) Théorèmes de parallélisme :")}\n` +
            "• **Droite // Plan :** Une droite $(D)$ est parallèle à $(P)$ ssi elle est parallèle à au moins une droite $(\\Delta) \\subset (P)$.\n" +
            "• **Plans parallèles :** Si deux droites **sécantes** de $(P)$ sont parallèles à deux droites de $(Q)$, alors $(P) \\parallel (Q)$. *(De plus, tout plan sécant à $(P)$ et $(Q)$ parallèles les coupe selon deux droites parallèles.)*\n" +
            "• **Théorème du toit :** Si deux droites parallèles $(d_1)\\subset(P_1)$ et $(d_2)\\subset(P_2)$ sont contenues dans deux plans sécants selon $(\\Delta)$, alors **$\\Delta \\parallel d_1 \\parallel d_2$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Suffit-il qu'une droite soit perpendiculaire à UNE droite d'un plan pour être orthogonale à tout le plan ?",
          tissageEnseignant:
            "- Distinguer droites perpendiculaires (sécantes à $90^\\circ$) et orthogonales (parallèles à deux sécantes perpendiculaires)\n- Énoncer le critère fondamental d'orthogonalité d'une droite $(D)$ à un plan $(P)$ (orthogonale à 2 droites **sécantes** de $(P)$) et ses conséquences\n- Définir deux plans perpendiculaires",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Orthogonalité dans l'espace :")}\n${green("- Droites orthogonales, droite $\\perp$ plan et plans $\\perp$ :")}`,
          evalEnseignant: "- Faire démontrer des orthogonalités dans un tétraèdre régulier et un cube (Application 2)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} Soit $SABC$ un tétraèdre tel que $(SA) \\perp (ABC)$ et $ABC$ rectangle en $B$.\n` +
            "1) Montrer que $(BC) \\perp (SA)$ et $(BC) \\perp (AB)$.\n" +
            "2) En déduire que $(BC) \\perp (SAB)$ puis que $(BC) \\perp (SB)$ (donc $SBC$ rectangle en $B$).\n" +
            "3) Montrer que les plans $(SBC)$ et $(SAB)$ sont perpendiculaires.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Orthogonalité dans l'espace :")}`,
          `${green("1) Droites orthogonales :")} Deux droites sont **orthogonales** si leurs parallèles passant par un même point sont perpendiculaires. *(Elles ne sont pas obligatoirement sécantes !)*\n` +
            `${green("2) Droite perpendiculaire à un plan (Théorème fondamental) :")}\n` +
            "• Une droite $(D)$ est **orthogonale à un plan $(P)$** ssi elle est orthogonale à **deux droites sécantes** de $(P)$.\n" +
            "• **Conséquence majeure :** Si $(D) \\perp (P)$, alors $(D)$ est orthogonale à **toute droite** contenue dans $(P)$.\n" +
            `${green("3) Plans perpendiculaires :")} Deux plans $(P)$ et $(Q)$ sont **perpendiculaires** ssi l'un d'eux contient une droite orthogonale à l'autre.`,
        ].join("<br><br>"),
        notes:
          "Piège majeur : pour prouver $(D) \\perp (P)$, il faut deux droites **sécantes** de $(P)$ orthogonales à $(D)$ (deux parallèles ne suffisent jamais !).",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 14 : « Géométrie dans l'espace »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 14 : « Géométrie dans l'espace »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 14 : « Géométrie dans l'espace »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 14 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Dans un cube $ABCDEFGH$, montrer que $(AE) \\perp (EFG)$ et en déduire $(AE) \\perp (FH)$.\n" +
            "• **Exercice 2 :** Construire l'intersection du plan $(EBC)$ avec le cube $ABCDEFGH$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Soit $SABCD$ une pyramide à base carrée $ABCD$ de centre $O$ avec $(SO) \\perp (ABCD)$. Montrer que $(AC) \\perp (SBD)$ et que $(BD) \\perp (SAC)$.\n" +
            "• **Exercice 4 :** Dans un cube $ABCDEFGH$, montrer que $(EB) \\parallel (HFC)$ et que $(ACH) \\parallel (EGB)$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Soit $ABCD$ un tétraèdre régulier (toutes les arêtes $= a$) et $I$ le milieu de $[CD]$. Montrer que $(CD) \\perp (AIB)$ et en déduire que deux arêtes opposées $(AB)$ et $(CD)$ sont orthogonales.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S2-08 : Statistiques (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Organiser une série statistique discrète ou en classes (effectifs, fréquences, ECC, FCC) et la représenter (bâtons, histogramme, polygone).\n- Calculer et interpréter les paramètres de position : mode / classe modale, moyenne $\\bar{x}$ et médiane $Me$.\n- Calculer les paramètres de dispersion : étendue, écart moyen $e$, variance $V$ et écart-type $\\sigma = \\sqrt{V}$.",
    programContents:
      "- Effectifs/fréquences cumulés croissants et décroissants ; graphiques (diagramme en bâtons, histogramme à amplitudes égales ou inégales).\n- Paramètres de position : mode, moyenne arithmétique $\\bar{x}$ et médiane $Me$ (interpolation linéaire).\n- Paramètres de dispersion : étendue, écart moyen, variance $V$ (formule de König-Huygens) et écart-type $\\sigma$.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, consolider les paramètres de position (moyenne, médiane, mode) et introduire les paramètres de dispersion (écart moyen, variance, écart-type). Les quartiles/coefficient de variation relèvent de la 1BAC Éco et la corrélation linéaire de la 2BAC Éco.",
    prerequisites: "- Statistiques du Collège (moyenne, médiane, effectifs cumulés).",
    extensions: "- Statistique avancée (1BAC Éco), probabilités et ajustement affine (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment calcule-t-on la moyenne pondérée d'une série de notes avec coefficients ?",
          tissageEnseignant:
            "- Réviser effectifs/fréquences cumulés, diagrammes en bâtons et histogrammes\n- Calculer le mode / classe modale, la moyenne $\\bar{x}$ et la médiane $Me$ (discrète et continue par interpolation linéaire via Thalès)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Représentations et paramètres de position :")}`,
          evalEnseignant: "- Faire dresser le tableau complet d'une série continue (centres, ECC, FCC) et estimer $Me$ (Application 1)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les notes (sur $20$) de $40$ élèves d'une classe de TCS sont réparties ainsi :\n` +
            `<table class="fiche-table"><thead><tr><th>Notes</th><th>$[4;8[$</th><th>$[8;12[$</th><th>$[12;16[$</th><th>$[16;20[$</th></tr></thead><tbody>` +
            `<tr><td><strong>Effectifs $n_i$</strong></td><td>$6$</td><td>$14$</td><td>$15$</td><td>$5$</td></tr></tbody></table>\n` +
            ggbBlock({
              type: "chart",
              chartType: "histogram",
              title: "Distribution des notes de la classe (N = 40)",
              caption: "Histogramme des effectifs (classes d'amplitude égale 4)",
              labels: ["[4;8[", "[8;12[", "[12;16[", "[16;20["],
              values: [6, 14, 15, 5],
              xLabel: "Notes / 20",
              yLabel: "Effectif",
              color: "#2563eb",
            }) +
            "1) Calculer les centres $c_i$, les effectifs cumulés croissants (ECC) et les fréquences.\n" +
            "2) Calculer la moyenne $\\bar{x}$, la classe modale et la médiane $Me$ par interpolation linéaire.",
          `${red("Application 1 :")} Dans un contrôle, les notes discrètes $(7, 9, 11, 13, 16)$ ont pour effectifs $(2, 5, 8, 6, 4)$. Calculer mode, moyenne et médiane.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Séries statistiques et paramètres de position :")}`,
          `${green("1) Effectif total $N = \\sum_{i=1}^p n_i$, fréquences $f_i = \\frac{n_i}{N}$ et cumulés :")}\n` +
            "• En série continue $[a_i; b_i[$, le **centre de classe** est $c_i = \\frac{a_i + b_i}{2}$ et l'histogramme a des hauteurs proportionnelles à la densité $\\frac{n_i}{b_i - a_i}$.\n" +
            `${green("2) Mode, moyenne et médiane :")}\n` +
            "• **Mode :** valeur (ou classe) de plus grand effectif (ou plus grande densité).\n" +
            "• **Moyenne :** **$\\bar{x} = \\frac{1}{N}\\sum_{i=1}^p n_i x_i = \\sum_{i=1}^p f_i x_i$** *(en classe, on remplace $x_i$ par $c_i$)*.\n" +
            "• **Médiane $Me$ :** valeur qui partage la série ordonnée en deux moitiés égales ($\\text{ECC} = \\frac{N}{2}$ ou $\\text{FCC} = 50\\%$). En classe $[a; b[$, $Me = a + (b-a)\\frac{\\frac{N}{2} - \\text{ECC}_{\\text{avant}}}{n_{\\text{classe}}}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Deux élèves ont tous deux $12$ de moyenne : l'un a $(11;12;13)$, l'autre $(4;12;20)$. Lequel est le plus régulier ?",
          tissageEnseignant:
            "- Définir les paramètres de dispersion : étendue, écart moyen $e$, variance $V$ et écart-type $\\sigma = \\sqrt{V}$\n- Établir la formule pratique de König-Huygens $V = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2$ et son interprétation",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Paramètres de dispersion (étendue, écart moyen, variance, écart-type) :")}`,
          evalEnseignant: "- Faire calculer $e$, $V$ et $\\sigma$ sur des séries discrètes et en classes (Application 2)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} 1) Pour les deux élèves $A(11; 12; 13)$ et $B(4; 12; 20)$, calculer l'étendue, l'écart moyen, la variance et l'écart-type. Interpréter.\n` +
            "2) Calculer la variance et l'écart-type de la série de notes de la séance 1 (à l'aide de $\\frac{1}{N}\\sum n_i c_i^2 - \\bar{x}^2$).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Paramètres de dispersion :")}`,
          `${green("Définitions et formules :")}\n` +
            "• **Étendue :** $E = x_{\\max} - x_{\\min}$.\n" +
            "• **Écart moyen :** $e = \\frac{1}{N}\\sum_{i=1}^p n_i |x_i - \\bar{x}|$.\n" +
            "• **Variance :** **$V = \\frac{1}{N}\\sum_{i=1}^p n_i (x_i - \\bar{x})^2 = \\left(\\frac{1}{N}\\sum_{i=1}^p n_i x_i^2\\right) - \\bar{x}^2$**.\n" +
            "• **Écart-type :** **$\\sigma = \\sqrt{V}$** *(exprimé dans la même unité que les valeurs $x_i$ ; plus $\\sigma$ est petit, plus la série est homogène autour de la moyenne)*.",
          `${green("Propriété de linéarité :")} Si $y_i = ax_i + b$, alors $\\bar{y} = a\\bar{x} + b$, $V(Y) = a^2 V(X)$ et $\\sigma_y = |a|\\sigma_x$.`,
        ].join("<br><br>"),
        notes:
          "Astuce : ajouter une constante $b$ à toutes les données décale la moyenne de $+b$ mais ne change ni la variance $V$ ni l'écart-type $\\sigma$.",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 15 : « Statistiques »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 15 : « Statistiques » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 15 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Pour la série $(2; 5; 6; 9; 13)$ d'effectifs $(1; 3; 4; 2; 2)$, calculer $\\bar{x}$, $Me$, $e$, $V$ et $\\sigma$.\n" +
            "• **Exercice 2 :** La taille moyenne de $10$ garçons est $1{,}72\\text{ m}$ et celle de $15$ filles est $1{,}62\\text{ m}$. Quelle est la taille moyenne globale ?",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Une série de $50$ durées d'attente en classes $[0;5[, [5;10[, [10;15[, [15;25[$ a pour effectifs $(12, 18, 14, 6)$. Tracer l'histogramme (attention aux amplitudes inégales !) et calculer $\\bar{x}$, $Me$ et $\\sigma$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Un ensemble de salaires a pour moyenne $6000\\text{ DH}$ et écart-type $1200\\text{ DH}$. On accorde une prime de $500\\text{ DH}$ ou une hausse de $8\\%$ : comparer la nouvelle moyenne et le nouvel écart-type dans les deux cas.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
