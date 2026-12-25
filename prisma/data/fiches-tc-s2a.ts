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

export const FICHES_TC_S2A: FicheSeedRecord[] = [
  // =========================================================================
  // TC-S2-01 : La droite dans le plan (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "La droite dans le plan",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les coordonnées d'un vecteur, d'un milieu et utiliser le déterminant $\\det(\\vec{u},\\vec{v})$ pour tester la colinéarité et l'alignement.\n- Déterminer et exploiter la représentation paramétrique et l'équation cartésienne $ax + by + c = 0$ d'une droite.\n- Étudier la position relative de deux droites (parallèles, confondues, sécantes) et trouver leur point d'intersection.",
    programContents:
      "- Repère du plan $(O;\\vec{i};\\vec{j})$, coordonnées d'un point/vecteur, déterminant de deux vecteurs et critère de colinéarité.\n- Droite définie par un point et un vecteur directeur : représentation paramétrique et équation cartésienne $ax+by+c=0$, équation réduite $y=mx+p$.\n- Positions relatives de deux droites dans le plan.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques du Tronc Commun, introduire le déterminant dans un repère quelconque (pas besoin d'orthonormé pour la colinéarité, les équations cartésiennes et paramétriques). Le vecteur normal et la distance point-droite relèvent de la 1ère Bac (produit scalaire).",
    prerequisites: "- Calcul vectoriel dans le plan (TC S1), repère et équation réduite (3AC).",
    extensions: "- Produit scalaire dans le plan (vecteur normal, cercle en 1BAC), programmation linéaire.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler les coordonnées du vecteur $\\overrightarrow{AB}$ et du milieu $I$ de $[AB]$",
          tissageEnseignant:
            "- Définir repère du plan, coordonnées de $\\vec{u}$ dans la base $(\\vec{i};\\vec{j})$ et règles de calcul\n- Introduire le déterminant $\\det(\\vec{u},\\vec{v}) = xy' - x'y$ et démontrer la condition analytique de colinéarité",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Coordonnées et déterminant de deux vecteurs :")}\n${green("- Base, repère et formules analytiques :")}\n${green("- Déterminant et critère de colinéarité / alignement :")}`,
          evalEnseignant: "- Proposer des tests d'alignement et de parallélisme analytique (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère $(O;\\vec{i};\\vec{j})$, on considère $\\vec{u}(x; y)$ et $\\vec{v}(x'; y')$ non nuls.\n` +
            "1) Montrer que s'il existe $k\\in\\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$, alors $xy' - x'y = 0$.\n" +
            "2) Réciproquement, si $x\\neq 0$ et $xy' - x'y = 0$, en posant $k = \\frac{x'}{x}$, vérifier que $y' = ky$ et donc $\\vec{v} = k\\vec{u}$.",
          `${red("Application 1 :")} Dans $(O;\\vec{i};\\vec{j})$, soient $A(1; -2)$, $B(3; 2)$, $C(5; 6)$ et $D(-1; 4)$.\n` +
            "1) Calculer $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$ ; les points $A, B, C$ sont-ils alignés ?\n" +
            "2) Déterminer le réel $m$ pour que $\\vec{u}(m-1; 2)$ et $\\vec{v}(3; m)$ soient colinéaires.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Coordonnées dans un repère et déterminant :")}`,
          `${green("1) Coordonnées :")} Dans $(O;\\vec{i};\\vec{j})$, tout point $M$ vérifie $\\overrightarrow{OM} = x\\vec{i} + y\\vec{j}$ ($M(x;y)$). Pour $A(x_A; y_A)$ et $B(x_B; y_B)$ :\n` +
            "• $\\overrightarrow{AB}(x_B - x_A; y_B - y_A)$ ; • Milieu $I$ de $[AB]$ : $I\\left(\\frac{x_A+x_B}{2}; \\frac{y_A+y_B}{2}\\right)$ ;\n" +
            "• Pour $\\vec{u}(x;y)$, $\\vec{v}(x';y')$ et $\\lambda\\in\\mathbb{R}$ : $(\\vec{u}+\\vec{v})(x+x'; y+y')$ et $(\\lambda\\vec{u})(\\lambda x; \\lambda y)$.",
          `${green("2) Déterminant et critère de colinéarité :")}\n` +
            "• On appelle **déterminant** de $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ le réel : **$\\det(\\vec{u},\\vec{v}) = \\begin{vmatrix} x & x' \\\\ y & y' \\end{vmatrix} = xy' - x'y$**.\n" +
            "• **Théorème :** $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** si et seulement si **$\\det(\\vec{u}, \\vec{v}) = 0$**.\n" +
            "• **Conséquences :** $A, B, C$ alignés $\\iff \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$ ; $(AB)\\parallel(CD) \\iff \\det(\\overrightarrow{AB}, \\overrightarrow{CD}) = 0$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment traduire analytiquement qu'un point $M(x;y)$ appartient à la droite $(D)$ passant par $A$ et dirigée par $\\vec{u}$ ?",
          tissageEnseignant:
            "- Déduire la représentation paramétrique de $\\overrightarrow{AM} = t\\vec{u}$ ($t\\in\\mathbb{R}$)\n- Déduire l'équation cartésienne $ax + by + c = 0$ de $\\det(\\overrightarrow{AM}, \\vec{u}) = 0$ et identifier un vecteur directeur $\\vec{u}(-b; a)$\n- Étudier la position relative de deux droites par déterminant",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Équations et représentation paramétrique d'une droite :")}\n${red("III. Positions relatives de deux droites :")}`,
          evalEnseignant: "- Faire passer entre paramétrique, cartésienne et réduite et trouver l'intersection de deux droites (Applications 2 et 3)",
        }),
        tissageEvaluation: [`${red("Application 2 :")} Soient $A(2; -1)$ et $\\vec{u}(-3; 4)$.\n` +
            "1) Écrire une représentation paramétrique puis une équation cartésienne de la droite $D(A; \\vec{u})$.\n" +
            "2) Vérifier si $B(-4; 7) \\in D$ et donner l'équation réduite de $D$."].join("<br><br>"),
        cours: [`${red("II. Équations et paramétrage d'une droite :")}`,
          `${green("1) Représentation paramétrique de $D(A(x_A; y_A);\\; \\vec{u}(\\alpha; \\beta))$ :")}\n` +
            "$$M(x; y) \\in D \\iff \\text{il existe } t \\in \\mathbb{R} \\text{ tel que } \\overrightarrow{AM} = t\\vec{u} \\iff \\begin{cases} x = x_A + \\alpha t \\\\ y = y_A + \\beta t \\end{cases} \\quad (t \\in \\mathbb{R})$$\n" +
            `${green("2) Équation cartésienne :")} $\\det(\\overrightarrow{AM}, \\vec{u}) = 0$ donne **$ax + by + c = 0$** avec $(a, b) \\neq (0, 0)$.\n` +
            "• Réciproquement, la droite $ax + by + c = 0$ a pour **vecteur directeur $\\vec{u}(-b; a)$**.\n" +
            "• Si $b \\neq 0$, on obtient l'**équation réduite** $y = mx + p$ de pente $m = -\\frac{a}{b}$ et vecteur directeur $(1; m)$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 3 :")} Étudier la position relative des droites $(D_1) : 2x - 3y + 5 = 0$ et $(D_2) : \\begin{cases} x = 1 + 3t \\\\ y = -1 + 2t \\end{cases}$ ($t\\in\\mathbb{R}$), puis $(D_3) : x + y - 4 = 0$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Droites (D1) : 2x-3y+5=0 et (D3) : x+y-4=0 sécantes en I(1.4 ; 2.6)",
              xMin: -3,
              xMax: 5,
              yMin: -2,
              yMax: 5,
              grid: true,
              functions: [
                { expr: "(2*x + 5)/3", label: "(D1)", color: "#2563eb" },
                { expr: "4 - x", label: "(D3)", color: "#dc2626" },
              ],
            })].join("<br><br>"),
        cours: [`${red("III. Positions relatives de $(D): ax+by+c=0$ et $(D'): a'x+b'y+c'=0$ :")}`,
          "• $(D) \\parallel (D') \\iff \\det(\\vec{u}, \\vec{u'}) = ab' - a'b = 0$ *(confondues si $(a,b,c)$ et $(a',b',c')$ sont proportionnels, strictement parallèles sinon)*.\n" +
            "• Si **$ab' - a'b \\neq 0$**, les droites sont **sécantes** en un unique point obtenu en résolvant le système."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 8 : « La droite dans le plan »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « La droite dans le plan »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « La droite dans le plan »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer une équation cartésienne de la droite $(AB)$ avec $A(-1; 4)$ et $B(2; -5)$.\n" +
            "• **Exercice 2 :** Donner un vecteur directeur et une représentation paramétrique de $(\\Delta) : 3x - 2y + 6 = 0$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Déterminer $m$ pour que $(D_m) : (m-1)x + (2m+1)y - 3 = 0$ soit parallèle à $(D') : 2x + 5y - 1 = 0$, puis passe par $A(1; 1)$.\n" +
            "• **Exercice 4 :** Trouver les coordonnées du point d'intersection des droites $x = 2 - t, y = 1 + 3t$ et $2x + y - 8 = 0$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Dans $(O;\\vec{i};\\vec{j})$, soient $A(1;1)$, $B(5;3)$, $C(3;7)$. Trouver les équations des médianes issues de $A$ et de $B$, puis déterminer le centre de gravité $G$ et vérifier $G \\in (CC')$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S2-02 : Trigonométrie 1 (Calculs) (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Trigonométrie 1 (Calculs)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Convertir entre degré, radian et grade et déterminer l'abscisse curviligne principale dans $]-\\pi; \\pi]$.\n- Utiliser le cercle trigonométrique et la relation de Chasles pour les angles orientés.\n- Calculer $\\cos x$, $\\sin x$, $\\tan x$ à l'aide des valeurs remarquables, de $\\cos^2 x + \\sin^2 x = 1$ et des formules d'angles associés ($\\pm x, \\pi\\pm x, \\frac{\\pi}{2}\\pm x$).",
    programContents:
      "- Cercle trigonométrique, radian, abscisse curviligne et abscisse curviligne principale.\n- Angles orientés de deux demi-droites ou de deux vecteurs ; relation de Chasles.\n- Lignes trigonométriques $\\cos x, \\sin x, \\tan x$ : valeurs remarquables, identités $\\cos^2 x+\\sin^2 x=1$, $1+\\tan^2 x=\\frac{1}{\\cos^2 x}$ et angles associés.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, démontrer les valeurs remarquables ($\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}$) sur le triangle équilatéral et le carré, et faire lire visuellement les angles associés par symétries sur le cercle trigonométrique. Les formules d'addition $\\cos(a\\pm b)$ relèvent de la 1ère Bac.",
    prerequisites: "- Trigonométrie dans le triangle rectangle (3AC).",
    extensions: "- Trigonométrie 2 (Équations), calcul trigonométrique et rotation (1BAC).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la longueur d'un cercle de rayon $1$ et la mesure de son angle plein en degrés ?",
          tissageEnseignant:
            "- Introduire le radian et la proportionnalité Degré $\\leftrightarrow$ Radian $\\leftrightarrow$ Grade\n- Définir cercle trigonométrique orienté, abscisses curvilignes ($x + 2k\\pi$) et méthode pour trouver l'abscisse curviligne principale dans $]-\\pi; \\pi]$\n- Définir mesure d'un angle orienté et relation de Chasles",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Radian, cercle trigonométrique et abscisse curviligne :")}\n${red("II. Angles orientés et relation de Chasles :")}`,
          evalEnseignant: "- Faire convertir des angles et déterminer l'abscisse curviligne principale de grands multiples de $\\pi$ (Applications 1 et 2)",
        }),
        tissageEvaluation: [`${red("Activité :")} Sur un cercle de centre $O$ et de rayon $R=1$, un arc $\\widehat{AM}$ mesure $\\frac{\\pi}{3}$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Cercle trigonométrique orienté : point image M(cos θ ; sin θ) et points remarquables",
              xRange: [-1.5, 1.5],
              yRange: [-1.5, 1.5],
              ggbCommands: [
                "O=(0,0)",
                "I=(1,0)",
                "J=(0,1)",
                "Ip=(-1,0)",
                "Jp=(0,-1)",
                "Circle(O,1)",
                "Segment(Ip,I)",
                "Segment(Jp,J)",
                "M=(0.866,0.5)",
                "Segment(O,M)",
                "ShowLabel(O,true)",
                "ShowLabel(I,true)",
                "ShowLabel(J,true)",
                "ShowLabel(M,true)",
              ],
              animation: {
                slider: "theta",
                min: 0,
                max: 6.28,
                step: 0.1,
                speed: 0.9,
                defaultValue: 0.52,
                autoPlay: true,
                description: "Déplacez θ pour lire (cos θ ; sin θ) et repérer les angles associés sur le cercle",
              },
            }) +
            "1) En quelle unité mesure-t-on l'angle $\\widehat{AOM} = \\frac{\\pi}{3}\\text{ rad}$ ? Convertir en degrés.\n" +
            "2) Montrer que $\\frac{13\\pi}{3}$ et $-\\frac{5\\pi}{3}$ correspondent au même point $M$ sur le cercle trigonométrique."].join("<br><br>"),
        cours: [`${red("I. Unités d'angle, cercle trigonométrique et abscisses curvilignes :")}`,
          `${green("1) Radian, degré et grade :")} Un cercle de rayon $R$ intercepté par un angle de $1\\text{ radian}$ a un arc de longueur $R$. La correspondance est proportionnelle :\n` +
            "$$\\frac{d}{180} = \\frac{r}{\\pi} = \\frac{g}{200}$$\n" +
            `${green("2) Cercle trigonométrique et abscisse curviligne principale :")}\n` +
            "• Le cercle trigonométrique $(\\mathcal{C})$ est le cercle de centre $O$, de rayon $1$, muni du **sens direct** (anti-horaire).\n" +
            "• Si $x$ est une abscisse curviligne d'un point $M$, toutes ses abscisses curvilignes sont de la forme **$x + 2k\\pi$** ($k \\in \\mathbb{Z}$).\n" +
            "• Il existe une unique abscisse curviligne $\\alpha \\in ]-\\pi; \\pi]$, appelée **abscisse curviligne principale** de $M$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Convertir en radians : $30^\\circ, 45^\\circ, 60^\\circ, 120^\\circ, 150^\\circ$ ; et en degrés : $\\frac{5\\pi}{6}, \\frac{3\\pi}{4}, \\frac{7\\pi}{12}$.\n` +
            "2) Déterminer l'abscisse curviligne principale $\\alpha \\in ]-\\pi; \\pi]$ de : $\\frac{25\\pi}{4}$, $-\\frac{37\\pi}{6}$ et $\\frac{2025\\pi}{3}$."].join("<br><br>"),
        cours: [`${red("II. Angles orientés et relation de Chasles :")}`,
          "• $(\\vec{u}, \\vec{v}) + (\\vec{v}, \\vec{w}) \\equiv (\\vec{u}, \\vec{w})\\;[2\\pi]$ ; $(\\vec{v}, \\vec{u}) \\equiv -(\\vec{u}, \\vec{v})\\;[2\\pi]$ ; $(-\\vec{u}, -\\vec{v}) \\equiv (\\vec{u}, \\vec{v})\\;[2\\pi]$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Lire les coordonnées $(\\cos x; \\sin x)$ des points $I(1;0)$ et $J(0;1)$",
          tissageEnseignant:
            "- Définir $\\cos x$, $\\sin x$, $\\tan x$ sur le cercle trigonométrique et établir $-1 \\le \\cos x, \\sin x \\le 1$ et les 2 relations fondamentales\n- Construire le tableau complet des valeurs remarquables\n- Établir toutes les formules d'angles associés ($-x, \\pi\\pm x, \\frac{\\pi}{2}\\pm x$) par symétries",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Lignes trigonométriques et relations fondamentales :")}\n${red("IV. Valeurs remarquables et angles associés :")}`,
          evalEnseignant: "- Proposer des calculs exacts de $\\cos x, \\sin x, \\tan x$ et des simplifications d'expressions (Applications 2 et 3)",
        }),
        tissageEvaluation: [
          `${red("Application 2 :")} 1) Sachant que $\\sin x = \\frac{3}{5}$ et $x \\in ]\\frac{\\pi}{2}; \\pi]$, calculer $\\cos x$ et $\\tan x$.\n` +
            "2) Sachant que $\\tan x = -2$ et $x \\in ]-\\frac{\\pi}{2}; 0[$, calculer $\\cos x$ et $\\sin x$.",
          `${red("Application 3 :")} Calculer sans calculatrice :\n` +
            "$A = \\cos\\frac{7\\pi}{6} + \\sin\\frac{5\\pi}{3} - \\tan\\frac{3\\pi}{4}$ $\\quad$ et $\\quad$ $B(x) = \\cos(\\pi + x) + \\sin(\\frac{\\pi}{2} - x) + \\cos(\\frac{\\pi}{2} + x) + \\sin(\\pi - x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Lignes trigonométriques et relations fondamentales :")}`,
          `${green("1) Définitions et encadrements :")} Si $M(x) \\in (\\mathcal{C})$, $\\overrightarrow{OM} = \\cos(x)\\vec{i} + \\sin(x)\\vec{j}$. Pour tout $x \\in \\mathbb{R}$ :\n` +
            "• **$-1 \\le \\cos x \\le 1$** et **$-1 \\le \\sin x \\le 1$** ; **$\\cos^2 x + \\sin^2 x = 1$**.\n" +
            "• Pour $x \\neq \\frac{\\pi}{2} + k\\pi$ : **$\\tan x = \\frac{\\sin x}{\\cos x}$** et **$1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$**.",
          `${red("IV. Valeurs remarquables et angles associés :")}`,
          `<table class="fiche-table"><thead><tr><th>$x$</th><th>$0$</th><th>$\\frac{\\pi}{6}$</th><th>$\\frac{\\pi}{4}$</th><th>$\\frac{\\pi}{3}$</th><th>$\\frac{\\pi}{2}$</th></tr></thead><tbody>` +
            `<tr><td>$\\sin x$</td><td>$0$</td><td>$\\frac{1}{2}$</td><td>$\\frac{\\sqrt{2}}{2}$</td><td>$\\frac{\\sqrt{3}}{2}$</td><td>$1$</td></tr>` +
            `<tr><td>$\\cos x$</td><td>$1$</td><td>$\\frac{\\sqrt{3}}{2}$</td><td>$\\frac{\\sqrt{2}}{2}$</td><td>$\\frac{1}{2}$</td><td>$0$</td></tr>` +
            `<tr><td>$\\tan x$</td><td>$0$</td><td>$\\frac{\\sqrt{3}}{3}$</td><td>$1$</td><td>$\\sqrt{3}$</td><td>Non déf.</td></tr></tbody></table>`,
          `${green("Angles associés (par symétries du cercle) :")}\n` +
            "• **$-x$ :** $\\cos(-x)=\\cos x$, $\\sin(-x)=-\\sin x$, $\\tan(-x)=-\\tan x$.\n" +
            "• **$\\pi - x$ :** $\\cos(\\pi-x)=-\\cos x$, $\\sin(\\pi-x)=\\sin x$ ; **$\\pi + x$ :** $\\cos(\\pi+x)=-\\cos x$, $\\sin(\\pi+x)=-\\sin x$.\n" +
            "• **$\\frac{\\pi}{2} - x$ :** $\\cos(\\frac{\\pi}{2}-x)=\\sin x$, $\\sin(\\frac{\\pi}{2}-x)=\\cos x$ ; **$\\frac{\\pi}{2} + x$ :** $\\cos(\\frac{\\pi}{2}+x)=-\\sin x$, $\\sin(\\frac{\\pi}{2}+x)=\\cos x$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 9 : « Trigonométrie 1 (Calculs) »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Trigonométrie 1 (Calculs) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Trigonométrie 1 (Calculs) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Placer sur le cercle trigonométrique les points d'abscisses curvilignes $-\\frac{5\\pi}{6}$, $\\frac{17\\pi}{4}$ et $-\\frac{19\\pi}{3}$.\n" +
            "• **Exercice 2 :** Calculer $S = \\cos\\frac{\\pi}{8} + \\cos\\frac{3\\pi}{8} + \\cos\\frac{5\\pi}{8} + \\cos\\frac{7\\pi}{8}$ puis $\\sin^2\\frac{\\pi}{12} + \\sin^2\\frac{5\\pi}{12}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Montrer que pour tout $x \\in \\mathbb{R}$, $(\\cos x + \\sin x)^2 + (\\cos x - \\sin x)^2 = 2$ et $\\cos^4 x - \\sin^4 x = \\cos^2 x - \\sin^2 x$.\n" +
            "• **Exercice 4 :** Calculer $\\sin\\alpha$ et $\\tan\\alpha$ sachant que $\\cos\\alpha = -\\frac{\\sqrt{5}}{3}$ et $\\alpha \\in [\\pi; \\frac{3\\pi}{2}]$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Dans la figure d'un triangle $ABC$, on donne $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\frac{\\pi}{4}\\;[2\\pi]$ et $(\\overrightarrow{BC}, \\overrightarrow{BA}) \\equiv -\\frac{\\pi}{3}\\;[2\\pi]$. Calculer une mesure de $(\\overrightarrow{CA}, \\overrightarrow{CB})$ par relation de Chasles.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S2-03 : Trigonométrie 2 (Équations) (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Trigonométrie 2 (Équations)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre dans $\\mathbb{R}$ et sur un intervalle donné ($[0;2\\pi[$, $]-\\pi;\\pi]$) les équations $\\cos x = a$, $\\sin x = a$ et $\\tan x = a$.\n- Résoudre graphiquement sur le cercle trigonométrique des inéquations du type $\\cos x \\ge a$, $\\sin x < a$, $\\tan x \\le a$.\n- Connaître les variations, parité, périodicité et courbes des fonctions $\\sin$ et $\\cos$.",
    programContents:
      "- Équations trigonométriques fondamentales : $\\cos x = \\cos\\alpha$, $\\sin x = \\sin\\alpha$, $\\tan x = \\tan\\alpha$ et cas particuliers ($a\\in\\{-1, 0, 1\\}$, $|a|>1$).\n- Équations du second degré en $\\cos x$ ou $\\sin x$.\n- Inéquations trigonométriques sur $]-\\pi; \\pi]$ ou $[0; 2\\pi[$ via lecture sur le cercle trigonométrique.\n- Notions sur les fonctions $x\\mapsto \\cos x$ et $x\\mapsto \\sin x$ (courbes, parité, périodicité, variations).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, privilégier le cercle trigonométrique pour visualiser les deux séries de solutions d'une équation et les arcs solutions d'une inéquation. Les équations de type $a\\cos x + b\\sin x = c$ et formules d'addition sont au programme de 1ère Bac.",
    prerequisites: "- Trigonométrie 1 (TC S2), équations du 2nd degré (TC S1).",
    extensions: "- Calcul trigonométrique avancé (1BAC), dérivation et limites trigonométriques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Pour quels angles de $]-\\pi; \\pi]$ a-t-on $\\cos x = \\frac{1}{2}$ et $\\sin x = \\frac{\\sqrt{2}}{2}$ ?",
          tissageEnseignant:
            "- Établir les équivalences de résolution dans $\\mathbb{R}$ pour $\\cos x = \\cos\\alpha$, $\\sin x = \\sin\\alpha$ et $\\tan x = \\tan\\alpha$\n- Traiter la recherche des solutions dans un intervalle borné ($[0; 2\\pi[$ ou $]-\\pi; \\pi]$) par encadrement de $k \\in \\mathbb{Z}$\n- Résoudre des équations composées $\\cos(2x - \\frac{\\pi}{3}) = \\dots$ et quadratiques",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations trigonométriques dans $\\mathbb{R}$ et sur un intervalle :")}`,
          evalEnseignant: "- Proposer des équations de référence et se ramenant au 2nd degré (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Application 1 :")} Résoudre dans $\\mathbb{R}$, puis dans $]-\\pi; \\pi]$ et $[0; 2\\pi[$ :\n` +
            "1) $\\cos x = \\frac{\\sqrt{3}}{2}$ ; $\\qquad$ 2) $\\sin x = -\\frac{1}{2}$ ; $\\qquad$ 3) $\\tan x = \\sqrt{3}$.",
          `${red("Application 2 :")} 1) Résoudre dans $[0; 2\\pi[$ : $\\cos\\left(2x - \\frac{\\pi}{3}\\right) = \\frac{\\sqrt{2}}{2}$ et $\\sin(3x) = \\sin(x)$.\n` +
            "2) Résoudre dans $]-\\pi; \\pi]$ : $2\\sin^2 x - \\sin x - 1 = 0$ *(poser $X = \\sin x$)*.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équations trigonométriques fondamentales :")}`,
          `<table class="fiche-table"><thead><tr><th>Équation</th><th>Condition</th><th>Solutions dans $\\mathbb{R}$ ($k\\in\\mathbb{Z}$)</th></tr></thead><tbody>` +
            `<tr><td>$\\cos x = \\cos\\alpha$</td><td>$\\alpha \\in \\mathbb{R}$</td><td>$x = \\alpha + 2k\\pi$ ou $x = -\\alpha + 2k\\pi$</td></tr>` +
            `<tr><td>$\\sin x = \\sin\\alpha$</td><td>$\\alpha \\in \\mathbb{R}$</td><td>$x = \\alpha + 2k\\pi$ ou $x = \\pi - \\alpha + 2k\\pi$</td></tr>` +
            `<tr><td>$\\tan x = \\tan\\alpha$</td><td>$x, \\alpha \\neq \\frac{\\pi}{2}+k\\pi$</td><td>$x = \\alpha + k\\pi$</td></tr></tbody></table>`,
          `${green("Cas particuliers :")} • Si $|a| > 1$, $\\cos x = a$ et $\\sin x = a$ n'ont **aucune solution** ($S = \\emptyset$).\n` +
            "• $\\cos x = 0 \\iff x = \\frac{\\pi}{2} + k\\pi$ ; $\\sin x = 0 \\iff x = k\\pi$ ; $\\cos x = 1 \\iff x = 2k\\pi$ ; $\\cos x = -1 \\iff x = \\pi + 2k\\pi$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        title: "la séance 2",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment lire sur le cercle trigonométrique l'arc où l'abscisse $\\cos x$ est supérieure à $\\frac{1}{2}$ ?",
          tissageEnseignant:
            "- Enseigner la méthode graphique en 3 étapes pour les inéquations trigonométriques sur $]-\\pi; \\pi]$ ou $[0; 2\\pi[$\n- Présenter les propriétés et courbes représentatives de $x \\mapsto \\cos x$ et $x \\mapsto \\sin x$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Inéquations trigonométriques sur le cercle :")}\n${red("III. Courbes et propriétés de $\\cos$ et $\\sin$ :")}`,
          evalEnseignant: "- Proposer des inéquations simples et produits (Applications 3 et 4)",
        }),
        tissageEvaluation: [`${red("Application 3 :")} À l'aide du cercle trigonométrique, résoudre :\n` +
            "1) $\\cos x \\ge \\frac{1}{2}$ sur $]-\\pi; \\pi]$, puis sur $[0; 2\\pi[$ ;\n" +
            "2) $\\sin x < \\frac{\\sqrt{2}}{2}$ sur $]-\\pi; \\pi]$ ;\n" +
            "3) $(2\\cos x - 1)(2\\sin x + \\sqrt{3}) \\le 0$ sur $[0; 2\\pi[$."].join("<br><br>"),
        cours: [`${red("II. Inéquations trigonométriques :")}`,
          `${green("Méthode (en 3 étapes) :")}\n` +
            "1. Résoudre l'équation associée ($=$) sur l'intervalle demandé et placer les points sur le cercle trigonométrique.\n" +
            "2. Sur l'axe des cosinus (abscisses) ou des sinus (ordonnées), repérer la zone vérifiant l'inégalité.\n" +
            "3. Parcourir l'intervalle demandé dans le **sens direct** et lire les intervalles d'abscisses curvilignes correspondants."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Activité (Courbes) :")} Tracer les courbes de $\\cos x$ et $\\sin x$ sur $[-\\pi; 2\\pi]$ :\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbes sinusoïdales de y = sin(x) et y = cos(x) sur [-π ; 2π]",
              xMin: -3.5,
              xMax: 6.5,
              yMin: -1.4,
              yMax: 1.4,
              grid: true,
              functions: [
                { expr: "sin(x)", label: "sin(x)", color: "#2563eb" },
                { expr: "cos(x)", label: "cos(x)", color: "#dc2626" },
                { expr: "0.5", label: "y = a (0,5)", color: "#16a34a" },
              ],
              animation: {
                slider: "a",
                min: -1,
                max: 1,
                step: 0.1,
                speed: 0.7,
                defaultValue: 0.5,
                description: "Faites varier a pour visualiser les intersections (solutions de sin x = a et cos x = a)",
              },
            })].join("<br><br>"),
        cours: [`${red("III. Fonctions $x \\mapsto \\cos x$ et $x \\mapsto \\sin x$ :")}`,
          "• Définies et $2\\pi$-périodiques sur $\\mathbb{R}$ ; $\\cos$ est **paire** (symétrique / $(Oy)$) et $\\sin$ est **impaire** (symétrique / $O$).\n" +
            "• Sur $[0; \\pi]$ : $\\cos$ décroît de $1$ à $-1$ ; $\\sin$ croît de $0$ à $1$ sur $[0;\\frac{\\pi}{2}]$ puis décroît de $1$ à $0$ sur $[\\frac{\\pi}{2};\\pi]$."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 10 : « Trigonométrie 2 (Équations) »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « Trigonométrie 2 (Équations) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « Trigonométrie 2 (Équations) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{R}$ puis dans $]-\\pi; \\pi]$ : $\\cos(2x) = -\\frac{1}{2}$ et $\\sin(x + \\frac{\\pi}{4}) = \\frac{\\sqrt{3}}{2}$.\n" +
            "• **Exercice 2 :** Résoudre dans $[0; 2\\pi[$ : $\\tan x \\le 1$ et $\\cos x > -\\frac{\\sqrt{2}}{2}$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Résoudre dans $\\mathbb{R}$ : $2\\cos^2 x + 3\\cos x - 2 = 0$, puis sur $[0; 2\\pi[$ : $2\\cos^2 x + 3\\cos x - 2 \\ge 0$.\n" +
            "• **Exercice 4 :** Montrer que $\\sin^2 x - \\cos^2 x = 0 \\iff |\\tan x| = 1$, puis résoudre sur $]-\\pi; \\pi]$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Résoudre dans $[0; 2\\pi[$ le système : $\\begin{cases} \\cos x \\le \\frac{\\sqrt{3}}{2} \\\\ \\sin x \\ge \\frac{1}{2} \\end{cases}$ et représenter l'arc solution sur le cercle trigonométrique.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // TC-S2-04 : Généralités sur les fonctions (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Généralités sur les fonctions",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer l'ensemble de définition $D_f$, étudier l'égalité de deux fonctions et la parité ($f(-x)=\\pm f(x)$).\n- Étudier la monotonie via le taux d'accroissement $T(x_1, x_2)$ et déterminer les extrema d'une fonction.\n- Conduire l'étude et tracer la courbe des fonctions usuelles : $ax^2$, $ax^2+bx+c$, $\\frac{a}{x}$ et homographique $\\frac{ax+b}{cx+d}$.\n- Résoudre graphiquement des équations $f(x)=g(x)$ et inéquations $f(x)\\le g(x)$.",
    programContents:
      "- Fonction numérique d'une variable réelle, domaine de définition $D_f$, représentation graphique.\n- Parité (symétrie $(Oy)$ / origine $O$), monotonie par le taux d'accroissement, extrema.\n- Étude et tracé des fonctions de référence : $x\\mapsto ax^2+bx+c$ (parabole) et $x\\mapsto \\frac{ax+b}{cx+d}$ (hyperbole).\n- Résolution graphique d'équations et inéquations $f(x) = m$, $f(x) = g(x)$, $f(x) \\le g(x)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques du Tronc Commun, la dérivée n'est PAS au programme de TC (elle relève de la 1ère Bac). Les variations s'étudient exclusivement à l'aide du taux de variation ou de la forme canonique/réduite. La composition $g\\circ f$ et les fonctions majorées/minorées sont vues en 1ère Bac.",
    prerequisites: "- Fonctions linéaires et affines (3AC), équations du 2nd degré et ordre dans $\\mathbb{R}$ (TC S1).",
    extensions: "- Généralités, composée, limites et dérivation en 1ère Bac.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Pour quelles valeurs de $x$ les expressions $\\frac{1}{x-2}$ et $\\sqrt{x+3}$ n'ont-elles pas de sens ?",
          tissageEnseignant:
            "- Définir fonction numérique, image/antécédent, domaine de définition $D_f$ (règles des dénominateurs et radicaux) et égalité de deux fonctions\n- Définir fonction **paire** et fonction **impaire** avec leur interprétation graphique",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Domaine de définition, égalité et parité :")}`,
          evalEnseignant: "- Proposer des recherches de $D_f$ variées et des études de parité (Applications 1 et 2)",
        }),
        tissageEvaluation: [
          `${red("Application 1 :")} Déterminer $D_f$ pour chacune des fonctions suivantes :\n` +
            "$f_1(x) = \\frac{2x + 1}{x^2 - 4}$ ; $f_2(x) = \\sqrt{6 - 2x}$ ; $f_3(x) = \\frac{\\sqrt{x + 1}}{x - 3}$ ; $f_4(x) = \\sqrt{x^2 - 5x + 6}$.\n" +
            "2) Les fonctions $u(x) = \\frac{x^2 - 1}{x - 1}$ et $v(x) = x + 1$ sont-elles égales ?",
          `${red("Application 2 :")} Étudier la parité des fonctions :\n` +
            "$g_1(x) = x^4 - 3x^2 + 1$ ; $g_2(x) = \\frac{x}{x^2 + 1}$ ; $g_3(x) = |x| - \\frac{1}{x^2}$ ; $g_4(x) = x^2 + x$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Domaine de définition, égalité et parité :")}`,
          `${green("1) Domaine de définition $D_f$ :")} C'est l'ensemble des réels $x$ pour lesquels $f(x)$ est calculable :\n` +
            "• Dénominateur $Q(x) \\neq 0$ ; • Expression sous racine $\\sqrt{R(x)}$ : $R(x) \\ge 0$ (strictement $>0$ au dénominateur).\n" +
            `${green("2) Égalité :")} $f = g$ ssi **$D_f = D_g$** et pour tout $x \\in D_f$, $f(x) = g(x)$.\n` +
            `${green("3) Parité (Condition préalable : pour tout $x \\in D_f$, $-x \\in D_f$, domaine symétrique par rapport à $0$) :")}\n` +
            "• $f$ est **paire** ssi pour tout $x \\in D_f$, $f(-x) = f(x)$ *(sa courbe est symétrique par rapport à $(Oy)$)*.\n" +
            "• $f$ est **impaire** ssi pour tout $x \\in D_f$, $f(-x) = -f(x)$ *(sa courbe est symétrique par rapport à l'origine $O$)*.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment traduire algébriquement qu'une courbe « monte » ou « descend » sur un intervalle $I$ ?",
          tissageEnseignant:
            "- Définir fonction croissante, décroissante, constante sur un intervalle $I$\n- Établir la méthode du **taux d'accroissement** $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$, le lien parité–variations et la notion d'extremum",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Monotonie, taux d'accroissement et extrema :")}`,
          evalEnseignant: "- Faire étudier le taux d'accroissement d'une fonction du 2nd degré et d'une fonction homographique (Application 3)",
        }),
        tissageEvaluation: [
          `${red("Application 3 :")} Soit $f(x) = x + \\frac{4}{x}$ définie sur $D_f = \\mathbb{R}^*$.\n` +
            "1) Étudier la parité de $f$.\n" +
            "2) Calculer le taux de variation $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$ pour $x_1\\neq x_2 \\in ]0; +\\infty[$ et montrer que $T = 1 - \\frac{4}{x_1 x_2}$.\n" +
            "3) En déduire les variations de $f$ sur $[2; +\\infty[$ et $]0; 2]$, puis sur $]-\\infty; 0[$ par imparité ; trouver le minimum sur $]0; +\\infty[$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variations et extrema d'une fonction :")}`,
          `${green("1) Taux d'accroissement (ou taux de variation) :")} Pour $x_1 \\neq x_2 \\in I$, soit **$T = \\frac{f(x_1) - f(x_2)}{x_1 - x_2}$** :\n` +
            "• Si pour tous $x_1 \\neq x_2 \\in I$, $T \\ge 0$ (resp. $T > 0$), $f$ est **croissante** (resp. strictement croissante) sur $I$.\n" +
            "• Si pour tous $x_1 \\neq x_2 \\in I$, $T \\le 0$ (resp. $T < 0$), $f$ est **décroissante** (resp. strictement décroissante) sur $I$.\n" +
            `${green("2) Parité et monotonie :")} Sur un intervalle $I$ et son symétrique $I'$ : une fonction **paire** change de sens de variation, tandis qu'une fonction **impaire** conserve le même sens de variation.\n` +
            `${green("3) Extrema :")} $M = f(x_0)$ est maximum de $f$ sur $I$ ssi pour tout $x \\in I$, $f(x) \\le f(x_0)$ ; $m = f(x_0)$ est minimum ssi pour tout $x \\in I$, $f(x) \\ge f(x_0)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est l'allure de la courbe de $x\\mapsto x^2$ et de $x\\mapsto \\frac{1}{x}$ ?",
          tissageEnseignant:
            "- Étudier en détail les paraboles $f(x) = ax^2 + bx + c$ (forme canonique, tableau de variations, sommet, axe $x = -\\frac{b}{2a}$)\n- Étudier en détail les hyperboles $g(x) = \\frac{ax+b}{cx+d}$ (forme réduite $\\beta + \\frac{k}{cx+d}$, asymptotes, centre de symétrie)\n- Résoudre graphiquement $f(x) = g(x)$ et $f(x) \\le g(x)$",
          tracesEnseignant: `- Présenter la fin du cours :\n${red("III. Fonctions usuelles (Paraboles et Hyperboles) :")}\n${red("IV. Résolutions graphiques :")}`,
          evalEnseignant: "- Faire dresser tableaux de variations, tracer parabole + hyperbole et résoudre graphiquement $f(x)\\le g(x)$ (Application 4)",
        }),
        tissageEvaluation: [
          `${red("Application 4 :")} Dans le même repère orthonormé, on étudie $f(x) = x^2 - 2x - 3$ et $g(x) = \\frac{2x + 1}{x - 1}$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Parabole f(x) = a(x - 1)² - 4 et hyperbole g(x) = (2x + 1)/(x - 1)",
              xMin: -4,
              xMax: 6,
              yMin: -6,
              yMax: 8,
              grid: true,
              functions: [
                { expr: "(x - 1)^2 - 4", label: "Cf", color: "#2563eb" },
                { expr: "(2*x + 1)/(x - 1)", label: "Cg", color: "#dc2626" },
              ],
              animation: {
                slider: "a",
                min: -2,
                max: 2,
                step: 0.25,
                speed: 0.8,
                defaultValue: 1,
                description: "Faites varier le coefficient dominant a pour observer la concavité et le sommet de la parabole",
              },
            }) +
            "1) Écrire $f(x) = (x - 1)^2 - 4$ ; donner sommet, axe de symétrie et tableau de variations.\n" +
            "2) Écrire $g(x) = 2 + \\frac{3}{x - 1}$ ; donner ses asymptotes, centre de symétrie et variations.\n" +
            "3) Lire graphiquement (puis vérifier par le calcul) les solutions de $f(x) \\le 0$ et $f(x) = g(x)$.",
        ].join("<br><br>"),
        cours: [`${red("III. Fonctions de référence : Parabole et Hyperbole :")}`,
          `${green("1) Polynôme du 2nd degré $f(x) = ax^2 + bx + c$ ($a \\neq 0$) :")}\n` +
            "Sous forme canonique $f(x) = a(x - \\alpha)^2 + \\beta$ avec $\\alpha = -\\frac{b}{2a}$ et $\\beta = f(\\alpha)$ :\n" +
            "• $\\mathcal{C}_f$ est une **parabole** de sommet $S(\\alpha; \\beta)$ et d'axe de symétrie $x = \\alpha$.\n" +
            "• Si **$a > 0$** : décroissante sur $]-\\infty; \\alpha]$, croissante sur $[\\alpha; +\\infty[$ (minimum $\\beta$).\n" +
            "• Si **$a < 0$** : croissante sur $]-\\infty; \\alpha]$, décroissante sur $[\\alpha; +\\infty[$ (maximum $\\beta$).",
          `${green("2) Fonction homographique $g(x) = \\frac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$) :")}\n` +
            "• Domaine $D_g = \\mathbb{R} \\setminus \\{-\\frac{d}{c}\\}$. $\\mathcal{C}_g$ est une **hyperbole** de centre $\\Omega\\left(-\\frac{d}{c}; \\frac{a}{c}\\right)$ et d'asymptotes $x = -\\frac{d}{c}$ et $y = \\frac{a}{c}$.\n" +
            "• Si $\\Delta = ad - bc > 0$, $g$ est strictement **croissante** sur chaque intervalle ; si $\\Delta < 0$, strictement **décroissante** sur chacun."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: "",
        cours: [`${red("IV. Résolutions graphiques :")} $f(x) = g(x)$ correspond aux abscisses des points d'intersection de $\\mathcal{C}_f$ et $\\mathcal{C}_g$ ; $f(x) < g(x)$ aux intervalles d'abscisses où $\\mathcal{C}_f$ est strictement en dessous de $\\mathcal{C}_g$.`].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 11 : « Généralités sur les fonctions »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 11 : « Généralités sur les fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 11 : « Généralités sur les fonctions »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 7 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 11 : « Généralités sur les fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer $D_f$ et la parité de $f(x) = \\frac{x^3 - x}{x^2 - 4}$.\n" +
            "• **Exercice 2 :** Dresser le tableau de variations et tracer la courbe de $p(x) = -2x^2 + 4x + 6$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 3 :** Étudier $h(x) = \\frac{-x + 3}{x + 1}$ (forme réduite, variations, asymptotes, intersection avec les axes et tracé).\n" +
            "• **Exercice 4 :** Montrer que $u(x) = \\sqrt{x^2 + 1}$ est décroissante sur $]-\\infty; 0]$ et croissante sur $[0; +\\infty[$ par le taux de variation.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 5 :** Un triangle $ABC$ rectangle en $A$ a pour côtés $AB = 6$ et $AC = 8$. Pour $M \\in [AB]$ ($AM=x$), on construit un rectangle $AMNP$ inscrit ($P\\in[AC], N\\in[BC]$). Exprimer l'aire $\\mathcal{A}(x)$ du rectangle et déterminer $x$ pour qu'elle soit maximale.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
