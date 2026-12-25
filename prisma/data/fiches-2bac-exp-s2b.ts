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

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S2B: FicheSeedRecord[] = [
  // =========================================================================
  // 2EXP-S2-11 : Géométrie dans l'espace (Produit scalaire) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace (Produit scalaire)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit scalaire analytique et caractériser un plan par un vecteur normal.\n- Calculer la distance d'un point à un plan.\n- Déterminer l'équation d'une sphère et étudier les intersections sphère–plan et sphère–droite.",
    programContents:
      "- Produit scalaire analytique dans $(O;\\vec{i};\\vec{j};\\vec{k})$, norme et orthogonalité.\n- Vecteur normal $\\vec{n}(a;b;c)$ à $ax+by+cz+d=0$ et distance point–plan.\n- Équation cartésienne d'une sphère et positions relatives sphère–plan / sphère–droite.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare l'exercice de géométrie dans l'espace de l'Examen National (3 pts). Insister sur le projeté orthogonal $H$ de $\\Omega$ sur $(P)$ et sur $r = \\sqrt{R^2 - d^2}$.",
    prerequisites: "- Géométrie analytique de l'espace (1BAC Sc. Exp S2).",
    extensions: "- Produit vectoriel dans l'espace (chapitre suivant).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Dans un R.O.N., calculer $\\vec{u}\\cdot\\vec{v}$ pour $\\vec{u}(2;-1;3)$ et $\\vec{v}(1;4;-2)$.",
          tissageEnseignant:
            "- Consolider produit scalaire, vecteur normal $\\vec{n}(a;b;c)$ et distance $d(A,(P))$\n- Déterminer l'équation d'une sphère (centre-rayon, diamètre $[AB]$, forme développée)",
          tracesEnseignant: `- Structurer :\n${red("I. Produit scalaire, plan normal et distance :")}\n${red("II. Équations cartésiennes d'une sphère :")}`,
          evalEnseignant:
            "- Faire déterminer centre et rayon par mise sous forme canonique et calculer $d(\\Omega, (P))$",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Soit $(\\mathcal{S}) : x^2+y^2+z^2 - 4x + 2y - 2z - 19 = 0$ et $(P) : 2x + 2y - z + 6 = 0$.` +
            ggbBlock({
              type: "geometry",
              title: "Section d'une sphère (S) par un plan (P)",
              caption: "Coupe méridienne : $d = d(\\Omega,(P))$, rayon du cercle d'intersection $r = \\sqrt{R^2 - d^2}$",
              xRange: [-3, 3],
              yRange: [-2.6, 3.2],
              animation: {
                slider: "d",
                min: 0,
                max: 2.2,
                step: 0.1,
                defaultValue: 1.5,
                autoPlay: true,
                description: "Faire varier la distance d du plan au centre Omega",
              },
              points: {
                Omega: { x: 0, y: 0, color: "#2563eb", offset: [-14, -10] },
                H: { x: 0, y: 1.5, color: "#dc2626", offset: [-12, 8] },
                M: { x: 1.66, y: 1.5, color: "#15803d", offset: [6, 6] },
              },
              circles: [{ center: "Omega", radius: 2.24, stroke: "#2563eb" }],
              lines: [{ from: "H", to: "M", color: "#dc2626" }],
              segments: [
                { from: "Omega", to: "H", color: "#dc2626" },
                { from: "Omega", to: "M", dashed: true, color: "#15803d" },
              ],
              rightAngles: [{ a: "Omega", vertex: "H", c: "M" }],
            }) +
            "1) Déterminer le centre $\\Omega$ et le rayon $R$ de $(\\mathcal{S})$, puis calculer $d(\\Omega, (P))$.\n" +
            "2) Calculer $r = \\sqrt{R^2 - d^2}$ et les coordonnées du projeté orthogonal $H$ de $\\Omega$ sur $(P)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit scalaire, vecteur normal et distance :")}`,
          "• $\\vec{u}(x;y;z)\\cdot\\vec{v}(x';y';z') = xx'+yy'+zz'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2+y^2+z^2}$ ; $\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v}=0$.\n" +
            "• $(P) : ax+by+cz+d=0$ admet pour vecteur normal $\\vec{n}(a; b; c)$.\n" +
            "• **Distance :** $d(A, (P)) = \\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$.",
          `${red("II. Équations de sphère :")}`,
          "• Centre $\\Omega(a;b;c)$ et rayon $R$ : $(x-a)^2+(y-b)^2+(z-c)^2 = R^2$.\n" +
            "• Diamètre $[AB]$ : $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Confondre rayon $R$ et $R^2$ dans l'équation de $(\\mathcal{S})$, ou oublier la valeur absolue dans $d(A, (P))$.",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment exprimer paramétriquement la droite $(\\Omega H)$ perpendiculaire à $(P) : 2x - y + 2z - 7 = 0$ ?",
          tissageEnseignant:
            "- Traiter les 3 cas sphère–plan ($d > R, = R, < R$) et la recherche du point de tangence / centre $H$\n- Traiter l'intersection sphère–droite par substitution paramétrique",
          tracesEnseignant: `- Compléter :\n${red("III. Positions relatives sphère–plan et sphère–droite :")}`,
          evalEnseignant:
            "- Faire déterminer le plan tangent en un point $A \\in (\\mathcal{S})$ et l'intersection d'une droite paramétrée avec $(\\mathcal{S})$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Soit $(\\mathcal{S}) : (x-1)^2+(y+2)^2+(z-3)^2 = 14$ et $(P) : x - 2y + 3z - 28 = 0$.\n` +
            "1) Montrer que $(P)$ est tangent à $(\\mathcal{S})$.\n" +
            "2) Déterminer le point de tangence $H$ via la représentation paramétrique de $(\\Omega H)$ dirigée par $\\vec{n}(1;-2;3)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Positions relatives :")}`,
          "• **Sphère–Plan ($d = d(\\Omega, (P))$) :** $d > R \\implies \\emptyset$ ; $d = R \\implies$ tangent en $H$ ; $d < R \\implies$ cercle de centre $H$ et rayon $r = \\sqrt{R^2 - d^2}$.\n" +
            "• **Droite $(\\Omega H)$ :** $\\begin{cases} x = x_\\Omega + at \\\\ y = y_\\Omega + bt \\\\ z = z_\\Omega + ct \\end{cases}$ puis injecter dans $(P)$ pour trouver $t$.\n" +
            "• **Plan tangent en $A \\in (\\mathcal{S})$ :** vecteur normal $\\overrightarrow{\\Omega A}$ donc $\\overrightarrow{AM}\\cdot\\overrightarrow{\\Omega A} = 0$.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce Examen National :")}\n` +
          "• Pour $x^2+y^2+z^2+ax+by+cz+d=0$, vérifier $a^2+b^2+c^2-4d > 0$ avant de donner le centre $\\Omega(-a/2;-b/2;-c/2)$ et $R=\\frac{\\sqrt{a^2+b^2+c^2-4d}}{2}$.",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 11 : « Géométrie dans l'espace (Produit scalaire) »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 11 : « Géométrie dans l'espace (Produit scalaire) » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Équation de la sphère de diamètre $[AB]$ avec $A(1;2;-1), B(3;0;5)$ et du plan tangent en $A$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Trouver l'intersection de la droite $(x=1+t, y=-t, z=2t)$ avec $x^2+y^2+z^2=9$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Calculer $d(\\Omega, (P))$ pour $\\Omega(1;0;-2)$ et $(P): 2x-y+2z-7=0$, rayon du cercle d'intersection avec $\\mathcal{S}(\\Omega; 5)$ et coordonnées de $H$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-12 : Géométrie dans l'espace (Produit vectoriel) (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Géométrie dans l'espace (Produit vectoriel)",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ dans un repère orthonormé direct (R.O.N.D.).\n- Utiliser les 4 applications Nationales : non-alignement, équation de $(ABC)$, aire d'un triangle et distance point–droite.",
    programContents:
      "- Définition géométrique de $\\vec{u} \\wedge \\vec{v}$ et antisymétrie.\n- Expression analytique dans un R.O.N.D.\n- Colinéarité, vecteur normal à $(ABC)$, aire d'un triangle et distance d'un point à une droite.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, insister sur $\\vec{n} = \\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ et $d(M, D) = \\frac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$. Pas de produit mixte théorique.",
    prerequisites: "- Produit scalaire dans l'espace (2BAC PC/SVT S2).",
    extensions: "- Mécanique en Physique (moment d'une force, force de Lorentz).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Que vaut $\\vec{i} \\wedge \\vec{j}$ et $\\vec{j} \\wedge \\vec{i}$ dans un R.O.N.D. ?",
          tissageEnseignant:
            "- Introduire $\\vec{u} \\wedge \\vec{v}$ (direction, sens direct, norme $\\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$) et la formule analytique par déterminants $2\\times 2$\n- Traiter les 4 applications incontournables de l'Examen National",
          tracesEnseignant: `- Structurer :\n${red("I. Définition et expression analytique :")}\n${red("II. Les 4 applications Examen National :")}`,
          evalEnseignant:
            "- Faire déterminer l'équation de $(ABC)$, l'aire $\\mathcal{A}_{ABC}$ et $d(\\Omega, (D))$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} On donne $A(1; 0; 2)$, $B(3; -1; 1)$ et $C(2; 2; 0)$.` +
            ggbBlock({
              type: "geometry",
              title: "Vecteur normal u ∧ v et aire du parallélogramme",
              caption: "$\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ est orthogonal au plan $(ABC)$ ; $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\vec{n}\\|$",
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
            "1) Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et montrer que $A, B, C$ ne sont pas alignés.\n" +
            "2) En déduire une équation cartésienne du plan $(ABC)$ et l'aire du triangle $ABC$."].join("<br><br>"),
        cours: [`${red("I. Produit vectoriel $\\vec{u} \\wedge \\vec{v}$ :")}`,
          "• $\\vec{u}\\wedge\\vec{v} = \\vec{0} \\iff \\vec{u}$ et $\\vec{v}$ colinéaires ; sinon orthogonal à $\\vec{u}$ et $\\vec{v}$, $(\\vec{u},\\vec{v},\\vec{u}\\wedge\\vec{v})$ direct, et $\\|\\vec{u}\\wedge\\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$.\n" +
            "• **Formule analytique (R.O.N.D.) :** $\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} \\wedge \\begin{pmatrix} x' \\\\ y' \\\\ z' \\end{pmatrix} = \\begin{pmatrix} yz' - zy' \\\\ zx' - xz' \\\\ xy' - yx' \\end{pmatrix}$ *(antisymétrique : $\\vec{v}\\wedge\\vec{u} = -\\vec{u}\\wedge\\vec{v}$)*."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer $d(\\Omega, (AB))$ pour $\\Omega(1; 2; -1)$ par $\\frac{\\|\\overrightarrow{A\\Omega}\\wedge\\overrightarrow{AB}\\|}{AB}$.`].join("<br><br>"),
        cours: [`${red("II. Les 4 applications Examen National :")}`,
          "1) **$A, B, C$ non alignés :** $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} \\neq \\vec{0}$.\n" +
            "2) **Vecteur normal à $(ABC)$ :** $\\vec{n} = \\overrightarrow{AB} \\wedge \\overrightarrow{AC}$.\n" +
            "3) **Aire de $ABC$ :** $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n" +
            "4) **Distance de $M$ à $D(A; \\vec{u})$ :** $d(M, D) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$."].join("<br><br>"),
        notes: `${red("Erreur n°1 au Bac :")}\n` +
          "• Oublier le signe **MOINS** devant la deuxième composante du produit vectoriel ($-(xz' - zx') = zx' - xz'$). Toujours vérifier $\\vec{n}\\cdot\\vec{u}=0$ et $\\vec{n}\\cdot\\vec{v}=0$ !",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 12 : « Géométrie dans l'espace (Produit vectoriel) »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 12 : « Géométrie dans l'espace (Produit vectoriel) » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Soient $A(2;1;0), B(0;3;2), C(1;0;-1)$. Calculer $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$, l'équation de $(ABC)$ et $\\mathcal{A}_{ABC}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Soit $\\mathcal{S}(\\Omega(2;1;-1); R=3)$ et $(D)$ passant par $A(1;0;1)$ de vecteur directeur $\\vec{u}(2;-1;2)$. Calculer $d(\\Omega, (D))$ et conclure sur l'intersection $(D) \\cap (\\mathcal{S})$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Montrer que $A, B, C$ définissent un plan $(ABC)$, calculer la distance de $S(1; 4; 3)$ au plan $(ABC)$, puis le volume du tétraèdre $SABC$ : $V = \\frac{1}{3}\\mathcal{A}_{ABC}\\cdot d(S, (ABC))$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-13 : Dénombrement (4h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "4h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer le principe fondamental du dénombrement (arbre de choix).\n- Choisir sans erreur entre $n^p$ (avec remise), $A_n^p$ (sans remise, ordre) et $C_n^p$ (simultané).",
    programContents:
      "- Principe multiplicatif et arbre de choix.\n- $p$-listes ($n^p$), arrangements ($A_n^p$), permutations ($n!$) et combinaisons ($C_n^p$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, le dénombrement est introduit brièvement (4h) juste avant les probabilités pour modéliser les urnes de l'Examen National.",
    prerequisites: "- Calcul numérique et ensembles.",
    extensions: "- Calcul des probabilités en situation d'équiprobabilité.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre tirer $3$ boules d'un coup, et $3$ boules l'une après l'autre ?",
          tissageEnseignant:
            "- Présenter l'arbre de choix et le principe multiplicatif\n- Dresser le tableau de décision des 3 modèles de tirages ($n^p, A_n^p, C_n^p$) et le coefficient d'ordre dans les tirages successifs",
          tracesEnseignant: `- Structurer :\n${red("I. Principe multiplicatif et arbre :")}\n${red("II. Les 3 modèles ($n^p, A_n^p, C_n^p$) :")}`,
          evalEnseignant:
            "- Faire dénombrer les mêmes événements selon les 3 modes de tirage",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Une urne contient $4$ blanches ($B$) et $3$ rouges ($R$). On tire $2$ boules.` +
            ggbBlock({
              type: "tree",
              title: "Arbre de choix — Tirage de 2 boules (4B, 3R)",
              caption: "Distinguer l'ordre : $BR$ et $RB$ sont deux issues distinctes en tirage successif",
              root: {
                label: "Urne",
                children: [
                  {
                    label: "B",
                    prob: "4",
                    color: "#2563eb",
                    children: [
                      { label: "BB", prob: "3", color: "#2563eb" },
                      { label: "BR", prob: "3", color: "#059669" },
                    ],
                  },
                  {
                    label: "R",
                    prob: "3",
                    color: "#dc2626",
                    children: [
                      { label: "RB", prob: "4", color: "#059669" },
                      { label: "RR", prob: "2", color: "#dc2626" },
                    ],
                  },
                ],
              },
            }) +
            "Dénombrer le total et « $2$ couleurs différentes » en : 1) simultané ; 2) successif sans remise ; 3) successif avec remise.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Principe fondamental :")}`,
          "Si une tâche se décompose en $k$ choix successifs ayant $n_1, n_2, \\dots, n_k$ possibilités, le nombre total est $n_1 \\times n_2 \\times \\dots \\times n_k$.",
          `${red("II. Modèles de dénombrement ($p$ objets parmi $n$) :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Type de tirage</th><th>Ordre ?</th><th>Remise ?</th><th>Outil & Formule</th></tr>' +
            "<tr><td>Successif <b>avec remise</b></td><td>Oui</td><td>Oui</td><td><b>$n^p$</b></td></tr>" +
            "<tr><td>Successif <b>sans remise</b></td><td>Oui</td><td>Non</td><td><b>$A_n^p = \\frac{n!}{(n-p)!}$</b> <i>(si $p=n$ : $n!$)</i></td></tr>" +
            "<tr><td><b>Simultané</b></td><td>Non</td><td>Non</td><td><b>$C_n^p = \\frac{n!}{p!(n-p)!}$</b></td></tr>" +
            "</table>" +
            `${green("Coefficient d'ordre :")} pour $1$ blanche et $2$ rouges en successif, multiplier par $\\frac{3!}{2!1!} = 3$ ordres ($BRR, RBR, RRB$).`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier de multiplier par le nombre de permutations des couleurs en tirage successif.\n" +
          "• Confondre $C_n^p$ (simultané) et $A_n^p$ (successif sans remise).",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 13 : « Dénombrement »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 2 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 13 : « Dénombrement » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Calculer $C_8^3$, $A_8^3$, $5!$ et le nombre de codes de $4$ chiffres possibles avec $\\{0..9\\}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Une urne contient $5$ vertes et $4$ jaunes. Dénombrer les tirages simultanés de $3$ boules contenant au moins une verte.",
          `${red("3. Synthèse :")}\n` +
            "• **Ex 3 :** Une urne contient $6$ boules numérotées $1, 1, 1, 2, 2, 3$. On tire **simultanément** $3$ boules. Dénombrer les tirages de somme $4$, puis de produit pair.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-14 : Probabilités (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer des probabilités en équiprobabilité ($C_n^p, A_n^p, n^p$).\n- Calculer $P_A(B)$, appliquer les probabilités totales et tester l'indépendance.\n- Déterminer la loi d'une variable aléatoire ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale $\\mathcal{B}(n; p)$.",
    programContents:
      "- Équiprobabilité, événement contraire et réunion.\n- Conditionnement $P_A(B)$, arbres pondérés, probabilités totales et indépendance.\n- Variables aléatoires discrètes ($E, V, \\sigma$) et loi binomiale $\\mathcal{B}(n; p)$.",
    pedagogicalGuidelines:
      "Conformément au Cadre de Référence de l'Examen National 2BAC PC-SVT (3 points), entraîner sur urne + conditionnement/indépendance + variable aléatoire + loi binomiale. Les lois continues sont hors programme.",
    prerequisites: "- Dénombrement (2BAC PC/SVT S2).",
    extensions: "- Statistiques inférentielles et biostatistiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle relation relie $P_A(B)$, $P(A \\cap B)$ et $P(A)$ ?",
          tissageEnseignant:
            "- Consolider équiprobabilité, conditionnement et probabilités totales (arbres pondérés)\n- Apprendre à tester l'indépendance : $P(A\\cap B) \\stackrel{?}{=} P(A)\\cdot P(B)$",
          tracesEnseignant: `- Structurer :\n${red("I. Équiprobabilité, conditionnement et probabilités totales :")}\n${red("II. Indépendance de deux événements :")}`,
          evalEnseignant:
            "- Faire traiter un arbre de test médical et un problème d'urne + test d'indépendance",
        }),
        tissageEvaluation: [
          `${red("Activité 1 (Test médical — Probabilités totales) :")} Une maladie touche $2\\%$ d'une population ($M$). Un test est positif à $98\\%$ chez un malade et à $5\\%$ chez un sujet sain.` +
            ggbBlock({
              type: "tree",
              title: "Arbre pondéré — Test médical (M / T+)",
              caption: "Probabilités totales : $P(T^+)=0{,}02\\times 0{,}98 + 0{,}98\\times 0{,}05 = 0{,}0686$",
              root: {
                label: "Pop.",
                children: [
                  {
                    label: "M",
                    prob: "0,02",
                    color: "#dc2626",
                    children: [
                      { label: "T+", prob: "0,98", color: "#dc2626" },
                      { label: "T-", prob: "0,02", color: "#059669" },
                    ],
                  },
                  {
                    label: "non M",
                    prob: "0,98",
                    color: "#059669",
                    children: [
                      { label: "T+", prob: "0,05", color: "#d97706" },
                      { label: "T-", prob: "0,95", color: "#059669" },
                    ],
                  },
                ],
              },
            }) +
            "1) Calculer $P(T^+)$ puis $P_{T^+}(M)$ : pourquoi est-il si surprenant de trouver moins de $30\\%$ ?\n" +
            "2) Tester l'indépendance entre $M$ et $T^+$.",
        ].join("<br><br>"),
        cours: [`${red("I. Équiprobabilité et conditionnement :")}`,
          "• $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ ; $P(\\bar{A}) = 1 - P(A)$ ; $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$.\n" +
            "• **Conditionnement ($P(A) > 0$) :** $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$.\n" +
            "• **Probabilités totales :** $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$."].join("<br><br>"),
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
        tissageEvaluation: "",
        cours: [`${red("II. Indépendance :")}`,
          "$A$ et $B$ sont **indépendants** ssi **$P(A \\cap B) = P(A) \\times P(B)$** *(à ne pas confondre avec incompatibles : $A \\cap B = \\emptyset$)*."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $P(A \\cap B) = P(A) \\times P(B)$ sans avoir démontré que $A$ et $B$ sont indépendants.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Comment vérifier qu'un tableau de loi de probabilité $P(X = x_i)$ est exact ?",
          tissageEnseignant:
            "- Définir variable aléatoire $X$, $E(X)$, $V(X)$ et $\\sigma(X)$\n- Introduire le schéma de Bernoulli et la loi binomiale $\\mathcal{B}(n; p)$",
          tracesEnseignant: `- Compléter :\n${red("III. Variable aléatoire discrète :")}\n${red("IV. Loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          evalEnseignant:
            "- Faire traiter un sujet type Examen National PC/SVT complet",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Dans une urne ($3$ blanches, $2$ noires), on tire simultanément $2$ boules et $X$ est le nombre de noires.\n` +
            "1) Dresser le tableau de la loi de $X$ et vérifier $\\sum p_i = 1$. Calculer $E(X)$, $V(X)$ et $\\sigma(X)$.\n" +
            "2) On répète ce tirage $4$ fois avec remise. Quelle est la probabilité d'avoir $X = 2$ au moins une fois ?",
        ].join("<br><br>"),
        cours: [
          `${red("III. Variable aléatoire discrète :")}`,
          "• $\\sum_{i=1}^m P(X = x_i) = 1$ ; **$E(X) = \\sum x_i p_i$** ; **$V(X) = \\sum x_i^2 p_i - [E(X)]^2$** ; **$\\sigma(X) = \\sqrt{V(X)}$**.",
          `${red("IV. Loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          "Répétition de $n$ épreuves de Bernoulli **indépendantes** de succès $p$ :\n" +
            "$$P(X = k) = C_n^k\\, p^k\\,(1 - p)^{n - k} \\qquad ; \\qquad E(X) = np \\qquad ; \\qquad V(X) = np(1 - p)$$",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Toujours penser à $P(X \\ge 1) = 1 - P(X = 0)$ et simplifier les fractions jusqu'au bout.",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 14 : « Probabilités »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 14 : « Probabilités »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 14 : « Probabilités »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 14 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Une épreuve a $p = 0{,}2$. On la répète $5$ fois indépendamment. Calculer $P(X \\ge 1)$ et $P(X = 2)$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Une urne contient $4$ blanches ($1,1,2,2$) et $3$ rouges ($1,2,2$). On tire simultanément $2$ boules. Calculer $P(A)$ (« même couleur »), $P(B)$ (« somme $= 3$ »), $P_A(B)$ et tester l'indépendance.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Une urne contient $4$ rouges et $6$ vertes. On tire **simultanément** $3$ boules.\n" +
            "  1) Montrer que $P(A) = \\frac{1}{5}$ où $A$ : « $3$ boules de même couleur » ($C_4^3 + C_6^3 = 24$ sur $C_{10}^3 = 120$).\n" +
            "  2) Soit $X$ le nombre de rouges : loi de $X$ et $E(X)$.\n" +
            "  3) On répète ce tirage $4$ fois indépendamment : calculer la probabilité de réaliser $A$ au moins deux fois.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
