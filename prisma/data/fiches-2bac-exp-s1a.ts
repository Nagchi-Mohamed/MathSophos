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

export const FICHES_2BAC_EXP_S1A: FicheSeedRecord[] = [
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
          warmup: "- Quelle est l'égalité traduisant que $f$ est continue en $x_0 = 2$ ?",
          tissageEnseignant:
            "- Définir continuité en $x_0$, à droite/gauche et sur un intervalle (polynômes, rationnelles, $\\sqrt{u}$, composée)\n- Déterminer l'image d'un intervalle $f(I)$ (tableau de variations)\n- Énoncer et appliquer le **TVI** et le corollaire d'unicité pour $f(x) = 0$ ou $f(x) = k$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Continuité en un point et sur un intervalle :")}\n${red("II. Image d'un intervalle et Théorème des Valeurs Intermédiaires (TVI) :")}`,
          evalEnseignant:
            "- Faire vérifier la continuité en un point de raccordement et montrer l'unicité de $\\alpha$ solution de $f(x)=0$ sur $[a; b]$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{si } x \\neq 3 \\\\ a & \\text{si } x = 3 \\end{cases}$. Quelle valeur donner à $a$ pour que $f$ soit continue en $3$ ?\n` +
            "2) Soit $g(x) = x^3 + 2x - 4$. Calculer $g(1)$ et $g(2)$, étudier le sens de variation de $g$, puis conclure sur le nombre de solutions de $g(x) = 0$ dans $[1; 2]$.",
          `${red("Application 1 :")} 1) Étudier la continuité en $x_0 = 1$ de $h(x) = \\begin{cases} \\frac{\\sqrt{x+3}-2}{x-1} & \\text{si } x > 1 \\\\ \\frac{1}{4}x^2 & \\text{si } x \\le 1 \\end{cases}$.\n` +
            "2) Montrer que l'équation $x^3 + x - 3 = 0$ admet une unique solution $\\alpha \\in ]1; 2[$, et l'encadrer à $0{,}25$ près par dichotomie.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Continuité d'une fonction :")}`,
          "• **$f$ est continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ *(soit $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$)*.\n" +
            "• **Continuité usuelle :** Polynômes, $\\sin, \\cos$ sur $\\mathbb{R}$ ; rationnelles sur $D_f$ ; $\\sqrt{u}$ là où $u$ est continue et $u \\ge 0$ ; composée $g\\circ f$ de deux fonctions continues.\n" +
            "• **Image d'un intervalle $[a; b]$ par $f$ continue et monotone :** $[f(a); f(b)]$ si $f$ croissante, $[f(b); f(a)]$ si $f$ décroissante *(et pour un intervalle ouvert $]a; b[$, on remplace par les limites aux bornes)*.",
          `${red("II. Théorème des Valeurs Intermédiaires (TVI) :")}`,
          "• **Existence :** Si $f$ est **continue** sur $[a; b]$ et si $f(a) \\times f(b) \\le 0$, l'équation $f(x) = 0$ admet **au moins** une solution dans $[a; b]$.\n" +
            "• **Unicité :** Si de plus $f$ est **strictement monotone** sur $[a; b]$ (ou $I$) et $f(a)\\cdot f(b) < 0$, alors il existe une **unique** solution $\\alpha \\in ]a; b[$ telle que $f(\\alpha) = 0$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Si $y = x^2 + 1$ ($x \\ge 0$), exprimer $x$ en fonction de $y$",
          tissageEnseignant:
            "- Énoncer le théorème de la fonction réciproque $f^{-1}$, ses propriétés (continuité, même sens de variation, symétrie par rapport à $y = x$)\n- Introduire $\\sqrt[n]{x}$ et les puissances rationnelles $x^r$ ($r \\in \\mathbb{Q}$), et calculer des limites irrationnelles d'ordre $3$ ou $n$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Fonction réciproque $f^{-1}$ :")}\n${red("IV. Racine $n$-ième $\\sqrt[n]{x}$ et puissances rationnelles :")}`,
          evalEnseignant:
            "- Faire déterminer $J = f(I)$ et $f^{-1}(x)$, simplifier des radicaux d'ordre $n$ et lever des F.I. avec $\\sqrt[3]{x}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^2 - 2x + 3$ sur $I = [1; +\\infty[$.` +
            ggbBlock({
              type: "plot",
              caption: "Symétrie de C_f (x^2 - 2x + 3 sur [1,+inf[) et C_{f^-1} par rapport à y = x",
              xMin: -0.5,
              xMax: 6,
              yMin: -0.5,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "x^2 - 2*x + 3", label: "f(x)", color: "#2563eb", domain: [1, 3.5] },
                { expr: "1 + sqrt(x - 2)", label: "f^-1(x)", color: "#dc2626", domain: [2, 6] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
            }) +
            "1) Montrer que $f$ est continue et strictement croissante sur $[1; +\\infty[$ et préciser $J = f(I)$.\n" +
            "2) Résoudre $y = (x-1)^2 + 2$ pour exprimer $f^{-1}(y)$ sur $J$.",
          `${red("Application 2 :")} 1) Résoudre $\\sqrt[3]{2x + 1} = 3$ et comparer $\\sqrt[3]{5}$ et $\\sqrt{3}$ (mettre au même exposant $6$).\n` +
            "2) Calculer $\\lim_{x\\to 1} \\frac{\\sqrt[3]{x} - 1}{x - 1}$ et $\\lim_{x\\to +\\infty} \\left(\\sqrt[3]{x^3 + 2x^2} - x\\right)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonction réciproque $f^{-1}$ :")}`,
          "Si $f$ est **continue et strictement monotone** sur un intervalle $I$, elle admet une réciproque $f^{-1} : J = f(I) \\to I$ :\n" +
            "• $y = f(x) \\; (x \\in I) \\iff x = f^{-1}(y) \\; (y \\in J)$ ;\n" +
            "• $f^{-1}$ est **continue**, **strictement monotone de même sens** que $f$, et $\\mathcal{C}_{f^{-1}}$ est symétrique de $\\mathcal{C}_f$ par rapport à la première bissectrice $y = x$.",
          `${red("IV. Racine $n$-ième ($\\sqrt[n]{x}$) et $x^r$ ($r \\in \\mathbb{Q}$) :")}`,
          "• Pour $n \\ge 2$ et $x \\ge 0$ : $y = \\sqrt[n]{x} \\iff (y \\ge 0 \\text{ et } y^n = x)$. On note $\\sqrt[n]{x^p} = x^{\\frac{p}{n}}$ ($x > 0$).\n" +
            "• **Règles de calcul ($a,b > 0$) :** $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$ ; $\\sqrt[np]{a^p} = \\sqrt[n]{a}$ ; $\\lim_{x\\to +\\infty} \\sqrt[n]{x} = +\\infty$.\n" +
            "• **Identité cubique utile :** $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, donc $\\sqrt[3]{u} - v = \\frac{u - v^3}{\\sqrt[3]{u^2} + v\\sqrt[3]{u} + v^2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to 8} \\frac{\\sqrt[3]{x} - 2}{x - 8}$ et ordonner $\\sqrt{2}$, $\\sqrt[3]{3}$ et $\\sqrt[6]{7}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\frac{x}{x^2 + 1}$ sur $I = [1; +\\infty[$. Montrer que $f$ admet une réciproque $f^{-1}$ définie sur $J = \\left]0; \\frac{1}{2}\\right]$, et déterminer $f^{-1}(x)$.",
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
          warmup: "- Rappeler l'interprétation géométrique de $\\lim_{x\\to a^+} \\frac{f(x) - f(a)}{x - a} = +\\infty$",
          tissageEnseignant:
            "- Rappeler dérivabilité en $a$, tangentes/demi-tangentes et continuité\n- Introduire la dérivée d'une fonction composée $(g \\circ f)'$ et celle de la fonction réciproque $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$\n- En déduire les dérivées de $\\sqrt[n]{u}$ et $u^r$ ($r \\in \\mathbb{Q}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivabilité en un point, composée et réciproque $f^{-1}$ :")}\n${green("- Rappels, tangentes et demi-tangentes :")}\n${green("- Formules $(g\\circ f)'$, $(f^{-1})'$ et $(\\sqrt[n]{u})'$ :")}`,
          evalEnseignant:
            "- Faire calculer $(f^{-1})'(y_0)$ sans expliciter $f^{-1}$ et dériver avec $\\sqrt[3]{u}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 + x - 2$ sur $\\mathbb{R}$.\n` +
            "1) Montrer que $f$ réalise une bijection $\\mathbb{R} \\to \\mathbb{R}$, puis calculer $f(1)$ et $f'(1)$.\n" +
            "2) En déduire que $f^{-1}$ est dérivable en $0$ et calculer $(f^{-1})'(0)$ sans expliciter $f^{-1}$.",
          `${red("Application 1 :")} 1) Étudier la dérivabilité à droite en $0$ de $g(x) = \\sqrt[3]{x}$ et interpréter graphiquement.\n` +
            "2) Calculer la dérivée de $h(x) = \\sqrt[3]{x^2 + 1}$ et $k(x) = (x^2 + 2)^{\\frac{3}{2}}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivation composée et réciproque :")}`,
          "• **Dérivabilité en $a$ :** toute fonction dérivable en $a$ est continue en $a$. Si $f'_d(a) = \\pm\\infty$, demi-tangente verticale en $(a; f(a))$.\n" +
            "• **Composée :** $(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$.\n" +
            "• **Réciproque $f^{-1}$ :** Si $f$ est bijective, dérivable en $x_0$ avec **$f'(x_0) \\neq 0$**, alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et **$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$** *(si $f'(x_0)=0$, tangente verticale en $y_0$)*.\n" +
            "• **Puissances rationnelles ($u > 0$) :** $(\\sqrt[n]{u})' = \\frac{u'}{n\\sqrt[n]{u^{n-1}}}$ et **$(u^r)' = r\\,u'\\,u^{r-1}$** ($r \\in \\mathbb{Q}^*$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment détecter un point d'inflexion à l'aide de $f''(x)$ ?",
          tissageEnseignant:
            "- Consolider l'étude des branches infinies, la concavité ($f''$) et les éléments de symétrie\n- Combiner variations, TVI et tracé de $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$ dans le même repère",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Branches infinies, concavité et étude complète avec TVI :")}\n${green("- Organigramme branches infinies et points d'inflexion :")}\n${green("- Tracé simultané de $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$ :")}`,
          evalEnseignant:
            "- Faire réaliser l'étude complète d'une fonction irrationnelle ($x - 2\\sqrt{x}$ ou $\\sqrt[3]{x^2-1}$) avec courbe de $f^{-1}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x - 2\\sqrt{x}$ sur $[0; +\\infty[$.\n` +
            "1) Étudier la dérivabilité en $0^+$, les branches infinies en $+\\infty$ ($\\lim \\frac{f(x)}{x} = 1$ et $\\lim(f(x)-x) = -\\infty$), et dresser le tableau de variations.\n" +
            "2) Étudier $f''(x)$, résoudre $f(x) = 0$ puis tracer $\\mathcal{C}_f$ et la courbe de la restriction réciproque sur $[1; +\\infty[$.",
          `${red("Application 2 :")} Étudier la concavité et les points d'inflexion de $u(x) = \\frac{x^3}{x^2 + 3}$, et vérifier si $\\Omega(0; 0)$ est centre de symétrie.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Plan complet d'étude d'une fonction :")}`,
          "1) **Domaine et symétries :** Parité, axe $x=a$ ($f(2a-x)=f(x)$), centre $\\Omega(a;b)$ ($f(2a-x)+f(x)=2b$).\n" +
            "2) **Limites et branches infinies :** Asymptotes (verticale, horizontale, oblique) ou branches paraboliques ($(Ox)$, $(Oy)$, $y=ax$).\n" +
            "3) **Dérivabilité et variations :** $f'(x)$, signe de $f'$, tangentes horizontales / demi-tangentes verticales, extrema.\n" +
            "4) **Concavité ($f''$) et TVI :** Signe de $f''$ (changement de signe $\\implies$ inflexion), intersection avec les axes (TVI si besoin).\n" +
            "5) **Tracé :** Tracer asymptotes, tangentes, $\\mathcal{C}_f$, et éventuellement $\\mathcal{C}_{f^{-1}}$ par symétrie par rapport à $y = x$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $f(x) = x^5 + 2x - 1$. Justifier l'existence de $f^{-1}$ sur $\\mathbb{R}$, puis calculer $(f^{-1})'(2)$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\frac{\\sqrt{x}}{x + 1}$ sur $[0; +\\infty[$.\n" +
            "  1) Étudier la dérivabilité en $0^+$ (demi-tangente verticale), calculer $f'(x)$ et dresser le tableau de variations.\n" +
            "  2) Soit $g$ la restriction de $f$ à $[1; +\\infty[$. Montrer que $g$ admet une réciproque $g^{-1}$ sur $J$ à préciser et tracer $\\mathcal{C}_f$ et $\\mathcal{C}_{g^{-1}}$.",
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
          warmup: "- Quelle est la limite quand $n \\to +\\infty$ de $(0{,}8)^n$, $\\left(\\frac{5}{3}\\right)^n$ et $\\frac{1}{\\sqrt{n}}$ ?",
          tissageEnseignant:
            "- Donner les limites de référence ($n^p, \\sqrt{n}, \\frac{1}{n^p}, q^n$) et les opérations sur les limites\n- Énoncer les critères de convergence : théorèmes de comparaison, des gendarmes, et **théorème de convergence monotone**",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites de suites et critères de convergence :")}\n${green("- Limites de référence ($q^n$) et théorèmes d'ordre :")}\n${green("- Convergence des suites monotones bornées :")}`,
          evalEnseignant:
            "- Faire calculer des limites de suites rationnelles, trigonométriques et avec $q^n$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Déterminer la limite quand $n \\to +\\infty$ de : $a_n = \\frac{3^n - 2^n}{3^n + 2^n}$ et $b_n = \\frac{2n + \\sin n}{n + 1}$.\n` +
            "2) Soit $u_0 = 1$ et $u_{n+1} = \\sqrt{u_n + 2}$. Montrer par récurrence que $1 \\le u_n < 2$ et que $(u_n)$ est croissante. Que peut-on conclure ?",
          `${red("Application 1 :")} Calculer les limites de $u_n = \\sqrt{n^2 + 3n} - n$, $v_n = \\left(\\frac{2}{5}\\right)^n + \\frac{1}{n^2}$ et $w_n = \\frac{(-1)^n}{n+1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites de référence et critères de convergence :")}`,
          "• **Suite géométrique $q^n$ :** $\\lim q^n = +\\infty$ si $q > 1$ ; **$= 0$ si $-1 < q < 1$** ; $= 1$ si $q = 1$ ; pas de limite si $q \\le -1$.\n" +
            "• **Suites de référence ($p > 0$) :** $\\lim n^p = +\\infty$, $\\lim \\sqrt{n} = +\\infty$, $\\lim \\frac{1}{n^p} = 0$.\n" +
            "• **Théorème des gendarmes :** Si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$.\n" +
            "• **Convergence monotone :** Toute suite **croissante majorée** (ou **décroissante minorée**) converge vers une limite finie $\\ell \\in \\mathbb{R}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment trouve-t-on la limite d'une suite vérifiant $|u_{n+1} - 2| \\le \\frac{1}{3}|u_n - 2|$ ?",
          tissageEnseignant:
            "- Traiter les 2 grandes méthodes de l'Examen National PC-SVT pour $u_{n+1} = f(u_n)$ :\n  1) Calcul de limite via suite auxiliaire $v_n$ ou via $f$ continue ($f(\\ell) = \\ell$ sur $I$ avec $f(I) \\subset I$)\n  2) Majoration géométrique $|u_{n+1} - \\ell| \\le k |u_n - \\ell|$ par récurrence ($0 < k < 1$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Suites récurrentes $u_{n+1} = f(u_n)$ et $v_n = f(u_n)$ :")}\n${green("- Méthode du point fixe $f(\\ell) = \\ell$ et inégalité géométrique :")}\n${green("- Exemple type Examen National PC/SVT :")}`,
          evalEnseignant:
            "- Faire rédiger un exercice type Examen National PC/SVT complet (encadrement, monotonie, convergence, $f(\\ell)=\\ell$ ou suite auxiliaire)",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National PC/SVT) :")} Soit $f(x) = \\frac{3x + 2}{x + 2}$ sur $[0; +\\infty[$, $u_0 = 0$ et $u_{n+1} = f(u_n)$.\n` +
            "1) Vérifier que $f(x) - x = \\frac{(2-x)(x+1)}{x+2}$ et que $f([0; 2]) \\subset [0; 2]$.\n" +
            "2) Montrer par récurrence que $0 \\le u_n < 2$, puis que $(u_n)$ est croissante et en déduire $\\lim u_n$ en résolvant $f(\\ell) = \\ell$.\n" +
            "3) *(Autre voie)* En posant $v_n = \\frac{u_n - 2}{u_n + 1}$, montrer que $(v_n)$ est géométrique de raison $\\frac{1}{4}$ et retrouver $\\lim u_n$.",
          `${red("Application 2 :")} Soit $u_0 = 3$ et $u_{n+1} = \\frac{2}{5}u_n + 3$.\n` +
            "1) Montrer par récurrence que $u_n \\le 5$ et $(u_n)$ croissante (ou majorer $|u_{n+1}-5| \\le \\frac{2}{5}|u_n-5|$).\n" +
            "2) Poser $v_n = u_n - 5$, exprimer $u_n$ en fonction de $n$ et calculer $\\lim_{n\\to+\\infty} u_n$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Étude des suites récurrentes $u_{n+1} = f(u_n)$ :")}`,
          "• **Théorème ($v_n = f(u_n)$) :** Si $\\lim u_n = \\ell$ et $f$ est continue en $\\ell$, alors $\\lim f(u_n) = f(\\ell)$.\n" +
            "• **Méthode 1 (Point fixe) :** Si $f$ continue sur $I$, $f(I) \\subset I$, $u_0 \\in I$ et $(u_n)$ converge vers $\\ell \\in I$, alors **$\\ell$ est solution de $f(x) = x$**.\n" +
            "• **Méthode 2 (Majoration par récurrence) :** Si l'on prouve $0 \\le |u_{n+1} - \\ell| \\le k |u_n - \\ell|$ ($0 < k < 1$), alors par récurrence $|u_n - \\ell| \\le k^n |u_0 - \\ell| \\xrightarrow[n\\to+\\infty]{} 0$, donc $\\lim u_n = \\ell$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{n\\to+\\infty} \\frac{5^n - 3^n}{5^n + 1}$ et $\\lim_{n\\to+\\infty} \\frac{3n^2 + (-1)^n n}{n^2 + 4}$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National PC/SVT) :")}\n` +
            "• **Exercice 2 :** Soit $u_0 = \\frac{3}{2}$ et $u_{n+1} = \\frac{2u_n}{2u_n + 5}$.\n" +
            "  1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n > 0$.\n" +
            "  2) Montrer que $u_{n+1} \\le \\frac{2}{5}u_n$ pour tout $n \\in \\mathbb{N}$, en déduire que $0 < u_n \\le \\left(\\frac{2}{5}\\right)^n u_0$ puis $\\lim u_n$.",
        ].join("<br><br>")
      ),
    ],
  },
];
