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

export const FICHES_1BAC_EXP_S1B: FicheSeedRecord[] = [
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
          warmup: "- Exprimer $\\overrightarrow{GA} + \\overrightarrow{GB} = \\vec{0}$ lorsque $G$ est le milieu de $[AB]$",
          tissageEnseignant:
            "- Définir le barycentre de 2 puis de 3 points pondérés, établir homogénéité et formule de réduction vectorielle\n- Démontrer l'associativité (barycentre partiel)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Barycentre de 2 et 3 points pondérés :")}\n${green("- Existence, construction et homogénéité :")}\n${green("- Formule de réduction et associativité :")}`,
          evalEnseignant:
            "- Faire construire des barycentres et démontrer l'alignement ou le concours de droites par associativité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A, B$ distincts et $\\alpha + \\beta \\neq 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Construction de G = Bar{(A;1),(B;3)} : AG = (3/4)AB",
              xRange: [-0.6, 5.2],
              yRange: [-0.8, 1.8],
              animation: {
                slider: "beta",
                min: -1,
                max: 5,
                step: 0.2,
                defaultValue: 3,
                autoPlay: true,
                description: "Faire varier le poids beta de B pour déplacer G",
              },
              points: {
                A: { x: 0.4, y: 0.5, offset: [-6, -12] },
                G: { x: 3.4, y: 0.5, color: "#dc2626", offset: [-4, 10] },
                B: { x: 4.4, y: 0.5, offset: [4, -12] },
              },
              segments: [{ from: "A", to: "B", color: "#2563eb" }],
            }) +
            "1) Montrer que $\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GB} = \\vec{0} \\iff \\overrightarrow{AG} = \\frac{\\beta}{\\alpha+\\beta}\\overrightarrow{AB}$.\n" +
            "2) En déduire que $G \\in (AB)$ et vérifier que pour tout point $M$, $\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = (\\alpha+\\beta)\\overrightarrow{MG}$.",
          `${red("Application 1 :")} 1) Construire $G = \\text{Bar}\\{(A;2), (B;-3)\\}$.\n` +
            "2) Dans un triangle $ABC$, soit $I$ le milieu de $[BC]$, $J$ tel que $\\overrightarrow{AJ} = \\frac{1}{3}\\overrightarrow{AC}$ et $K$ tel que $\\overrightarrow{AK} = \\frac{1}{3}\\overrightarrow{AB}$. À l'aide de $G = \\text{Bar}\\{(A;2),(B;1),(C;1)\\}$, montrer que $(AI)$, $(BJ)$ et $(CK)$ sont concourantes en $G$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Barycentre de 2 et 3 points pondérés :")}`,
          `${green("Définition :")} Soient $(A_i; \\alpha_i)_{1\\le i\\le n}$ ($n=2$ ou $3$) avec $\\sum \\alpha_i \\neq 0$. Il existe un unique $G$ tel que $\\sum \\alpha_i\\overrightarrow{GA_i} = \\vec{0}$.\n` +
            "• Pour $n=2$ : **$\\overrightarrow{AG} = \\frac{\\beta}{\\alpha+\\beta}\\overrightarrow{AB}$**. Pour $n=3$ : **$\\overrightarrow{AG} = \\frac{\\beta\\overrightarrow{AB} + \\gamma\\overrightarrow{AC}}{\\alpha+\\beta+\\gamma}$**.",
          `${green("Propriétés fondamentales :")}\n` +
            "• **Homogénéité :** Multiplier tous les coefficients par $k \\neq 0$ ne change pas $G$.\n" +
            "• **Réduction :** $\\forall M,\\; \\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} + \\gamma\\overrightarrow{MC} = (\\alpha+\\beta+\\gamma)\\overrightarrow{MG}$.\n" +
            "• **Associativité :** Si $\\beta + \\gamma \\neq 0$ et $H = \\text{Bar}\\{(B;\\beta), (C;\\gamma)\\}$, alors $G = \\text{Bar}\\{(A;\\alpha), (H; \\beta+\\gamma)\\}$.",
          `${green("Démonstration (Associativité) :")} $\\alpha\\overrightarrow{GA} + (\\beta\\overrightarrow{GB} + \\gamma\\overrightarrow{GC}) = \\alpha\\overrightarrow{GA} + (\\beta+\\gamma)\\overrightarrow{GH} = \\vec{0}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quel est le barycentre de $(A;1), (B;1), (C;1)$ en coordonnées ?",
          tissageEnseignant:
            "- Donner les formules analytiques de $(x_G; y_G)$ dans un repère\n- Systématiser la détermination d'ensembles de points (cercles et médiatrices) via la formule de réduction",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Coordonnées du barycentre et ensembles de points :")}\n${green("- Coordonnées $(x_G; y_G)$ :")}\n${green("- Lieux géométriques ($\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$) :")}`,
          evalEnseignant:
            "- Faire déterminer les coordonnées d'un barycentre et identifier médiatrices et cercles",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $ABC$ un triangle, $G = \\text{Bar}\\{(A;2), (B;1)\\}$ et $I$ le milieu de $[BC]$.\n` +
            "Réduire les vecteurs $2\\overrightarrow{MA}+\\overrightarrow{MB}$ et $\\overrightarrow{MB}+\\overrightarrow{MC}$ pour déterminer les points $M$ vérifiant $\\|2\\overrightarrow{MA}+\\overrightarrow{MB}\\| = 6$ puis $\\|2\\overrightarrow{MA}+\\overrightarrow{MB}\\| = \\frac{3}{2}\\|\\overrightarrow{MB}+\\overrightarrow{MC}\\|$.",
          `${red("Application 2 :")} 1) Soient $A(2; -1)$, $B(-3; 4)$ et $C(4; 3)$. Calculer les coordonnées de $G = \\text{Bar}\\{(A; 3), (B; 1), (C; 2)\\}$.\n` +
            "2) Déterminer l'ensemble des points $M$ tels que $\\|3\\overrightarrow{MA} + \\overrightarrow{MB}\\| = \\|\\overrightarrow{MA} - \\overrightarrow{MB}\\|$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Coordonnées et ensembles de points :")}`,
          `${green("Propriété (Coordonnées) :")} Dans $(O;\\vec{i};\\vec{j})$, si $G = \\text{Bar}\\{(A;\\alpha), (B;\\beta), (C;\\gamma)\\}$, alors :\n` +
            "$$x_G = \\frac{\\alpha x_A + \\beta x_B + \\gamma x_C}{\\alpha + \\beta + \\gamma} \\qquad ; \\qquad y_G = \\frac{\\alpha y_A + \\beta y_B + \\gamma y_C}{\\alpha + \\beta + \\gamma}$$",
          `${green("Ensembles de points classiques :")} Soient $G = \\text{Bar}\\{(A;\\alpha), (B;\\beta)\\}$ ($\\alpha+\\beta \\neq 0$) et $H = \\text{Bar}\\{(C;\\gamma), (D;\\delta)\\}$ :\n` +
            "• **$\\|\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB}\\| = k$** ($k > 0$) $\\iff MG = \\frac{k}{|\\alpha+\\beta|}$ : **cercle** de centre $G$ et de rayon $R = \\frac{k}{|\\alpha+\\beta|}$.\n" +
            "• **$\\|(\\alpha+\\beta)\\overrightarrow{MG}\\| = \\|(\\gamma+\\delta)\\overrightarrow{MH}\\|$** avec $|\\alpha+\\beta| = |\\gamma+\\delta|$ $\\iff MG = MH$ : **médiatrice** de $[GH]$.\n" +
            "• Si les poids ont pour somme $0$ (ex : $\\overrightarrow{MA}-\\overrightarrow{MB} = \\overrightarrow{BA}$), le vecteur est **constant** !",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 4 : « Le barycentre dans le plan »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 4 : « Le barycentre dans le plan » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soient $A(1;3)$ et $B(-2;6)$. Trouver $x, y$ pour que $C(0;4)$ soit le barycentre de $(A;x)$ et $(B;y)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un parallélogramme et $I$ le milieu de $[AB]$, $E$ défini par $\\overrightarrow{DE} = \\frac{2}{3}\\overrightarrow{DI}$. En écrivant $E$ comme barycentre de $A, B, D$, montrer que $A, E, C$ sont alignés.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un triangle $ABC$ ($AB=6$, $AC=4$, $BC=5$), on pose $G = \\text{Bar}\\{(A;1), (B;2), (C;1)\\}$. Déterminer l'ensemble des points $M$ vérifiant $\\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = \\|2\\overrightarrow{MA} - \\overrightarrow{MB} - \\overrightarrow{MC}\\|$.",
        ].join("<br><br>"),
          }
        ]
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer $\\vec{u}\\cdot\\vec{v}$ avec $\\|\\vec{u}\\|=3$, $\\|\\vec{v}\\|=2$ et $(\\vec{u},\\vec{v}) = \\frac{\\pi}{3}$",
          tissageEnseignant:
            "- Établir l'expression analytique $\\vec{u}\\cdot\\vec{v} = xx'+yy'$, $\\cos(\\vec{u},\\vec{v})$ et $\\sin(\\vec{u},\\vec{v}) = \\frac{\\det(\\vec{u},\\vec{v})}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$\n- Définir le vecteur normal $\\vec{n}(a; b)$ à une droite $ax+by+c=0$ et démontrer $d(A,(D))$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit scalaire analytique et angle de deux vecteurs :")}\n${red("II. Vecteur normal à une droite et distance point–droite :")}`,
          evalEnseignant:
            "- Faire calculer des aires, mesures d'angles, équations de hauteurs et distances point–droite",
        }),
        tissageEvaluation: [`${red("Activité :")} Dans un R.O.N.D. $(O;\\vec{i};\\vec{j})$, soient $A(1;1)$, $B(4;2)$ et $C(2;5)$.\n` +
            "1) Calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$, $\\cos\\widehat{BAC}$ et $\\sin\\widehat{BAC}$.\n" +
            "2) En déduire l'aire du triangle $ABC$ et la hauteur $d(C, (AB))$."].join("<br><br>"),
        cours: [`${red("I. Expression analytique du produit scalaire :")}`,
          `${green("Propriétés (Dans un R.O.N.D.) :")} Pour $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ non nuls :\n` +
            "• $\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$ ; $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$.\n" +
            "• $\\cos(\\vec{u},\\vec{v}) = \\frac{xx'+yy'}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ ; $\\sin(\\vec{u},\\vec{v}) = \\frac{xy'-x'y}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$ ; $\\mathcal{A}_{ABC} = \\frac{1}{2}|\\det(\\overrightarrow{AB},\\overrightarrow{AC})|$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Soit $(D) : 3x - 4y + 2 = 0$ et $M(2; -3)$.\n` +
            "1) Donner un vecteur normal à $(D)$, l'équation de $(D') \\perp (D)$ passant par $M$, et calculer $d(M, (D))$.\n" +
            "2) Déterminer l'ensemble des points $P(x;y)$ équidistants de $(D)$ et de $(\\Delta) : 4x + 3y - 1 = 0$."].join("<br><br>"),
        cours: [`${red("II. Droite, vecteur normal et distance :")}`,
          `${green("Propriétés :")} • $(D) : ax + by + c = 0$ a pour **vecteur normal** $\\vec{n}(a; b)$ *(et directeur $\\vec{u}(-b; a)$)*.\n` +
            "• **Distance point–droite :** $d(A, (D)) = \\frac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$.",
          `${green("Démonstration (Distance $d(A,(D))$) :")} Si $H$ est le projeté orthogonal de $A$ sur $(D)$, $\\overrightarrow{HA}$ est colinéaire à $\\vec{n}$, donc $|\\overrightarrow{HA}\\cdot\\vec{n}| = HA\\|\\vec{n}\\|$, or $\\overrightarrow{HA}\\cdot\\vec{n} = a(x_A-x_H)+b(y_A-y_H) = ax_A+by_A+c$, d'où $HA = \\frac{|ax_A+by_A+c|}{\\sqrt{a^2+b^2}}$.`].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Déterminer centre et rayon de $(x - 3)^2 + (y + 2)^2 = 16$",
          tissageEnseignant:
            "- Établir les équations cartésienne, diamétrale et paramétrique d'un cercle et l'identification de $x^2+y^2+ax+by+c=0$\n- Étudier le disque et l'intersection droite–cercle via $d(\\Omega, (D))$ vs $R$ ainsi que l'équation d'une tangente",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Étude analytique du cercle et positions relatives :")}\n${green("- Équations et reconnaissance d'un cercle :")}\n${green("- Tangente et intersection droite–cercle :")}`,
          evalEnseignant:
            "- Faire reconnaître un cercle, trouver sa tangente en un point et discuter son intersection avec une droite",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(E) : x^2 + y^2 - 6x + 4y - 12 = 0$.` +
            ggbBlock({
              type: "geometry",
              caption: "Cercle de centre Omega(3,-2), rayon 5, et tangente en A(6,2)",
              xRange: [-3, 9],
              yRange: [-8, 5],
              showAxes: true,
              showGrid: true,
              points: {
                Omega: { x: 3, y: -2, color: "#2563eb", offset: [-14, -10] },
                A: { x: 6, y: 2, color: "#dc2626", offset: [6, 6] },
              },
              circles: [{ center: "Omega", radius: 5, color: "#2563eb" }],
              lines: [{ through: ["A", [10, -1]], color: "#dc2626" }],
              segments: [{ from: "Omega", to: "A", dashed: true, color: "#15803d" }],
            }) +
            "1) Écrire $(E)$ sous forme canonique pour trouver son centre $\\Omega$ et son rayon $R$.\n" +
            "2) Vérifier que $A(6; 2) \\in (\\mathcal{C})$ et donner l'équation de la tangente $(T)$ en $A$.",
          `${red("Application 2 :")} Déterminer la position relative du cercle $(\\mathcal{C}) : (x-1)^2+(y+2)^2 = 9$ et de $(D) : 3x - 4y + 4 = 0$, et calculer les coordonnées du ou des points communs.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Le cercle dans le plan :")}`,
          `${green("Équations du cercle $(\\mathcal{C}(\\Omega(a;b); R))$ :")}\n` +
            "• **Cartésienne :** $(x - a)^2 + (y - b)^2 = R^2$ ; **Diamétrale ($[AB]$) :** $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$.\n" +
            "• **Paramétrique :** $\\begin{cases} x = a + R\\cos\\theta \\\\ y = b + R\\sin\\theta \\end{cases} \\;(\\theta \\in \\mathbb{R})$.\n" +
            "• $x^2+y^2+ax+by+c=0$ est un cercle ssi $a^2+b^2-4c > 0$ (centre $(-\\frac{a}{2}; -\\frac{b}{2})$, rayon $\\frac{\\sqrt{a^2+b^2-4c}}{2}$).",
          `${green("Positions relatives droite $(D)$ – cercle $(\\mathcal{C}(\\Omega; R))$ (avec $d = d(\\Omega, (D))$) :")}\n` +
            "• **$d > R$ :** aucune intersection. • **$d = R$ :** $(D)$ tangente à $(\\mathcal{C})$. • **$d < R$ :** $(D)$ coupe $(\\mathcal{C})$ en 2 points.\n" +
            "• **Tangente en $A \\in (\\mathcal{C})$ :** $M \\in (T) \\iff \\overrightarrow{AM}\\cdot\\overrightarrow{\\Omega A} = 0$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 5 : « Le produit scalaire dans le plan »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Le produit scalaire dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Le produit scalaire dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Écrire l'équation du cercle de diamètre $[AB]$ avec $A(-1; 2)$ et $B(5; 4)$, et celle de la tangente en $A$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Déterminer le cercle $(\\mathcal{C})$ de centre $\\Omega(2; -1)$ tangent à la droite $(D) : x + 2y - 5 = 0$, puis vérifier si $M(3; 0)$ est à l'intérieur ou à l'extérieur du disque.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $(\\mathcal{C}) : x^2 + y^2 - 4x + 2y - 20 = 0$ et $(D) : x - y + 1 = 0$.\n" +
            "  1) Montrer que $(D)$ coupe $(\\mathcal{C})$ en deux points $E$ et $F$, calculer leurs coordonnées et la longueur $EF$.\n" +
            "  2) Donner les équations des deux tangentes à $(\\mathcal{C})$ perpendiculaires à $(D)$.",
        ].join("<br><br>"),
          }
        ]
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler $\\cos\\left(\\frac{\\pi}{2} - x\\right)$ et $\\sin(-x)$",
          tissageEnseignant:
            "- Démontrer $\\cos(a-b) = \\cos a\\cos b + \\sin a\\sin b$ via le produit scalaire sur le cercle trigonométrique\n- En déduire $\\cos(a+b)$, $\\sin(a\\pm b)$, $\\tan(a\\pm b)$, les formules de duplication et de linéarisation",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Formules d'addition :")}\n${red("II. Duplication et linéarisation :")}`,
          evalEnseignant:
            "- Faire calculer des valeurs exactes ($\\frac{\\pi}{12}$, $\\frac{5\\pi}{12}$) et démontrer des identités trigonométriques",
        }),
        tissageEvaluation: [`${red("Activité :")} Sur le cercle trigonométrique, $A$ et $B$ ont pour abscisses curvilignes $a$ et $b$. Calculer $\\overrightarrow{OA}\\cdot\\overrightarrow{OB}$ de deux manières pour obtenir $\\cos(a-b)$.`].join("<br><br>"),
        cours: [`${red("I. Formules d'addition :")}`,
          "• $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$ $\\quad$;$\\quad$ $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$.\n" +
            "• $\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b$ $\\quad$;$\\quad$ $\\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b$.\n" +
            "• $\\tan(a + b) = \\frac{\\tan a + \\tan b}{1 - \\tan a\\tan b}$ $\\quad$;$\\quad$ $\\tan(a - b) = \\frac{\\tan a - \\tan b}{1 + \\tan a\\tan b}$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Calculer $\\cos\\frac{\\pi}{12}$ et $\\sin\\frac{\\pi}{12}$ (via $\\frac{\\pi}{3}-\\frac{\\pi}{4}$), puis $\\cos\\frac{\\pi}{8}$.\n` +
            "2) Simplifier $\\cos x\\cos(2x) - \\sin x\\sin(2x)$ et montrer que $\\frac{\\sin(2x)}{1 + \\cos(2x)} = \\tan x$."].join("<br><br>"),
        cours: [`${red("II. Formules de duplication et linéarisation :")}`,
          "• $\\sin(2a) = 2\\sin a\\cos a$ ; $\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$ ; $\\tan(2a) = \\frac{2\\tan a}{1-\\tan^2 a}$.\n" +
            "• **Linéarisation :** $\\cos^2 a = \\frac{1+\\cos(2a)}{2}$ et $\\sin^2 a = \\frac{1-\\cos(2a)}{2}$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Confondre $\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$ et $\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b$ (signe opposé !).\n" +
          "• Oublier les solutions « $-\\alpha$ » dans $\\cos X = \\cos\\alpha$ ou « $\\pi - \\alpha$ » dans $\\sin X = \\sin\\alpha$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Calculer $\\sqrt{(\\sqrt{3})^2 + 1^2}$ et identifier l'angle associé au point $(\\frac{\\sqrt{3}}{2}; \\frac{1}{2})$",
          tissageEnseignant:
            "- Démontrer la transformation $a\\cos x + b\\sin x = \\sqrt{a^2+b^2}\\cos(x - \\varphi)$\n- Résoudre équations et inéquations de la forme $a\\cos x + b\\sin x = c$ (ou $\\ge c$) sur $\\mathbb{R}$ et sur $[0; 2\\pi[$ ou $[-\\pi; \\pi]$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Transformation de $a\\cos x + b\\sin x$ et équations :")}\n${green("- Formule de réduction et méthode de résolution :")}\n${green("- Inéquations trigonométriques sur un intervalle :")}`,
          evalEnseignant:
            "- Faire résoudre sur $[0; 2\\pi[$ et $[-\\pi; \\pi]$ des équations et inéquations du type $a\\cos x + b\\sin x = c$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\cos x + \\sqrt{3}\\sin x$.` +
            ggbBlock({
              type: "plot",
              title: "Réduction de f(x) = cos(x) + √3 sin(x) = 2 cos(x - π/3)",
              caption: "Amplitude $r = 2$, déphasage $\\varphi = \\frac{\\pi}{3}$ : résolution graphique de $f(x) = 1$",
              xMin: -3.2,
              xMax: 6.3,
              yMin: -2.4,
              yMax: 2.4,
              grid: true,
              functions: [
                { expr: "cos(x) + sqrt(3)*sin(x)", label: "2cos(x-pi/3)", color: "#2563eb" },
                { expr: "1", label: "y = 1", color: "#dc2626", dashed: true },
              ],
            }) +
            "1) Factoriser par $r = \\sqrt{1^2 + (\\sqrt{3})^2} = 2$ pour écrire $f(x) = 2\\cos\\left(x - \\frac{\\pi}{3}\\right)$.\n" +
            "2) En déduire les solutions de $f(x) = 1$ dans $\\mathbb{R}$ puis dans $[0; 2\\pi[$.",
          `${red("Application 2 :")} Résoudre dans $\\mathbb{R}$ puis sur $[-\\pi; \\pi]$ : $\\sqrt{3}\\cos x - \\sin x = \\sqrt{2}$ et $\\cos x + \\sin x \\le 1$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Transformation de $a\\cos x + b\\sin x$ :")}`,
          `${green("Théorème :")} Pour $(a; b) \\neq (0; 0)$, soit $r = \\sqrt{a^2 + b^2}$. Il existe $\\varphi \\in \\mathbb{R}$ tel que $\\cos\\varphi = \\frac{a}{r}$ et $\\sin\\varphi = \\frac{b}{r}$, et :\n` +
            "$$a\\cos x + b\\sin x = r\\cos(x - \\varphi)$$",
          `${green("Résolution de $a\\cos x + b\\sin x = c$ :")} Équivaut à $\\cos(x - \\varphi) = \\frac{c}{r}$.\n` +
            "• Si $|c| > r$ : aucune solution. • Si $|c| \\le r$ : on écrit $\\frac{c}{r} = \\cos\\alpha$, d'où $x - \\varphi \\equiv \\pm\\alpha\\;[2\\pi]$.",
          `${green("Remarque (Inéquations) :")} Pour résoudre $r\\cos(x - \\varphi) \\ge c$ sur $[0; 2\\pi[$, on pose $X = x - \\varphi$ et on lit l'arc correspondant sur le cercle trigonométrique.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 6 : « Calcul trigonométrique »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Calcul trigonométrique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Calcul trigonométrique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\cos(2a)$ et $\\sin(2a)$ sachant que $\\cos a = -\\frac{4}{5}$ et $a \\in ]\\frac{\\pi}{2}; \\pi[$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre sur $[0; 2\\pi[$ : $\\sqrt{3}\\cos x + \\sin x = \\sqrt{3}$, puis $\\cos(2x) + \\sin x = 1$.\n" +
            "• **Exercice 3 :** Résoudre sur $[-\\pi; \\pi]$ l'inéquation $\\cos x - \\sin x \\ge \\frac{\\sqrt{2}}{2}$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 4 :** Soit $f(x) = \\cos^2 x + \\sqrt{3}\\sin x\\cos x$.\n" +
            "  1) Montrer à l'aide de la linéarisation que $f(x) = \\frac{1}{2} + \\cos\\left(2x - \\frac{\\pi}{3}\\right)$.\n" +
            "  2) Résoudre $f(x) = 1$ sur $[0; \\pi]$ et en déduire les valeurs maximale et minimale de $f$ sur $\\mathbb{R}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
