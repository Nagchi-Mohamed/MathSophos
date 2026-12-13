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

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S2: FicheSeedRecord[] = [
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
          warmup: "- Pourquoi $x^2 + 4 = 0$ n'a-t-elle pas de solution dans $\\mathbb{R}$ ?",
          tissageEnseignant:
            "- Introduire $i$ ($i^2 = -1$), la forme algébrique, le conjugué $\\bar{z}$ et ses propriétés\n- Résoudre des équations simples dans $\\mathbb{C}$ et écrire les inverses/quotients sous forme $a+ib$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Forme algébrique et conjugué d'un nombre complexe :")}`,
          evalEnseignant: "- Faire calculer des quotients complexes et caractériser $z \\in \\mathbb{R}$ ou $z \\in i\\mathbb{R}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Mettre sous forme algébrique $z_1 = \\frac{4 - 2i}{1 + i}$ et $z_2 = (2 - i)^3$.\n` +
            "2) Résoudre dans $\\mathbb{C}$ : $3z - 2i\\bar{z} = 5 - 5i$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Forme algébrique et conjugué :")}`,
          `${green("1) Forme algébrique :")} Tout $z \\in \\mathbb{C}$ s'écrit de manière unique $z = x + iy$ ($x, y \\in \\mathbb{R}$), avec $i^2 = -1$.\n` +
            `${green("2) Conjugué :")} $\\bar{z} = x - iy$. On a $z + \\bar{z} = 2x$, $z - \\bar{z} = 2iy$, et $z\\bar{z} = x^2 + y^2$.\n` +
            "• $z \\in \\mathbb{R} \\iff \\bar{z} = z$ ; $z \\in i\\mathbb{R} \\iff \\bar{z} = -z$.\n" +
            "• $\\overline{z+z'} = \\bar{z}+\\bar{z'}$ ; $\\overline{zz'} = \\bar{z}\\bar{z'}$ ; $\\overline{(z/z')} = \\bar{z}/\\bar{z'}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment calculer la longueur $AB$ dans un repère orthonormé ?",
          tissageEnseignant:
            "- Relier affixes et géométrie : $\\overrightarrow{AB}$ d'affixe $z_B - z_A$, milieu $\\frac{z_A+z_B}{2}$, distance $|z_B - z_A|$\n- Déterminer les ensembles $|z - z_A| = R$ (cercle) et $|z - z_A| = |z - z_B|$ (médiatrice)\n- Résoudre $az^2 + bz + c = 0$ ($a,b,c\\in\\mathbb{R}$) lorsque $\\Delta < 0$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Module, interprétation géométrique et équations dans $\\mathbb{C}$ :")}`,
          evalEnseignant: "- Faire identifier la nature d'un triangle via les modules et résoudre $z^2 - 2z + 5 = 0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{C}$ : $z^2 - 4z + 8 = 0$ et noter $z_A = 2 + 2i$, $z_B = 2 - 2i$.\n` +
            "2) Calculer $OA$, $OB$ et $AB$, puis en déduire la nature du triangle $OAB$.\n" +
            "3) Déterminer l'ensemble des points $M(z)$ tels que $|z - 2 - 2i| = |z + 2|$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Module, géométrie et second degré à coefficients réels :")}`,
          `${green("1) Module et géométrie :")} $|z| = \\sqrt{x^2 + y^2} = OM$ et $AB = |z_B - z_A|$.\n` +
            "• $|z - z_A| = R \\iff M \\in \\mathcal{C}(A; R)$ ; $|z - z_A| = |z - z_B| \\iff M \\in \\text{médiatrice de } [AB]$.\n" +
            "• $A, B, C$ alignés $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$.\n" +
            `${green("2) Équation $az^2 + bz + c = 0$ ($a,b,c \\in \\mathbb{R}, a\\neq 0$) :")} Si $\\Delta = b^2 - 4ac < 0$, il existe deux solutions complexes conjuguées :\n` +
            "$$z_1 = \\frac{-b + i\\sqrt{-\\Delta}}{2a} \\qquad \\text{et} \\qquad z_2 = \\overline{z_1} = \\frac{-b - i\\sqrt{-\\Delta}}{2a}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre dans $\\mathbb{C}$ : $z^2 - 6z + 13 = 0$ et $z^3 - 8 = 0$.`,
          `${blue("Exercice 2 :")} Soient $A(1+i)$, $B(3-i)$ et $C(4+2i)$. Calculer $AB, AC, BC$ et montrer que $ABC$ est rectangle.`,
          `${blue("Exercice 3 :")} Déterminer l'ensemble des points $M(z)$ tels que $|z + 1 - 2i| = 3$.`,
          `${red("Points de vigilance :")} En PC-SVT, ne jamais résoudre d'équation du 2nd degré à coefficients complexes non réels (hors programme).`,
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment passer des coordonnées cartésiennes $(x;y)$ aux coordonnées polaires $(r;\\theta)$ ?",
          tissageEnseignant:
            "- Définir argument, forme trigonométrique et forme exponentielle $re^{i\\theta}$\n- Énoncer les propriétés des arguments, la formule de Moivre et les formules d'Euler",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Formes trigonométrique et exponentielle, Moivre et Euler :")}`,
          evalEnseignant: "- Faire passer entre formes algébrique et trigonométrique/exponentielle et linéariser $\\cos^3 x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Écrire sous forme trigonométrique et exponentielle : $z_1 = 1 + i$ et $z_2 = \\sqrt{3} - i$.\n` +
            "2) Calculer $z_1^{12}$ à l'aide de Moivre et linéariser $\\sin^2 x$ et $\\cos^3 x$ via Euler.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Formes trigonométrique et exponentielle :")}`,
          `${green("1) Passage entre formes :")} Pour $z = x + iy \\neq 0$, $r = |z| = \\sqrt{x^2+y^2}$ et $\\theta \\equiv \\arg(z)\\;[2\\pi]$ vérifie $\\cos\\theta = \\frac{x}{r}$ et $\\sin\\theta = \\frac{y}{r}$, d'où :\n` +
            "$$z = r(\\cos\\theta + i\\sin\\theta) = r\\, e^{i\\theta}$$\n" +
            "• Produit : $\\arg(zz') \\equiv \\arg(z)+\\arg(z')\\;[2\\pi]$ ; Quotient : $\\arg\\left(\\frac{z}{z'}\\right) \\equiv \\arg(z)-\\arg(z')\\;[2\\pi]$.\n" +
            `${green("2) Moivre et Euler :")} $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta)+i\\sin(n\\theta)$ ; $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$, $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment interpréter le module et un argument de $\\frac{z_C - z_A}{z_B - z_A}$ ?",
          tissageEnseignant:
            "- Exploiter $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right) \\equiv (\\overrightarrow{AB}, \\overrightarrow{AC})\\;[2\\pi]$ pour caractériser les triangles particuliers et la cocyclicité\n- Donner les trois écritures complexes du programme PC/SVT : translation, homothétie, rotation",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Angles orientés et transformations (translation, homothétie, rotation) :")}`,
          evalEnseignant: "- Faire résoudre un exercice complet type Examen National PC/SVT avec rotation et triangle rectangle/équilatéral",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Dans le plan complexe, soient $A(2)$, $B(1 + i\\sqrt{3})$ et $C(1 - i\\sqrt{3})$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Triangle équilatéral ABC : image de B par rotation de centre A et d'angle -pi/3 est C",
              xRange: [-1, 3.2],
              yRange: [-2.2, 2.2],
              ggbCommands: [
                "O=(0,0)",
                "A=(2,0)",
                "B=(1,1.732)",
                "C=(1,-1.732)",
                "Polygon(A,B,C)",
                "ShowLabel(O,true)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
              ],
            }) +
            "1) Écrire l'écriture complexe de la rotation $r$ de centre $A$ et d'angle $-\\frac{\\pi}{3}$ et vérifier que $r(B) = C$.\n" +
            "2) En déduire la nature précise du triangle $ABC$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Géométrie complexe et transformations usuelles :")}`,
          `${green("1) Angles orientés :")} $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right)\\;[2\\pi]$.\n` +
            "• Si $\\frac{z_C-z_A}{z_B-z_A} = e^{\\pm i\\frac{\\pi}{3}}$, $ABC$ est équilatéral ; si $= \\pm i$, $ABC$ est rectangle isocèle en $A$.\n" +
            `<table class="fiche-table"><thead><tr><th>Transformation</th><th>Écriture complexe</th></tr></thead><tbody>` +
            `<tr><td>Translation $t_{\\vec{u}(b)}$</td><td>$z' = z + b$</td></tr>` +
            `<tr><td>Homothétie $h(\\Omega(\\omega), k)$</td><td>$z' - \\omega = k(z - \\omega)$ ($k\\in\\mathbb{R}^*$)</td></tr>` +
            `<tr><td>Rotation $r(\\Omega(\\omega), \\theta)$</td><td>$z' - \\omega = e^{i\\theta}(z - \\omega)$</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Écrire $z = \\frac{1 + i\\sqrt{3}}{1 - i}$ sous forme exponentielle puis calculer $z^{12}$.`,
          `${blue("Exercice 2 (National PC/SVT) :")} Soient $A(1+i)$, $B(3+5i)$ et $C$ l'image de $B$ par la rotation de centre $A$ et d'angle $\\frac{\\pi}{2}$. Déterminer $z_C$ et la nature de $ABC$.`,
          `${blue("Exercice 3 :")} Montrer que les points $A(1)$, $B(i)$, $C(-1)$ et $D(-i)$ sont cocycliques en calculant $\\frac{z_D - z_A}{z_B - z_A} \\div \\frac{z_D - z_C}{z_B - z_C}$.`,
          `${red("Points de vigilance :")} Rappel strict : en 2BAC PC-SVT, les racines $n$-ièmes et les similitudes directes sont hors programme.`,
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
          warmup: "- Quelle est l'aire d'un rectangle ou d'un trapèze sous une fonction affine positive ?",
          tissageEnseignant:
            "- Définir l'intégrale $\\int_a^b f(x)dx = [F(x)]_a^b$ et ses propriétés (linéarité, Chasles, positivité, comparaison, valeur moyenne)\n- Calculer des intégrales directes par reconnaissance de primitives",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Intégrale d'une fonction continue et propriétés :")}`,
          evalEnseignant: "- Faire calculer des intégrales et justifier une inégalité d'encadrement par positivité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) $I = \\int_1^e \\frac{\\ln x}{x}dx$ ; $\\qquad$ 2) $J = \\int_0^{\\ln 2} \\frac{e^x}{e^x + 1}dx$ ; $\\qquad$ 3) $K = \\int_0^2 |x - 1|dx$ (par Chasles).\n" +
            "4) Calculer la valeur moyenne de $f(x) = x^2$ sur $[0; 3]$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Intégrale d'une fonction continue :")}`,
          `${green("1) Définition :")} Si $F$ est une primitive de $f$ continue sur $[a; b]$, alors **$\\int_a^b f(x)dx = [F(x)]_a^b = F(b) - F(a)$**.\n` +
            `${green("2) Propriétés :")}\n` +
            "• Linéarité et relation de Chasles : $\\int_a^c f + \\int_c^b f = \\int_a^b f$ ($\\int_a^a f = 0$, $\\int_b^a f = -\\int_a^b f$).\n" +
            "• Positivité/Ordre ($a\\le b$) : $f \\le g$ sur $[a;b] \\implies \\int_a^b f(x)dx \\le \\int_a^b g(x)dx$.\n" +
            "• Valeur moyenne sur $[a;b]$ : $\\mu = \\frac{1}{b-a}\\int_a^b f(x)dx$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment exprimer $\\int_a^b u'(x)v(x)dx$ à partir de $(uv)' = u'v + uv'$ ?",
          tissageEnseignant:
            "- Établir la formule d'**intégration par parties** (IPP) et donner la règle de choix de $u$ et $v'$ (ALPES : $\\ln$, Polynôme, $\\exp$/Trig)\n- Calculer l'aire entre $\\mathcal{C}_f$ et une droite $y=ax+b$ (sans oublier $|f(x)-(ax+b)|$ et les unités d'aire) et le volume de révolution",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Intégration par parties, calcul d'aires et volumes :")}`,
          evalEnseignant: "- Faire résoudre un exercice type Examen National : IPP suivie d'un calcul d'aire en $\\text{cm}^2$",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} 1) Par intégration par parties, montrer que $\\int_0^1 (x + 1)e^{-x}dx = 2 - \\frac{3}{e}$ et calculer $\\int_1^e \\ln x\\,dx$.\n` +
            "2) Dans un repère d'unité $2\\text{ cm}$, calculer en $\\text{cm}^2$ l'aire comprise entre $\\mathcal{C}_f$ ($f(x) = x + (x+1)e^{-x}$), la droite $(D): y = x$ et les droites $x = 0, x = 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Intégration par parties, aires et volumes :")}`,
          `${green("1) Intégration par parties :")} Pour $u, v$ dérivables à dérivées continues sur $[a; b]$ :\n` +
            "$$\\int_a^b u'(x)v(x)\\,dx = \\big[u(x)v(x)\\big]_a^b - \\int_a^b u(x)v'(x)\\,dx$$\n" +
            `${green("2) Aires et volumes :")}\n` +
            "• Aire entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ sur $[a;b]$ : **$\\mathcal{A} = \\left(\\int_a^b |f(x) - g(x)|\\,dx\\right) \\times \\|\\vec{i}\\|\\|\\vec{j}\\|$**.\n" +
            "• Volume engendré par rotation de $y=f(x)$ ($a\\le x\\le b$) autour de $(Ox)$ : **$V = \\pi \\left(\\int_a^b [f(x)]^2\\,dx\\right) \\times u.v.$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer par IPP : $\\int_0^{\\pi/2} x\\sin x\\,dx$ et $\\int_1^e x\\ln x\\,dx$.`,
          `${blue("Exercice 2 :")} Calculer l'aire délimitée par $\\mathcal{C}_f$ ($f(x) = \\frac{\\ln x}{x}$), l'axe $(Ox)$, $x = 1$ et $x = e$ (unité : $2\\text{ cm}$).`,
          `${blue("Exercice 3 :")} Calculer le volume du solide obtenu par rotation de $f(x) = \\sqrt{x}e^x$ sur $[0; 1]$ autour de $(Ox)$.`,
          `${red("Points de vigilance :")} Toujours vérifier le signe de $f(x) - g(x)$ sur $[a; b]$ pour ôter la valeur absolue dans le calcul d'aire ; ne pas faire de changement de variable ni de sommes de Riemann.`,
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $y(x) = C e^{ax} - \\frac{b}{a}$ ?",
          tissageEnseignant:
            "- Donner la solution générale de $y' = ay$ puis $y' = ay + b$\n- Déterminer la constante $C$ à l'aide d'une condition initiale $y(x_0) = y_0$ (exemple physique : circuit RC)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équation différentielle du 1er ordre $y' = ay + b$ :")}`,
          evalEnseignant: "- Faire résoudre $2y' + y = 4$ avec $y(0) = 1$ et un modèle radioactif",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre $(E) : y' - 3y = 6$ et trouver la solution telle que $y(0) = 0$.\n` +
            "2) Un condensateur vérifie $RC\\frac{du_C}{dt} + u_C = E$ avec $u_C(0) = 0$. Exprimer $u_C(t)$ en fonction de $E, R, C, t$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équations différentielles du 1er ordre :")}`,
          `${green("Théorème :")} Pour $a \\in \\mathbb{R}^*$ et $b \\in \\mathbb{R}$, les solutions de **$y' = ay + b$** sur $\\mathbb{R}$ sont :\n` +
            "$$y(x) = C\\, e^{ax} - \\frac{b}{a} \\qquad (C \\in \\mathbb{R})$$\n" +
            "Il existe une unique solution vérifiant $y(x_0) = y_0$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelles sont les racines dans $\\mathbb{C}$ de $r^2 + 4r + 13 = 0$ ?",
          tissageEnseignant:
            "- Résoudre $y'' + ay' + by = 0$ via l'équation caractéristique $r^2 + ar + b = 0$ (les 3 cas $\\Delta>0, =0, <0$)\n- Déterminer les deux constantes avec $y(x_0)$ et $y'(x_0)$ (application : oscillateur)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Équation différentielle du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          evalEnseignant: "- Faire résoudre les 3 cas types (dont $y'' + \\omega^2 y = 0$)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre sur $\\mathbb{R}$ :\n` +
            "1) $y'' - 4y' + 3y = 0$ ; $\\qquad$ 2) $y'' - 6y' + 9y = 0$ ;\n" +
            "3) $y'' + 4y = 0$ avec $y(0) = 3$ et $y'(0) = 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équations différentielles du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          `On résout l'équation caractéristique **$r^2 + ar + b = 0$** ($\\Delta = a^2 - 4b$) :\n` +
            "• Si **$\\Delta > 0$** (deux racines réelles $r_1, r_2$) : **$y(x) = \\alpha e^{r_1 x} + \\beta e^{r_2 x}$**.\n" +
            "• Si **$\\Delta = 0$** (racine double $r_0$) : **$y(x) = (\\alpha x + \\beta)e^{r_0 x}$**.\n" +
            "• Si **$\\Delta < 0$** (racines $p \\pm iq$, $q>0$) : **$y(x) = e^{px}(\\alpha\\cos(qx) + \\beta\\sin(qx))$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $3y' + 6y = 12$ avec $y(0) = 5$.`,
          `${blue("Exercice 2 :")} Résoudre $y'' + 2y' + 5y = 0$ vérifiant $y(0) = 1$ et $y'(0) = 1$.`,
          `${blue("Exercice 3 :")} Montrer que $y_p(x) = 2x - 1$ est solution de $y'' - y' - 2y = -4x$ puis résoudre l'équation.`,
          `${red("Points de vigilance :")} Ne pas confondre $y' = ay + b$ et $y' + ay = b$ lors de l'application du signe devant $a$ et $\\frac{b}{a}$.`,
        ].join("<br><br>")
      ),
    ],
  },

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
      "- Calculer le produit scalaire analytique dans l'espace et caractériser un plan par un point et un vecteur normal.\n- Calculer la distance d'un point à un plan.\n- Déterminer l'équation d'une sphère et étudier l'intersection sphère-plan (cercle de section) et sphère-droite.",
    programContents:
      "- Produit scalaire analytique dans un repère orthonormé $(O;\\vec{i};\\vec{j};\\vec{k})$, norme et orthogonalité.\n- Vecteur normal $\\vec{n}(a;b;c)$ à un plan $ax+by+cz+d=0$ et distance d'un point à un plan.\n- Équation cartésienne d'une sphère ($\\|\\overrightarrow{\\Omega M}\\| = R$ et diamètre $[AB]$) ; intersection sphère-plan et sphère-droite.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre et le suivant préparent directement l'exercice de géométrie dans l'espace de l'Examen National PC/SVT (3 points). Insister sur le projeté orthogonal du centre $\\Omega$ sur le plan/la droite et sur $r = \\sqrt{R^2 - d^2}$.",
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
          warmup: "- Comment écrit-on le produit scalaire de deux vecteurs dans le plan ?",
          tissageEnseignant:
            "- Étendre $\\vec{u}\\cdot\\vec{v} = xx'+yy'+zz'$ dans un RON de l'espace\n- Caractériser un plan par un point $A$ et un vecteur normal $\\vec{n}(a;b;c)$ et établir la distance d'un point à un plan",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit scalaire, vecteur normal et distance point-plan :")}`,
          evalEnseignant: "- Faire trouver l'équation d'un plan orthogonal à une droite et $d(\\Omega, P)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un RON $(O;\\vec{i};\\vec{j};\\vec{k})$, on donne $A(1; 2; -1)$, $\\vec{n}(2; -1; 2)$ et $\\Omega(3; 1; 2)$.\n` +
            "1) Déterminer l'équation cartésienne du plan $(P)$ passant par $A$ et de vecteur normal $\\vec{n}$.\n" +
            "2) Calculer la distance $d(\\Omega, (P))$ et les coordonnées du projeté orthogonal $H$ de $\\Omega$ sur $(P)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit scalaire dans l'espace et plans :")}`,
          `${green("1) Expression analytique :")} $\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$ ; $\\|\\vec{u}\\| = \\sqrt{x^2+y^2+z^2}$ ; $\\vec{u} \\perp \\vec{v} \\iff xx'+yy'+zz' = 0$.\n` +
            `${green("2) Vecteur normal et distance :")} Un plan $(P): ax + by + cz + d = 0$ admet $\\vec{n}(a; b; c)$ pour vecteur normal ($M \\in P \\iff \\overrightarrow{AM}\\cdot\\vec{n} = 0$).\n` +
            "$$d(\\Omega, P) = \\frac{|ax_\\Omega + by_\\Omega + cz_\\Omega + d|}{\\sqrt{a^2 + b^2 + c^2}}$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment caractériser l'appartenance d'un point $M$ à la sphère de diamètre $[AB]$ ?",
          tissageEnseignant:
            "- Établir les équations d'une sphère (centre/rayon et diamètre) et la forme canonique\n- Étudier l'intersection sphère-plan (cercle de centre $H$ projeté de $\\Omega$ et rayon $r = \\sqrt{R^2 - d^2}$) et sphère-droite (paramétrique)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Sphère et positions relatives avec un plan et une droite :")}`,
          evalEnseignant: "- Faire étudier l'intersection d'une sphère avec un plan (plan tangent / cercle)",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Soit $(S) : x^2 + y^2 + z^2 - 2x + 4y - 4z - 16 = 0$ et $(P) : x + 2y + 2z + 5 = 0$.\n` +
            "1) Déterminer le centre $\\Omega$ et le rayon $R$ de $(S)$.\n" +
            "2) Calculer $d(\\Omega, P)$ et montrer que $(P)$ coupe $(S)$ suivant un cercle $(\\mathcal{C})$ dont on précisera le rayon $r$ et le centre $H$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Sphère et intersections :")}`,
          `${green("1) Équations d'une sphère :")}\n` +
            "• Sphère $\\mathcal{S}(\\Omega(a;b;c); R)$ : **$(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$**.\n" +
            "• Sphère de diamètre $[AB]$ : **$\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$**.\n" +
            `${green("2) Position relative sphère-plan :")} Soit $d = d(\\Omega, P)$ :\n` +
            "• $d > R \\implies P \\cap S = \\emptyset$ ; $d = R \\implies$ **$P$ est tangent à $S$** en $H$ ;\n" +
            "• **$d < R \\implies P \\cap S$ est un cercle** de centre $H$ (projeté orthogonal de $\\Omega$ sur $P$) et de rayon **$r = \\sqrt{R^2 - d^2}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Déterminer le centre et le rayon de la sphère $(S) : x^2+y^2+z^2 - 4x + 2z - 4 = 0$.`,
          `${blue("Exercice 2 :")} Trouver l'équation du plan tangent en $A(2; 1; 2)$ à la sphère de centre $\\Omega(0; 0; 1)$ passant par $A$.`,
          `${blue("Exercice 3 :")} Étudier l'intersection de $(S) : (x-1)^2 + y^2 + (z+2)^2 = 9$ avec la droite $x=1+t, y=2t, z=-2+2t$.`,
          `${red("Points de vigilance :")} Pour trouver le centre $H$ du cercle d'intersection, résoudre l'intersection de $(P)$ avec la droite passant par $\\Omega$ dirigée par $\\vec{n}$.`,
        ].join("<br><br>")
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
      "- Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ analytiquement.\n- Calculer l'aire d'un triangle ($\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$) et la distance d'un point à une droite.\n- Déterminer un vecteur normal à un plan $(ABC)$.",
    programContents:
      "- Définition géométrique du produit vectoriel $\\vec{u} \\wedge \\vec{v}$ (direction, sens direct, norme $\\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$) et antisymétrie.\n- Expression analytique dans un repère orthonormé direct (RONDi).\n- Applications : colinéarité ($\\vec{u}\\wedge\\vec{v}=\\vec{0}$), vecteur normal à un plan $(ABC)$, aire d'un triangle et distance d'un point à une droite $D(A;\\vec{u})$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, les deux formules incontournables pour l'Examen National sont le calcul de l'équation d'un plan $(ABC)$ via $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ et le calcul de la distance point-droite $\\frac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$. Pas de produit mixte théorique.",
    prerequisites: "- Produit scalaire dans l'espace (2BAC PC/SVT S2).",
    extensions: "- Mécanique en Physique (moment d'une force, force de Lorentz).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment trouver un vecteur orthogonal simultanément à $\\vec{u}$ et à $\\vec{v}$ dans l'espace ?",
          tissageEnseignant:
            "- Définir le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ et son expression analytique en RONDi\n- Établir la caractérisation de la colinéarité et le calcul d'un vecteur normal à un plan $(ABC)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Produit vectoriel : expression analytique et colinéarité :")}`,
          evalEnseignant: "- Faire calculer $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ et en déduire l'équation du plan $(ABC)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans un RONDi, soient $A(1; 0; 2)$, $B(2; 1; 0)$ et $C(0; 3; 1)$.\n` +
            "1) Calculer $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ ; vérifier que $A, B, C$ ne sont pas alignés.\n" +
            "2) En déduire une équation cartésienne du plan $(ABC)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Produit vectoriel $\\vec{u} \\wedge \\vec{v}$ :")}`,
          `${green("1) Expression analytique :")} Pour $\\vec{u}(x;y;z)$ et $\\vec{v}(x';y';z')$ dans un RONDi :\n` +
            "$$\\vec{u} \\wedge \\vec{v} = \\begin{pmatrix} yz' - y'z \\\\ -(xz' - x'z) \\\\ xy' - x'y \\end{pmatrix}$$\n" +
            "• Antisymétrie : $\\vec{v} \\wedge \\vec{u} = -(\\vec{u} \\wedge \\vec{v})$ ; $\\vec{u} \\wedge \\vec{v}$ est orthogonal à $\\vec{u}$ et à $\\vec{v}$.\n" +
            "• $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** ssi **$\\vec{u} \\wedge \\vec{v} = \\vec{0}$**. Si $A, B, C$ ne sont pas alignés, **$\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$** est un **vecteur normal** au plan $(ABC)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment calculer l'aire d'un triangle à partir de deux côtés et de leur sinus ?",
          tissageEnseignant:
            "- Établir l'aire d'un triangle $ABC$ ($\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$) et d'un parallélogramme\n- Démontrer la formule de distance d'un point $M$ à une droite $D(A;\\vec{u})$ : $\\frac{\\|\\overrightarrow{AM}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Calcul d'aire et distance d'un point à une droite :")}`,
          evalEnseignant: "- Faire calculer l'aire d'un triangle et la distance du centre d'une sphère à une droite",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Soient $A(1; -1; 1)$, $B(2; 1; 2)$, $C(0; 1; -1)$ et $\\Omega(3; 2; 0)$.\n` +
            "1) Calculer l'aire du triangle $ABC$.\n" +
            "2) Calculer la distance de $\\Omega$ à la droite $(AB)$, puis étudier l'intersection de $(AB)$ avec la sphère $\\mathcal{S}(\\Omega; 3)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Applications métriques du produit vectoriel :")}`,
          `${green("1) Norme et aire :")} $\\|\\vec{u} \\wedge \\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\| |\\sin(\\vec{u},\\vec{v})|$.\n` +
            "• **Aire du triangle $ABC$ :** $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n" +
            `${green("2) Distance d'un point $M$ à une droite $D(A;\\vec{u})$ :")}\n` +
            "$$d(M, D) = \\frac{\\|\\overrightarrow{AM} \\wedge \\vec{u}\\|}{\\|\\vec{u}\\|}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\vec{u}\\wedge\\vec{v}$ pour $\\vec{u}(2; -1; 3)$ et $\\vec{v}(1; 2; -1)$ et vérifier son orthogonalité à $\\vec{u}$ et $\\vec{v}$.`,
          `${blue("Exercice 2 (National) :")} Soient $A(1;1;1)$, $B(2;3;0)$ et $C(0;2;3)$. Trouver $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$, l'équation du plan $(ABC)$ et l'aire de $ABC$.`,
          `${blue("Exercice 3 :")} Calculer la distance du point $O(0;0;0)$ à la droite $(D)$ passant par $E(1;2;0)$ de vecteur directeur $\\vec{u}(1;-1;2)$.`,
          `${red("Points de vigilance :")} Attention au signe MINUS sur la 2e coordonnée du produit vectoriel : $-(xz' - x'z) = x'z - xz'$.`,
        ].join("<br><br>")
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
      "- Dénombrer à l'aide des arrangements $A_n^p$, permutations $n!$ et combinaisons $C_n^p$ selon le type de tirage.",
    programContents:
      "- Principe fondamental du dénombrement (arbre de choix).\n- Arrangements avec répétition ($n^p$ : successif avec remise), arrangements sans répétition ($A_n^p$ : successif sans remise) et permutations ($n!$). \n- Combinaisons ($C_n^p$ : tirage simultané).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, le dénombrement n'étant pas au programme de 1BAC Sc. Exp, il est introduit brièvement (4h) en 2BAC juste avant les probabilités afin de modéliser sans erreur les univers d'urnes (tirages simultanés et successifs).",
    prerequisites: "- Calcul numérique et ensembles.",
    extensions: "- Calcul des probabilités en situation d'équiprobabilité (chapitre suivant).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment distinguer un tirage simultané d'un tirage successif avec ou sans remise ?",
          tissageEnseignant:
            "- Rappeler le principe multiplicatif et définir $n^p$, $A_n^p$, $n!$ et $C_n^p$\n- Entraîner sur la traduction d'événements (« exactement $k$ », « au moins un », « au plus deux », « de même couleur »)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Modèles fondamentaux de dénombrement :")}`,
          evalEnseignant: "- Faire dénombrer des tirages dans les 3 modèles sur une même urne",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules blanches, $3$ rouges et $2$ vertes ($9$ au total). On tire $3$ boules.\n` +
            "Dénombrer le total de tirages et le nombre de tirages contenant :\n" +
            "• exactement $2$ blanches ;\n" +
            "• au moins une boule verte ;\n" +
            "• $3$ boules de la même couleur,\n" +
            "dans le cas d'un **tirage simultané**, puis d'un **tirage successif sans remise**, puis **avec remise**.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Tableau de choix des outils de dénombrement :")}`,
          `<table class="fiche-table"><thead><tr><th>Mode de tirage de $p$ boules parmi $n$</th><th>Ordre ?</th><th>Remise ?</th><th>Nombre de cas</th></tr></thead><tbody>` +
            `<tr><td>Successif avec remise ($p$-uplet)</td><td>Oui</td><td>Oui</td><td>$n^p$</td></tr>` +
            `<tr><td>Successif sans remise ($p$-arrangement)</td><td>Oui</td><td>Non</td><td>$A_n^p = \\frac{n!}{(n-p)!}$ (et $A_n^n = n!$)</td></tr>` +
            `<tr><td>Simultané ($p$-combinaison)</td><td>Non</td><td>Non</td><td>$C_n^p = \\frac{n!}{p!(n-p)!}$</td></tr></tbody></table>` +
            `${green("Coefficient d'ordre :")} Lors d'un tirage successif de compositions variées (ex. $2$ R et $1$ B), multiplier par le nombre d'ordres possibles ($\\frac{3!}{2!1!} = 3$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $A_8^3$, $C_8^3$ et $5!$.`,
          `${blue("Exercice 2 :")} Une urne contient $5$ jetons numérotés $(1,1,2,2,2)$. On tire simultanément $3$ jetons. Combien de tirages donnent une somme égale à $5$ ?`,
          `${blue("Exercice 3 :")} Combien de codes à $4$ chiffres pairs distincts peut-on former ?`,
          `${red("Points de vigilance :")} Toujours bien distinguer tirage simultané ($C_n^p$, ordre non compté) et successif sans remise ($A_n^p$, ordre compté).`,
        ].join("<br><br>")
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
      "- Calculer la probabilité d'événements en situation d'équiprobabilité.\n- Calculer une probabilité conditionnelle $P_A(B)$ et utiliser l'indépendance de deux événements.\n- Déterminer la loi d'une variable aléatoire ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale.",
    programContents:
      "- Équiprobabilité, calcul des probabilités d'événements ($P(\\bar{A})$, $P(A\\cup B)$).\n- Probabilité conditionnelle $P_A(B)$, formule des probabilités composées et totales, indépendance ($P(A\\cap B) = P(A)P(B)$).\n- Variables aléatoires discrètes : loi de probabilité, $E(X)$, $V(X)$, $\\sigma(X)$.\n- Répétition d'épreuves indépendantes et **loi binomiale** $\\mathcal{B}(n; p)$.",
    pedagogicalGuidelines:
      "Conformément au Cadre de Référence de l'Examen National 2BAC PC-SVT (3 points), entraîner sur les problèmes combinant urne + conditionnement/indépendance + variable aléatoire + épreuve répétée (loi binomiale). Les lois continues sont hors programme.",
    prerequisites: "- Dénombrement (2BAC PC/SVT S2).",
    extensions: "- Statistiques inférentielles et biostatistiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle formule relie $\\text{card}(A)$ et $P(A)$ lorsque tous les résultats ont la même chance de se réaliser ?",
          tissageEnseignant:
            "- Appliquer $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ aux urnes de l'Examen National\n- Définir $P_A(B) = \\frac{P(A\\cap B)}{P(A)}$, la formule des probabilités totales et tester l'indépendance",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équiprobabilité, conditionnement et indépendance :")}`,
          evalEnseignant: "- Faire tester l'indépendance de deux événements d'une urne",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Une urne contient $5$ boules blanches (numérotées $1,1,1,2,2$) et $3$ noires (numérotées $1,2,2$). On tire simultanément $3$ boules.\n` +
            "Soit $A$ : « obtenir $3$ boules de même couleur » et $B$ : « obtenir $3$ boules portant le même numéro ».\n" +
            "1) Calculer $P(A)$, $P(B)$ et $P(A \\cap B)$.\n" +
            "2) Calculer $P_A(B)$ ; les événements $A$ et $B$ sont-ils indépendants ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Probabilités sur un univers fini :")}`,
          `${green("1) Équiprobabilité et propriétés :")} $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ ; $P(\\bar{A}) = 1 - P(A)$ ; $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$.\n` +
            `${green("2) Probabilité conditionnelle et indépendance :")}\n` +
            "• $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ ($P(A)>0$) $\\iff P(A\\cap B) = P(A)\\cdot P_A(B)$.\n" +
            "• **Formule des probabilités totales :** $P(B) = P(A)\\, P_A(B) + P(\\bar{A})\\, P_{\\bar{A}}(B)$.\n" +
            "• $A$ et $B$ sont **indépendants** ssi **$P(A \\cap B) = P(A)\\cdot P(B)$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment vérifier qu'un tableau de loi de probabilité d'une variable aléatoire $X$ est correct ?",
          tissageEnseignant:
            "- Calculer loi de $X$, espérance $E(X)$, variance $V(X)$ et écart-type $\\sigma(X)$\n- Modéliser $n$ épreuves indépendantes par la loi binomiale $\\mathcal{B}(n; p)$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Variables aléatoires et loi binomiale :")}`,
          evalEnseignant: "- Faire établir la loi d'une variable aléatoire d'urne et calculer une probabilité binomiale",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On reprend l'urne précédente ($5$ boules portant $1$ ou $2$...). On tire $3$ boules simultanément et $X$ désigne le nombre de boules blanches tirées.\n` +
            "1) Déterminer la loi de probabilité de $X$, calculer $E(X)$ et $V(X)$.\n" +
            "2) On répète $4$ fois cette épreuve avec remise de toutes les boules. Quelle est la probabilité d'obtenir exactement $2$ fois l'événement $A$ ($P(A) = \\frac{11}{56}$) ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variables aléatoires et loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          `${green("1) Paramètres d'une VA discrète $X$ :")} $\\sum_i P(X=x_i) = 1$ ; **$E(X) = \\sum_i x_i\\, P(X=x_i)$** ; **$V(X) = \\sum_i x_i^2 P(X=x_i) - (E(X))^2$** ; $\\sigma(X) = \\sqrt{V(X)}$.\n` +
            `${green("2) Loi binomiale :")} Si $Y$ compte le nombre de succès en $n$ épreuves indépendantes de probabilité $p$, alors :\n` +
            "$$P(Y = k) = C_n^k\\, p^k (1-p)^{n-k} \\quad (0\\le k\\le n) \\quad ; \\quad E(Y) = np \\quad ; \\quad V(Y) = np(1-p)$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 (National PC/SVT) :")} Une urne contient $4$ rouges et $6$ vertes. On tire $2$ boules successivement sans remise. Calculer $P(\\text{« même couleur »})$ et $P(\\text{« au moins une rouge »})$.`,
          `${blue("Exercice 2 :")} Un sac contient $3$ jetons gagnants sur $10$. On joue $5$ parties indépendantes. Calculer $P(X \\ge 1)$ où $X$ est le nombre de gains, et $E(X)$.`,
          `${blue("Exercice 3 :")} Dans une usine, deux machines $M_1$ ($60\\%$) et $M_2$ ($40\\%$) produisent des pièces avec $2\\%$ et $5\\%$ de défauts. Calculer $P(D)$ et $P_D(M_1)$.`,
          `${red("Points de vigilance :")} En 2BAC PC-SVT, les lois continues (normale, exponentielle) ne sont pas au programme.`,
        ].join("<br><br>")
      ),
    ],
  },
];
