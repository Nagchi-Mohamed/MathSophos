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

export const FICHES_2BAC_EXP_S1: FicheSeedRecord[] = [
  // =========================================================================
  // 2EXP-S1-01 : Limites et continuité (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Limites et continuité",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la continuité en un point et sur un intervalle.\n- Appliquer le Théorème des Valeurs Intermédiaires (TVI) pour prouver l'existence et l'unicité d'une solution de $f(x) = 0$.\n- Déterminer l'existence et l'expression de la fonction réciproque $f^{-1}$ d'une fonction continue strictement monotone, et manipuler $\\sqrt[n]{x}$.",
    programContents:
      "- Continuité en un point, à droite/gauche et sur un intervalle (opérations, composée).\n- Image d'un intervalle / segment par une fonction continue et Théorème des Valeurs Intermédiaires (TVI).\n- Fonction réciproque $f^{-1}$ et symétrie par rapport à $y = x$.\n- Fonction racine $n$-ième $\\sqrt[n]{x}$ et puissances rationnelles $x^r$ ($r \\in \\mathbb{Q}$).",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de 2BAC PC-SVT, insister sur la maîtrise opérationnelle de la continuité, du TVI et de la fonction réciproque $\\sqrt[n]{x}$. Ne pas introduire la définition formelle avec $(\\varepsilon, \\alpha)$, ni la fonction $\\arctan$, ni la règle de L'Hôpital.",
    prerequisites: "- Limites et dérivation (1BAC Sc. Exp).",
    extensions: "- Dérivation de $f^{-1}$, suites récurrentes et fonctions logarithme/exponentielle.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quand dit-on graphiquement qu'une courbe est tracée « sans lever le crayon » autour de $x_0$ ?",
          tissageEnseignant:
            "- Définir continuité en $x_0$, continuité à droite/gauche et continuité sur un intervalle\n- Donner les théorèmes généraux (polynômes, rationnelles, $\\sqrt{u}$, opérations et composée $g \\circ f$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Continuité en un point et sur un intervalle :")}`,
          evalEnseignant: "- Faire étudier la continuité en $x_0$ d'une fonction définie par morceaux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = \\begin{cases} \\frac{\\sqrt{x + 3} - 2}{x - 1} & \\text{si } x > 1 \\\\ a x^2 + \\frac{1}{2} & \\text{si } x \\le 1 \\end{cases}$.\n` +
            "1) Calculer $\\lim_{x\\to 1^+} f(x)$ par expression conjuguée.\n" +
            "2) Déterminer $a$ pour que $f$ soit continue en $1$.\n" +
            "3) Justifier la continuité de $g(x) = \\sqrt{x^2 + 1} - \\cos x$ sur $\\mathbb{R}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Continuité d'une fonction numérique :")}`,
          `${green("1) Continuité en $x_0$ :")} $f$ est **continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ ; elle est continue en $x_0$ ssi elle est continue à droite et à gauche en $x_0$.\n` +
            `${green("2) Opérations et composition :")} Somme, produit, quotient ($v\\neq 0$) de fonctions continues sont continues. Si $f$ est continue sur $I$ et $g$ continue sur $J$ avec $f(I) \\subset J$, alors $g \\circ f$ est continue sur $I$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quel est le tableau de l'image de $[a; b]$ par une fonction croissante ou décroissante ?",
          tissageEnseignant:
            "- Déterminer l'image d'un intervalle $[a; b]$, $[a; b[$, $]a; b[$ par une fonction continue et monotone\n- Énoncer le Théorème des Valeurs Intermédiaires (TVI) pour prouver l'existence et l'unicité d'une solution de $f(x) = 0$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Image d'un intervalle et TVI :")}`,
          evalEnseignant: "- Faire appliquer le TVI sur une équation polynomiale ou irrationnelle type Bac PC/SVT",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 + 2x - 2$ sur $\\mathbb{R}$.\n` +
            "1) Montrer que $f$ est continue et strictement croissante sur $\\mathbb{R}$.\n" +
            "2) Calculer $f(0)$ et $f(1)$, puis montrer que $f(x) = 0$ admet une **unique** solution $\\alpha \\in ]0; 1[$. En déduire le signe de $f(x)$ sur $\\mathbb{R}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Image d'un intervalle et TVI :")}`,
          `${green("1) Image d'un intervalle :")} Par une fonction continue, l'image d'un intervalle est un intervalle (et celle d'un segment est un segment).\n` +
            `${green("2) Théorème des Valeurs Intermédiaires (TVI) :")} Si $f$ est continue sur $[a; b]$ et **$f(a) \\cdot f(b) < 0$**, alors il existe au moins $\\alpha \\in ]a; b[$ tel que $f(\\alpha) = 0$.\n` +
            "• Si de plus $f$ est **strictement monotone** sur $[a; b]$ (ou $I$), la solution $\\alpha$ est **unique**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la bijection réciproque de $x \\mapsto x^3$ sur $\\mathbb{R}_+$ ?",
          tissageEnseignant:
            "- Énoncer le théorème de la fonction réciproque $f^{-1}$ (propriétés graphiques et analytiques)\n- Étudier la fonction racine $n$-ième $\\sqrt[n]{x}$, ses règles de calcul et les puissances rationnelles $x^r$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Fonction réciproque $f^{-1}$ et racine $n$-ième $\\sqrt[n]{x}$ :")}`,
          evalEnseignant: "- Faire déterminer $f^{-1}(x)$ explicitement et calculer des limites avec $\\sqrt[3]{x}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $f(x) = \\sqrt{x^2 + 1}$ sur $[0; +\\infty[$. Montrer que $f$ admet une fonction réciproque $f^{-1}$ définie sur $[1; +\\infty[$ et déterminer $f^{-1}(x)$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Symétrie des courbes de f(x) = x^3 et f^{-1}(x) = cbrt(x) sur [0; 2] par rapport à y = x",
              xMin: -0.2,
              xMax: 2.5,
              yMin: -0.2,
              yMax: 2.5,
              grid: true,
              functions: [
                { expr: "x^3", label: "x^3", color: "#2563eb" },
                { expr: "x", label: "y=x", color: "#94a3b8", dashed: true },
              ],
            }) +
            "2) Simplifier $A = \\frac{\\sqrt[3]{8} \\times \\sqrt[4]{81}}{\\sqrt[6]{64}}$ et calculer $\\lim_{x\\to +\\infty} (\\sqrt[3]{x^3 + 3x^2} - x)$ (via $a^3 - b^3 = (a-b)(a^2+ab+b^2)$).",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonction réciproque et racine $n$-ième :")}`,
          `${green("1) Théorème de la fonction réciproque :")} Si $f$ est continue et strictement monotone sur $I$, elle admet une fonction réciproque $f^{-1}$ définie sur $J = f(I)$, continue, de même sens de variation, dont la courbe $\\mathcal{C}_{f^{-1}}$ est symétrique de $\\mathcal{C}_f$ par rapport à $y = x$.\n` +
            `${green("2) Racine $n$-ième ($n \\in \\mathbb{N}^*$) :")} Pour $x \\ge 0, y \\ge 0$ : $y = \\sqrt[n]{x} \\iff y^n = x$. Pour $x > 0$ et $r = \\frac{p}{q} \\in \\mathbb{Q}$ : $x^{p/q} = \\sqrt[q]{x^p}$.\n` +
            "• Règles : $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$ ; $(\\sqrt[n]{a})^p = \\sqrt[n]{a^p}$ ; $\\sqrt[n]{\\sqrt[p]{a}} = \\sqrt[np]{a}$ ; $\\lim_{x\\to +\\infty} \\sqrt[n]{x} = +\\infty$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to 1} \\frac{\\sqrt[3]{x} - 1}{x - 1}$ et résoudre dans $\\mathbb{R}_+$ : $\\sqrt[3]{x} - 3\\sqrt[6]{x} + 2 = 0$.`,
          `${blue("Exercice 2 :")} Soit $f(x) = x^2 - 2x + 3$ sur $[1; +\\infty[$. Montrer que $f$ réalise une bijection de $[1; +\\infty[$ sur $J$ à déterminer et calculer $f^{-1}(x)$.`,
          `${blue("Exercice 3 :")} Montrer que l'équation $x^3 + x - 3 = 0$ admet une unique solution $\\alpha \\in ]1; 2[$, puis encadrer $\\alpha$ à $0{,}25$ près.`,
          `${red("Points de vigilance :")} En 2BAC PC-SVT, ne pas introduire $\\arctan$, la définition $(\\varepsilon, \\alpha)$ ou la règle de L'Hôpital.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-02 : Dérivation et étude de fonctions (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et étude de fonctions",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée d'une fonction composée $(g\\circ f)'$ et de la fonction réciproque $(f^{-1})'$.\n- Étudier les branches infinies, la concavité, les points d'inflexion et les éléments de symétrie.\n- Utiliser le signe de $f'(x)$ et le TVI dans l'étude de fonctions.",
    programContents:
      "- Rappels sur la dérivabilité en $a$ (tangente, demi-tangentes, dérivabilité implique continuité).\n- Dérivée d'une fonction composée $(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$, dérivée de $f^{-1}$ et dérivée de $\\sqrt[n]{u(x)}$ ($u > 0$).\n- Concavité, points d'inflexion ($f''$) et plan complet d'étude de fonction (avec TVI).",
    pedagogicalGuidelines:
      "ATTENTION selon les Orientations Pédagogiques de 2BAC PC-SVT : le théorème de Rolle, le TAF et l'IAF sont STRICTEMENT HORS PROGRAMME en PC/SVT (réservés aux SM) ! Ne jamais les mentionner ni les utiliser.",
    prerequisites: "- Limites et continuité (2BAC), dérivation (1BAC Sc. Exp).",
    extensions: "- Étude complète des fonctions $\\ln$ et $\\exp$ à l'Examen National PC/SVT.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $\\sqrt{x}$ et que se passe-t-il en $0^+$ ?",
          tissageEnseignant:
            "- Consolider la dérivabilité en un point (interprétation géométrique des limites finie et infinie du taux d'accroissement)\n- Établir la dérivation d'une fonction composée $(g \\circ f)'$ et celle de $\\sqrt[n]{u(x)}$ ($u > 0$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Rappels et dérivée d'une fonction composée :")}`,
          evalEnseignant: "- Faire étudier la dérivabilité en $x_0$ et calculer la dérivée de fonctions avec $\\sqrt[n]{u}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $f(x) = (x - 1)\\sqrt{x - 1}$ sur $[1; +\\infty[$. Étudier la dérivabilité de $f$ à droite en $1$ et interpréter.\n` +
            "2) Même question en $2^+$ pour $g(x) = \\sqrt{x^2 - 4}$.\n" +
            "3) Calculer $h'(x)$ pour $h(x) = \\sqrt[3]{x^2 + 1}$ sur $\\mathbb{R}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivabilité et dérivée d'une fonction composée :")}`,
          `${green("1) Dérivabilité en $a$ :")} Toute fonction dérivable en $a$ est continue en $a$ (la réciproque est fausse). Si $\\lim_{x\\to a^+} \\frac{f(x)-f(a)}{x-a} = \\pm\\infty$, $\\mathcal{C}_f$ admet une demi-tangente verticale en $(a; f(a))$.\n` +
            `${green("2) Dérivée d'une composée :")} $(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$. En particulier, si $u$ est dérivable et $u(x) > 0$ :\n` +
            "$$(\\sqrt[n]{u})'(x) = \\frac{u'(x)}{n\\, (\\sqrt[n]{u(x)})^{n-1}} \\qquad \\text{et} \\qquad (u^r)' = r\\, u'\\, u^{r-1} \\; (r \\in \\mathbb{Q})$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment relier le coefficient directeur de la tangente à $\\mathcal{C}_{f^{-1}}$ à celui de $\\mathcal{C}_f$ ?",
          tissageEnseignant:
            "- Démontrer la formule $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ lorsque $f'(x_0) \\neq 0$ (et demi-tangente verticale si $f'(x_0) = 0$)\n- Traiter des applications classiques d'Examen National sur $(f^{-1})'$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Dérivée de la fonction réciproque $f^{-1}$ :")}`,
          evalEnseignant: "- Faire calculer $(f^{-1})'(y_0)$ et écrire l'équation de la tangente à $\\mathcal{C}_{f^{-1}}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 + x - 2$ sur $\\mathbb{R}$.\n` +
            "1) Montrer que $f$ admet une fonction réciproque $f^{-1}$ définie sur $\\mathbb{R}$.\n" +
            "2) Calculer $f(1)$, en déduire que $f^{-1}$ est dérivable en $0$ et calculer $(f^{-1})'(0)$.\n" +
            "3) Écrire l'équation de la tangente à $\\mathcal{C}_{f^{-1}}$ au point d'abscisse $0$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Dérivabilité de la fonction réciproque :")}`,
          `${green("Théorème :")} Soit $f$ continue et strictement monotone sur $I$, et $y_0 = f(x_0)$ ($x_0 \\in I$).\n` +
            "Si $f$ est dérivable en $x_0$ et **$f'(x_0) \\neq 0$**, alors $f^{-1}$ est dérivable en $y_0$ et :\n" +
            "$$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'(f^{-1}(y_0))}$$\n" +
            "• Plus généralement, si $f$ est dérivable sur $I$ et $\\forall x \\in I, f'(x)\\neq 0$, alors $(f^{-1})'(y) = \\frac{1}{f'(f^{-1}(y))}$ sur $J = f(I)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment savoir si une courbe tourne sa concavité vers les $y$ positifs ou négatifs ?",
          tissageEnseignant:
            "- Consolider branches infinies, concavité ($f''$), points d'inflexion et axes/centres de symétrie\n- Conduire une étude complète incluant TVI + réciproque + tracé de $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Concavité, inflexion et plan d'étude complet :")}`,
          evalEnseignant: "- Faire étudier une fonction irrationnelle avec demi-tangente, asymptote oblique et point d'inflexion",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x - \\sqrt{x^2 - 1}$ sur $D_f = ]-\\infty; -1] \\cup [1; +\\infty[$.\n` +
            "1) Étudier la dérivabilité en $1^+$ et les limites en $\\pm\\infty$ (asymptotes $y = 0$ en $+\\infty$ et $y = 2x$ en $-\\infty$).\n" +
            "2) Étudier les variations et tracer $\\mathcal{C}_f$ puis $\\mathcal{C}_{f^{-1}}$ sur $[1; +\\infty[$ dans le même repère.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Plan d'étude complet (PC/SVT) :")}`,
          `${green("Récapitulatif méthodologique :")}\n` +
            "1. Domaine $D_f$, symétries éventuelles, limites aux bornes et **branches infinies**.\n" +
            "2. Dérivabilité sur $D_f$ (attention aux bornes de racines !), calcul et signe de **$f'(x)$**, **tableau de variations**.\n" +
            "3. **Concavité et points d'inflexion** via le signe de $f''(x)$.\n" +
            "4. Application éventuelle du **TVI** et tracé de $\\mathcal{C}_f$ (et $\\mathcal{C}_{f^{-1}}$ par symétrie par rapport à $y = x$).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $f'(x)$ pour $f(x) = (x^2 - 1)\\sqrt{x + 2}$ sur $]-2; +\\infty[$ et étudier la dérivabilité en $(-2)^+$.`,
          `${blue("Exercice 2 :")} Soit $g(x) = \\frac{x^3}{x^2 + 1}$. Montrer que $g$ est bijective de $\\mathbb{R}$ sur $\\mathbb{R}$, puis calculer $(g^{-1})'(\\frac{1}{2})$ et $(g^{-1})'(0)$.`,
          `${blue("Exercice 3 :")} Étudier la concavité et les points d'inflexion de $h(x) = x^4 - 6x^2 + 2x - 1$.`,
          `${red("Points de vigilance :")} En 2BAC PC-SVT, ne JAMAIS utiliser le théorème de Rolle, le TAF ou l'IAF (strictement hors programme).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-03 : Les suites numériques (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la monotonie, le caractère borné et la convergence d'une suite.\n- Calculer la limite d'une suite à l'aide des suites de référence ($q^n, n^\\alpha$) et des critères de convergence.\n- Étudier une suite récurrente $u_{n+1} = f(u_n)$ via une suite auxiliaire (arithmétique/géométrique) et via $f(l)=l$.",
    programContents:
      "- Limites de référence ($n^p$, $\\sqrt{n}$, $\\frac{1}{n^p}$, $q^n$) et opérations.\n- Critères de convergence : théorèmes de comparaison et des gendarmes ; convergence de toute suite croissante majorée (ou décroissante minorée).\n- Suites récurrentes $u_{n+1} = f(u_n)$ avec $f$ continue ($f(\\ell) = \\ell$), suites auxiliaires $v_n$ et majoration du type $|u_{n+1} - \\ell| \\le k |u_n - \\ell|$ par récurrence.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, privilégier la méthode typique de l'Examen National (encadrement + monotonie par récurrence + suite auxiliaire ou $u_{n+1} - \\ell$ par inégalité directe). Ne pas aborder les suites adjacentes ni l'IAF.",
    prerequisites: "- Suites (1BAC Sc. Exp), continuité et dérivation (2BAC S1).",
    extensions: "- Étude de suites couplées à une fonction $\\ln / \\exp$ ou une intégrale.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Que vaut $\\lim_{n\\to+\\infty} (0{,}7)^n$, $\\lim (1{,}2)^n$ et $\\lim (-2)^n$ ?",
          tissageEnseignant:
            "- Donner la limite des suites de référence ($n^p, \\frac{1}{n^p}, q^n$ selon $q$)\n- Énoncer les critères de comparaison, d'encadrement et la convergence monotone (sans preuve abstraite)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limite d'une suite et critères de convergence :")}`,
          evalEnseignant: "- Faire calculer des limites de suites explicites et prouver une convergence par encadrement ou monotonie",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer la limite des suites :\n` +
            "1) $u_n = \\frac{3^n - 2^n}{3^n + 2^n}$ ; $\\qquad$ 2) $v_n = \\frac{2n + (-1)^n}{n + 1}$ ;\n" +
            "3) $w_n = \\sqrt{n^2 + 3n} - n$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites des suites de référence et convergence :")}`,
          `${green("1) Limite de $(q^n)$ ($q\\in\\mathbb{R}$) :")} Si $q > 1$, $\\lim q^n = +\\infty$ ; si $q = 1$, $\\lim q^n = 1$ ; si **$|q| < 1$**, **$\\lim q^n = 0$** ; si $q \\le -1$, pas de limite.\n` +
            `${green("2) Théorèmes de convergence :")}\n` +
            "• **Gendarmes :** si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$.\n" +
            "• **Convergence monotone :** toute suite croissante majorée (ou décroissante minorée) est **convergente**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "4 h",
        planification: makePlanif({
          warmup: "- Comment exploiter le tableau de variations de $f$ pour étudier $u_{n+1} = f(u_n)$ ?",
          tissageEnseignant:
            "- Traiter les deux modèles incontournables de l'Examen National PC/SVT :\n  1) Suite homographique via suite auxiliaire $v_n$ géométrique/arithmétique\n  2) Suite $u_{n+1} = f(u_n)$ avec $f$ continue ($f(\\ell) = \\ell$ ou récurrence $u_{n+1} - \\ell \\le k(u_n - \\ell)$)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Suites récurrentes $u_{n+1} = f(u_n)$ et méthode de l'Examen National :")}`,
          evalEnseignant: "- Faire résoudre un exercice complet type Examen National PC/SVT",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 2}$.\n` +
            "1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; 1 < u_n \\le 2$.\n" +
            "2) Étudier $u_{n+1} - u_n$ et en déduire que $(u_n)$ est décroissante et convergente.\n" +
            "3) Soit $v_n = \\frac{u_n - 2}{u_n + 1}$. Montrer que $(v_n)$ est géométrique, exprimer $u_n$ en fonction de $n$ et calculer $\\lim u_n$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites récurrentes $u_{n+1} = f(u_n)$ :")}`,
          `${green("1) Cas où $f$ est continue :")} Si $(u_n)$ converge vers $\\ell \\in I$ et $f(I) \\subset I$ avec $f$ continue sur $I$, alors **$\\ell$ est solution de $f(x) = x$**.\n` +
            `${green("2) Théorème $v_n = f(u_n)$ :")} Si $\\lim u_n = \\ell$ et $f$ continue en $\\ell$, alors $\\lim f(u_n) = f(\\ell)$.\n` +
            `${green("3) Majoration géométrique directe :")} Si $|u_{n+1} - \\ell| \\le k |u_n - \\ell|$ ($0<k<1$), alors $|u_n - \\ell| \\le k^n |u_0 - \\ell|$, donc $\\lim u_n = \\ell$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Soit $u_0 = \\frac{1}{2}$ et $u_{n+1} = \\frac{2u_n}{1 + u_n^2}$. Montrer $0 < u_n < 1$, que $(u_n)$ est croissante et calculer sa limite.`,
          `${blue("Exercice 2 :")} Soit $u_0 = 0$ et $u_{n+1} = \\frac{1}{3}u_n + 2$. Utiliser $v_n = u_n - 3$ pour trouver $\\lim u_n$.`,
          `${blue("Exercice 3 (Couplage fonction/suite) :")} Soit $f(x) = \\sqrt{x+2}$ sur $[0; +\\infty[$, $u_0 = 1$, $u_{n+1} = f(u_n)$. Montrer $u_n \\le 2$, puis $|u_{n+1} - 2| \\le \\frac{1}{3}|u_n - 2|$ sans IAF (par expression conjuguée) et conclure.`,
          `${red("Points de vigilance :")} En PC/SVT, ne pas utiliser l'IAF ni les suites adjacentes.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-04 : Fonctions logarithmes (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser les propriétés algébriques, équations/inéquations et dérivée de $\\ln$.\n- Connaître et appliquer les limites usuelles de $\\ln$ ($\\lim_{x\\to 0^+} x\\ln x = 0$, $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$, etc.).\n- Utiliser le logarithme décimal $\\log$ (applications en chimie pH / physique dB).",
    programContents:
      "- Définition de $\\ln$, propriétés algébriques, équations et inéquations.\n- Dérivée de $\\ln(u(x))$ et limites fondamentales ($\\frac{\\ln x}{x^n}, x^n\\ln x, \\frac{\\ln(1+x)}{x}, \\frac{\\ln x}{x-1}$).\n- Étude de fonctions avec $\\ln$ (schéma National : fonction auxiliaire $g$ puis $f$) et logarithme décimal $\\log$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, entraîner intensivement les élèves à la structure du Grand Problème d'Analyse de l'Examen National (Partie I : étude de $g(x)$ pour en déduire son signe via extremum ou TVI ; Partie II : étude de $f(x)$ et tracé ; Partie III : suite $u_{n+1} = f(u_n)$).",
    prerequisites: "- Continuité et dérivation (2BAC PC/SVT S1).",
    extensions: "- Fonctions exponentielles, primitives et chimie ($\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Résoudre $e^x = 1$ ou rappeler quelle primitive de $\\frac{1}{x}$ s'annule en $1$",
          tissageEnseignant:
            "- Définir $\\ln$ sur $]0; +\\infty[$, ses propriétés algébriques et le nombre $e$\n- Résoudre des équations et inéquations logarithmiques en veillant au domaine d'étude",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition, propriétés et équations avec $\\ln$ :")}`,
          evalEnseignant: "- Faire résoudre des équations/inéquations du 2nd degré en $\\ln x$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre dans $\\mathbb{R}$ :\n` +
            "1) $\\ln(x - 2) + \\ln(x + 1) = \\ln(4)$ ; $\\qquad$ 2) $(\\ln x)^2 - 2\\ln x - 3 \\le 0$.\n" +
            "3) En chimie, une solution a $[\\text{H}_3\\text{O}^+] = 2{,}5\\times 10^{-4}\\text{ mol/L}$. Exprimer son $\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction logarithme népérien $\\ln$ et décimal $\\log$ :")}`,
          `${green("1) Propriétés algébriques ($a, b > 0, r \\in \\mathbb{Q}$) :")} $\\ln(1)=0, \\ln(e)=1$ ; $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln(\\frac{a}{b}) = \\ln a - \\ln b$ ; $\\ln(a^r) = r\\ln a$.\n` +
            `${green("2) Ordre :")} $\\ln$ est strictement croissante sur $]0; +\\infty[$ ($\\ln a = \\ln b \\iff a=b$ ; $\\ln x > 0 \\iff x > 1$).\n` +
            `${green("3) Logarithme décimal :")} $\\log(x) = \\frac{\\ln x}{\\ln 10}$ ($\log(10^n) = n$).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la limite de $\\frac{\\ln x}{x}$ lorsque $x \\to +\\infty$ ?",
          tissageEnseignant:
            "- Énoncer et utiliser les limites de référence et la dérivée de $\\ln|u|$\n- Conduire une étude complète type Examen National (fonction auxiliaire $g$ + fonction principale $f$ + asymptote + tracé)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites usuelles, dérivée et problème de synthèse :")}`,
          evalEnseignant: "- Faire rédiger un problème complet avec fonction auxiliaire $g$",
        }),
        tissageEvaluation: [
          `${red("Activité (Problème type National) :")} Partie I : Soit $g(x) = x^2 - 1 + 2\\ln x$ sur $]0; +\\infty[$. Étudier les variations de $g$, calculer $g(1)$ et en déduire le signe de $g(x)$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x - 1 - 2(ln x)/x et asymptote oblique y = x - 1",
              xMin: 0.1,
              xMax: 6,
              yMin: -2,
              yMax: 5.5,
              grid: true,
              functions: [
                { expr: "x - 1 - 2*ln(x)/x", label: "Cf", color: "#2563eb" },
                { expr: "x - 1", label: "y=x-1", color: "#dc2626", dashed: true },
              ],
            }) +
            "Partie II : Soit $f(x) = x - 1 - \\frac{2\\ln x}{x}$ sur $]0; +\\infty[$. Calculer les limites en $0^+$ et $+\\infty$, vérifier $f'(x) = \\frac{g(x)}{x^2}$, montrer que $y = x - 1$ est asymptote et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites usuelles et dérivation avec $\\ln$ :")}`,
          `${green("1) Limites fondamentales ($n \\in \\mathbb{N}^*$) :")}\n` +
            "• $\\lim_{x\\to +\\infty} \\ln x = +\\infty$ ; $\\lim_{x\\to 0^+} \\ln x = -\\infty$.\n" +
            "• **$\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^n} = 0$** ; **$\\lim_{x\\to 0^+} x^n \\ln x = 0$** ; **$\\lim_{x\\to 1} \\frac{\\ln x}{x-1} = 1$** ; **$\\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = 1$**.\n" +
            `${green("2) Dérivation :")} $(\\ln x)' = \\frac{1}{x}$ ($x>0$) ; $(\\ln|u|)' = \\frac{u'}{u}$ ($u\\neq 0$).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to +\\infty} \\frac{\\ln(x+1)}{\\sqrt{x}}$ et $\\lim_{x\\to 0^+} \\sqrt{x}\\ln x$.`,
          `${blue("Exercice 2 :")} Résoudre $\\ln(2x - 1) \\ge \\ln(x + 3)$ puis $\\ln(x^2 - 3) = \\ln(2x)$.`,
          `${blue("Exercice 3 (National) :")} Étudier $f(x) = (x - 1)\\ln(x - 1) - (x - 1)$ sur $]1; +\\infty[$ (limite en $1^+$, branche parabolique de direction $(Oy)$ en $+\\infty$, variations).`,
          `${red("Points de vigilance :")} Toujours déterminer le domaine d'existence AVANT d'appliquer les formules algébriques de $\\ln$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-05 : Fonctions exponentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la fonction $\\exp(x) = e^x$, ses propriétés algébriques et équations/inéquations.\n- Appliquer les limites usuelles ($\\lim_{x\\to +\\infty}\\frac{e^x}{x^n} = +\\infty$, $\\lim_{x\\to -\\infty} x^n e^x = 0$) et $(e^u)' = u'e^u$.\n- Connaître $a^x = e^{x\\ln a}$.",
    programContents:
      "- Fonction exponentielle népérienne $\\exp(x) = e^x$ : définition comme réciproque de $\\ln$, propriétés algébriques, signe strictement positif.\n- Dérivée $(e^{u(x)})' = u'(x)e^{u(x)}$ et limites usuelles ($\\frac{e^x}{x^n}, x^n e^x, \\frac{e^x-1}{x}$).\n- Étude complète de fonctions exponentielles (sujets National PC/SVT) et exponentielle de base $a$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare directement au Problème d'Analyse de l'Examen National PC/SVT (fonction auxiliaire + étude de $f(x)$ avec $e^x$ ou $e^{-x}$ + TVI + tangente/concavité). Pas de fonctions hyperboliques formelles.",
    prerequisites: "- Fonctions logarithmes (2BAC PC/SVT S1).",
    extensions: "- Primitives, intégrales, équations différentielles et nombres complexes ($e^{i\\theta}$).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Que vaut $\\ln(e^x)$ pour tout $x \\in \\mathbb{R}$ ?",
          tissageEnseignant:
            "- Définir $\\exp$ comme bijection réciproque de $\\ln$\n- Établir toutes les propriétés algébriques, la dérivée $(e^u)' = u'e^u$ et la fonction $a^x = e^{x\\ln a}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propriétés algébriques et dérivée de $\\exp$ :")}`,
          evalEnseignant: "- Faire résoudre des équations/inéquations avec $e^x$ et calculer des dérivées",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{R}$ : $e^{2x} - 5e^x + 6 = 0$ et $e^{1 - 2x} > 1$.\n` +
            "2) Calculer $f'(x)$ pour $f_1(x) = (2x - 1)e^{-x}$ et $f_2(x) = \\frac{e^x - 1}{e^x + 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction exponentielle $\\exp$ et base $a$ :")}`,
          `${green("1) Définition et propriétés :")} $y = e^x \\iff x = \\ln y$ ($x\\in\\mathbb{R}, y>0$). $\\forall x \\in \\mathbb{R},\\; e^x > 0$.\n` +
            "• $e^{a+b} = e^a e^b$ ; $e^{-a} = \\frac{1}{e^a}$ ; $(e^a)^r = e^{ra}$ ; $e^a = e^b \\iff a = b$.\n" +
            `${green("2) Dérivées et base $a > 0$ :")} $(e^x)' = e^x$ ; $(e^u)' = u' e^u$ ; $a^x = e^{x\\ln a}$ et $(a^x)' = (\\ln a) a^x$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle fonction l'emporte en $+\\infty$ entre $e^x$ et $x^{10}$ ?",
          tissageEnseignant:
            "- Présenter les limites usuelles de $\\exp$ et la levée des FI en $\\pm\\infty$ par factorisation de $e^x$ ou $x$\n- Traiter un problème complet type Examen National PC/SVT",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites usuelles et problème type Examen National :")}`,
          evalEnseignant: "- Faire étudier une fonction exponentielle et déterminer ses branches infinies",
        }),
        tissageEvaluation: [
          `${red("Activité (National PC) :")} Partie I : $g(x) = 1 - (x + 1)e^x$ sur $\\mathbb{R}$. Montrer que $g(x) \\le 0$ sur $\\mathbb{R}_+$ et $g(x) \\ge 0$ sur $\\mathbb{R}_-$.\n` +
            "Partie II : $f(x) = x - 1 + (2 - x)e^x$ (ou $f(x) = (x^2 - 2x)e^{-x}$). Calculer les limites en $+\\infty$ et $-\\infty$, déterminer la branche parabolique en $-\\infty$, dresser le tableau de variations et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites de référence avec $\\exp$ :")}`,
          `${green("Les 5 limites à connaître ($n \\in \\mathbb{N}^*$) :")}\n` +
            "• $\\lim_{x\\to +\\infty} e^x = +\\infty$ $\\quad$ • $\\lim_{x\\to -\\infty} e^x = 0$\n" +
            "• **$\\lim_{x\\to +\\infty} \\frac{e^x}{x^n} = +\\infty$** $\\quad$ • **$\\lim_{x\\to -\\infty} x^n e^x = 0$** $\\quad$ • **$\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to +\\infty} (e^{2x} - 3e^x + x)$ et $\\lim_{x\\to -\\infty} (x^2 + 1)e^x$.`,
          `${blue("Exercice 2 :")} Étudier $f(x) = x + \\frac{e^x - 1}{e^x + 1}$ sur $\\mathbb{R}$ (centre de symétrie $O$, asymptotes obliques $y=x+1$ en $+\\infty$ et $y=x-1$ en $-\\infty$).`,
          `${blue("Exercice 3 :")} Résoudre $3^x = 27$ et $2^{x+1} - 4 < 0$.`,
          `${red("Points de vigilance :")} Bien vérifier le signe dans $\\lim_{x\\to -\\infty} x^n e^x = 0$ (si $x\\to +\\infty$, utiliser $e^{-x} = \\frac{1}{e^x}$ et $\\lim_{x\\to +\\infty} x^n e^{-x} = 0$).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-06 : Fonctions primitives (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions primitives",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Déterminer les fonctions primitives d'une fonction continue sur un intervalle.\n- Reconnaître les formes usuelles ($u'u^n$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{\\sqrt{u}}$) et trouver la primitive vérifiant $F(x_0) = y_0$.",
    programContents:
      "- Définition d'une primitive et théorème d'existence sur un intervalle pour toute fonction continue.\n- Ensemble des primitives $F + C$ et unicité sous condition initiale $F(x_0) = y_0$.\n- Tableau des primitives usuelles et formes composées ($u'u^r$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{\\sqrt{u}}$, trigonométriques).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, ce chapitre prépare directement au calcul intégral du S2. Insister sur la reconnaissance des formes $u' \\cdot f(u)$ et sur la vérification systématique par dérivation inverse. Pas de changement de variable général (SM).",
    prerequisites: "- Dérivation, $\\ln$ et $\\exp$ (2BAC PC/SVT S1).",
    extensions: "- Calcul intégral et équations différentielles (2BAC PC/SVT S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Trouver deux fonctions différentes ayant pour dérivée $2x + 3$",
          tissageEnseignant:
            "- Définir une primitive, énoncer l'existence pour toute fonction continue et la différence constante entre deux primitives\n- Dresser le tableau des primitives usuelles et résoudre la condition $F(x_0) = y_0$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Définition, unicité à une constante près et primitives usuelles :")}`,
          evalEnseignant: "- Faire déterminer des primitives directes avec constante $C$ fixée par $F(x_0) = y_0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer une primitive sur $I$, puis celle vérifiant la condition donnée :\n` +
            "1) $f(x) = 3x^2 - \\frac{2}{x^2} + 5$ sur $]0; +\\infty[$ avec $F(1) = 4$ ;\n" +
            "2) $g(x) = \\cos(2x) - 3\\sin x$ sur $\\mathbb{R}$ avec $G(0) = 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Définition et primitives usuelles :")}`,
          `${green("1) Théorème fondamental :")} Toute fonction continue sur un intervalle $I$ admet des primitives sur $I$. Si $F$ est une primitive de $f$ sur $I$, toutes les autres sont de la forme **$F + C$** ($C \\in \\mathbb{R}$), et il en existe une **unique** vérifiant $F(x_0) = y_0$.`,
          `<table class="fiche-table"><thead><tr><th>Fonction $f$</th><th>Primitive $F$ ($+ C$)</th><th>Fonction $f$</th><th>Primitive $F$ ($+ C$)</th></tr></thead><tbody>` +
            `<tr><td>$x^r$ ($r\\in\\mathbb{Q}\\setminus\\{-1\\}$)</td><td>$\\frac{x^{r+1}}{r+1}$</td><td>$\\frac{1}{x}$</td><td>$\\ln|x|$</td></tr>` +
            `<tr><td>$e^{ax}$ ($a\\neq 0$)</td><td>$\\frac{1}{a}e^{ax}$</td><td>$\\frac{1}{2\\sqrt{x}}$</td><td>$\\sqrt{x}$</td></tr>` +
            `<tr><td>$\\cos(ax+b)$</td><td>$\\frac{1}{a}\\sin(ax+b)$</td><td>$\\sin(ax+b)$</td><td>$-\\frac{1}{a}\\cos(ax+b)$</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $(x^2+1)^4$ et de $\\ln(e^x+1)$ ?",
          tissageEnseignant:
            "- Entraîner à repérer $u'(x)$ devant $u^r$, $\\frac{1}{u}$, $\\frac{1}{\\sqrt{u}}$ ou $e^u$\n- Traiter des ajustements multiplicatifs de constantes et décompositions simples",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Primitives des fonctions composées ($u'\\cdot f(u)$) :")}`,
          evalEnseignant: "- Faire identifier le bloc $u(x)$ et son facteur $u'(x)$ sur 5 fonctions types Bac",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer une primitive sur $I$ de :\n` +
            "1) $f_1(x) = x(x^2 + 3)^5$ sur $\\mathbb{R}$ ; $\\qquad$ 2) $f_2(x) = \\frac{x}{\\sqrt{x^2 + 1}}$ sur $\\mathbb{R}$ ;\n" +
            "3) $f_3(x) = \\frac{e^{2x}}{e^{2x} + 1}$ sur $\\mathbb{R}$ ; $\\qquad$ 4) $f_4(x) = \\frac{\\ln x}{x}$ sur $]0; +\\infty[$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Tableau des primitives des formes $u'\\cdot f(u)$ :")}`,
          `<table class="fiche-table"><thead><tr><th>Forme reconnue</th><th>Primitive ($+ C$)</th><th>Condition sur $I$</th></tr></thead><tbody>` +
            `<tr><td>$u' \\cdot u^r$ ($r\\neq -1$)</td><td>$\\frac{u^{r+1}}{r+1}$</td><td>Selon signe/nullité de $u$</td></tr>` +
            `<tr><td>$\\frac{u'}{u}$</td><td>$\\ln|u|$</td><td>$u$ ne s'annule pas sur $I$</td></tr>` +
            `<tr><td>$\\frac{u'}{\\sqrt{u}}$</td><td>$2\\sqrt{u}$</td><td>$u(x) > 0$ sur $I$</td></tr>` +
            `<tr><td>$u'\\, e^u$</td><td>$e^u$</td><td>$u$ dérivable sur $I$</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Trouver une primitive de $f(x) = \\frac{2x + 1}{x^2 + x + 1}$ sur $\\mathbb{R}$ et de $g(x) = \\tan x = \\frac{\\sin x}{\\cos x}$ sur $]-\\frac{\\pi}{2}; \\frac{\\pi}{2}[$.`,
          `${blue("Exercice 2 :")} Vérifier que $H(x) = (x - 1)e^x$ est une primitive de $h(x) = x e^x$ sur $\\mathbb{R}$.`,
          `${blue("Exercice 3 :")} Déterminer la primitive $F$ de $f(x) = \\frac{1}{x\\ln x}$ sur $]1; +\\infty[$ telle que $F(e) = 2$.`,
          `${red("Points de vigilance :")} Toujours contrôler la réponse en redérivant $F'(x)$ et vérifier l'intervalle $I$ (ne pas utiliser $\\frac{u'}{1+u^2} \\to \\arctan u$ en PC/SVT sauf indication).`,
        ].join("<br><br>")
      ),
    ],
  },
];
