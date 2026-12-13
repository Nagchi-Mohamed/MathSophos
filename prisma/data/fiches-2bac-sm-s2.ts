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
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S2: FicheSeedRecord[] = [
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
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment trouver les deux réels ou complexes dont le carré vaut $-9$ puis $2i$ ?",
          tissageEnseignant:
            "- Enseigner la méthode algébrique de recherche des racines carrées de $a+ib$\n- Résoudre $az^2+bz+c=0$ dans $\\mathbb{C}$ avec $a\\in\\mathbb{C}^*, b, c\\in\\mathbb{C}$ et factoriser $P(z)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Racines carrées et équations du 2nd degré dans $\\mathbb{C}$ :")}`,
          evalEnseignant: "- Faire résoudre une équation du 2nd degré à coefficients complexes et une équation de degré 3 via racine évidente",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Déterminer les deux racines carrées complexes de $\\Delta = -5 + 12i$.\n` +
            "2) En déduire les solutions dans $\\mathbb{C}$ de l'équation $(E) : z^2 - (3 + 2i)z + 2 + i = 0$ (ou $(E'): z^2 - (1+4i)z - 5 + i = 0$).\n" +
            "3) Résoudre $z^3 - (4+i)z^2 + (5+4i)z - 5i = 0$ sachant qu'elle admet une solution imaginaire pure.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Racines carrées et second degré dans $\\mathbb{C}$ :")}`,
          `${green("1) Racines carrées de $u = a + ib$ :")} $z = x + iy$ vérifie $z^2 = u \\iff \\begin{cases} x^2 - y^2 = a \\\\ x^2 + y^2 = \\sqrt{a^2 + b^2} \\\\ 2xy = b \\end{cases}$.\n` +
            `${green("2) Équation $az^2 + bz + c = 0$ ($a\\neq 0$) :")} On pose $\\Delta = b^2 - 4ac \\in \\mathbb{C}$. Si $\\delta$ est une racine carrée de $\\Delta$, les deux racines sont **$z_{1,2} = \\frac{-b \\pm \\delta}{2a}$** (confondues si $\\Delta = 0$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Résoudre $z^2 = 1$, $z^3 = 1$ et $z^4 = 1$ ; où se trouvent les points images ?",
          tissageEnseignant:
            "- Résoudre $z^n = 1$ ($\\mathbb{U}_n = \\{e^{i\\frac{2k\\pi}{n}},\\; 0\\le k\\le n-1\\}$) et $z^n = Z = Re^{i\\alpha}$\n- Relier aux sommets d'un polygone régulier et établir $\\sum_{k=0}^{n-1} \\omega^k = 0$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Racines $n$-ièmes d'un nombre complexe :")}`,
          evalEnseignant: "- Faire résoudre $z^4 = -8(1 + i\\sqrt{3})$ et placer les sommets du carré",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Déterminer les racines cubiques de l'unité $1, j, j^2$ ($j = e^{i\\frac{2\\pi}{3}}$) et vérifier $1 + j + j^2 = 0$.\n` +
            ggbBlock({
              type: "geometry",
              caption: "Racines cubiques de l'unité : triangle équilatéral inscrit dans le cercle unité",
              xRange: [-1.6, 1.6],
              yRange: [-1.5, 1.5],
              ggbCommands: [
                "O=(0,0)",
                "Circle(O,1)",
                "U0=(1,0)",
                "U1=(-0.5,0.866)",
                "U2=(-0.5,-0.866)",
                "Polygon(U0,U1,U2)",
                "ShowLabel(O,true)",
                "ShowLabel(U0,true)",
                "ShowLabel(U1,true)",
                "ShowLabel(U2,true)",
              ],
            }) +
            "2) Résoudre $(z - 1)^4 = (z + 1)^4$ dans $\\mathbb{C}$ en utilisant les racines $4$-ièmes de l'unité.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Racines $n$-ièmes de l'unité et d'un complexe non nul :")}`,
          `${green("Théorème :")} Pour tout $n \\ge 2$ et $Z = R e^{i\\alpha}$ ($R > 0$) :\n` +
            "• Les $n$ solutions de $z^n = 1$ sont $u_k = e^{i\\frac{2k\\pi}{n}}$ ($k \\in \\{0, \\dots, n-1\\}$) et leur somme est nulle.\n" +
            "• Les $n$ racines $n$-ièmes de $Z$ sont **$z_k = \\sqrt[n]{R}\\, e^{i\\left(\\frac{\\alpha}{n} + \\frac{2k\\pi}{n}\\right)}$** ($0\\le k\\le n-1$), formant un polygone régulier à $n$ côtés inscrit dans $\\mathcal{C}(O, \\sqrt[n]{R})$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est l'écriture complexe de la rotation de centre $\\Omega(\\omega)$ et d'angle $\\theta$ ?",
          tissageEnseignant:
            "- Synthétiser translation, homothétie, rotation et définir la **similitude directe** $z' = az + b$ ($a \\in \\mathbb{C}^*$)\n- Identifier les éléments caractéristiques ($a = 1$ vs $a \\neq 1$ : centre $\\omega = \\frac{b}{1-a}$, rapport $|a|$, angle $\\arg a$)",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Écritures complexes des transformations et similitudes directes :")}`,
          evalEnseignant: "- Faire reconnaître une similitude directe et sa réciproque",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $S$ la transformation d'écriture complexe $z' = (1 + i)z + 2 - i$.\n` +
            "1) Déterminer la nature et les éléments caractéristiques de $S$ (centre $\\Omega$, rapport $k$, angle $\\theta$).\n" +
            "2) Déterminer l'image de la droite $(D): x - y + 1 = 0$ et du cercle $\\mathcal{C}(O, 2)$ par $S$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Transformations et similitudes directes :")}`,
          `<table class="fiche-table"><thead><tr><th>Transformation $z' = az + b$ ($a\\in\\mathbb{C}^*$)</th><th>Condition sur $a$</th><th>Éléments caractéristiques</th></tr></thead><tbody>` +
            `<tr><td>Translation $t_{\\vec{u}}$</td><td>$a = 1$</td><td>Vecteur $\\vec{u}$ d'affixe $b$</td></tr>` +
            `<tr><td>Homothétie $h(\\Omega, k)$</td><td>$a = k \\in \\mathbb{R}\\setminus\\{0,1\\}$</td><td>Centre $\\omega = \\frac{b}{1-k}$, rapport $k$</td></tr>` +
            `<tr><td>Rotation $r(\\Omega, \\theta)$</td><td>$|a| = 1,\\; a \\neq 1$</td><td>Centre $\\omega = \\frac{b}{1-a}$, angle $\\arg(a)$</td></tr>` +
            `<tr><td>Similitude directe $S(\\Omega, k, \\theta)$</td><td>$a \\neq 1$ quelconque</td><td>Centre $\\omega = \\frac{b}{1-a}$, rapport $k=|a|$, angle $\\arg(a)$</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre dans $\\mathbb{C}$ : $z^2 - (2 + 3i)z - 1 + 3i = 0$.`,
          `${blue("Exercice 2 :")} Résoudre $z^6 = -64$ dans $\\mathbb{C}$ et calculer le produit de ses racines.`,
          `${blue("Exercice 3 :")} Soit $A(1+i)$, $B(3+i)$, $C(3+3i)$. Trouver l'écriture complexe de la similitude directe de centre $A$ transformant $B$ en $C$.`,
          `${red("Points de vigilance :")} Ne pas oublier de distinguer le cas $a = 1$ (translation, pas de point fixe) avant de diviser par $1 - a$.`,
        ].join("<br><br>")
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
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la primitive de $\\frac{1}{1+x^2}$ sur $\\mathbb{R}$ et celle de $\\frac{1}{x}$ sur $]-\\infty; 0[$ ?",
          tissageEnseignant:
            "- Consolider le tableau complet des primitives (incluant $\\frac{u'}{1+u^2} \\to \\arctan u$ et $\\frac{u'}{u} \\to \\ln|u|$)\n- Définir l'intégrale $\\int_a^b f(t)dt = F(b) - F(a)$ et ses propriétés (linéarité, Chasles, positivité, valeur moyenne)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Primitives et intégrale d'une fonction continue :")}`,
          evalEnseignant: "- Faire calculer des primitives avec constante et des intégrales par lecture directe",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) $\\int_0^1 \\frac{x}{x^2 + 1}dx$ ; $\\qquad$ 2) $\\int_0^1 \\frac{dx}{x^2 + 1}$ ; $\\qquad$ 3) $\\int_0^{\\ln 2} \\frac{e^x}{e^x + 1}dx$.\n" +
            "4) Déterminer la primitive de $f(x) = \\frac{1}{x(x+1)}$ sur $]0;+\\infty[$ s'annulant en $1$ (décomposition en $\\frac{1}{x}-\\frac{1}{x+1}$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Primitives et propriétés de l'intégrale :")}`,
          `${green("1) Tableau des primitives usuelles (à une constante près) :")}\n` +
            "• $\\int u' u^r = \\frac{u^{r+1}}{r+1}$ ($r\\neq -1$) ; $\\int \\frac{u'}{u} = \\ln|u|$ ; $\\int u'e^u = e^u$ ; $\\int \\frac{u'}{1+u^2} = \\arctan u$.\n" +
            `${green("2) Propriétés :")} Linéarité, Chasles, positivité ($a\\le b$ et $f\\ge 0 \\implies \\int_a^b f \\ge 0$), croissance, $|\\int_a^b f| \\le \\int_a^b |f|$, valeur moyenne $\\mu = \\frac{1}{b-a}\\int_a^b f(t)dt$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment exprimer $(uv)'$ pour en déduire une intégrale ?",
          tissageEnseignant:
            "- Démontrer l'intégration par parties (IPP) et le théorème du **changement de variable** $t = \\varphi(u)$\n- Appliquer le changement de variable trigonométrique ($x = \\sin t$ ou $x = \\tan t$) et affines",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Intégration par parties et changement de variable :")}`,
          evalEnseignant: "- Faire calculer $\\int_0^1 \\sqrt{1-x^2}dx$ par $x = \\sin t$ et $\\int_1^e x\\ln x\\,dx$ par IPP",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) Par IPP : $I = \\int_1^e x^2 \\ln x\\,dx$ et $J = \\int_0^1 \\arctan x\\,dx$.\n" +
            "2) Par changement de variable : $K = \\int_0^1 \\frac{dx}{1 + \\sqrt{x}}$ (poser $u = \\sqrt{x}$) et $L = \\int_0^1 \\sqrt{1 - x^2}\\,dx$ (poser $x = \\sin\\theta$).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Techniques d'intégration :")}`,
          `${green("1) Intégration par parties :")} Si $u, v$ sont de classe $\\mathcal{C}^1$ sur $[a; b]$ :\n` +
            "$$\\int_a^b u'(t)v(t)\\,dt = \\big[u(t)v(t)\\big]_a^b - \\int_a^b u(t)v'(t)\\,dt$$\n" +
            `${green("2) Changement de variable :")} Si $\\varphi : [\\alpha; \\beta] \\to [a; b]$ est de classe $\\mathcal{C}^1$ et $f$ continue :\n` +
            "$$\\int_{\\varphi(\\alpha)}^{\\varphi(\\beta)} f(t)\\,dt = \\int_{\\alpha}^{\\beta} f(\\varphi(u))\\,\\varphi'(u)\\,du$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment approcher l'aire sous une courbe sur $[a; b]$ par $n$ rectangles de même largeur ?",
          tissageEnseignant:
            "- Énoncer le théorème des **sommes de Riemann** pour une fonction continue sur $[a;b]$\n- Calculer aires entre deux courbes, volumes de révolution ($\\pi \\int_a^b [f(x)]^2 dx$) et dériver $F(x) = \\int_{u(x)}^{v(x)} f(t)dt$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Sommes de Riemann, aires/volumes et $\\int_a^{u(x)} f(t)dt$ :")}`,
          evalEnseignant: "- Faire trouver $\\lim \\sum_{k=1}^n \\frac{n}{n^2+k^2}$ via Riemann et étudier $F(x) = \\int_x^{2x} \\frac{dt}{\\ln t}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Calculer $\\lim_{n\\to +\\infty} S_n$ avec $S_n = \\sum_{k=1}^n \\frac{n}{n^2 + k^2}$ en reconnaissant une somme de Riemann sur $[0; 1]$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Somme de Riemann sur [0;1] pour f(x) = 1/(1 + x^2) : aire égale à pi/4",
              xMin: -0.2,
              xMax: 1.4,
              yMin: -0.1,
              yMax: 1.2,
              grid: true,
              functions: [{ expr: "1/(1 + x^2)", label: "1/(1+x^2)", color: "#2563eb" }],
            }) +
            "2) Soit $F(x) = \\int_x^{x^2} \\frac{dt}{\\ln t}$ sur $]1; +\\infty[$. Calculer $F'(x)$ en écrivant $F(x) = \\Phi(x^2) - \\Phi(x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Sommes de Riemann, aires, volumes et fonctions intégrales :")}`,
          `${green("1) Sommes de Riemann :")} Si $f$ est continue sur $[a; b]$ :\n` +
            "$$\\lim_{n\\to +\\infty} \\frac{b - a}{n}\\sum_{k=0}^{n-1} f\\left(a + k\\frac{b-a}{n}\\right) = \\lim_{n\\to +\\infty} \\frac{b - a}{n}\\sum_{k=1}^{n} f\\left(a + k\\frac{b-a}{n}\\right) = \\int_a^b f(t)\\,dt$$\n" +
            `${green("2) Aires et volumes :")} Aire entre $\\mathcal{C}_f$ et $\\mathcal{C}_g$ sur $[a; b]$ : $\\mathcal{A} = \\left(\\int_a^b |f(x) - g(x)|\\,dx\\right) \\times u.a.$ ; Volume de révolution autour de $(Ox)$ : $V = \\pi \\left(\\int_a^b [f(x)]^2\\,dx\\right) \\times u.v.$.\n` +
            `${green("3) Dérivation :")} Si $u, v$ sont dérivables, $\\left(\\int_{u(x)}^{v(x)} f(t)\\,dt\\right)' = v'(x)f(v(x)) - u'(x)f(u(x))$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{n\\to+\\infty} \\frac{1}{n}\\left(\\prod_{k=1}^n (n+k)\\right)^{1/n}$ en passant par $\\ln$.`,
          `${blue("Exercice 2 :")} Soit $I_n = \\int_0^1 x^n e^{-x}dx$. Calculer $I_0$, relier $I_{n+1}$ à $I_n$ par IPP et montrer $I_n \\to 0$.`,
          `${blue("Exercice 3 :")} Étudier $G(x) = \\int_0^x e^{-t^2}dt$ (variations, bornes par comparaison).`,
          `${red("Points de vigilance :")} Lors d'un changement de variable $t = \\varphi(u)$, ne jamais oublier de transformer les bornes ET l'élément différentiel $dt = \\varphi'(u)du$.`,
        ].join("<br><br>")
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelles fonctions sont égales à $3$ fois leur dérivée ?",
          tissageEnseignant:
            "- Démontrer la solution générale de $y' = ay$ puis de $y' = ay + b$ ($a\\neq 0$)\n- Résoudre une équation du 1er ordre avec second membre $f(x)$ à l'aide d'une solution particulière",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations différentielles du 1er ordre :")}`,
          evalEnseignant: "- Faire déterminer la solution particulière vérifiant $y(x_0) = y_0$ et résoudre un problème guidé",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre $(E_1) : 2y' + 4y = 6$ puis trouver la solution vérifiant $y(0) = 5$.\n` +
            "2) Soit $(E_2) : y' - 2y = x e^{2x}$. Chercher une solution particulière de la forme $y_p(x) = (ax^2 + bx)e^{2x}$ puis résoudre $(E_2)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Équations différentielles du 1er ordre :")}`,
          `${green("1) Équation $y' = ay + b$ ($a, b \\in \\mathbb{R}$, $a \\neq 0$) :")} Les solutions sur $\\mathbb{R}$ sont les fonctions :\n` +
            "$$y(x) = C\\, e^{ax} - \\frac{b}{a} \\qquad (C \\in \\mathbb{R})$$\n" +
            "• Pour tout couple $(x_0, y_0) \\in \\mathbb{R}^2$, il existe une **unique** solution vérifiant $y(x_0) = y_0$.",
          `${green("2) Avec second membre $y' + ay = f(x)$ :")} Si $y_p$ est une solution particulière connue, toute solution s'écrit $y(x) = C e^{-ax} + y_p(x)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- En posant $y(x) = e^{rx}$, quelle équation en $r$ obtient-on pour $y'' + ay' + by = 0$ ?",
          tissageEnseignant:
            "- Introduire l'équation caractéristique $r^2 + ar + b = 0$ et son discriminant $\\Delta = a^2 - 4b$\n- Donner la forme générale des solutions réelles dans les 3 cas ($\\Delta > 0, = 0, < 0$) et déterminer $(\\alpha, \\beta)$ par conditions initiales",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Équations différentielles du 2nd ordre $y'' + ay' + by = 0$ :")}`,
          evalEnseignant: "- Faire résoudre un cas de chaque discriminant avec conditions initiales",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre sur $\\mathbb{R}$ :\n` +
            "1) $y'' - 5y' + 6y = 0$ avec $y(0) = 1, y'(0) = 0$ ;\n" +
            "2) $y'' + 4y' + 4y = 0$ ;\n" +
            "3) $y'' - 2y' + 5y = 0$ avec $y(0) = 2, y'(0) = 4$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Équations différentielles linéaires du 2nd ordre :")}`,
          `Pour $y'' + ay' + by = 0$, soit $(E_c) : r^2 + ar + b = 0$ de discriminant $\\Delta = a^2 - 4b$ :\n` +
            `<table class="fiche-table"><thead><tr><th>Discriminant $\\Delta$</th><th>Racines de $(E_c)$</th><th>Solution générale réelle sur $\\mathbb{R}$</th></tr></thead><tbody>` +
            `<tr><td>$\\Delta > 0$</td><td>$r_1 \\neq r_2$ réelles</td><td>$y(x) = \\alpha e^{r_1 x} + \\beta e^{r_2 x}$</td></tr>` +
            `<tr><td>$\\Delta = 0$</td><td>$r_0$ réelle double</td><td>$y(x) = (\\alpha x + \\beta)e^{r_0 x}$</td></tr>` +
            `<tr><td>$\\Delta < 0$</td><td>$p \\pm i q$ ($q > 0$)</td><td>$y(x) = e^{px}(\\alpha\\cos(qx) + \\beta\\sin(qx))$</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $y' + 3y = e^{-3x}$ sur $\\mathbb{R}$ en cherchant $y_p(x) = axe^{-3x}$.`,
          `${blue("Exercice 2 :")} Résoudre $y'' + 9y = 0$ vérifiant $y(\\frac{\\pi}{6}) = 2$ et $y'(\\frac{\\pi}{6}) = 0$.`,
          `${blue("Exercice 3 :")} Résoudre $y'' + 2y' + y = x + 3$ (chercher une solution particulière affine $y_p = mx+p$).`,
          `${red("Points de vigilance :")} Dans le cas $\\Delta < 0$, ne pas confondre la partie réelle $p$ (dans $e^{px}$) et la partie imaginaire $q$ (dans $\\cos qx, \\sin qx$).`,
        ].join("<br><br>")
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
    extensions: "- Structures algébriques ($\mathbb{Z}/n\\mathbb{Z}$) et cryptographie.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment calculer $\\text{pgcd}(120, 42)$ par l'algorithme d'Euclide ?",
          tissageEnseignant:
            "- Démontrer l'identité de Bézout ($d = au + bv$) et le théorème de Bézout ($a\\wedge b = 1$)\n- Démontrer le théorème de Gauss et résoudre complètement l'équation diophantienne $ax + by = c$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Théorèmes de Bézout, Gauss et équations diophantiennes :")}`,
          evalEnseignant: "- Faire résoudre $17x - 12y = 5$ et un système de deux congruences",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Utiliser l'algorithme d'Euclide étendu pour trouver $(u_0, v_0)$ tel que $23u_0 + 17v_0 = 1$.\n` +
            "2) Résoudre dans $\\mathbb{Z}^2$ l'équation diophantienne : $23x + 17y = 4$.\n" +
            "3) En déduire les entiers $x$ tels que $\\begin{cases} x \\equiv 3\\;[23] \\\\ x \\equiv 7\\;[17] \\end{cases}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Bézout, Gauss et équations diophantiennes :")}`,
          `${green("1) Bézout :")} $a \\wedge b = d \\implies \\exists(u,v)\\in\\mathbb{Z}^2,\\; au+bv = d$. En particulier : **$a \\wedge b = 1 \\iff \\exists(u,v)\\in\\mathbb{Z}^2,\\; au+bv = 1$**.\n` +
            `${green("2) Gauss :")} Si $a \\mid bc$ et $a \\wedge b = 1$, alors **$a \\mid c$**. De plus, si $a\\mid c$, $b\\mid c$ et $a\\wedge b=1$, alors $ab \\mid c$.\n` +
            `${green("3) Équation $ax + by = c$ :")} Elle admet des solutions dans $\\mathbb{Z}^2$ ssi $(a\\wedge b) \\mid c$. Après division par $d = a\\wedge b$ et obtention d'une solution particulière $(x_0, y_0)$, toutes les solutions sont $(x_0 + k b',\\; y_0 - k a')$ ($k \\in \\mathbb{Z}$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment montrer que $2^{p} - 2$ est multiple de $p$ pour $p = 3, 5, 7$ ?",
          tissageEnseignant:
            "- Consolider le théorème fondamental de l'arithmétique et la formule $\\text{pgcd}(a,b)\\cdot\\text{ppcm}(a,b) = |ab|$\n- Démontrer le **petit théorème de Fermat** et étudier l'inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Nombres premiers, petit théorème de Fermat et $\\mathbb{Z}/n\\mathbb{Z}$ :")}`,
          evalEnseignant: "- Faire résoudre $x^{17} \\equiv 5\\;[23]$ (RSA simplifié) et montrer qu'un nombre est premier ou non",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer par Fermat que $2^{100} \\equiv 16\\;[17]$ et résoudre $5x \\equiv 3\\;[17]$.\n` +
            "2) Soit $p$ un premier impair tel que $p \\equiv 3\\;[4]$. Montrer que $x^2 + y^2 \\equiv 0\\;[p] \\implies p \\mid x$ et $p \\mid y$ (en supposant par l'absurde $p \\nmid x$ et en utilisant $x^{p-1} \\equiv 1\\;[p]$).",
        ].join("<br><br>"),
        cours: [
          `${red("II. Nombres premiers et petit théorème de Fermat :")}`,
          `${green("1) Petit théorème de Fermat :")} Si $p$ est **premier** :\n` +
            "• $\\forall a \\in \\mathbb{Z}$, **$a^p \\equiv a\\;[p]$** ;\n" +
            "• Si de plus $p \\nmid a$ ($a \\wedge p = 1$), alors **$a^{p-1} \\equiv 1\\;[p]$**.\n" +
            `${green("2) Inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$ :")} $\\bar{a}$ est inversible dans $\\mathbb{Z}/n\\mathbb{Z}$ ssi $a \\wedge n = 1$ (son inverse est la classe $\\bar{u}$ issue de $au + nv = 1$). Si $n$ est premier, tout élément non nul est inversible.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment s'écrit l'entier $13$ en base $2$ (binaire) ?",
          tissageEnseignant:
            "- Développer la numération en base $b \\ge 2$ et les critères de divisibilité\n- Traiter des problèmes d'arithmétique typés Bac SM (système de congruences, Fermat, Gauss)",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Systèmes de numération en base $b$ :")}`,
          evalEnseignant: "- Faire convertir entre base 10 et base $b$ et étudier la divisibilité en base $b$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Convertir $(2025)_{10}$ en base $16$ et $(101101)_2$ en base $10$.\n` +
            "2) Dans une base $b > 4$, montrer que $(121)_b$ est toujours un carré parfait.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Numération en base $b \\ge 2$ :")}`,
          `${green("Développement unique :")} Tout $N \\in \\mathbb{N}^*$ s'écrit de manière unique $N = \\overline{a_k a_{k-1}\\dots a_0}^{(b)} = \\sum_{i=0}^{k} a_i b^i$ avec $0 \\le a_i < b$ et $a_k \\neq 0$ (divisions euclidiennes successives par $b$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $71x - 19y = 3$ dans $\\mathbb{Z}^2$.`,
          `${blue("Exercice 2 (Bac SM) :")} Montrer que si $n \\wedge 7 = 1$, $n^{12} - 1$ est divisible par $91 = 7 \\times 13$ ? Vérifier plutôt par $7$ et $13$ : $n \\wedge 91 = 1 \\implies 91 \\mid n^{12} - 1$.`,
          `${blue("Exercice 3 :")} Résoudre dans $\\mathbb{Z}$ : $x^{11} \\equiv 4\\;[19]$ (trouver l'inverse de $11$ modulo $18$).`,
          `${red("Points de vigilance :")} Pour appliquer Fermat $a^{p-1} \\equiv 1\\;[p]$, TOUJOURS vérifier que $p$ est premier ET que $p$ ne divise pas $a$ !`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-11 : Structures algébriques (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Structures algébriques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier une loi de composition interne (associativité, commutativité, élément neutre, symétrique) et les morphismes.\n- Reconnaître un groupe, un sous-groupe, un anneau (commutatif, unitaire, intègre) et un corps.",
    programContents:
      "- Loi de composition interne (LCI) : partie stable, associativité, commutativité, neutre, symétrique, distributivité.\n- Structure de **groupe**, sous-groupes ($H\\neq\\emptyset$ et $\\forall x,y\\in H, xy^{-1}\\in H$) et **morphismes de groupes**.\n- Structures d'**anneau** (commutatif, unitaire, diviseurs de zéro, anneau intègre) et de **corps** ; exemples $(M_2(\\mathbb{R}), +, \\times)$ et $(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, concrétiser systématiquement sur les lois sur $\\mathbb{R}$, les matrices carrées d'ordre 2 et $\\mathbb{Z}/n\\mathbb{Z}$. Ne pas aborder les groupes quotients formels ni la théorie de Galois.",
    prerequisites: "- Logique, ensembles/applications (1BAC SM) et matrices/arithmétique.",
    extensions: "- Espaces vectoriels (2BAC SM S2) et algèbre générale.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- L'addition et la multiplication sur $\\mathbb{R}$ possèdent-elles un élément neutre ?",
          tissageEnseignant:
            "- Définir LCI, associativité, commutativité, neutre, symétrique et partie stable\n- Introduire la structure de groupe, la caractérisation d'un sous-groupe et le morphisme de groupes",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Lois de composition interne, groupes et morphismes :")}`,
          evalEnseignant: "- Faire montrer qu'une loi $x*y = x + y - xy$ confère une structure de groupe et trouver un isomorphisme vers $(\\mathbb{R}^*, \\times)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Sur $E = \\mathbb{R} \\setminus \\{1\\}$, on définit la loi $*$ par $x * y = x + y - xy$.\n` +
            "1) Vérifier que $*$ est une LCI sur $E$.\n" +
            "2) Étudier $f : (\\mathbb{R}^*, \\times) \\to (E, *)$ définie par $f(t) = 1 - t$ ; montrer que $f$ est un isomorphisme de groupes et en déduire la structure de $(E, *)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Groupes, sous-groupes et morphismes :")}`,
          `${green("1) Groupe $(G, *)$ :")} $*$ LCI sur $G$, associative, admettant un neutre $e$, et tout élément $x \\in G$ admet un symétrique $x' \\in G$. (Si de plus $*$ est commutative : groupe commutatif / abélien).\n` +
            `${green("2) Sous-groupe :")} $H \\subset G$ est un sous-groupe ssi $H \\neq \\emptyset$ (ex. $e\\in H$) et $\\forall (x,y)\\in H^2,\\; x * y' \\in H$.\n` +
            `${green("3) Morphisme $f : (G, *) \\to (G', \\top)$ :")} $\\forall (x,y)\\in G^2,\\; f(x*y) = f(x)\\top f(y)$ ($f(e)=e'$ et $f(x^{-1})=(f(x))^{-1}$). Un morphisme bijectif est un **isomorphisme** (qui transfère la structure).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment montrer qu'une matrice $2\\times 2$ est inversible ?",
          tissageEnseignant:
            "- Définir anneau $(A, +, \\times)$, anneau unitaire, commutatif, diviseurs de zéro et anneau **intègre**\n- Définir **corps** $(K, +, \\times)$ et étudier $(M_2(\\mathbb{R}), +, \\times)$ ainsi que $(\\mathbb{Z}/p\\mathbb{Z}, +, \\times)$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Structures d'anneau et de corps :")}`,
          evalEnseignant: "- Faire identifier diviseurs de zéro et nilpotents dans $M_2(\\mathbb{R})$ et $\\mathbb{Z}/n\\mathbb{Z}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Montrer que l'ensemble $E = \\left\\{ M(a,b) = \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix} \\mid (a,b) \\in \\mathbb{R}^2 \\right\\}$ muni de $+$ et $\\times$ est isomorphe au corps $(\\mathbb{C}, +, \\times)$ via $\\varphi(a+ib) = M(a,b)$.\n` +
            "2) Vérifier dans $\\mathbb{Z}/6\\mathbb{Z}$ que $\\bar{2} \\cdot \\bar{3} = \\bar{0}$ : l'anneau est-il intègre ? Qu'en est-il de $\\mathbb{Z}/5\\mathbb{Z}$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Structures d'anneau et de corps :")}`,
          `${green("1) Anneau $(A, +, \\times)$ :")} $(A, +)$ est un groupe commutatif (neutre $0_A$), $\\times$ est associative et distributive par rapport à $+$.\n` +
            "• **Unitaire :** $\\times$ admet un neutre $1_A$. **Intègre :** anneau commutatif unitaire non nul sans diviseurs de zéro ($xy = 0_A \\implies x = 0_A \\text{ ou } y = 0_A$).\n" +
            `${green("2) Corps $(K, +, \\times)$ :")} Anneau unitaire non réduit à $\\{0_K\\}$ dont **tout élément non nul est inversible** pour $\\times$.\n` +
            "• Exemples : $(\\mathbb{Q}, +, \\times)$, $(\\mathbb{R}, +, \\times)$, $(\\mathbb{C}, +, \\times)$ et $(\\mathbb{Z}/p\\mathbb{Z}, +, \\times)$ lorsque **$p$ est premier**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Dans $(\\mathbb{Z}/7\\mathbb{Z}, +, \\times)$, résoudre l'équation $\\bar{3}x + \\bar{2} = \\bar{5}$ et $x^2 - \\bar{1} = \\bar{0}$.`,
          `${blue("Exercice 2 (Bac SM) :")} On munit $M_2(\\mathbb{R})$ des lois $+$ et $\\times$. Soit $H = \\left\\{ \\begin{pmatrix} x & 2y \\\\ y & x \\end{pmatrix} \\mid x^2 - 2y^2 = 1 \\right\\}$. Montrer que $(H, \\times)$ est un groupe commutatif.`,
          `${blue("Exercice 3 :")} Montrer que si $(A, +, \\times)$ est un corps, alors il est nécessairement intègre.`,
          `${red("Points de vigilance :")} Toujours vérifier l'existence d'un symétrique à gauche ET à droite lorsque la loi n'est pas commutative (ex. $M_2(\\mathbb{R})$).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-12 : Espaces vectoriels (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Espaces vectoriels",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Vérifier qu'un ensemble est un $\\mathbb{R}$-espace vectoriel ou un sous-espace vectoriel.\n- Étudier la liberté, le caractère générateur et former une base d'un espace vectoriel de dimension finie.",
    programContents:
      "- Loi de composition externe, définition d'un $\\mathbb{K}$-espace vectoriel ($\\mathbb{K}=\\mathbb{R}$ ou $\\mathbb{C}$) et règles de calcul.\n- Sous-espaces vectoriels (SEV) : caractérisation par stabilité de $\\lambda u + \\mu v$.\n- Combinaisons linéaires, familles libres (indépendance linéaire), familles génératrices, **bases** et **dimension finie** (coordonnées dans une base).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, travailler sur des exemples concrets : $\\mathbb{R}^2$, $\\mathbb{R}^3$, $M_2(\\mathbb{R})$, polynômes $\\mathbb{R}_n[X]$ et espaces de fonctions. La diagonalisation et le théorème du rang relèvent du supérieur.",
    prerequisites: "- Structures algébriques et vecteurs de l'espace.",
    extensions: "- Algèbre linéaire en classes préparatoires (CPGE) et Université.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle structure possède l'ensemble des vecteurs du plan avec $+$ et la multiplication par un réel $\\lambda \\in \\mathbb{R}$ ?",
          tissageEnseignant:
            "- Définir loi externe et $\\mathbb{K}$-espace vectoriel (8 axiomes)\n- Caractériser un sous-espace vectoriel $F \\subset E$ ($0_E \\in F$ et $\\forall u,v\\in F, \\forall \\alpha,\\beta\\in\\mathbb{K},\\; \\alpha u + \\beta v \\in F$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. $\\mathbb{K}$-espaces vectoriels et sous-espaces vectoriels :")}`,
          evalEnseignant: "- Faire identifier si des sous-ensembles de $\\mathbb{R}^3$ ou $M_2(\\mathbb{R})$ sont des SEV",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Parmi les sous-ensembles suivants, dire lesquels sont des sous-espaces vectoriels de $\\mathbb{R}^3$ (ou $M_2(\\mathbb{R})$) :\n` +
            "1) $F_1 = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x - 2y + 3z = 0\\}$ ; $\\quad$ 2) $F_2 = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid x + y = 1\\}$ ;\n" +
            "3) $F_3 = \\{ M(a,b) = \\begin{pmatrix} a & b \\\\ 0 & a+b \\end{pmatrix} \\mid a, b \\in \\mathbb{R} \\}$ dans $(M_2(\\mathbb{R}), +, \\cdot)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. $\\mathbb{K}$-espaces vectoriels et sous-espaces vectoriels :")}`,
          `${green("1) $\\mathbb{K}$-espace vectoriel :")} Ensemble $E$ muni d'une addition interne (groupe commutatif, neutre $0_E$) et d'une loi externe $(\\lambda, u) \\mapsto \\lambda\\cdot u$ vérifiant associativité mixte, distributivités et $1\\cdot u = u$.\n` +
            `${green("2) Caractérisation d'un SEV :")} $F \\subset E$ est un sous-espace vectoriel ssi **$0_E \\in F$** et $\\forall u, v \\in F,\\; \\forall \\alpha, \\beta \\in \\mathbb{K},\\; \\alpha u + \\beta v \\in F$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Pourquoi deux vecteurs non colinéaires suffisent-ils à repérer tout vecteur du plan ?",
          tissageEnseignant:
            "- Définir famille libre / liée, famille génératrice ($\\text{Vect}(u_1,\\dots,u_p)$) et base\n- Introduire la **dimension** $\\dim E$ et la caractérisation : en dimension $n$, toute famille libre (ou génératrice) de $n$ vecteurs est une base",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Familles libres, génératrices, bases et dimension :")}`,
          evalEnseignant: "- Faire démontrer qu'une famille de 3 vecteurs de $\\mathbb{R}^3$ ou 2 matrices de $F_3$ est une base",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Dans $\\mathbb{R}^3$, montrer que $B = (u_1(1,1,0), u_2(0,1,1), u_3(1,0,1))$ est une base de $\\mathbb{R}^3$ et déterminer les coordonnées de $w(2, 3, -1)$ dans $B$.\n` +
            "2) Donner une base et la dimension de $F = \\left\\{ \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix} \\mid a, b \\in \\mathbb{R} \\right\\}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Liberté, générativité, bases et dimension :")}`,
          `${green("1) Définitions :")}\n` +
            "• **Famille libre :** $\\sum_{i=1}^p \\lambda_i u_i = 0_E \\implies \\lambda_1 = \\dots = \\lambda_p = 0$. (Sinon elle est **liée**).\n" +
            "• **Famille génératrice :** tout $x \\in E$ est combinaison linéaire de $(u_1, \\dots, u_p)$.\n" +
            "• **Base :** famille à la fois **libre et génératrice** (tout $x\\in E$ s'y décompose de façon unique).\n" +
            `${green("2) Dimension finie :")} Toutes les bases d'un EV de dimension finie ont même cardinal $n = \\dim E$. Dans ce cas : **libre de cardinal $n$ $\\iff$ génératrice de cardinal $n$ $\\iff$ base**.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Dans $\\mathbb{R}^3$, la famille $(1,2,3), (0,1,2), (2,3,4)$ est-elle libre ou liée ?`,
          `${blue("Exercice 2 :")} Montrer que $(1, X-1, (X-1)^2)$ est une base de $\\mathbb{R}_2[X]$ et exprimer $P(X) = 2X^2 - 3X + 5$ dans cette base.`,
          `${blue("Exercice 3 :")} Montrer que les vecteurs $u_1 = (1,1,1)$ et $u_2 = (1,-1,0)$ forment une base du plan $P : x + y - 2z = 0$ dans $\\mathbb{R}^3$.`,
          `${red("Points de vigilance :")} Veiller à ne pas traiter la diagonalisation ni les endomorphismes (hors programme Bac SM).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-13 : Probabilités (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer des probabilités dans un espace fini, probabilités conditionnelles et formule des probabilités totales.\n- Étudier l'indépendance d'événements et d'épreuves répétées.\n- Déterminer la loi d'une variable aléatoire (espérance, variance, écart-type) et la loi binomiale.",
    programContents:
      "- Univers fini, probabilité, équiprobabilité (réinvestissement du dénombrement : $C_n^p, A_n^p, n^p$).\n- Probabilité conditionnelle $P_A(B) = \\frac{P(A\\cap B)}{P(A)}$, arbres pondérés, formule des probabilités totales et indépendance ($P(A\\cap B) = P(A)P(B)$).\n- Variable aléatoire discrète : loi de probabilité, espérance $E(X)$, variance $V(X)$, écart-type $\\sigma(X)$.\n- Schéma de Bernoulli et **loi binomiale** $\\mathcal{B}(n; p)$ : $P(X=k) = C_n^k p^k (1-p)^{n-k}$, $E(X)=np$, $V(X)=np(1-p)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, distinguer nettement les épreuves indépendantes (schéma de Bernoulli) des tirages successifs sans remise. Les lois continues (normale, exponentielle) ne figurent pas au programme marocain du lycée.",
    prerequisites: "- Dénombrement (1BAC SM S2).",
    extensions: "- Statistiques inférentielles et probabilités supérieures.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la probabilité d'obtenir une somme égale à $7$ en lançant deux dés équilibrés ?",
          tissageEnseignant:
            "- Réviser équiprobabilité et propriétés ($P(\\bar{A})$, $P(A\\cup B)$)\n- Définir probabilité conditionnelle $P_A(B)$, formule des probabilités composées, formule des probabilités totales (arbres pondérés) et indépendance",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Probabilités conditionnelles et indépendance :")}`,
          evalEnseignant: "- Faire résoudre un problème à deux urnes à l'aide d'un arbre pondéré",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne $U_1$ contient $3$ boules rouges et $2$ vertes ; une urne $U_2$ contient $1$ rouge et $4$ vertes.\n` +
            "On lance un dé : si le chiffre est $\\le 2$, on tire dans $U_1$, sinon dans $U_2$.\n" +
            "1) Représenter la situation par un arbre pondéré et calculer $P(R)$ (probabilités totales).\n" +
            "2) Sachant que la boule tirée est rouge, quelle est la probabilité qu'elle provienne de $U_1$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Probabilités conditionnelles et indépendance :")}`,
          `${green("1) Probabilité conditionnelle et probabilités totales :")}\n` +
            "• Si $P(A) > 0$, **$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$**, d'où $P(A \\cap B) = P(A)\\, P_A(B)$.\n" +
            "• **Probabilités totales :** si $(A_1, \\dots, A_n)$ est une partition de $\\Omega$, alors **$P(B) = \\sum_{i=1}^n P(A_i)\\, P_{A_i}(B)$**.\n" +
            `${green("2) Indépendance :")} $A$ et $B$ sont **indépendants** ssi **$P(A \\cap B) = P(A)\\cdot P(B)$** (soit $P_A(B) = P(B)$ si $P(A)>0$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Si on lance une pièce $10$ fois de suite, quelles valeurs peut prendre le nombre de Faces obtenues ?",
          tissageEnseignant:
            "- Définir variable aléatoire discrète, loi de probabilité, $E(X)$, $V(X) = E(X^2) - (E(X))^2$ et $\\sigma(X)$\n- Modéliser la répétition d'épreuves de Bernoulli indépendantes par la loi binomiale $\\mathcal{B}(n; p)$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Variables aléatoires et loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          evalEnseignant: "- Faire établir la loi de $X$ sur un tirage simultané et calculer $P(X \\ge 1)$ en loi binomiale",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules blanches et $6$ noires.\n` +
            "1) On tire simultanément $3$ boules et on note $X$ le nombre de blanches tirées : donner la loi de $X$, $E(X)$ et $V(X)$.\n" +
            "2) On répète $5$ fois un tirage d'une boule **avec remise** et on note $Y$ le nombre de blanches obtenues. Reconnaître la loi de $Y$, calculer $P(Y \\ge 1)$ et $E(Y)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variables aléatoires et loi binomiale :")}`,
          `${green("1) Loi et paramètres d'une VA discrète $X$ :")} $X(\\Omega) = \\{x_1, \\dots, x_m\\}$ avec $\\sum p_i = 1$.\n` +
            "• **Espérance :** $E(X) = \\sum_{i=1}^m x_i\\, P(X=x_i)$.\n" +
            "• **Variance et écart-type :** $V(X) = E(X^2) - (E(X))^2 = \\sum p_i x_i^2 - (E(X))^2$ ; $\\sigma(X) = \\sqrt{V(X)}$.\n" +
            `${green("2) Loi binomiale $\\mathcal{B}(n; p)$ :")} Répétition de $n$ épreuves de Bernoulli indépendantes de probabilité de succès $p$ :\n` +
            "$$P(X = k) = C_n^k\\, p^k (1-p)^{n-k} \\quad (0\\le k\\le n) \\quad ; \\quad E(X) = np \\quad ; \\quad V(X) = np(1-p)$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Une boîte contient $5$ jetons numérotés $(1, 1, 2, 2, 3)$. On tire successivement sans remise $2$ jetons. Soit $X$ le produit des numéros : donner la loi de $X$ et $E(X)$.`,
          `${blue("Exercice 2 :")} Un tireur touche sa cible avec probabilité $p = 0{,}7$. Il effectue $4$ tirs indépendants. Calculer la probabilité qu'il touche la cible au moins $3$ fois.`,
          `${blue("Exercice 3 (Bac SM) :")} On lance un dé équilibré ; si on obtient $6$, on s'arrête, sinon on tire dans une urne. Calculer la probabilité de gagner en reliant conditionnement et loi binomiale.`,
          `${red("Points de vigilance :")} Toujours vérifier l'indépendance et la remise avant d'appliquer la loi binomiale (jamais sans remise !).`,
        ].join("<br><br>")
      ),
    ],
  },
];
