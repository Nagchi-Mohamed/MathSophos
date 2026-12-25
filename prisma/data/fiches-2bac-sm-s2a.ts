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
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S2A: FicheSeedRecord[] = [
  // =========================================================================
  // 2SM-S2-07 : Nombres complexes (Partie 2) (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Nombres complexes (Partie 2)",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre dans $\\mathbb{C}$ les équations du second degré à coefficients complexes (racines carrées d'un complexe).\n- Déterminer les racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un nombre complexe non nul.\n- Caractériser par les complexes : translation, homothétie, rotation et similitude directe.",
    programContents:
      "- Racines carrées d'un nombre complexe (système $x^2-y^2=a, x^2+y^2=\\sqrt{a^2+b^2}, 2xy=b$) ; équations du 2nd degré $az^2+bz+c=0$ ($a,b,c\\in\\mathbb{C}$).\n- Racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un complexe non nul $Z = Re^{i\\alpha}$ (polygone régulier).\n- Écritures complexes des transformations : translation ($z'=z+b$), homothétie ($z'-\\omega=k(z-\\omega)$), rotation ($z'-\\omega=e^{i\\theta}(z-\\omega)$) et similitude directe ($z'=az+b$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, les équations du second degré à coefficients complexes, les racines $n$-ièmes et les similitudes directes sont spécifiques à la filière SM (strictement absents en PC/SVT).",
    prerequisites: "- Nombres complexes (Partie 1) et rotation (1BAC SM).",
    extensions: "- Équations différentielles du 2nd ordre et géométrie plane.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Résoudre dans $\\mathbb{C}$ : $z^2 - 4z + 13 = 0$",
          tissageEnseignant:
            "- Déterminer algébriquement les 2 racines carrées de $a + ib \\in \\mathbb{C}$ et résoudre $az^2+bz+c=0$ à coefficients dans $\\mathbb{C}$\n- Définir les racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un complexe $Z = re^{i\\alpha}$ et interpréter sur le cercle (polygone régulier à $n$ côtés)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Racines carrées et équations du 2nd degré dans $\\mathbb{C}$ :")}\n${red("II. Racines $n$-ièmes de l'unité ($\\mathbb{U}_n$) et d'un complexe :")}`,
          evalEnseignant:
            "- Faire résoudre des équations $z^2 - (3+2i)z + (1+5i) = 0$ et déterminer les racines 3es/4es d'un complexe",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Chercher $z = x + iy$ ($x, y \\in \\mathbb{R}$) tel que $z^2 = 3 + 4i$ en égalisant partie réelle, partie imaginaire et module ($x^2 + y^2 = 5$).` +
            ggbBlock({
              type: "geometry",
              title: "Racines 4es de l'unité U_4 sur le cercle trigonométrique",
              caption: "Les images de $1, i, -1, -i$ forment un carré inscrit dans le cercle unité ; leur somme est nulle",
              xRange: [-1.6, 1.6],
              yRange: [-1.5, 1.5],
              showAxes: true,
              showGrid: true,
              circles: [{ center: [0, 0], radius: 1, stroke: "#2563eb", dashed: true }],
              points: {
                U0: { x: 1, y: 0, label: "1", color: "#dc2626" },
                U1: { x: 0, y: 1, label: "i", color: "#dc2626" },
                U2: { x: -1, y: 0, label: "-1", color: "#dc2626" },
                U3: { x: 0, y: -1, label: "-i", color: "#dc2626" },
              },
              polygons: [{ points: ["U0", "U1", "U2", "U3"], fill: "#dbeafe", fillOpacity: 0.35, stroke: "#2563eb" }],
            }) +
            "2) Résoudre $z^n = 1$ en posant $z = r e^{i\\theta}$ ($r > 0$), et placer les solutions sur le cercle unité pour $n = 3$ et $n = 4$."].join("<br><br>"),
        cours: [`${red("I. Racines carrées et équations du 2nd degré dans $\\mathbb{C}$ :")}`,
          "• **Racines carrées de $\\Delta = a + ib$ :** On pose $\\delta = x + iy$. $\\delta^2 = \\Delta \\iff \\begin{cases} x^2 - y^2 = a \\\\ x^2 + y^2 = \\sqrt{a^2+b^2} \\\\ 2xy = b \\end{cases}$ *(les deux racines sont $\\delta$ et $-\\delta$)*.\n" +
            "• **Équation $az^2 + bz + c = 0$ ($a \\neq 0$, $a,b,c \\in \\mathbb{C}$) :** $\\Delta = b^2 - 4ac$. Si $\\delta^2 = \\Delta$, les solutions sont **$z_1 = \\frac{-b-\\delta}{2a}$** et **$z_2 = \\frac{-b+\\delta}{2a}$**."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Résoudre dans $\\mathbb{C}$ : $z^2 - (5 - i)z + 8 - i = 0$ et $z^3 - (4+i)z^2 + (5+4i)z - 5i = 0$ *(racine évidente $z_0 = i$)*.\n` +
            "2) Déterminer sous forme exponentielle les racines cubiques de $Z = 4\\sqrt{2}(1 + i)$."].join("<br><br>"),
        cours: [`${red("II. Racines $n$-ièmes :")}`,
          "• **Racines $n$-ièmes de l'unité $\\mathbb{U}_n$ :** $z^n = 1 \\iff z_k = e^{i\\frac{2k\\pi}{n}}$ ($k \\in \\{0, 1, \\dots, n-1\\}$). Leur somme vaut **$0$** ($n \\ge 2$) et leurs images forment un **polygone régulier à $n$ côtés**.\n" +
            "• **Racines $n$-ièmes de $Z = r e^{i\\alpha}$ :** $z_k = \\sqrt[n]{r}\\,e^{i\\left(\\frac{\\alpha}{n} + \\frac{2k\\pi}{n}\\right)}$ pour $k \\in \\{0, \\dots, n-1\\}$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Confondre les racines de $z^2 = a + ib$ (on résout le système avec $x^2 + y^2 = \\sqrt{a^2+b^2}$) et oublier la condition de signe $2xy = b$ !\n" +
          "• Oublier que $z^n = 1$ possède exactement $n$ solutions distinctes dans $\\mathbb{C}$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Si $z' - \\omega = e^{i\\frac{\\pi}{3}}(z - \\omega)$, quelle est la distance $\\Omega M'$ et l'angle $(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M'})$ ?",
          tissageEnseignant:
            "- Établir l'écriture complexe des transformations : translation, homothétie, rotation, et la **similitude directe** $z' = az + b$ ($a \\in \\mathbb{C}^*$) avec ses éléments caractéristiques ($\\Omega, k=|a|, \\theta=\\arg a$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Écritures complexes des transformations et similitudes directes :")}\n${green("- Translation, homothétie, rotation :")}\n${green("- Similitude directe $z' = az + b$ et composition :")}`,
          evalEnseignant:
            "- Faire reconnaître $z'=az+b$, trouver ses éléments caractéristiques et déterminer la composée $r \\circ h$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f$ la transformation d'écriture $z' = (1 + i\\sqrt{3})z + 2 - i\\sqrt{3}$.\n` +
            "1) Résoudre $z = (1 + i\\sqrt{3})z + 2 - i\\sqrt{3}$ pour trouver l'affixe $\\omega$ de l'unique point invariant $\\Omega$.\n" +
            "2) Écrire $z' - \\omega$ en fonction de $z - \\omega$, puis en déduire le rapport $k = |a|$ et l'angle $\\theta = \\arg(a)$.",
          `${red("Application 2 :")} 1) Écrire la forme complexe de la rotation $r$ de centre $\\Omega(1 + i)$ et d'angle $-\\frac{\\pi}{2}$, puis de la composée $S = h(\\Omega; 3) \\circ r$.\n` +
            "2) Reconnaître la transformation $z' = (1 - i)z + 2i$ et donner l'image d'un cercle $(\\mathcal{C}(A; 2))$ par cette transformation.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Transformations et similitudes directes :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Transformation</th><th>Écriture complexe</th><th>Éléments caractéristiques</th></tr>' +
            "<tr><td><b>Translation</b> $T_{\\vec{u}}$ ($z_{\\vec{u}}=b$)</td><td>$z' = z + b$</td><td>Vecteur $\\vec{u}$ ($b \\neq 0$)</td></tr>" +
            "<tr><td><b>Homothétie</b> $h(\\Omega; k)$ ($k\\in\\mathbb{R}^*\\setminus\\{1\\}$)</td><td>$z' - \\omega = k(z - \\omega)$</td><td>Centre $\\Omega(\\omega)$, rapport $k$</td></tr>" +
            "<tr><td><b>Rotation</b> $r(\\Omega; \\theta)$</td><td>$z' - \\omega = e^{i\\theta}(z - \\omega)$</td><td>Centre $\\Omega(\\omega)$, angle $\\theta$</td></tr>" +
            "<tr><td><b>Similitude directe</b> ($a\\in\\mathbb{C}^*\\setminus\\{1\\}$)</td><td>$z' = az + b$</td><td>Centre $\\omega = \\frac{b}{1-a}$, rapport $k=|a|$, angle $\\theta=\\arg a$</td></tr>" +
            "</table>",
          `${green("Décomposition canonique :")} Toute similitude directe $S(z) = az + b$ ($a \\neq 1$) s'écrit **$S = h(\\Omega; |a|) \\circ r(\\Omega; \\arg a) = r(\\Omega; \\arg a) \\circ h(\\Omega; |a|)$**. Elle multiplie les distances par $k = |a|$, les aires par $k^2$, et conserve les angles orientés.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 7 : « Nombres complexes (Partie 2) »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Nombres complexes (Partie 2) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Nombres complexes (Partie 2) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $z^2 - (2+3i)z - 1 + 3i = 0$ et déterminer les racines 4es de $-8 - 8i\\sqrt{3}$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM) :")}\n` +
            "• **Exercice 2 :** Soient $A(1)$, $B(2i)$ et $C(-1+2i)$.\n" +
            "  1) Déterminer l'écriture complexe de la similitude directe $S$ telle que $S(A) = B$ et $S(B) = C$.\n" +
            "  2) Préciser le centre $\\Omega$, le rapport $k$ et l'angle $\\theta$ de $S$, puis déterminer $S^{2026}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-08 : Fonctions primitives et calcul intégral (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions primitives et calcul intégral",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les primitives des fonctions usuelles et composées.\n- Calculer des intégrales par lecture de primitive, intégration par parties et changement de variable.\n- Appliquer l'intégrale aux encadrements, aux sommes de Riemann ($\\frac{b-a}{n}\\sum f(a+k\\frac{b-a}{n})$), au calcul d'aires, de volumes et aux fonctions définies par une intégrale $\\int_a^{u(x)} f(t)dt$.",
    programContents:
      "- Primitives d'une fonction continue sur un intervalle (formes usuelles, $u'u^r$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{1+u^2}$).\n- Intégrale définie : linéarité, relation de Chasles, positivité, valeur moyenne et inégalité de la moyenne.\n- Techniques : intégration par parties et **changement de variable** ; **sommes de Riemann** ; aires planes, volumes de révolution et dérivation de $F(x) = \\int_{u(x)}^{v(x)} f(t)dt$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, le changement de variable, les sommes de Riemann et l'étude de $x \\mapsto \\int_{u(x)}^{v(x)} f(t)dt$ sont des chapitres phares de la filière SM. Ne pas aborder les intégrales généralisées sur $[a; +\\infty[$.",
    prerequisites: "- Dérivation, fonctions $\\ln$ et $\\exp$ (2BAC SM S1).",
    extensions: "- Équations différentielles et suites définies par des intégrales ($I_n = \\int_0^1 x^n e^{-x}dx$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Donner deux primitives différentes de $f(x) = 3x^2 + \\cos x$",
          tissageEnseignant:
            "- Donner le tableau complet des primitives usuelles et composées ($u'u^r, \\frac{u'}{u}, u'e^u, \\frac{u'}{1+u^2}, \\dots$)\n- Entraîner à la reconnaissance rapide des formes composées",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Primitives d'une fonction continue :")}\n${green("- Tableau des primitives usuelles et composées :")}`,
          evalEnseignant:
            "- Faire déterminer des primitives avec constante fixée $F(x_0)=y_0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Trouver une primitive de $\\frac{2x}{x^2+1}$, $\\frac{1}{1+4x^2}$ et $\\tan x = \\frac{\\sin x}{\\cos x}$ sur $]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Primitives d'une fonction continue :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Forme</th><th>Primitive ($+C$)</th><th>Forme</th><th>Primitive ($+C$)</th></tr>' +
            "<tr><td>$u'\\,u^r$ ($r\\neq -1$)</td><td>$\\frac{u^{r+1}}{r+1}$</td><td>$u'\\,e^u$</td><td>$e^u$</td></tr>" +
            "<tr><td>$\\frac{u'}{u}$ ($u\\neq 0$)</td><td>$\\ln|u|$</td><td>$\\frac{u'}{\\sqrt{u}}$ ($u>0$)</td><td>$2\\sqrt{u}$</td></tr>" +
            "<tr><td>$\\frac{u'}{1+u^2}$</td><td>$\\arctan(u)$</td><td>$u'\\cos u$ ; $u'\\sin u$</td><td>$\\sin u$ ; $-\\cos u$</td></tr>" +
            "</table>",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Rappeler la définition d'une primitive d'une fonction continue sur $[a; b]$",
          tissageEnseignant:
            "- Définir l'intégrale $\\int_a^b f(t)dt = F(b) - F(a)$ et ses propriétés (linéarité, Chasles, positivité, valeur moyenne et inégalité de la moyenne)",
          tracesEnseignant: `- Présenter la suite du cours :\n${green("- Propriétés de l'intégrale (Chasles, positivité, moyenne) :")}`,
          evalEnseignant:
            "- Faire calculer des intégrales par lecture directe et encadrer $\\ln 2$ par l'inégalité de la moyenne",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Vérifier sur $[0; 1]$ que $1 - x \\le \\frac{1}{1+x} \\le 1$ et en déduire un encadrement de $\\ln 2 = \\int_0^1 \\frac{dx}{1+x}$.`,
          `${red("Application 1 :")} Calculer : $I = \\int_0^1 \\frac{x}{\\sqrt{x^2+1}}\\,dx$ ; $J = \\int_0^1 \\frac{e^x}{1 + e^{2x}}\\,dx$ ; $K = \\int_e^{e^2} \\frac{dx}{x\\ln x}$.`,
        ].join("<br><br>"),
        cours: [
          `${green("Propriétés de l'intégrale ($f, g$ continues) :")} • **Chasles :** $\\int_a^b f = \\int_a^c f + \\int_c^b f$ ($\\int_b^a f = -\\int_a^b f$).\n` +
            "• **Positivité :** Si $a \\le b$ et $f \\le g$ sur $[a; b]$, alors $\\int_a^b f(t)dt \\le \\int_a^b g(t)dt$, et $|\\int_a^b f| \\le \\int_a^b |f|$.\n" +
            "• **Valeur moyenne & Inégalité de la moyenne :** $\\mu = \\frac{1}{b-a}\\int_a^b f(t)dt$. Si $m \\le f \\le M$ sur $[a; b]$, alors **$m(b-a) \\le \\int_a^b f(t)dt \\le M(b-a)$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment dériver un produit $u(x)v(x)$ puis intégrer les deux membres ?",
          tissageEnseignant:
            "- Démontrer et pratiquer l'**intégration par parties (IPP)** et le **changement de variable** ($t = \\varphi(u)$ avec changement des bornes !)\n- Enoncer les **sommes de Riemann**, les formules d'aires / volumes de révolution, et la dérivée de $F(x) = \\int_{u(x)}^{v(x)} f(t)dt$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. IPP, changement de variable et sommes de Riemann :")}\n${red("III. Aires, volumes et fonctions définies par une intégrale :")}`,
          evalEnseignant:
            "- Faire calculer des intégrales par IPP/changement de variable, une limite via Riemann et étudier $F(x) = \\int_x^{2x} \\dots$",
        }),
        tissageEvaluation: [`${red("Activité :")} Calculer l'intégrale géométrique du demi-cercle unité $\\int_0^1 \\sqrt{1 - x^2}\\,dx$ par changement de variable $x = \\sin t$.` +
            ggbBlock({
              type: "plot",
              caption: "Aire sous la courbe y = x*e^(-x) sur [0, 2] illustrant l'intégration par parties",
              xMin: -0.5,
              xMax: 3,
              yMin: -0.1,
              yMax: 0.6,
              grid: true,
              functions: [{ expr: "x * exp(-x)", label: "x*e^(-x)", color: "#2563eb", domain: [0, 3] }],
              integrals: [{ expr: "x * exp(-x)", from: 0, to: 2, color: "#93c5fd", label: "Intégrale" }],
            })].join("<br><br>"),
        cours: [`${red("II. IPP, changement de variable et sommes de Riemann :")}`,
          "• **Intégration par parties :** $\\int_a^b u'(t)v(t)\\,dt = \\big[u(t)v(t)\\big]_a^b - \\int_a^b u(t)v'(t)\\,dt$ *(choix de $v$ à dériver selon priorité **ALPES** : Arctan, Ln, Polynôme, Exp, Sin/Cos)*.\n" +
            "• **Changement de variable ($t = \\varphi(u)$ $\\mathcal{C}^1$) :** $\\int_{\\varphi(\\alpha)}^{\\varphi(\\beta)} f(t)\\,dt = \\int_\\alpha^\\beta f(\\varphi(u))\\varphi'(u)\\,du$ *(ne jamais oublier de changer les bornes !)*.\n" +
            "• **Sommes de Riemann ($f$ continue sur $[a; b]$) :** $\\lim_{n\\to +\\infty} \\frac{b - a}{n}\\sum_{k=0}^{n-1} f\\left(a + k\\frac{b-a}{n}\\right) = \\int_a^b f(t)\\,dt$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 2 :")} 1) Par IPP, calculer $\\int_1^e x^2\\ln x\\,dx$ et $\\int_0^{\\pi} e^x\\cos x\\,dx$.\n` +
            "2) Calculer $\\lim_{n\\to+\\infty} \\sum_{k=1}^n \\frac{n}{n^2 + k^2}$ *(somme de Riemann de $\\frac{1}{1+x^2}$ sur $[0; 1]$ !)*.\n" +
            "3) Dériver $G(x) = \\int_x^{x^2} \\frac{dt}{\\ln t}$ sur $]1; +\\infty[$."].join("<br><br>"),
        cours: [`${red("III. Aires, volumes et fonction intégrale :")}`,
          "• **Aire entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ ($a \\le b$) :** $\\mathcal{A} = \\left(\\int_a^b |f(t) - g(t)|\\,dt\\right)\\cdot u.a.$ *(où $u.a. = \\|\\vec{i}\\|\\|\\vec{j}\\|$)*.\n" +
            "• **Volume de révolution autour de $(Ox)$ :** $V = \\pi \\int_a^b [f(t)]^2\\,dt\\cdot u.v.$\n" +
            "• **Dérivation de $F(x) = \\int_a^x f(t)dt$ :** $F'(x) = f(x)$. Plus généralement, $\\left(\\int_{u(x)}^{v(x)} f(t)dt\\right)' = v'(x)f(v(x)) - u'(x)f(u(x))$."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 8 : « Calcul intégral »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Calcul intégral »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 8 : « Calcul intégral »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 7 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Calcul intégral »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\int_0^1 \\frac{dx}{1+\\sqrt{x}}$ (poser $t = \\sqrt{x}$) et $\\int_0^1 \\arctan x\\,dx$ (IPP).",
          `${red("2. Exercices d'entraînement & Synthèse (Suites d'intégrales — Bac SM) :")}\n` +
            "• **Exercice 2 :** Soit $I_n = \\int_0^1 x^n e^{1-x}\\,dx$ ($n \\in \\mathbb{N}$).\n" +
            "  1) Montrer par IPP que $I_{n+1} = (n+1)I_n - 1$.\n" +
            "  2) Montrer que $\\forall n \\in \\mathbb{N},\\; 0 \\le I_n \\le \\frac{e}{n+1}$ et en déduire $\\lim_{n\\to+\\infty} I_n$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-09 : Équations différentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Équations différentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre les équations différentielles linéaires du 1er ordre $y' = ay + b$ (et $y' + ay = f(x)$ par variation ou solution particulière).\n- Résoudre les équations différentielles linéaires du 2nd ordre à coefficients constants $y'' + ay' + by = 0$ (3 cas de l'équation caractéristique).",
    programContents:
      "- Équation différentielle linéaire du 1er ordre $y' = ay + b$ ($a \\neq 0$) et existence d'une unique solution vérifiant $y(x_0) = y_0$.\n- Équation avec second membre $y' + ay = f(x)$ (méthode guidée par solution particulière).\n- Équation linéaire homogène du 2nd ordre à coefficients constants $ay'' + by' + cy = 0$ : équation caractéristique $ar^2+br+c=0$ et les trois cas ($\\Delta > 0$, $\\Delta = 0$, $\\Delta < 0$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, les élèves doivent savoir démontrer les formules de résolution du 1er ordre (via la fonction auxiliaire $z(x) = y(x)e^{-ax}$) et maîtriser parfaitement les 3 cas du 2nd ordre avec conditions initiales $y(x_0)=\\alpha, y'(x_0)=\\beta$.",
    prerequisites: "- Primitives, exponentielle et nombres complexes (2BAC SM).",
    extensions: "- Physique (circuits RC/RL/RLC, oscillateur mécanique) et enseignement supérieur.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Dériver $z(x) = y(x)e^{-ax}$ en supposant $y'(x) = a\\,y(x)$",
          tissageEnseignant:
            "- Démontrer la résolution générale de $y' = ay$ puis $y' = ay + b$ (et unicité sous condition initiale $y(x_0)=y_0$)\n- Traiter le cas $y' + ay = f(x)$ via superposition $y = y_{\\text{homogène}} + y_{\\text{particulière}}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations différentielles linéaires du 1er ordre :")}\n${green("- Équation $y' = ay + b$ et démonstration :")}\n${green("- Second membre $f(x)$ et condition initiale :")}`,
          evalEnseignant:
            "- Faire résoudre des équations du 1er ordre avec condition initiale et second membre exponentiel / polynôme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(E) : y' - 2y = 6$.\n` +
            "1) Trouver une solution constante $y_p$ de $(E)$.\n" +
            "2) Poser $u = y - y_p$, vérifier que $u' = 2u$, puis dériver $u(x)e^{-2x}$ pour obtenir toutes les solutions $y(x)$.",
          `${red("Application 1 :")} 1) Résoudre $2y' + 4y = 12$ avec $y(0) = 5$.\n` +
            "2) Soit $(E') : y' - y = x e^x$. Vérifier que $g(x) = \\frac{1}{2}x^2 e^x$ est solution de $(E')$, puis résoudre $(E')$ et trouver l'unique solution telle que $y(1) = e$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équations différentielles du 1er ordre :")}`,
          "• **Formule ($a \\neq 0$) :** Les solutions de $y' = ay + b$ sur $\\mathbb{R}$ sont **$y(x) = C\\,e^{ax} - \\frac{b}{a}$** ($C \\in \\mathbb{R}$).\n" +
            "• **Avec second membre $y' + ay = f(x)$ :** $y = y_0 + y_p$, où $y_0(x) = C\\,e^{-ax}$ résout l'homogène et $y_p$ est une solution particulière de l'équation complète.\n" +
            "• **Condition de Cauchy :** Pour tout $(x_0; y_0) \\in \\mathbb{R}^2$, il existe une **unique** solution vérifiant $y(x_0) = y_0$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Se tromper de signe dans la solution particulière constante de $y' = ay + b$ : c'est **$-\\frac{b}{a}$** (et non $+\\frac{b}{a}$).\n" +
          "• Oublier la constante d'intégration $C \\in \\mathbb{R}$ avant d'imposer la condition initiale $y(x_0) = y_0$.",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Résoudre $r^2 + 2r + 5 = 0$ dans $\\mathbb{C}$",
          tissageEnseignant:
            "- Introduire l'équation caractéristique $ar^2 + br + c = 0$ de $ay'' + by' + cy = 0$\n- Traiter les 3 cas ($\\Delta > 0$, $\\Delta = 0$, $\\Delta < 0$) et les conditions initiales $(y(x_0), y'(x_0))$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Équations différentielles linéaires du 2nd ordre :")}\n${green("- Équation caractéristique et les 3 cas ($\\Delta > 0, = 0, < 0$) :")}\n${green("- Détermination des constantes avec $(y(x_0), y'(x_0))$ :")}`,
          evalEnseignant:
            "- Faire résoudre des équations des 3 cas dont $y'' + \\omega^2 y = 0$ (oscillateur harmonique) avec conditions initiales",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On cherche les solutions $y(x) = e^{rx}$ de $y'' - 5y' + 6y = 0$.` +
            ggbBlock({
              type: "plot",
              title: "Oscillateur amorti : solution pour Δ < 0",
              caption: "Courbe de $y(x) = 2e^{-x}\\cos(2x)$ (solution de $y'' + 2y' + 5y = 0$, $y(0)=2$, $y'(0)=0$)",
              xMin: 0,
              xMax: 5,
              yMin: -1.2,
              yMax: 2.2,
              grid: true,
              functions: [
                { expr: "2*exp(-x)*cos(2*x)", label: "y(x)", color: "#2563eb", domain: [0, 5] },
                { expr: "2*exp(-x)", label: "Enveloppe", color: "#dc2626", dashed: true, domain: [0, 5] },
              ],
            }) +
            "Calculer $y'$ et $y''$, factoriser $e^{rx}$ pour obtenir l'équation caractéristique $r^2 - 5r + 6 = 0$, puis en déduire les solutions réelles.",
          `${red("Application 2 :")} Résoudre sur $\\mathbb{R}$ :\n` +
            "1) $y'' - 4y' + 4y = 0$ avec $y(0) = 1, y'(0) = 3$ ;\n" +
            "2) $y'' + 2y' + 5y = 0$ avec $y(0) = 2, y'(0) = 0$ ;\n" +
            "3) $y'' + 9y = 0$ avec $y(0) = \\sqrt{3}, y'(\\frac{\\pi}{6}) = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équations du 2nd ordre $ay'' + by' + cy = 0$ ($a \\neq 0$) :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Signe de $\\Delta = b^2-4ac$</th><th>Racines de $ar^2+br+c=0$</th><th>Solution générale réelle ($\\alpha, \\beta \\in \\mathbb{R}$)</th></tr>' +
            "<tr><td>$\\Delta > 0$</td><td>$r_1 \\neq r_2 \\in \\mathbb{R}$</td><td>$y(x) = \\alpha\\,e^{r_1 x} + \\beta\\,e^{r_2 x}$</td></tr>" +
            "<tr><td>$\\Delta = 0$</td><td>$r_0 \\in \\mathbb{R}$ (double)</td><td>$y(x) = (\\alpha x + \\beta)\\,e^{r_0 x}$</td></tr>" +
            "<tr><td>$\\Delta < 0$</td><td>$r = p \\pm iq$ ($q > 0$)</td><td>$y(x) = e^{px}\\big(\\alpha\\cos(qx) + \\beta\\sin(qx)\\big)$</td></tr>" +
            "</table>",
          `${green("Cas particulier ($y'' + \\omega^2 y = 0$, $\\omega > 0$) :")} $r = \\pm i\\omega \\implies y(x) = \\alpha\\cos(\\omega x) + \\beta\\sin(\\omega x) = A\\cos(\\omega x - \\varphi)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 9 : « Équations différentielles »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 9 : « Équations différentielles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 9 : « Équations différentielles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $y'' - 3y' + 2y = 0$ puis $y'' + 4y' + 4y = 0$ (trouver la solution telle que $\\mathcal{C}_y$ passe par $(0; 1)$ avec tangente horizontale).",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $(E) : y'' - 2y' + 5y = 5x + 3$. Déterminer une solution affine $y_p(x) = ax + b$, en déduire toutes les solutions de $(E)$, et tracer $y$ vérifiant $y(0) = 1$ et $y'(0) = 2$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-10 : Arithmétique (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Arithmétique",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Appliquer l'identité de Bézout, le théorème de Bézout et le théorème de Gauss.\n- Résoudre les équations diophantiennes $ax + by = c$.\n- Appliquer le théorème fondamental de l'arithmétique et le petit théorème de Fermat ($a^{p-1} \\equiv 1 [p]$).",
    programContents:
      "- Identité et théorème de Bézout ($a\\wedge b = 1 \\iff \\exists u, v \\in \\mathbb{Z},\\; au+bv = 1$) ; théorème de Gauss ; équations diophantiennes $ax+by=c$.\n- Nombres premiers, décomposition en facteurs premiers, infinité des nombres premiers ; PGCD/PPCM.\n- Petit théorème de Fermat, inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$ ($\\bar{a}$ inversible $\\iff a\\wedge n=1$) et numération en base $b$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, ce chapitre (30% de l'épreuve de Mathématiques au Bac SM avec les structures!) exige la maîtrise parfaite d'Euclide étendu, des équations diophantiennes, des systèmes de congruences (Théorème Chinois via Bézout) et du petit théorème de Fermat (utilisé en cryptographie RSA).",
    prerequisites: "- Arithmétique dans $\\mathbb{Z}$ (1BAC SM S2).",
    extensions: "- Structures algébriques ($\\mathbb{Z}/n\\mathbb{Z}$) et cryptographie.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment trouver $(u, v) \\in \\mathbb{Z}^2$ tel que $17u + 11v = 1$ ?",
          tissageEnseignant:
            "- Énoncer et démontrer l'**identité** et le **théorème de Bézout**, puis le **théorème de Gauss** et ses corollaires\n- Systématiser la résolution complète des **équations diophantiennes** $ax + by = c$ (Euclide étendu $\\to$ solution particulière $\\to$ Gauss)\n- Traiter l'inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Théorèmes de Bézout et de Gauss :")}\n${red("II. Équations diophantiennes $ax + by = c$ et $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          evalEnseignant:
            "- Faire résoudre des équations diophantiennes $ax+by=c$ et des systèmes de congruences (Chinois)",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Appliquer l'algorithme d'Euclide à $23$ et $13$ puis remonter les restes pour obtenir $u, v \\in \\mathbb{Z}$ tels que $23u + 13v = 1$.` +
            ggbBlock({
              type: "numberline",
              title: "Classes de congruence modulo 5",
              caption: "Les solutions de $x \\equiv 2\\;[5]$ forment une progression arithmétique de pas $5$ dans $\\mathbb{Z}$",
              min: -8,
              max: 12,
              step: 1,
              points: [
                { value: -8, label: "-8", filled: true, color: "#2563eb" },
                { value: -3, label: "-3", filled: true, color: "#2563eb" },
                { value: 2, label: "2", filled: true, color: "#dc2626" },
                { value: 7, label: "7", filled: true, color: "#2563eb" },
                { value: 12, label: "12", filled: true, color: "#2563eb" },
              ],
            }) +
            "2) En déduire tous les couples $(x; y) \\in \\mathbb{Z}^2$ solutions de $23x + 13y = 5$."].join("<br><br>"),
        cours: [`${red("I. Bézout et Gauss :")}`,
          "• **Identité de Bézout :** Si $d = a \\wedge b$, alors $\\exists (u;v) \\in \\mathbb{Z}^2,\\; au + bv = d$.\n" +
            "• **Théorème de Bézout :** $a \\wedge b = 1 \\iff \\exists (u; v) \\in \\mathbb{Z}^2,\\; au + bv = 1$ *(d'où $\\bar{a}$ est inversible dans $\\mathbb{Z}/n\\mathbb{Z} \\iff a \\wedge n = 1$)*.\n" +
            "• **Théorème de Gauss :** Si $a \\mid bc$ et $a \\wedge b = 1$, alors **$a \\mid c$**. *(Preuve : $au+bv=1 \\implies acu+bcv=c$, or $a\\mid bc \\implies a \\mid c$.)*\n" +
            "• **Corollaires :** Si $a \\mid c$, $b \\mid c$ et $a \\wedge b = 1$, alors $ab \\mid c$. Si $a \\wedge b = 1$ et $a \\wedge c = 1$, alors $a \\wedge (bc) = 1$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Résoudre dans $\\mathbb{Z}^2$ : $15x - 21y = 6$ et $12x + 7y = 1$.\n` +
            "2) Résoudre le système de congruences : $\\begin{cases} x \\equiv 2\\;[5] \\\\ x \\equiv 3\\;[7] \\end{cases}$ *(écrire $x = 5k + 2 = 7k' + 3$)*."].join("<br><br>"),
        cours: [`${red("II. Équations diophantiennes $ax + by = c$ :")}`,
          "• $ax + by = c$ admet des solutions dans $\\mathbb{Z}^2 \\iff (a \\wedge b) \\mid c$.\n" +
            "• **Méthode :** Simplifier par $d = a \\wedge b$, trouver $(x_0; y_0)$ par Euclide étendu, puis soustraire : $a'(x - x_0) = b'(y_0 - y)$ et appliquer **Gauss** (car $a' \\wedge b' = 1$) : **$x = x_0 + k b'$, $y = y_0 - k a'$ ($k \\in \\mathbb{Z}$)**."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Oublier la vérification $a \\wedge b = 1$ avant d'appliquer le théorème de Gauss !\n" +
          "• Croire que Fermat donne $a^{p-1} \\equiv 1\\;[p]$ même quand $p$ divise $a$ (non : il faut $p \\nmid a$ !).",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer $2^{10}$ modulo $11$ et $3^6$ modulo $7$",
          tissageEnseignant:
            "- Consolider nombres premiers (lemme d'Euclide, théorème fondamental, infinité des nombres premiers)\n- Énoncer et démontrer le **Petit Théorème de Fermat** ($p$ premier : $a^p \\equiv a\\;[p]$) et présenter les systèmes de numération en base $b$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Nombres premiers et Petit Théorème de Fermat :")}\n${red("IV. Systèmes de numération en base $b$ :")}`,
          evalEnseignant:
            "- Faire résoudre un exercice de Bac SM sur Fermat / RSA simplifié et divisibilité avec puissances",
        }),
        tissageEvaluation: [`${red("Activité :")} Soit $p$ un nombre premier et $a \\in \\mathbb{Z}$ non divisible par $p$.\n` +
            "1) Montrer que pour $1 \\le k \\le p - 1$, $p$ divise $C_p^k$ (utiliser $k C_p^k = p C_{p-1}^{k-1}$ et Gauss).\n" +
            "2) En développant $(a+1)^p$, prouver par récurrence sur $a \\in \\mathbb{N}$ que $a^p \\equiv a\\;[p]$, puis $a^{p-1} \\equiv 1\\;[p]$ si $p \\nmid a$."].join("<br><br>"),
        cours: [`${red("III. Nombres premiers et Petit Théorème de Fermat :")}`,
          "• **Lemme d'Euclide :** Si $p$ premier divise $ab$, alors $p \\mid a$ ou $p \\mid b$.\n" +
            "• **Petit Théorème de Fermat :** Pour tout $p$ premier et tout $a \\in \\mathbb{Z}$, **$a^p \\equiv a\\;[p]$** ; et si $p \\nmid a$, alors **$a^{p-1} \\equiv 1\\;[p]$**.\n" +
            "• **Théorème fondamental :** Tout entier $n \\ge 2$ se décompose de façon unique en produit de facteurs premiers $p_1^{\\alpha_1}\\cdots p_k^{\\alpha_k}$, avec $\\prod(\\alpha_i+1)$ diviseurs positifs."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 2 :")} 1) Calculer le reste modulo $13$ de $5^{2026}$.\n` +
            "2) Résoudre $x^7 \\equiv 3\\;[11]$ *(utiliser $x^{10} \\equiv 1\\;[11]$ et Bézout sur $7$ et $10$)*.\n" +
            "3) Convertir $\\overline{2314}^{(5)}$ en base $10$, puis $2026$ en base $8$."].join("<br><br>"),
        cours: [`${red("IV. Numération en base $b$ ($b \\ge 2$) :")}`,
          "• Tout $N \\in \\mathbb{N}^*$ s'écrit de manière unique $N = \\overline{a_k a_{k-1}\\dots a_0}^{(b)} = \\sum_{i=0}^k a_i b^i$ avec $0 \\le a_i < b$ et $a_k \\neq 0$ (obtenu par divisions euclidiennes successives par $b$)."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 10 : « Arithmétique »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 10 : « Arithmétique »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 10 : « Arithmétique »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 7 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 10 : « Arithmétique »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 10 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre dans $\\mathbb{Z}^2$ : $19x - 7y = 3$, et inverser $\\overline{19}$ dans $\\mathbb{Z}/27\\mathbb{Z}$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM — Cryptographie RSA) :")}\n` +
            "• **Exercice 2 :** Soit $p$ un premier impair et $x \\in \\mathbb{Z}$ tel que $x^{20} \\equiv 1\\;[11]$ et $x^{21} \\equiv 2\\;[11]$ — ou résoudre $(E) : x^{3} \\equiv 4\\;[11]$ :\n" +
            "  1) Vérifier que si $11 \\nmid x$, alors $x^{10} \\equiv 1\\;[11]$.\n" +
            "  2) Trouver $d$ tel que $3d \\equiv 1\\;[10]$ et en déduire la solution unique $x \\equiv 4^d\\;[11]$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
