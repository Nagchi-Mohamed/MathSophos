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

export const FICHES_2BAC_EXP_S2A: FicheSeedRecord[] = [
  // =========================================================================
  // 2EXP-S2-07 : Nombres complexes (Partie 1) (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Nombres complexes (Partie 1)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer dans $\\mathbb{C}$ (forme algébrique, conjugué, module).\n- Interpréter géométriquement affixe d'un point/vecteur, distance $AB=|z_B-z_A|$, milieu et ensembles de points.\n- Résoudre dans $\\mathbb{C}$ les équations du 2nd degré à coefficients **réels** ($\\Delta < 0$).",
    programContents:
      "- Ensemble $\\mathbb{C}$, écriture algébrique $z = a + ib$, opérations, conjugué $\\bar{z}$ et module $|z|$.\n- Plan complexe : affixe d'un point/vecteur, distance $AB = |z_B-z_A|$, milieu, ensembles ($|z-z_A|=R$, $|z-z_A|=|z-z_B|$).\n- Équations $az^2 + bz + c = 0$ à coefficients réels et factorisation de polynômes de degré $3$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, se limiter aux équations du 2nd degré à coefficients RÉELS (les équations à coefficients complexes sont réservées aux SM).",
    prerequisites: "- Second degré dans $\\mathbb{R}$ et géométrie analytique dans le plan (TC/1BAC).",
    extensions: "- Nombres complexes Partie 2 (forme trigonométrique, exponentielle, rotation).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Développer $(3 + 2i)(3 - 2i)$ avec $i^2 = -1$.",
          tissageEnseignant:
            "- Introduire $\\mathbb{C}$, forme algébrique, conjugué $\\bar{z}$ et module $|z|$\n- Représenter $M(z)$ dans le plan complexe (affixe, module = $OM$, ensembles $|z-z_A|=R$ et médiatrice)",
          tracesEnseignant: `- Structurer :\n${red("I. Forme algébrique, conjugué et module :")}\n${red("II. Plan complexe et ensembles de points :")}`,
          evalEnseignant:
            "- Faire calculer des quotients complexes, résoudre $2z+3\\bar{z}=10+4i$ et caractériser un cercle / médiatrice",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Soient $A(2 - i)$ et $M(z)$ dans le plan complexe.` +
            ggbBlock({
              type: "geometry",
              title: "Plan complexe : affixe, module et cercle |z - z_A| = R",
              caption: "Représentation de $z = 3 + 2i$, de son conjugué $\\bar{z} = 3 - 2i$ et du cercle $|z - z_A| = 2$",
              xRange: [-1, 5],
              yRange: [-3, 3.5],
              showGrid: true,
              showAxes: true,
              points: {
                O: [0, 0],
                M: { x: 3, y: 2, label: "M(3+2i)", color: "#2563eb" },
                Mb: { x: 3, y: -2, label: "M'(3-2i)", color: "#dc2626" },
                A: { x: 2, y: -1, label: "A(2-i)", color: "#059669" },
              },
              vectors: [
                { from: "O", to: "M", color: "#2563eb" },
                { from: "O", to: "Mb", color: "#dc2626" },
              ],
              segments: [{ from: "M", to: "Mb", dashed: true, color: "#64748b" }],
              circles: [{ center: "A", radius: 2, stroke: "#059669", dashed: true }],
            }) +
            "1) Calculer $z_M \\cdot \\overline{z_M}$, $|z_M|$ et vérifier la symétrie de $M$ et $M'$ par rapport à $(Ox)$.\n" +
            "2) Identifier les ensembles : $|z - 2 + i| = 2$ et $|z - 1| = |z + i|$."].join("<br><br>"),
        cours: [`${red("I. Forme algébrique, conjugué et module :")}`,
          "• **$z = a + ib$** ($a, b \\in \\mathbb{R}$, $i^2 = -1$) ; $\\text{Re}(z)=a$, $\\text{Im}(z)=b$.\n" +
            "• **Conjugué :** $\\bar{z} = a - ib$ ; $z\\bar{z} = a^2 + b^2$ ; $z \\in \\mathbb{R} \\iff \\bar{z} = z$ ; $z \\in i\\mathbb{R} \\iff \\bar{z} = -z$.\n" +
            "• **Module :** $|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\bar{z}}$ ; $|zz'| = |z||z'|$ ; $\\left|\\frac{z}{z'}\\right| = \\frac{|z|}{|z'|}$ ; $|z+z'| \\le |z|+|z'|$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Résoudre dans $\\mathbb{C}$ : $2z + 3\\bar{z} = 10 + 4i$, puis calculer $\\frac{2 + i}{1 - 3i}$.`].join("<br><br>"),
        cours: [`${red("II. Plan complexe :")}`,
          "• $z_{\\overrightarrow{AB}} = z_B - z_A$ ; distance **$AB = |z_B - z_A|$** ; milieu : $z_I = \\frac{z_A + z_B}{2}$.\n" +
            "• $|z - z_A| = R$ ($R>0$) $\\to$ **cercle** $\\mathcal{C}(A; R)$ ; $|z - z_A| = |z - z_B|$ $\\to$ **médiatrice** de $[AB]$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $|a + ib| = \\sqrt{a^2 + (ib)^2} = \\sqrt{a^2 - b^2}$ (FAUX ! C'est $\\sqrt{a^2 + b^2}$).\n" +
          "• Pour $|z - (2 - i)| = R$, lire $A(2 - i)$ et non $A(-2 + i)$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Résoudre $z^2 + 9 = 0$ dans $\\mathbb{C}$.",
          tissageEnseignant:
            "- Résoudre $az^2 + bz + c = 0$ à coefficients réels ($\\Delta < 0 \\implies$ racines conjuguées)\n- Factoriser un polynôme de degré $3$ via une racine évidente puis résoudre dans $\\mathbb{C}$",
          tracesEnseignant: `- Compléter :\n${red("III. Équations du 2nd degré dans $\\mathbb{C}$ (coefficients réels) :")}`,
          evalEnseignant:
            "- Faire résoudre $z^2 - 4z + 13 = 0$ et $z^3 - 5z^2 + 9z - 5 = 0$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Résoudre $z^2 - 2z + 5 = 0$ par mise sous forme canonique : $(z - 1)^2 + 4 = 0 \\iff (z - 1)^2 - (2i)^2 = 0$.`,
          `${red("Application 2 :")} 1) Résoudre : $z^2 - 2\\sqrt{3}z + 4 = 0$ et $2z^2 + 2z + 1 = 0$.\n` +
            "2) Vérifier que $1$ est racine de $P(z) = z^3 - 5z^2 + 9z - 5$, factoriser par $(z-1)$ et résoudre $P(z) = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Équations $az^2 + bz + c = 0$ ($a, b, c \\in \\mathbb{R},\\; a \\neq 0$) :")}`,
          "Soit $\\Delta = b^2 - 4ac$ :\n" +
            "• $\\Delta > 0$ : $z_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} \\in \\mathbb{R}$.\n" +
            "• $\\Delta = 0$ : $z_0 = -\\frac{b}{2a}$.\n" +
            "• **$\\Delta < 0$** : deux racines complexes **conjuguées** :\n" +
            "$$z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a} \\qquad \\text{et} \\qquad z_2 = \\overline{z_1} = \\frac{-b + i\\sqrt{-\\Delta}}{2a}$$\n" +
            "• **Relations somme/produit :** $z_1 + z_2 = -\\frac{b}{a}$ et $z_1 z_2 = \\frac{c}{a}$.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Vérifier rapidement ses racines avec $z_1 + z_2 = -b/a$ et $z_1 z_2 = |z_1|^2 = c/a$ !",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 7 : « Nombres complexes (Partie 1) »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Nombres complexes (Partie 1) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Nombres complexes (Partie 1) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $z^2 - 6z + 18 = 0$ et vérifier que $O$ et les deux points images forment un triangle rectangle isocèle.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Soient $A(1+i)$, $B(3-i)$ et $C(4+2i)$. Calculer $AB, AC, BC$, puis résoudre $z^2 - 2\\sqrt{2}z + 4 = 0$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Déterminer l'ensemble des points $M(z)$ tels que $\\left|\\frac{z - 2i}{z + 1}\\right| = 1$ (attention à exclure $B(-1)$ !).",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-08 : Nombres complexes (Partie 2) (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Nombres complexes (Partie 2)",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Passer entre formes algébrique, trigonométrique et exponentielle $re^{i\\theta}$.\n- Appliquer les formules de Moivre et d'Euler (linéarisation simple).\n- Utiliser l'écriture complexe de la translation, l'homothétie et la rotation pour caractériser des triangles/quadrilatères.",
    programContents:
      "- Argument, forme trigonométrique et exponentielle $re^{i\\theta}$.\n- Formules de Moivre et d'Euler (linéarisation de $\\cos^2 x, \\sin^2 x, \\cos^3 x$).\n- Interprétation géométrique de $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$ (angles, orthogonalité, cocyclicité).\n- Écritures complexes : translation, homothétie et rotation uniquement.",
    pedagogicalGuidelines:
      "ATTENTION selon les Orientations Pédagogiques de 2BAC PC-SVT : les racines $n$-ièmes d'un complexe et les similitudes directes générales ($z'=az+b$ avec $a \\notin \\mathbb{R}, |a|\\neq 1$) sont STRICTEMENT HORS PROGRAMME en PC/SVT !",
    prerequisites: "- Nombres complexes (Partie 1) et trigonométrie / rotation (1BAC Sc. Exp).",
    extensions: "- Exercice de Nombres Complexes à l'Examen National PC/SVT (3 pts).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Mettre $\\sqrt{3} + i$ et $1 - i$ sous forme trigonométrique.",
          tissageEnseignant:
            "- Définir argument, forme trigonométrique et exponentielle $re^{i\\theta}$\n- Appliquer les formules de Moivre ($z^n$) et d'Euler (linéarisation)",
          tracesEnseignant: `- Structurer :\n${red("I. Formes trigonométrique et exponentielle :")}\n${red("II. Formules de Moivre et d'Euler :")}`,
          evalEnseignant:
            "- Faire écrire sous forme exponentielle, calculer $z^6$ par Moivre et linéariser $\\cos^3 x$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Soit $z = 1 + i\\sqrt{3}$.\n` +
            "1) Calculer $|z| = 2$ et factoriser $z = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right)$ pour trouver $\\arg(z) \\equiv \\frac{\\pi}{3}\\,[2\\pi]$.\n" +
            "2) En déduire $z^6$ sous forme exponentielle puis algébrique."].join("<br><br>"),
        cours: [`${red("I. Formes trigonométrique et exponentielle :")}`,
          "• $z = |z|(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ ($\\theta \\equiv \\arg(z)\\,[2\\pi]$).\n" +
            "• **Opérations :** $e^{i\\theta}e^{i\\theta'} = e^{i(\\theta+\\theta')}$ ; $\\frac{e^{i\\theta}}{e^{i\\theta'}} = e^{i(\\theta-\\theta')}$ ; $\\overline{e^{i\\theta}} = e^{-i\\theta}$ ; $-e^{i\\theta} = e^{i(\\theta+\\pi)}$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Écrire sous forme exponentielle $a = -2 + 2i$, $b = 1 - i\\sqrt{3}$ et $a\\cdot b^2$, puis linéariser $\\cos^3 x$ par Euler.`].join("<br><br>"),
        cours: [`${red("II. Moivre et Euler :")}`,
          "• **Moivre :** $(e^{i\\theta})^n = e^{in\\theta}$ ($n \\in \\mathbb{Z}$).\n" +
            "• **Euler :** $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $r = -2$ dans une forme exponentielle (le module $r$ est TOUJOURS $> 0$ ! Utiliser $-e^{i\\theta} = e^{i(\\theta+\\pi)}$).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Si $\\frac{z_C - z_A}{z_B - z_A} = e^{i\\frac{\\pi}{3}}$, quelle est la nature du triangle $ABC$ ?",
          tissageEnseignant:
            "- Interpréter $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$ (angles, alignement, orthogonalité, cocyclicité)\n- Maîtriser translation, homothétie et rotation (animation GeoGebra du triangle tourné)",
          tracesEnseignant: `- Compléter :\n${red("III. Interprétation géométrique des angles :")}\n${red("IV. Translation, homothétie et rotation :")}`,
          evalEnseignant:
            "- Faire traiter un exercice complet de type Examen National PC/SVT",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Soient $A(2)$, $B(1+i)$ et $C = r\\left(A; \\frac{\\pi}{2}\\right)(B)$.` +
            ggbBlock({
              type: "geometry",
              title: "Rotation complexe r(A ; π/2) dans le plan",
              caption: "$z_C - z_A = i(z_B - z_A)$ : $AB = AC$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\frac{\\pi}{2}\\,[2\\pi]$",
              xRange: [-0.5, 4],
              yRange: [-2, 2.5],
              showGrid: true,
              showAxes: true,
              animation: {
                slider: "theta",
                min: 0,
                max: 3.14,
                step: 0.05,
                defaultValue: 1.57,
                autoPlay: true,
                description: "Faire tourner B autour de A d'angle theta",
              },
              points: {
                A: [2, 0],
                B: [1, 1],
                C: [1, -1],
              },
              polygons: [{ points: ["A", "B", "C"], fill: "#dbeafe", fillOpacity: 0.4, stroke: "#2563eb" }],
              rightAngles: [{ a: "B", vertex: "A", c: "C" }],
            }) +
            "1) Écrire $z_C - z_A = e^{i\\frac{\\pi}{2}}(z_B - z_A)$ et calculer $z_C$.\n" +
            "2) Vérifier le module et l'argument de $\\frac{z_C - z_A}{z_B - z_A}$ et conclure sur la nature de $ABC$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Géométrie complexe :")}`,
          "• $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right)\\,[2\\pi]$.\n" +
            "• **Alignés :** $\\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$. **Orthogonaux :** $\\in i\\mathbb{R}$.\n" +
            "• **$ABC$ rectangle isocèle en $A$ :** $\\frac{z_C-z_A}{z_B-z_A} = \\pm i$. **Équilatéral :** $e^{\\pm i\\frac{\\pi}{3}}$.",
          `${red("IV. Transformations du plan complexe :")}`,
          "• **Translation** ($\\vec{u}(b)$) : **$z' = z + b$**.\n" +
            "• **Homothétie** $h(\\Omega; k)$ ($k \\in \\mathbb{R}^*$) : **$z' - \\omega = k(z - \\omega)$**.\n" +
            "• **Rotation** $r(\\Omega; \\theta)$ : **$z' - \\omega = e^{i\\theta}(z - \\omega)$**.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Pour $r(O; \\frac{\\pi}{2})$, retenir $z' = iz$ (quart de tour direct) ; pour $r(O; -\\frac{\\pi}{2})$, $z' = -iz$.",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 8 : « Nombres complexes (Partie 2) »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Nombres complexes (Partie 2) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Nombres complexes (Partie 2) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Écrire $z = (1 + i\\sqrt{3})(1 - i)$ sous forme trigonométrique puis algébrique et déduire $\\cos\\frac{\\pi}{12}, \\sin\\frac{\\pi}{12}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Linéariser $\\sin^2 x \\cos x$ par Euler et calculer $\\left(\\frac{1+i}{1-i}\\right)^{2026}$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Résoudre $z^2 - 2z + 4 = 0$. Soient $A(1+i\\sqrt{3})$, $B(1-i\\sqrt{3})$, $C(-2+2i\\sqrt{3})$. Vérifier $z_C = e^{i\\frac{\\pi}{3}}z_B$ ou déterminer l'angle de la rotation de centre $O$, puis $D$ pour que $OABD$ soit un parallélogramme.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-09 : Calcul intégral (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul intégral",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer une intégrale définie $\\int_a^b f(x)\\,dx = [F(x)]_a^b$ (linéarité, Chasles, positivité).\n- Appliquer l'intégration par parties (IPP).\n- Calculer l'aire d'un domaine plan (en $\\text{cm}^2$) et le volume d'un solide de révolution autour de $(Ox)$.",
    programContents:
      "- Définition $\\int_a^b f(x)\\,dx = F(b) - F(a)$ ; linéarité, Chasles, positivité, ordre et valeur moyenne.\n- Intégration par parties (IPP).\n- Calcul d'aires planes et volume d'un solide de révolution autour de $(Ox)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ne pas inclure le changement de variable ni les sommes de Riemann. Insister sur l'IPP ($\\int x e^{-x}\\,dx$, $\\int \\ln x\\,dx$) et les unités d'aire/volume.",
    prerequisites: "- Fonctions primitives (2BAC PC/SVT S1).",
    extensions: "- Partie III du Problème d'Analyse de l'Examen National PC/SVT.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer une primitive de $2x e^{x^2}$.",
          tissageEnseignant:
            "- Définir $\\int_a^b f(x)\\,dx = F(b) - F(a)$, linéarité, Chasles, positivité et valeur moyenne\n- Démontrer et pratiquer l'intégration par parties (IPP)",
          tracesEnseignant: `- Structurer :\n${red("I. Intégrale définie et propriétés :")}\n${red("II. Intégration par parties (IPP) :")}`,
          evalEnseignant:
            "- Faire calculer des intégrales directes et par IPP ($\\int x e^{-x}\\,dx$, $\\int_1^e x\\ln x\\,dx$)",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Calculer $\\int_0^1 (2x+1)e^{x^2+x}\\,dx$, puis retrouver $\\int_1^e \\ln x\\,dx = 1$ via $(u(x)v(x))' = u'v + uv'$.`].join("<br><br>"),
        cours: [`${red("I. Intégrale d'une fonction continue :")}`,
          "• $\\int_a^b f(t)\\,dt = \\big[F(t)\\big]_a^b = F(b) - F(a)$.\n" +
            "• **Propriétés :** Linéarité ; Chasles $\\int_a^b f = \\int_a^c f + \\int_c^b f$ ; Positivité ($a \\le b$ et $f \\le g \\implies \\int_a^b f \\le \\int_a^b g$).\n" +
            "• **Valeur moyenne sur $[a; b]$ :** $\\mu = \\frac{1}{b-a}\\int_a^b f(t)\\,dt$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer : $I = \\int_0^1 x e^{-x}\\,dx$ ; $J = \\int_1^e x\\ln x\\,dx$ ; $K = \\int_0^{\\ln 2} \\frac{e^x}{e^x + 1}\\,dx$.`].join("<br><br>"),
        cours: [`${red("II. Intégration par parties (IPP) :")}`,
          "$$\\int_a^b u'(t)v(t)\\,dt = \\big[u(t)v(t)\\big]_a^b - \\int_a^b u(t)v'(t)\\,dt$$\n" +
            "*(Astuce National : dans $\\int P(x)e^{ax}\\,dx$, dériver $P(x)$ ; dans $\\int P(x)\\ln x\\,dx$, dériver $\\ln x$ !)*"].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Oublier le signe $-$ dans l'IPP ou confondre $F(b) - F(a)$ avec $F(a) - F(b)$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Si $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$, combien vaut $1\\text{ u.a.}$ en $\\text{cm}^2$ ? Et $1\\text{ u.v.}$ en $\\text{cm}^3$ ?",
          tissageEnseignant:
            "- Expliquer l'aire entre $\\mathcal{C}_f$ et une droite $y=ax+b$ (signe avant valeur absolue + unités)\n- Donner le volume de révolution autour de $(Ox)$",
          tracesEnseignant: `- Compléter :\n${red("III. Aires planes et volumes de révolution :")}`,
          evalEnseignant:
            "- Faire traiter la question finale (aire + volume) d'un Problème d'Analyse PC/SVT",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Dans un R.O.N. d'unité $2\\text{ cm}$, calculer l'aire entre $\\mathcal{C}_f$ ($f(x) = e^x - 1$), $(Ox)$, $x = 0$ et $x = \\ln 2$.` +
            ggbBlock({
              type: "plot",
              title: "Aire sous y = e^x - 1 sur [0, ln(2)]",
              caption: "Domaine positif sur $[0;\\ln 2]$ : $\\mathcal{A} = (1 - \\ln 2)\\times 4\\text{ cm}^2$",
              xMin: -0.5,
              xMax: 1.5,
              yMin: -0.5,
              yMax: 2,
              grid: true,
              functions: [{ expr: "exp(x) - 1", label: "e^x - 1", color: "#2563eb" }],
              integrals: [{ expr: "exp(x) - 1", from: 0, to: 0.693, color: "#93c5fd", label: "Aire" }],
            }),
          `${red("Application 2 :")} Soit $f(x) = x + 1 + \\frac{\\ln x}{x}$ ($x > 0$) et $(D) : y = x + 1$. Calculer en $\\text{cm}^2$ ($\\|\\vec{i}\\|=\\|\\vec{j}\\|=2\\text{ cm}$) l'aire comprise entre $\\mathcal{C}_f$, $(D)$, $x = 1$ et $x = e$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Aires planes et volumes de révolution :")}`,
          "• **Aire entre $\\mathcal{C}_f$ et $(D): y = ax+b$** sur $[\\alpha; \\beta]$ :\n" +
            "$$\\mathcal{A} = \\left(\\int_\\alpha^\\beta |f(x) - (ax+b)|\\,dx\\right) \\times \\|\\vec{i}\\|\\cdot\\|\\vec{j}\\| \\quad (\\text{en cm}^2)$$\n" +
            "• **Volume de révolution** autour de $(Ox)$ sur $[\\alpha; \\beta]$ :\n" +
            "$$V = \\pi \\left(\\int_\\alpha^\\beta [f(x)]^2\\,dx\\right) \\times u.v. \\qquad (u.v. = \\|\\vec{i}\\|^3)$$",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Toujours multiplier par $\\|\\vec{i}\\|\\|\\vec{j}\\|$ (en $\\text{cm}^2$) pour une aire, et ne pas oublier le facteur $\\pi$ dans le volume !",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 9 : « Calcul intégral »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Calcul intégral »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Calcul intégral »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Calculer par IPP : $\\int_0^1 (2x - 1)e^x\\,dx$ et $\\int_1^e (\\ln x)^2\\,dx$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Calculer la valeur moyenne de $f(x) = \\sin x$ sur $[0; \\pi]$ et $\\int_0^1 \\frac{x}{x^2+1}\\,dx$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $f(x) = (x - 1)e^{-x}$ ($\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$). Vérifier $H'(x) = f(x)$ pour $H(x)=-xe^{-x}$, calculer l'aire entre $\\mathcal{C}_f$, $(Ox)$, $x=0$ et $x=2$ (attention au signe en $x=1$ !) et le volume sur $[0;1]$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S2-10 : Équations différentielles (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations différentielles",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre $y' = ay + b$ et déterminer la solution vérifiant $y(x_0) = y_0$.\n- Résoudre $y'' + ay' + by = 0$ (3 cas de l'équation caractéristique) avec conditions initiales.",
    programContents:
      "- Équation différentielle linéaire du 1er ordre $y' = ay + b$ ($a \\neq 0$).\n- Équation linéaire homogène du 2nd ordre $y'' + ay' + by = 0$ ($\\Delta > 0, \\Delta = 0, \\Delta < 0$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, relier directement aux lois de la Physique (circuit $RC$, radioactivité, oscillateur harmonique $y'' + \\omega^2 y = 0$). Pas de second membre complexe.",
    prerequisites: "- Primitives, exponentielle et nombres complexes (2BAC PC/SVT).",
    extensions: "- Physique-Chimie (RC/RL/RLC, mécanique, nucléaire).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle équation différentielle régit la tension $u_C(t)$ lors de la charge d'un condensateur $RC$ ?",
          tissageEnseignant:
            "- Donner la solution générale de $y' = ay + b$ et l'unicité sous $y(x_0) = y_0$\n- Visualiser le régime transitoire et l'asymptote de régime permanent",
          tracesEnseignant: `- Structurer :\n${red("I. Équation différentielle du 1er ordre $y' = ay + b$ :")}`,
          evalEnseignant:
            "- Faire résoudre $u_C' + \\frac{1}{\\tau}u_C = \\frac{E}{\\tau}$ avec $u_C(0)=0$ et $2y'-6y=12$ avec $y(0)=1$",
        }),
        tissageEvaluation: [
          `${red("Activité 1 (Circuit RC) :")} La charge d'un condensateur ($E = 6\\text{ V},\\; \\tau = 2\\text{ s}$) vérifie $u_C'(t) + 0{,}5 u_C(t) = 3$ avec $u_C(0) = 0$.` +
            ggbBlock({
              type: "plot",
              title: "Charge d'un condensateur RC : u_C(t) = 6(1 - e^{-0.5t})",
              caption: "Solution de $y'+0{,}5y=3$, $y(0)=0$ : asymptote horizontale $y=6$ (régime permanent) et tangente à l'origine passant par $(\\tau; E)$",
              xMin: 0,
              xMax: 10,
              yMin: 0,
              yMax: 7,
              grid: true,
              functions: [{ expr: "6*(1 - exp(-0.5*x))", label: "u_C(t)", color: "#2563eb", domain: [0, 10] }],
              asymptotes: [{ axis: "y", value: 6, label: "E = 6 V", color: "#dc2626" }],
              tangents: [{ at: 0, expr: "6*(1 - exp(-0.5*x))", label: "Tangente t=0", color: "#059669" }],
              points: [{ x: 2, y: 3.79, label: "tau=2 (63%)", color: "#7c3aed" }],
            }) +
            "1) Résoudre l'équation différentielle et vérifier $u_C(\\tau) = 0{,}63 E$.\n" +
            "2) Calculer $\\lim_{t\\to+\\infty} u_C(t)$ et vérifier l'équation de la tangente à l'origine.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équation linéaire du 1er ordre $y' = ay + b$ ($a \\neq 0$) :")}`,
          "• Solution générale sur $\\mathbb{R}$ : **$y(x) = k\\,e^{ax} - \\frac{b}{a}$** ($k \\in \\mathbb{R}$).\n" +
            "• La condition initiale $y(x_0) = y_0$ détermine une **unique** valeur de $k$.\n" +
            "• Cas homogène ($b = 0$) : $y' = ay \\iff y(x) = k\\,e^{ax}$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Pour $y' + 3y = 6$, lire $a = 3$ au lieu de $y' = -3y + 6 \\implies a = -3$ et $b = 6$ !",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Pour quelle condition $e^{rx}$ est-elle solution de $y'' - 3y' + 2y = 0$ ?",
          tissageEnseignant:
            "- Introduire l'équation caractéristique $r^2 + ar + b = 0$ et ses 3 cas ($\\Delta > 0, = 0, < 0$)\n- Résoudre avec $y(0)$ et $y'(0)$",
          tracesEnseignant: `- Compléter :\n${red("II. Équation homogène du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          evalEnseignant:
            "- Faire traiter les 3 cas de $\\Delta$ et calculer $\\int_0^{\\pi/3} f(x)\\,dx$ en lien avec le chapitre précédent",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Vérifier que $y(x) = e^{rx}$ est solution de $y'' - 3y' + 2y = 0$ ssi $r^2 - 3r + 2 = 0$. En déduire deux solutions indépendantes.\n` +
            `${red("Application 2 :")} Résoudre : 1) $y'' + 4y' + 4y = 0$ ($y(0)=2, y'(0)=-1$) ; 2) $y'' + 4y = 0$ ; 3) $y'' - 2y' + 5y = 0$ ($y(0)=1, y'(0)=3$).`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Équation homogène du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>$\\Delta = a^2 - 4b$</th><th>Racines de $r^2 + ar + b = 0$</th><th>Solution générale réelle ($\\alpha, \\beta \\in \\mathbb{R}$)</th></tr>' +
            "<tr><td>$\\Delta > 0$</td><td>$r_1 \\neq r_2 \\in \\mathbb{R}$</td><td>$y(x) = \\alpha\\,e^{r_1 x} + \\beta\\,e^{r_2 x}$</td></tr>" +
            "<tr><td>$\\Delta = 0$</td><td>$r_0 = -\\frac{a}{2}$</td><td>$y(x) = (\\alpha x + \\beta)\\,e^{r_0 x}$</td></tr>" +
            "<tr><td>$\\Delta < 0$</td><td>$r = p \\pm iq$ ($q > 0$)</td><td>$y(x) = e^{px}\\big(\\alpha\\cos(qx) + \\beta\\sin(qx)\\big)$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Dans le cas $\\Delta < 0$, ne pas oublier le signe de $p = -a/2$ ni la dérivée du produit $e^{px}(\\dots)$ en appliquant $y'(0)$ !",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 10 : « Équations différentielles »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 10 : « Équations différentielles » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $y' + 3y = 6$ avec $y(0) = 0$ et calculer $\\lim_{t\\to+\\infty} y(t)$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Résoudre $y'' - 4y' + 4y = 0$ avec $y(0) = 1$ et $y'(0) = 4$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Résoudre $y'' - 4y' + 13y = 0$, trouver la solution $f$ vérifiant $f(0) = 1$ et $f'(0) = 5$, puis déterminer une primitive de $f$ ou calculer $\\int_0^{\\pi/3} f(x)\\,dx$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
