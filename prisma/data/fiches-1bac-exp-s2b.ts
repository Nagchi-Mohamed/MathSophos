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

export const FICHES_1BAC_EXP_S2B: FicheSeedRecord[] = [
  // =========================================================================
  // 1EXP-S2-10 : Représentation graphique (8h)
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle asymptote traduit $\\lim_{x\\to 2^+} f(x) = +\\infty$ ? Et $\\lim_{x\\to +\\infty} f(x) = -3$ ?",
          tissageEnseignant:
            "- Structurer l'organigramme complet des asymptotes (verticale, horizontale, oblique) et des 3 branches paraboliques\n- Étudier la position relative $\\mathcal{C}_f$ / asymptote et introduire la concavité, convexité et points d'inflexion via $f''$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Asymptotes et branches paraboliques :")}\n${red("II. Concavité, convexité ($f''$) et éléments de symétrie :")}`,
          evalEnseignant:
            "- Faire identifier toutes les branches infinies et points d'inflexion sur polynômes, rationnelles et $\\sqrt{x^2+bx+c}$",
        }),
        tissageEvaluation: [`${red("Activité :")} Comparer le comportement en $+\\infty$ de $f(x) = x + 1 + \\frac{2}{x-1}$, $g(x) = \\sqrt{x+2}$ et $h(x) = x^2 - 3x$.\n` +
            "Calculer $\\lim_{+\\infty}\\frac{\\varphi(x)}{x}$ puis, si cette limite vaut $a\\neq 0$, calculer $\\lim_{+\\infty}[\\varphi(x) - ax]$."].join("<br><br>"),
        cours: [`${red("I. Organigramme des branches infinies :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:left;">' +
            '<tr style="background:#dbeafe;"><th>Cas</th><th>Calcul complémentaire</th><th>Interprétation graphique</th></tr>' +
            "<tr><td>$\\lim_{x\\to x_0^\\pm} f(x) = \\pm\\infty$</td><td>—</td><td><b>Asymptote verticale</b> $x = x_0$</td></tr>" +
            "<tr><td>$\\lim_{x\\to \\pm\\infty} f(x) = b \\in \\mathbb{R}$</td><td>—</td><td><b>Asymptote horizontale</b> $y = b$</td></tr>" +
            "<tr><td rowspan=\"4\">$\\lim_{x\\to \\pm\\infty} f(x) = \\pm\\infty$</td><td>$\\lim \\frac{f(x)}{x} = 0$</td><td><b>Branche parabolique de direction $(Ox)$</b></td></tr>" +
            "<tr><td>$\\lim \\frac{f(x)}{x} = \\pm\\infty$</td><td><b>Branche parabolique de direction $(Oy)$</b></td></tr>" +
            "<tr><td>$\\lim \\frac{f(x)}{x} = a\\neq 0$ et $\\lim[f(x)-ax] = b\\in\\mathbb{R}$</td><td><b>Asymptote oblique</b> $y = ax + b$</td></tr>" +
            "<tr><td>$\\lim \\frac{f(x)}{x} = a\\neq 0$ et $\\lim[f(x)-ax] = \\pm\\infty$</td><td><b>Branche parabolique de direction $y = ax$</b></td></tr>" +
            "</table>"].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Déterminer les branches infinies de : $a)\\; f(x) = \\frac{2x^2 - x + 3}{x - 1}$ ; $b)\\; g(x) = x - 2\\sqrt{x}$ ;\n` +
            "2) Étudier la convexité et les points d'inflexion de $u(x) = x^3 - 6x^2 + 9x + 1$."].join("<br><br>"),
        cours: [`${red("II. Concavité ($f''$) et éléments de symétrie :")}`,
          "• $f''(x) \\ge 0$ sur $I \\implies \\mathcal{C}_f$ **convexe** ($\\cup$) ; $f''(x) \\le 0 \\implies \\mathcal{C}_f$ **concave** ($\\cap$). Si $f''$ change de signe en $x_0$, $I(x_0; f(x_0))$ est un **point d'inflexion**.\n" +
            "• **Axe $x = a$ :** $(2a-x)\\in D_f$ et $f(2a-x)=f(x)$. **Centre $\\Omega(a;b)$ :** $(2a-x)\\in D_f$ et $f(2a-x)+f(x)=2b$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Vérifier si $\\Omega(1; 2)$ est centre de symétrie de $f(x) = 2x + \\frac{1}{x - 1}$",
          tissageEnseignant:
            "- Appliquer le plan complet d'étude (domaine, symétries, limites/branches, variations, position/asymptote, $f''$, tracé)\n- Exploiter le tracé pour résoudre graphiquement $f(x) = m$ ou $f(x) \\le g(x)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Étude complète et représentation graphique :")}\n${green("- Plan méthodologique en 6 étapes :")}\n${green("- Exemple type rédigé avec tracé :")}`,
          evalEnseignant:
            "- Faire conduire l'étude et le tracé d'une fonction rationnelle complète et discussion graphique",
        }),
        tissageEvaluation: [
          `${red("Activité (Étude guidée) :")} Soit $f(x) = x - 1 + \\frac{1}{x - 2} = \\frac{x^2 - 3x + 3}{x - 2}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x - 1 + 1/(x - 2), centre de symétrie Omega(2,1)",
              xMin: -3,
              xMax: 7,
              yMin: -6,
              yMax: 8,
              grid: true,
              functions: [{ expr: "x - 1 + 1/(x - 2)", label: "Cf", color: "#2563eb" }],
              asymptotes: [
                { axis: "x", value: 2, label: "x=2", color: "#dc2626" },
                { expr: "x - 1", label: "y=x-1", color: "#15803d" },
              ],
            }) +
            "1) Montrer que $\\Omega(2; 1)$ est centre de symétrie de $\\mathcal{C}_f$.\n" +
            "2) Étudier les limites, asymptotes, position relative avec $y=x-1$, variations et tracer $\\mathcal{C}_f$.",
          `${red("Application 2 :")} Étudier et tracer la courbe de $g(x) = \\frac{x^2}{x^2 - 1}$ (parité, domaine $\\mathbb{R}\\setminus\\{-1;1\\}$, asymptotes et extrema).`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Plan complet d'étude :")}`,
          "1) Domaine $D_f$, parité / périodicité / centre ou axe de symétrie.\n" +
            "2) Limites aux bornes et identification des **asymptotes / branches paraboliques**.\n" +
            "3) Dérivée $f'(x)$, signe, **tableau de variations** et tangentes remarquables.\n" +
            "4) Dérivée seconde $f''(x)$ (inflexion) et **position relative** $\\mathcal{C}_f$ / asymptote oblique.\n" +
            "5) Placement des éléments directeurs puis tracé soigné de $\\mathcal{C}_f$.",
          `${green("Exemple résolu (Activité) :")} $f'(x) = 1 - \\frac{1}{(x-2)^2} = \\frac{(x-1)(x-3)}{(x-2)^2}$. Maximum local en $x=1$ ($f(1)=-1$), minimum local en $x=3$ ($f(3)=3$). Position : $f(x)-(x-1) = \\frac{1}{x-2} > 0 \\iff x > 2$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 10 : « Représentation graphique »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « Représentation graphique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « Représentation graphique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Étudier les branches infinies et la concavité de $f(x) = x^3 - 3x + 2$ puis tracer $\\mathcal{C}_f$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\frac{x^2 + x + 1}{x}$. Vérifier que $\\Omega(0; 1)$ est centre de symétrie, trouver les asymptotes et tracer $\\mathcal{C}_f$.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Soit $f(x) = x - \\sqrt{x^2 - 4}$.\n" +
            "  1) Déterminer $D_f$, les limites en $\\pm\\infty$ (asymptotes $y = 0$ en $+\\infty$ et $y = 2x$ en $-\\infty$) et la dérivabilité à droite en $2$ et à gauche en $-2$ (demi-tangentes verticales).\n" +
            "  2) Dresser le tableau de variations et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-11 : Vecteurs de l'espace (4h)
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Dans un cube $ABCDEFGH$, simplifier $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AE}$",
          tissageEnseignant:
            "- Étendre addition, multiplication par un réel et Chasles à l'espace\n- Définir la colinéarité de 2 vecteurs, la coplanarité de 3 vecteurs ($\\vec{w}=x\\vec{u}+y\\vec{v}$) et les caractérisations vectorielles d'une droite et d'un plan",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Vecteurs de l'espace et colinéarité :")}\n${red("II. Vecteurs coplanaires et plan vectoriel :")}`,
          evalEnseignant:
            "- Faire prouver alignement, parallélisme et coplanarité sur un tétraèdre ou un cube",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un tétraèdre $ABCD$, $I, J, K, L$ sont les milieux respectifs de $[AB], [AC], [CD], [BD]$.` +
            ggbBlock({
              type: "geometry",
              caption: "Tétraèdre ABCD et quadrilatère coplanaire IJKL des milieux",
              xRange: [-0.6, 5.4],
              yRange: [-0.6, 4.4],
              points: {
                B: { x: 0.4, y: 0.6, offset: [-12, -10] },
                C: { x: 2.5, y: 0.1, offset: [-4, -14] },
                D: { x: 4.8, y: 1.2, offset: [8, -8] },
                A: { x: 2.4, y: 4.0, offset: [-4, 8] },
              },
              segments: [
                { from: "A", to: "B" },
                { from: "A", to: "C" },
                { from: "A", to: "D" },
                { from: "B", to: "C" },
                { from: "C", to: "D" },
                { from: "B", to: "D", dashed: true, color: "#64748b" },
              ],
            }) +
            "1) Exprimer $\\overrightarrow{IJ}$ et $\\overrightarrow{LK}$ en fonction de $\\overrightarrow{BC}$.\n" +
            "2) En déduire que $I, J, K, L$ sont coplanaires et que $IJKL$ est un parallélogramme.",
          `${red("Application 1 :")} Dans un cube $ABCDEFGH$, on définit $M$ par $\\overrightarrow{AM} = 2\\overrightarrow{AB} - \\overrightarrow{AD} + \\overrightarrow{AE}$. Exprimer $\\overrightarrow{EM}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AD}$. En déduire que $M$ appartient au plan $(EFG)$ (et $(MN)//(EFG)$).`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Vecteurs et colinéarité dans l'espace :")}`,
          "• Les règles du calcul vectoriel ($\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$, parallélogramme) restent inchangées.\n" +
            "• $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** ssi $\\exists k \\in \\mathbb{R},\\; \\vec{v} = k\\vec{u}$ (ou $\\vec{u}=k\\vec{v}$). Trois points $A,B,C$ sont **alignés** ssi $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.\n" +
            "• **Droite $D(A;\\vec{u})$ :** $M \\in D(A;\\vec{u}) \\iff \\exists t \\in \\mathbb{R},\\; \\overrightarrow{AM} = t\\vec{u}$.",
          `${red("II. Vecteurs coplanaires et plan $P(A; \\vec{u}, \\vec{v})$ :")}`,
          `${green("Théorème :")} Si $\\vec{u}, \\vec{v}$ ne sont pas colinéaires, $\\vec{w}$ est coplanaire avec $\\vec{u}, \\vec{v}$ ssi $\\exists (x;y) \\in \\mathbb{R}^2$ tel que **$\\vec{w} = x\\vec{u} + y\\vec{v}$**.\n` +
            "• Quatre points $A,B,C,D$ sont **coplanaires** ssi $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ sont coplanaires.\n" +
            "• **Parallélisme droite–plan :** $(AB) // (P)$ ssi $\\overrightarrow{AB}$ est combinaison linéaire de deux vecteurs directeurs non colinéaires de $(P)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 11 : « Vecteurs de l'espace »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 2 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 11 : « Vecteurs de l'espace » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $ABCDEFGH$ un prisme droit à base triangulaire $ABC$. Montrer que $\\overrightarrow{AG}$, $\\overrightarrow{BE}$ et $\\overrightarrow{CF}$ vérifient $\\overrightarrow{AG} = \\overrightarrow{AC} + \\overrightarrow{CF}$, et en déduire la coplanarité de points bien choisis.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $ABCD$ un tétraèdre, $I$ le milieu de $[AB]$, $J$ celui de $[AC]$, $K$ tel que $\\overrightarrow{CK} = \\frac{1}{4}\\overrightarrow{CD}$ et $L$ tel que $\\overrightarrow{BL} = \\frac{1}{4}\\overrightarrow{BD}$. Montrer que $(IJ) // (KL)$ et que $I, J, K, L$ sont coplanaires.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** Dans un cube $ABCDEFGH$, on place $P$ sur $[AB]$ et $Q$ sur $[CG]$ tels que $\\overrightarrow{AP} = \\frac{1}{3}\\overrightarrow{AB}$ et $\\overrightarrow{CQ} = \\frac{2}{3}\\overrightarrow{CG}$, et $R$ milieu de $[EH]$. Décomposer $\\overrightarrow{PQ}$ et $\\overrightarrow{PR}$ dans $(\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$ et étudier si $(PQ)$ et $(EFH)$ sont parallèles.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1EXP-S2-12 : Géométrie analytique de l'espace (6h)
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
          warmup: "- Rappeler la formule des coordonnées du milieu de $[AB]$ et de $\\overrightarrow{AB}$ dans le plan",
          tissageEnseignant:
            "- Étendre coordonnées et critère de colinéarité à l'espace\n- Définir le déterminant de 3 vecteurs $\\det(\\vec{u},\\vec{v},\\vec{w})$ et la coplanarité ($\\det = 0$)\n- Écrire la représentation paramétrique d'une droite $(D)$ et d'un plan $(P)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Coordonnées et déterminant de trois vecteurs :")}\n${red("II. Représentations paramétriques (droite et plan) :")}`,
          evalEnseignant:
            "- Faire tester la coplanarité par déterminant et écrire des représentations paramétriques",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soient $A(1; 0; 2)$, $B(2; 1; 0)$, $C(0; 2; 1)$ et $D(3; 1; -1)$ dans $(O;\\vec{i};\\vec{j};\\vec{k})$.` +
            ggbBlock({
              type: "geometry",
              title: "Droite (D) sécante ou parallèle à un plan (P)",
              caption: "Représentation en perspective d'un plan $P(A; \\vec{u}, \\vec{v})$ percé par une droite $(D)$ en $I$",
              xRange: [-0.5, 5],
              yRange: [-0.5, 4.2],
              points: {
                P1: { x: 0, y: 0.8, label: "", color: "#64748b" },
                P2: { x: 3.4, y: 0.8, label: "", color: "#64748b" },
                P3: { x: 4.6, y: 2.2, label: "", color: "#64748b" },
                P4: { x: 1.2, y: 2.2, label: "", color: "#64748b" },
                I: { x: 2.3, y: 1.5, label: "I", color: "#dc2626" },
                Top: { x: 2.6, y: 3.9, label: "D", color: "#2563eb" },
                Bot: { x: 2.0, y: 0.0, label: "", color: "#2563eb" },
              },
              polygons: [{ points: ["P1", "P2", "P3", "P4"], fill: "#dbeafe", fillOpacity: 0.45, stroke: "#2563eb" }],
              segments: [
                { from: "I", to: "Top", color: "#dc2626" },
                { from: "Bot", to: "I", dashed: true, color: "#dc2626" },
              ],
            }) +
            "1) Calculer $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ puis $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$. Les $4$ points sont-ils coplanaires ?\n" +
            "2) Écrire la représentation paramétrique de la droite $(AB)$ et celle du plan $(ABC)$.",
          `${red("Application 1 :")} 1) Montrer que $\\vec{u}(1;2;-1)$ et $\\vec{v}(-2;-4;2)$ sont colinéaires, mais pas $\\vec{u}$ et $\\vec{w}(1;0;1)$.\n` +
            "2) Déterminer $m$ pour que $E(1; 2; m)$ appartienne au plan $(P)$ passant par $O$ et dirigé par $\\vec{u}$ et $\\vec{w}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Repère de l'espace et déterminant :")}`,
          "• Dans $(O;\\vec{i};\\vec{j};\\vec{k})$, $\\overrightarrow{AB}(x_B-x_A; y_B-y_A; z_B-z_A)$ et milieu $I\\left(\\frac{x_A+x_B}{2}; \\frac{y_A+y_B}{2}; \\frac{z_A+z_B}{2}\\right)$.\n" +
            "• **Colinéarité :** $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ colinéaires $\\iff xy'-x'y=yz'-y'z=xz'-x'z=0$.\n" +
            "• **Coplanarité :** $\\det(\\vec{u}, \\vec{v}, \\vec{w}) = x(y'z''-z'y'') - y(x'z''-z'x'') + z(x'y''-y'x'') = 0$.",
          `${red("II. Représentations paramétriques :")}`,
          "• **Droite $D(A;\\vec{u}(a;b;c))$ :** $\\begin{cases} x=x_A+at \\\\ y=y_A+bt \\\\ z=z_A+ct \\end{cases}$ ($t \\in \\mathbb{R}$).\n" +
            "• **Plan $P(A;\\vec{u},\\vec{v})$ :** $\\begin{cases} x=x_A+at+a't' \\\\ y=y_A+bt+b't' \\\\ z=z_A+ct+c't' \\end{cases}$ ($(t,t') \\in \\mathbb{R}^2$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment éliminer $t$ et $t'$ dans un système paramétrique de plan ?",
          tissageEnseignant:
            "- Déterminer l'équation cartésienne $ax+by+cz+d=0$ d'un plan via $\\det(\\overrightarrow{AM},\\vec{u},\\vec{v})=0$ ou élimination de $(t,t')$\n- Étudier les positions relatives droite–plan, plan–plan et droite–droite via les systèmes linéaires",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Équation cartésienne d'un plan et positions relatives :")}\n${green("- Équation cartésienne $ax+by+cz+d=0$ :")}\n${green("- Parallélisme et intersections (systèmes) :")}`,
          evalEnseignant:
            "- Faire déterminer une équation de plan, l'intersection droite–plan et la droite d'intersection de 2 plans",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(P)$ le plan passant par $A(1;1;0)$ et dirigé par $\\vec{u}(1;-1;2)$ et $\\vec{v}(0;2;1)$.\n` +
            "Calculer $\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$ pour trouver l'équation cartésienne $ax+by+cz+d=0$ de $(P)$, puis vérifier que $A \\in (P)$.",
          `${red("Application 2 :")} Soient $(P_1) : x - 2y + z - 3 = 0$, $(P_2) : 2x + y - z + 1 = 0$ et $(D) : \\begin{cases} x = 1 + t \\\\ y = -1 + 2t \\\\ z = 2 + 3t \\end{cases}$.\n` +
            "1) Montrer que $(D)$ perce $(P_1)$ en un point $I$ dont on donnera les coordonnées.\n" +
            "2) Vérifier que $(P_1)$ et $(P_2)$ sont sécants et donner une représentation paramétrique de $(P_1) \\cap (P_2)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Équation cartésienne et positions relatives :")}`,
          `${green("Équation cartésienne d'un plan :")} Tout plan $(P)$ a pour équation $ax + by + cz + d = 0$ avec $(a;b;c)\\neq(0;0;0)$, obtenue par **$\\det(\\overrightarrow{AM}, \\vec{u}, \\vec{v}) = 0$** *(Attention : en 1BAC Sc. Exp, le vecteur normal n'est pas au programme)*.`,
          `${green("Positions relatives :")}\n` +
            "• **Droite $D(A;\\vec{u}(\\alpha;\\beta;\\gamma))$ et plan $(P) : ax+by+cz+d=0$ :** $(D)//(P) \\iff a\\alpha + b\\beta + c\\gamma = 0$. Sinon, $(D)$ perce $(P)$ en un point unique (on injecte $x(t), y(t), z(t)$ dans $(P)$).\n" +
            "• **Deux plans $(P_1)$ et $(P_2)$ :** parallèles ssi $(a;b;c)$ et $(a';b';c')$ sont proportionnels ; sinon sécants selon une droite.\n" +
            "• **Deux droites $D(A;\\vec{u})$ et $D'(B;\\vec{v})$ :** coplanaires $\\iff \\det(\\overrightarrow{AB}, \\vec{u}, \\vec{v}) = 0$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Utiliser le produit scalaire / vecteur normal en 1BAC Sc. Exp (hors programme : utiliser $\\det(\\overrightarrow{AM},\\vec{u},\\vec{v})=0$ !).\n" +
          "• Prendre le même paramètre $t$ pour deux droites différentes lors de l'étude de leur intersection (utiliser $t$ et $t'$ !).",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 12 : « Géométrie analytique de l'espace »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 12 : « Géométrie analytique de l'espace » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Déterminer une équation cartésienne du plan passant par $A(2;0;1)$, $B(1;3;2)$ et $C(-1;1;0)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soit $(D_1)$ passant par $A(1;2;0)$ dirigée par $\\vec{u}(2;1;-1)$ et $(D_2)$ passant par $B(3;0;2)$ dirigée par $\\vec{v}(1;-1;1)$. Montrer que $D_1$ et $D_2$ ne sont pas coplanaires.",
          `${red("3. Problème de synthèse :")}\n` +
            "• **Exercice 3 :** On donne $(P) : 2x - y + 3z - 5 = 0$ et $(D) : \\begin{cases} x = 1 + t \\\\ y = 2 + 2t \\\\ z = -1 + kt \\end{cases}$.\n" +
            "  1) Pour quelle valeur de $k$ la droite $(D)$ est-elle parallèle à $(P)$ ? Est-elle incluse dans $(P)$ ?\n" +
            "  2) Pour $k = 1$, déterminer le point d'intersection de $(D)$ et $(P)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
