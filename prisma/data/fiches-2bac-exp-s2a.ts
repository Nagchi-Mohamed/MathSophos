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
      "- Calculer dans $\\mathbb{C}$ (forme algébrique, conjugué, module).\n- Interpréter géométriquement affixe d'un point/vecteur, distance $AB=|z_B-z_A|$, milieu, alignement et orthogonalité.\n- Résoudre dans $\\mathbb{C}$ les équations du second degré à coefficients réels ($\\Delta < 0$).",
    programContents:
      "- Ensemble $\\mathbb{C}$, écriture algébrique $z = a + ib$, opérations, conjugué $\\bar{z}$ et module $|z|$.\n- Interprétation géométrique dans le plan complexe : affixe d'un point/vecteur, distance $AB = |z_B-z_A|$, milieu, alignement et ensembles de points ($|z - z_A| = R$, $|z - z_A| = |z - z_B|$).\n- Équations du second degré $az^2 + bz + c = 0$ à coefficients **réels**.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, se limiter aux équations du 2nd degré à coefficients RÉELS (les équations à coefficients complexes sont réservées aux SM).",
    prerequisites: "- Second degré dans $\\mathbb{R}$ et géométrie analytique dans le plan (TC/1BAC).",
    extensions: "- Nombres complexes Partie 2 (forme trigonométrique, exponentielle, rotation).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Développer $(3 + 2i)(3 - 2i)$ avec $i^2 = -1$",
          tissageEnseignant:
            "- Introduire $\\mathbb{C}$, la forme algébrique $a + ib$, les opérations (quotient par le conjugué $\\bar{z}$) et les propriétés du conjugué\n- Définir le module $|z| = \\sqrt{a^2+b^2}$ et l'interprétation géométrique ($AB = |z_B - z_A|$, milieu, ensembles de points)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Forme algébrique, conjugué et module :")}\n${red("II. Plan complexe et ensembles de points :")}`,
          evalEnseignant:
            "- Faire calculer des quotients complexes, résoudre des équations linéaires en $z$ et déterminer des ensembles $|z-z_A|=R$ / $|z-z_A|=|z-z_B|$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $z = 2 + i$ et $z' = 1 - 3i$. Calculer $z + z'$, $zz'$, $\\frac{z}{z'}$, $|z|$ et vérifier $|zz'| = |z||z'|$.`,
          `${red("Application 1 :")} 1) Résoudre dans $\\mathbb{C}$ : $2z + 3\\bar{z} = 10 + 4i$.\n` +
            "2) Dans le plan complexe, déterminer l'ensemble des points $M(z)$ tels que $|z - 2 + 3i| = 4$ puis $|z - 1| = |z + i|$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Forme algébrique, conjugué et module :")}`,
          "• **$z = a + ib$** ($a, b \\in \\mathbb{R}$, $i^2 = -1$), avec $\\text{Re}(z)=a$ et $\\text{Im}(z)=b$.\n" +
            "• **Conjugué :** $\\bar{z} = a - ib$ ; $z\\bar{z} = a^2 + b^2$ ; $z \\in \\mathbb{R} \\iff \\bar{z} = z$ ; $z \\in i\\mathbb{R} \\iff \\bar{z} = -z$.\n" +
            "• **Module :** $|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\bar{z}}$ ; $|zz'| = |z||z'|$ ; $\\left|\\frac{z}{z'}\\right| = \\frac{|z|}{|z'|}$ ; $|z+z'| \\le |z|+|z'|$.",
          `${red("II. Plan complexe :")}`,
          "• Affixe de $\\overrightarrow{AB}$ : $z_B - z_A$. Distance : **$AB = |z_B - z_A|$**. Milieu de $[AB]$ : $z_I = \\frac{z_A + z_B}{2}$.\n" +
            "• **Ensembles :** $|z - z_A| = R$ ($R>0$) est le **cercle** $\\mathcal{C}(A; R)$ ; $|z - z_A| = |z - z_B|$ est la **médiatrice** de $[AB]$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Résoudre $z^2 + 9 = 0$ dans $\\mathbb{C}$",
          tissageEnseignant:
            "- Résoudre $az^2 + bz + c = 0$ à coefficients réels ($\\Delta < 0 \\implies$ deux racines complexes conjuguées)\n- Factoriser un polynôme de degré 3 ($P(z_0) = 0$) pour le résoudre dans $\\mathbb{C}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Équations du 2nd degré dans $\\mathbb{C}$ (à coefficients réels) :")}\n${green("- Les 3 cas du discriminant $\\Delta$ :")}\n${green("- Factorisation d'un polynôme de degré 3 :")}`,
          evalEnseignant:
            "- Faire résoudre des équations $z^2 - 4z + 13 = 0$ et $z^3 - 6z^2 + 13z - 10 = 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $z^2 - 2z + 5 = 0$ en mettant sous forme canonique $(z - 1)^2 + 4 = 0$, soit $(z - 1)^2 - (2i)^2 = 0$.`,
          `${red("Application 2 :")} 1) Résoudre dans $\\mathbb{C}$ : $z^2 - 2\\sqrt{3}z + 4 = 0$ et $2z^2 + 2z + 1 = 0$.\n` +
            "2) Soit $P(z) = z^3 - 5z^2 + 9z - 5$. Vérifier que $P(1) = 0$, factoriser par $(z-1)$ et résoudre $P(z) = 0$ dans $\\mathbb{C}$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Équations du 2nd degré à coefficients réels :")}`,
          "Pour $az^2 + bz + c = 0$ ($a, b, c \\in \\mathbb{R}$, $a \\neq 0$), soit $\\Delta = b^2 - 4ac$ :\n" +
            "• Si $\\Delta > 0$ : $2$ racines réelles $z_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$.\n" +
            "• Si $\\Delta = 0$ : $1$ racine réelle double $z_0 = -\\frac{b}{2a}$.\n" +
            "• Si **$\\Delta < 0$** : $2$ racines complexes **conjuguées** :\n" +
            "$$z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a} \\qquad \\text{et} \\qquad z_2 = \\overline{z_1} = \\frac{-b + i\\sqrt{-\\Delta}}{2a}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $z^2 - 6z + 18 = 0$ et vérifier que les points images et $O$ forment un triangle rectangle isocèle.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Soient $A(1+i)$, $B(3-i)$ et $C(4+2i)$. Calculer $AB, AC, BC$, puis résoudre $z^2 - 2\\sqrt{2}z + 4 = 0$.",
        ].join("<br><br>")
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
      "- Passer de la forme algébrique à la forme trigonométrique et exponentielle $re^{i\\theta}$.\n- Appliquer les formules de Moivre et d'Euler (linéarisation simple).\n- Utiliser l'écriture complexe de la translation ($z'=z+b$), l'homothétie ($z'-\\omega=k(z-\\omega)$) et la rotation ($z'-\\omega=e^{i\\theta}(z-\\omega)$) pour étudier la nature d'un triangle/quadrilatère.",
    programContents:
      "- Argument d'un nombre complexe non nul, forme trigonométrique et notation exponentielle $re^{i\\theta}$.\n- Formules de Moivre et d'Euler (linéarisation de $\\cos^2 x, \\sin^2 x, \\cos^3 x$).\n- Interprétation géométrique de $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$ (angles, orthogonalité, cocyclicité).\n- Écritures complexes : translation, homothétie et rotation uniquement.",
    pedagogicalGuidelines:
      "ATTENTION selon les Orientations Pédagogiques de 2BAC PC-SVT : les racines $n$-ièmes de l'unité/d'un complexe et les similitudes directes générales ($z'=az+b$ avec $a \\notin \\mathbb{R}$ et $|a|\\neq 1$) sont STRICTEMENT HORS PROGRAMME en PC/SVT !",
    prerequisites: "- Nombres complexes (Partie 1) et trigonométrie / rotation (1BAC Sc. Exp).",
    extensions: "- Exercice de Nombres Complexes à l'Examen National PC/SVT (3 pts).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Mettre $\\sqrt{3} + i$ et $1 - i$ sous forme trigonométrique",
          tissageEnseignant:
            "- Définir argument, forme trigonométrique et écriture exponentielle $re^{i\\theta}$\n- Énoncer les formules de Moivre et d'Euler (linéarisation de $\\cos^2 x, \\sin^2 x, \\cos^3 x$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Forme trigonométrique, exponentielle, Moivre et Euler :")}\n${green("- Argument et forme exponentielle $re^{i\\theta}$ :")}\n${green("- Moivre et Euler (linéarisation) :")}`,
          evalEnseignant:
            "- Faire écrire sous forme exponentielle, calculer $z^n$ par Moivre et linéariser $\\cos^3 x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $z = 1 + i\\sqrt{3}$.\n` +
            "1) Calculer $|z| = 2$ et factoriser $z = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right)$ pour trouver $\\arg(z)$.\n" +
            "2) En déduire $z^6$ sous forme exponentielle puis algébrique.",
          `${red("Application 1 :")} 1) Écrire sous forme exponentielle $a = -2 + 2i$, $b = 1 - i\\sqrt{3}$ et $a\\cdot b^2$.\n` +
            "2) Par les formules d'Euler, linéariser $\\cos^3 x$ et $\\sin^2 x\\cos x$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Formes trigonométrique et exponentielle :")}`,
          "• $z = |z|(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ ($\\theta \\equiv \\arg(z)\\,[2\\pi]$).\n" +
            "• **Opérations :** $e^{i\\theta}e^{i\\theta'} = e^{i(\\theta+\\theta')}$ ; $\\frac{e^{i\\theta}}{e^{i\\theta'}} = e^{i(\\theta-\\theta')}$ ; $\\overline{e^{i\\theta}} = e^{-i\\theta}$.\n" +
            "• **Moivre :** $(e^{i\\theta})^n = e^{in\\theta}$ ($n \\in \\mathbb{Z}$). **Euler :** $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$, $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Si $\\frac{z_C - z_A}{z_B - z_A} = e^{i\\frac{\\pi}{3}}$, quelle est la nature du triangle $ABC$ ?",
          tissageEnseignant:
            "- Interpréter $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$ (angles, alignement, orthogonalité, triangle rectangle/isocèle/équilatéral, cocyclicité)\n- Donner les écritures complexes de la translation, l'homothétie et la rotation (schéma type Examen National PC/SVT)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Interprétation géométrique et transformations :")}\n${green("- Angles, triangles particuliers et cocyclicité :")}\n${green("- Translation, homothétie et rotation :")}`,
          evalEnseignant:
            "- Faire traiter un exercice type Examen National PC/SVT complet (équation du 2nd degré + rotation + nature d'un triangle/quadrilatère)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $A(2)$, $B(1+i)$ et $C$ l'image de $B$ par la rotation de centre $A$ et d'angle $\\frac{\\pi}{2}$.\n` +
            "1) Écrire $z_C - z_A = e^{i\\frac{\\pi}{2}}(z_B - z_A) = i(z_B - z_A)$ et calculer $z_C$.\n" +
            "2) Quel est le module et l'argument de $\\frac{z_C - z_A}{z_B - z_A}$ ?",
          `${red("Application 2 :")} Soient $A(1-i)$, $B(3+i)$ et $C(1+3i)$. Calculer $\\frac{z_C - z_A}{z_B - z_A}$ et en déduire la nature du triangle $ABC$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Géométrie complexe et transformations :")}`,
          "• $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right)\\,[2\\pi]$.\n" +
            "• **$A, B, C$ alignés** $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$. **$(AB) \\perp (AC)$** $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in i\\mathbb{R}$.\n" +
            "• **$ABC$ rectangle isocèle en $A$ :** $\\frac{z_C-z_A}{z_B-z_A} = \\pm i$. **Équilatéral :** $\\frac{z_C-z_A}{z_B-z_A} = e^{\\pm i\\frac{\\pi}{3}}$.\n" +
            "• **Transformations :**\n" +
            "  — **Translation** ($\\vec{u}$ d'affixe $b$) : **$z' = z + b$**.\n" +
            "  — **Homothétie** $h(\\Omega; k)$ ($k \\in \\mathbb{R}^*$) : **$z' - \\omega = k(z - \\omega)$**.\n" +
            "  — **Rotation** $r(\\Omega; \\theta)$ : **$z' - \\omega = e^{i\\theta}(z - \\omega)$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Écrire $z = (1 + i\\sqrt{3})(1 - i)$ sous forme trigonométrique puis algébrique et déduire $\\cos\\frac{\\pi}{12}$ et $\\sin\\frac{\\pi}{12}$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** 1) Résoudre dans $\\mathbb{C}$ : $z^2 - 2z + 4 = 0$.\n" +
            "  2) Soient $A(1 + i\\sqrt{3})$, $B(1 - i\\sqrt{3})$ et $C(-2 + 2i\\sqrt{3})$. Vérifier que $C$ est l'image de $B$ par une rotation de centre $O$ et d'angle à déterminer, puis trouver l'affixe de $D$ pour que $OABD$ soit un parallélogramme.",
        ].join("<br><br>")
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
      "- Calculer une intégrale définie $\\int_a^b f(x)dx = [F(x)]_a^b$ et utiliser la linéarité, la relation de Chasles et la positivité.\n- Appliquer la formule d'intégration par parties.\n- Calculer l'aire d'un domaine plan et le volume d'un solide de révolution.",
    programContents:
      "- Définition de $\\int_a^b f(x)dx = F(b) - F(a)$ ; linéarité, relation de Chasles, positivité, ordre et valeur moyenne.\n- Intégration par parties (IPP).\n- Calcul d'aires planes (entre $\\mathcal{C}_f$ et $(Ox)$ ou $\\mathcal{C}_f$ et une droite $y=ax+b$, en $\\text{cm}^2$) et volume d'un solide de révolution engendré par rotation autour de $(Ox)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ne pas inclure le changement de variable ni les sommes de Riemann ni les intégrales généralisées (réservés aux SM ou au supérieur). Insister sur l'intégration par parties sur les fonctions de l'Examen National (ex. $\\int x e^{-x}dx$, $\\int \\ln x\\,dx$) et le passage aux unités physiques ($\\|\\vec{i}\\|\\times\\|\\vec{j}\\|$).",
    prerequisites: "- Fonctions primitives (2BAC PC/SVT S1).",
    extensions: "- Partie III du Problème d'Analyse de l'Examen National PC/SVT.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Calculer une primitive de $2x e^{x^2}$",
          tissageEnseignant:
            "- Définir $\\int_a^b f(x)dx = [F(x)]_a^b = F(b) - F(a)$ et ses propriétés (linéarité, Chasles, positivité, valeur moyenne)\n- Démontrer la formule d'**intégration par parties (IPP)** et traiter les classiques National ($\\int x e^{-x}dx$, $\\int \\ln x\\,dx$, $\\int x\\ln x\\,dx$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Intégrale définie et propriétés :")}\n${red("II. Intégration par parties (IPP) :")}`,
          evalEnseignant:
            "- Faire calculer des intégrales directes et par IPP",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $\\int_0^1 (2x+1)e^{x^2+x}\\,dx$ puis utiliser $(u(x)v(x))' = u'v + uv'$ pour calculer $\\int_1^e \\ln x\\,dx$ (avec $u'=1$ et $v=\\ln x$).`,
          `${red("Application 1 :")} Calculer : $I = \\int_0^1 x e^{-x}\\,dx$ ; $J = \\int_1^e x\\ln x\\,dx$ ; $K = \\int_0^{\\ln 2} \\frac{e^x}{e^x + 1}\\,dx$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Intégrale d'une fonction continue :")}`,
          "• **Définition :** $\\int_a^b f(t)\\,dt = \\big[F(t)\\big]_a^b = F(b) - F(a)$ ($F$ primitive de $f$ sur $[a; b]$).\n" +
            "• **Propriétés :** Linéarité ; Chasles $\\int_a^b f = \\int_a^c f + \\int_c^b f$ ; Positivité ($a \\le b$ et $f \\le g \\implies \\int_a^b f \\le \\int_a^b g$).\n" +
            "• **Valeur moyenne sur $[a; b]$ :** $\\mu = \\frac{1}{b-a}\\int_a^b f(t)\\,dt$.",
          `${red("II. Intégration par parties (IPP) :")}`,
          "$$\\int_a^b u'(t)v(t)\\,dt = \\big[u(t)v(t)\\big]_a^b - \\int_a^b u(t)v'(t)\\,dt$$\n" +
            "*(Astuce National : dans $\\int P(x)e^{ax}dx$, dériver $P(x)$ et primitiver $e^{ax}$ ; dans $\\int P(x)\\ln x\\,dx$, dériver $\\ln x$ et primitiver $P(x)$.)*",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Si $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$, quelle est l'aire d'une unité d'aire $u.a.$ en $\\text{cm}^2$ ?",
          tissageEnseignant:
            "- Expliquer le calcul d'aire entre $\\mathcal{C}_f$ et $(Ox)$ ou entre $\\mathcal{C}_f$ et une droite $y=ax+b$ (signe de $f(x)-(ax+b)$ et unité d'aire $\\|\\vec{i}\\|\\|\\vec{j}\\|$)\n- Donner la formule du volume de révolution autour de $(Ox)$ : $V = \\pi \\int_a^b [f(x)]^2 dx\\cdot u.v.$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Calcul d'aires planes et de volumes de révolution :")}\n${green("- Aire entre deux courbes et conversion en $\\text{cm}^2$ :")}\n${green("- Volume de révolution autour de $(Ox)$ :")}`,
          evalEnseignant:
            "- Faire traiter la Partie finale (aire en $\\text{cm}^2$ + volume) d'un Problème d'Analyse PC/SVT",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un repère orthonormé d'unité $2\\text{ cm}$, calculer l'aire du domaine délimité par $\\mathcal{C}_f$ ($f(x) = e^x - 1$), $(Ox)$ et les droites $x = 0, x = \\ln 2$.` +
            ggbBlock({
              type: "plot",
              caption: "Domaine compris entre y = e^x - 1 et l'axe (Ox) sur [0, ln(2)]",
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
          "• **Aire entre $\\mathcal{C}_f$ et une droite $(D): y = ax+b$** sur $[\\alpha; \\beta]$ :\n" +
            "$$\\mathcal{A} = \\left(\\int_\\alpha^\\beta |f(x) - (ax+b)|\\,dx\\right) \\times \\|\\vec{i}\\|\\cdot\\|\\vec{j}\\| \\quad (\\text{en cm}^2)$$\n" +
            "*(Toujours étudier le signe de $f(x) - (ax+b)$ sur $[\\alpha; \\beta]$ avant d'enlever la valeur absolue !)*\n" +
            "• **Volume de révolution** engendré par la rotation de l'arc de $\\mathcal{C}_f$ ($\\alpha \\le x \\le \\beta$) autour de $(Ox)$ :\n" +
            "$$V = \\pi \\left(\\int_\\alpha^\\beta [f(x)]^2\\,dx\\right) \\times u.v. \\qquad (u.v. = \\|\\vec{i}\\|^3)$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer par IPP : $\\int_0^1 (2x - 1)e^x\\,dx$ et $\\int_1^e (\\ln x)^2\\,dx$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = (x - 1)e^{-x}$ ($\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$).\n" +
            "  1) Vérifier que $H(x) = -x e^{-x}$ a pour dérivée $(x - 1)e^{-x}$ (ou calculer par IPP) et en déduire $\\int_1^2 f(x)\\,dx$.\n" +
            "  2) Calculer l'aire du domaine compris entre $\\mathcal{C}_f$, $(Ox)$, $x = 0$ et $x = 2$, ainsi que le volume de révolution autour de $(Ox)$ sur $[0; 1]$.",
        ].join("<br><br>")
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
      "- Résoudre l'équation différentielle $y' = ay + b$ et déterminer la solution vérifiant $y(x_0) = y_0$.\n- Résoudre l'équation différentielle $y'' + ay' + by = 0$ avec conditions initiales.",
    programContents:
      "- Équation différentielle du 1er ordre $y' = ay + b$ ($a,b\\in\\mathbb{R}, a\\neq 0$) et solution unique avec $y(x_0)=y_0$.\n- Équation différentielle linéaire homogène du 2nd ordre $y'' + ay' + by = 0$ (3 cas de l'équation caractéristique $r^2+ar+b=0$ : $\\Delta>0$, $\\Delta=0$, $\\Delta<0$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, relier directement aux lois de la Physique (décharge d'un condensateur $RC$, décroissance radioactive, oscillateur harmonique $y'' + \\omega^2 y = 0$). Pas d'équations à second membre complexe ni non linéaires.",
    prerequisites: "- Primitives, exponentielle et nombres complexes (2BAC PC/SVT).",
    extensions: "- Physique-Chimie (électricité RC/RL/RLC, mécanique, nucléaire).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle équation différentielle régit la tension $u_C(t)$ lors de la décharge d'un condensateur $RC$ ?",
          tissageEnseignant:
            "- Donner la solution générale de $y' = ay + b$ et la détermination de $C$ par la condition initiale $y(x_0) = y_0$\n- Présenter la méthode de l'équation caractéristique $r^2 + ar + b = 0$ pour $y'' + ay' + by = 0$ (3 cas de $\\Delta$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équation différentielle du 1er ordre $y' = ay + b$ :")}\n${red("II. Équation différentielle du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          evalEnseignant:
            "- Faire résoudre les 4 cas types ($1$er ordre + $3$ cas du $2$nd ordre) avec conditions initiales",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un circuit $RC$ en charge vérifie $u_C' + \\frac{1}{\\tau}u_C = \\frac{E}{\\tau}$ avec $u_C(0) = 0$. Trouver $u_C(t)$.\n` +
            "2) Vérifier que $y(x) = e^{rx}$ est solution de $y'' - 3y' + 2y = 0$ ssi $r^2 - 3r + 2 = 0$.",
          `${red("Application 1 :")} Résoudre :\n` +
            "1) $2y' - 6y = 12$ avec $y(0) = 1$ ;\n" +
            "2) $y'' + 4y' + 4y = 0$ avec $y(0) = 2, y'(0) = -1$ ;\n" +
            "3) $y'' + 4y = 0$ et $y'' - 2y' + 5y = 0$ avec $y(0) = 1, y'(0) = 3$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équation linéaire du 1er ordre $y' = ay + b$ ($a \\neq 0$) :")}`,
          "• Solutions générales sur $\\mathbb{R}$ : **$y(x) = k\\,e^{ax} - \\frac{b}{a}$** ($k \\in \\mathbb{R}$). La condition $y(x_0) = y_0$ fixe une **unique** valeur de $k$.",
          `${red("II. Équation homogène du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>$\\Delta = a^2 - 4b$</th><th>Racines de $r^2 + ar + b = 0$</th><th>Solution générale réelle ($\\alpha, \\beta \\in \\mathbb{R}$)</th></tr>' +
            "<tr><td>$\\Delta > 0$</td><td>$r_1 \\neq r_2 \\in \\mathbb{R}$</td><td>$y(x) = \\alpha\\,e^{r_1 x} + \\beta\\,e^{r_2 x}$</td></tr>" +
            "<tr><td>$\\Delta = 0$</td><td>$r_0 = -\\frac{a}{2}$</td><td>$y(x) = (\\alpha x + \\beta)\\,e^{r_0 x}$</td></tr>" +
            "<tr><td>$\\Delta < 0$</td><td>$r = p \\pm iq$ ($q > 0$)</td><td>$y(x) = e^{px}\\big(\\alpha\\cos(qx) + \\beta\\sin(qx)\\big)$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $y' + 3y = 6$ avec $y(0) = 0$ puis calculer $\\lim_{t\\to +\\infty} y(t)$.",
          `${red("2. Exercices d'entraînement :")}\n` +
            "• **Exercice 2 :** Résoudre $y'' - 4y' + 13y = 0$ et déterminer la solution $f$ vérifiant $f(0) = 1$ et $f'(0) = 5$. Calculer $\\int_0^{\\frac{\\pi}{3}} f(x)\\,dx$.",
        ].join("<br><br>")
      ),
    ],
  },
];
