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
const STREAM = "SC_ECONOMIE";
const TEXTBOOK = "Manuel officiel 2BAC Sc. Économiques";

export const FICHES_2BAC_ECO: FicheSeedRecord[] = [
  // =========================================================================
  // 2ECO-S1-01 : Limites et continuité (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Limites et continuité",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la continuité et appliquer le TVI et la fonction réciproque.\n- Manipuler les fonctions puissances rationnelles.",
    programContents:
      "- Continuité en un point, à droite/gauche et sur un intervalle.\n- Image d'un intervalle et Théorème des Valeurs Intermédiaires (TVI) : point mort économique, équilibre offre-demande.\n- Fonction réciproque $f^{-1}$ d'une fonction continue strictement monotone et racines $n$-ièmes $\\sqrt[n]{x}$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, appliquer systématiquement la continuité et le TVI à des situations de gestion (seuil de rentabilité, prix d'équilibre). Éviter la trigonométrie avancée et $\\arctan$.",
    prerequisites: "- Limites et continuité (1BAC Éco).",
    extensions: "- Dérivation, logarithmes, exponentielles et suites $u_{n+1}=f(u_n)$.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment vérifier la continuité d'une fonction tarifaire par tranches au seuil $x_0$ ?",
          tissageEnseignant:
            "- Réviser limites/continuité et appliquer le TVI pour montrer l'existence/unicité d'une solution de $f(x) = 0$ ou $O(p) = D(p)$\n- Encadrer une solution économique par dichotomie simple",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Continuité sur un intervalle et TVI :")}`,
          evalEnseignant: "- Faire trouver le point mort d'une entreprise à l'aide du TVI",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le bénéfice net (en milliers de DH) pour $q \\in [0; 10]$ tonnes est $B(q) = q^3 + 3q - 15$.\n` +
            "1) Montrer que $B$ est continue et strictement croissante sur $[0; 10]$.\n" +
            "2) Justifier l'existence d'un unique seuil de rentabilité $q_0 \\in ]1; 2[$ tel que $B(q_0) = 0$ et l'encadrer à $0{,}25$ près.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Continuité et Théorème des Valeurs Intermédiaires :")}`,
          `${green("1) Continuité :")} $f$ est continue en $x_0$ ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$. Polynômes, rationnelles et composées usuelles sont continues sur leur domaine.\n` +
            `${green("2) TVI :")} Si $f$ est continue et strictement monotone sur $[a; b]$ et si $f(a)\\cdot f(b) < 0$, l'équation $f(x) = 0$ admet une **unique** solution $\\alpha \\in ]a; b[$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment exprimer le prix $p$ en fonction de la demande $q = D(p)$ ?",
          tissageEnseignant:
            "- Énoncer le théorème de la fonction réciproque $f^{-1}$ et la symétrie graphique par rapport à $y = x$\n- Utiliser la racine $n$-ième $\\sqrt[n]{x}$ (taux de croissance annuel moyen)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Fonction réciproque $f^{-1}$ et racine $n$-ième :")}`,
          evalEnseignant: "- Faire déterminer l'expression de $f^{-1}$ et calculer un taux moyen via $\\sqrt[n]{\\cdot}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit la fonction d'offre $f(p) = \\sqrt{p^2 + 4}$ pour $p \\in [0; +\\infty[$. Montrer que $f$ admet une réciproque $f^{-1}$ sur $[2; +\\infty[$ et expliciter $f^{-1}(q)$.\n` +
            "2) Un PIB passe de $100$ à $121{,}55$ en $4$ ans. Calculer le taux annuel moyen $t = \\sqrt[4]{1{,}2155} - 1$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Fonction réciproque et racine $n$-ième :")}`,
          `${green("1) Bijection réciproque :")} Toute fonction $f$ continue et strictement monotone sur $I$ réalise une bijection de $I$ sur $J = f(I)$ ; sa réciproque $f^{-1} : J \\to I$ est continue, de même sens de variation et symétrique par rapport à $y = x$.\n` +
            `${green("2) Racine $n$-ième :")} $y = \\sqrt[n]{x} = x^{1/n} \\iff y^n = x$ ($x, y \\ge 0$). Permet de calculer les taux d'évolution moyens sur $n$ périodes.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to 1} \\frac{\\sqrt[3]{x} - 1}{x - 1}$ et montrer que $f(x) = x^3 + x - 5$ s'annule une unique fois sur $[1; 2]$.`,
          `${blue("Exercice 2 :")} Soit $f(x) = \\frac{2x - 1}{x + 1}$ sur $]-1; +\\infty[$. Déterminer $J = f(]-1; +\\infty[)$ et $f^{-1}(x)$.`,
          `${blue("Exercice 3 :")} Le chiffre d'affaires double en $5$ ans. Exprimer le taux annuel moyen $t$ à l'aide d'une racine $5$-ième.`,
          `${red("Points de vigilance :")} Veiller à éviter les fonctions trigonométriques et $\\arctan$ (hors programme 2BAC Éco).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S1-02 : Dérivation et applications (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et applications",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer dérivées composées et dérivées de $f^{-1}$.\n- Étudier la convexité, les points d'inflexion et optimiser des fonctions économiques.",
    programContents:
      "- Dérivée d'une fonction composée $(g \\circ f)'$ et dérivée de la fonction réciproque $(f^{-1})'$.\n- Concavité, convexité et points d'inflexion ($f''$) : rendement croissant/décroissant en économie.\n- Élasticité, coût moyen minimal, coût marginal et profit maximal.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, lier systématiquement l'analyse (signe de $f', f''$, asymptotes) aux concepts de microéconomie (point d'inflexion du coût total, rendement marginal décroissant). Pas de Rolle, TAF ou IAF.",
    prerequisites: "- Dérivabilité (1BAC Éco) et continuité (2BAC Éco S1).",
    extensions: "- Étude de fonctions économiques avec $\\ln$ et $\\exp$.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $(2x^2+1)^3$ ?",
          tissageEnseignant:
            "- Énoncer $(g\\circ f)'(x) = f'(x) g'(f(x))$, $(\\sqrt[n]{u})'$ et $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$\n- Appliquer à l'étude de fonctions économiques",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivée d'une composée et de $f^{-1}$ :")}`,
          evalEnseignant: "- Faire dériver des fonctions irrationnelles et calculer $(f^{-1})'(y_0)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Dériver $f(x) = \\sqrt{x^2 + 3x + 5}$ sur $\\mathbb{R}$.\n` +
            "2) Pour $g(x) = x^3 + 2x$ sur $\\mathbb{R}$, vérifier que $g(1) = 3$ et calculer $(g^{-1})'(3)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivation des fonctions composées et réciproques :")}`,
          `${green("Formules clés :")}\n` +
            "• $(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$ ; $\\left(\\sqrt[n]{u}\\right)' = \\frac{u'}{n(\\sqrt[n]{u})^{n-1}}$ ($u>0$).\n" +
            "• Si $f$ est bijective dérivable en $x_0$ avec $f'(x_0) \\neq 0$, alors $(f^{-1})'(f(x_0)) = \\frac{1}{f'(x_0)}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quand le coût marginal passe-t-il par un minimum ?",
          tissageEnseignant:
            "- Relier le signe de $f''(x)$ (concavité/inflexion) à l'évolution du coût marginal $C_m(q) = C'(q)$\n- Conduire une étude complète d'optimisation (bénéfice maximal, coût moyen minimal, élasticité)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Concavité, inflexion et optimisation économique :")}`,
          evalEnseignant: "- Faire interpréter le point d'inflexion d'un coût total en termes de rendements",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une firme fabrique $q \\in [0; 12]$ milliers d'unités au coût $C(q) = q^3 - 9q^2 + 30q + 50$.\n` +
            "1) Calculer $C'(q)$ (coût marginal) et $C''(q)$ ; trouver le point d'inflexion de $C$ ($q=3$).\n" +
            "2) Quel est le sens économique de $C'' < 0$ sur $[0;3]$ puis $C'' > 0$ sur $[3;12]$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Concavité, inflexion et indicateurs économiques :")}`,
          `${green("1) Convexité / Concavité :")} Si $f'' \\ge 0$ sur $I$, $\\mathcal{C}_f$ est convexe ; si $f'' \\le 0$, concave ; si $f''$ change de signe en $q_0$, $I(q_0; C(q_0))$ est un **point d'inflexion** (ici le coût marginal atteint un extremum).\n` +
            `${green("2) Rappel d'optimisation :")} Profit $B(q)=R(q)-C(q)$ maximal quand $R'(q)=C'(q)$ ; Coût moyen $C_M(q)$ minimal quand $C_M(q)=C_m(q)$ ; Élasticité $E(x) = x\\frac{f'(x)}{f(x)}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer la dérivée de $f(x) = (2x^2 - 1)^4$ et $g(x) = \\frac{x}{\\sqrt{x+2}}$ sur $]-2; +\\infty[$.`,
          `${blue("Exercice 2 :")} Étudier la concavité et les asymptotes de $f(x) = x - 1 + \\frac{4}{x + 1}$.`,
          `${blue("Exercice 3 :")} La demande d'un bien est $D(p) = \\frac{500}{(p+2)^2}$. Calculer son élasticité $E_D(p)$ et sa valeur pour $p = 8$.`,
          `${red("Points de vigilance :")} En 2BAC Éco, pas de théorème de Rolle, TAF ni IAF.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S1-03 : Les suites numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la convergence d'une suite et les suites récurrentes $u_{n+1}=au_n+b$ ou $u_{n+1}=f(u_n)$.\n- Modéliser l'évolution d'un capital ou d'une population.",
    programContents:
      "- Limites de référence ($q^n, n^p, \\frac{1}{n^p}$) et théorèmes de convergence (monotone bornée, gendarmes).\n- Suites arithmético-géométriques $u_{n+1} = au_n + b$ via suite auxiliaire $v_n = u_n - \\ell$.\n- Suites récurrentes $u_{n+1} = f(u_n)$ ($f$ continue $\\implies f(\\ell) = \\ell$) et modélisation financière/démographique.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, privilégier les exercices typés Examen National Sciences Économiques (récurrence + suite auxiliaire géométrique $v_n$ + limite + interprétation à long terme du capital/dette/clientèle). Pas de suites adjacentes abstraites ni IAF.",
    prerequisites: "- Suites numériques (1BAC Éco) et continuité.",
    extensions: "- Problèmes d'actualisation et d'équilibre dynamique à long terme.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Que devient $(0{,}85)^n$ lorsque $n$ tend vers $+\\infty$ ?",
          tissageEnseignant:
            "- Donner la limite de $(q^n)$ et les critères de convergence (monotone bornée, gendarmes)\n- Résoudre complètement les suites $u_{n+1} = au_n + b$ (suite auxiliaire $v_n = u_n - \\frac{b}{1-a}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Convergence et suites arithmético-géométriques :")}`,
          evalEnseignant: "- Faire étudier une évolution de clientèle ou d'emprunt par $u_{n+1}=au_n+b$",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National Éco) :")} Une entreprise perd $15\\%$ de ses clients chaque année et en gagne $600$ nouveaux. En 2024 ($u_0 = 2000$), $u_{n+1} = 0{,}85 u_n + 600$.\n` +
            "1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n \\le 4000$ et que $(u_n)$ est croissante.\n" +
            "2) Poser $v_n = u_n - 4000$, montrer que $(v_n)$ est géométrique de raison $0{,}85$, exprimer $u_n$ et calculer $\\lim_{n\\to+\\infty} u_n$. Interpréter.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Convergence et suites $u_{n+1} = au_n + b$ :")}`,
          `${green("1) Convergence :")} $\\lim_{n\\to+\\infty} q^n = 0$ ssi $|q| < 1$ ; toute suite croissante majorée (ou décroissante minorée) converge.\n` +
            `${green("2) Suite arithmético-géométrique ($a \\neq 1$) :")} L'équation du point fixe $\\ell = a\\ell + b$ donne $\\ell = \\frac{b}{1-a}$. La suite auxiliaire **$v_n = u_n - \\ell$** est géométrique de raison $a$ ; si $|a| < 1$, alors **$\\lim_{n\\to +\\infty} u_n = \\ell$**.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Si $u_{n+1} = f(u_n)$ converge vers $\\ell$ et $f$ est continue, quelle équation vérifie $\\ell$ ?",
          tissageEnseignant:
            "- Traiter des suites homographiques et suites $u_{n+1} = f(u_n)$ couplées à une fonction étudiée\n- Calculer des sommes $S_n = \\sum_{k=0}^n u_k$ et leurs limites",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Suites $u_{n+1} = f(u_n)$ et sommes associées :")}`,
          evalEnseignant: "- Faire trouver la limite via $f(\\ell)=\\ell$ et calculer une somme cumulée",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{4u_n + 3}{u_n + 2}$.\n` +
            "1) Vérifier que $u_n > 0$ et que $u_{n+1} - 3 = \\frac{u_n - 3}{u_n + 2}$, puis que $v_n = \\frac{u_n - 3}{u_n + 1}$ est géométrique.\n" +
            "2) Calculer $\\lim u_n$ et retrouver ce résultat avec l'équation $f(\\ell) = \\ell$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites récurrentes $u_{n+1} = f(u_n)$ :")}`,
          `${green("Théorème du point fixe :")} Si $f$ est continue sur $I$, $f(I) \\subset I$, $u_0 \\in I$ et $(u_n)$ converge vers $\\ell \\in I$, alors **$\\ell$ vérifie $f(\\ell) = \\ell$**.\n` +
            `${green("Sommes à long terme :")} Si $u_n = \\ell + v_0 q^n$ avec $|q| < 1$, alors $\\sum_{k=0}^n v_k = v_0\\frac{1-q^{n+1}}{1-q} \\xrightarrow[n\\to +\\infty]{} \\frac{v_0}{1 - q}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{n\\to+\\infty} \\frac{2^n + 5}{2^n - 3}$ et $\\lim_{n\\to+\\infty} \\frac{3n^2 + 1}{2n^2 - n}$.`,
          `${blue("Exercice 2 (National Éco) :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{2}{3}u_n + 4$. Exprimer $u_n$, calculer $\\lim u_n$ et la somme $S_n = \\sum_{k=0}^n u_k$.`,
          `${blue("Exercice 3 :")} Soit $f(x) = \\sqrt{x + 6}$ sur $[0; +\\infty[$, $u_0 = 0$ et $u_{n+1} = f(u_n)$. Montrer $0 \\le u_n < 3$, la croissance de $(u_n)$ et sa limite.`,
          `${red("Points de vigilance :")} Toujours prouver que $u_n$ est bornée ET monotone avant d'invoquer le théorème de convergence monotone.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S1-04 : Fonctions logarithmes (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser $\\ln$, ses propriétés, limites, dérivées et études de fonctions économiques.",
    programContents:
      "- Définition de $\\ln$ sur $]0; +\\infty[$, propriétés algébriques, équations/inéquations.\n- Dérivée $(\\ln u)' = \\frac{u'}{u}$, taux de croissance logarithmique et limites de référence ($\\frac{\\ln x}{x^n}, x^n\\ln x$).\n- Étude complète de fonctions économiques comportant $\\ln$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, inclure le calcul du taux de croissance logarithmique et la détermination de durées de placement à intérêts composés via $\\ln(1+t)^n$.",
    prerequisites: "- Dérivation et fonctions réciproques (2BAC Éco S1).",
    extensions: "- Fonctions exponentielles et calcul intégral.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment déterminer $n$ dans $(1{,}05)^n = 2$ ?",
          tissageEnseignant:
            "- Introduire $\\ln$, ses propriétés algébriques et la résolution d'équations/inéquations (dont $a^n = b$)\n- Appliquer aux problèmes d'intérêts composés (temps de doublement d'un capital)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction $\\ln$, propriétés et applications financières :")}`,
          evalEnseignant: "- Faire résoudre des équations en $\\ln$ et calculer une durée d'investissement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{R}$ : $\\ln(2x - 4) + \\ln(x) = \\ln(6)$ et $(\\ln x)^2 - \\ln x - 2 \\ge 0$.\n` +
            "2) Au bout de combien d'années un capital placé à intérêts composés au taux annuel de $6\\%$ aura-t-il doublé ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction logarithme népérien $\\ln$ :")}`,
          `${green("1) Propriétés algébriques :")} Pour $a, b > 0$ et $n\\in\\mathbb{Z}$ : $\\ln(ab) = \\ln a + \\ln b$, $\\ln(\\frac{a}{b}) = \\ln a - \\ln b$, **$\\ln(a^n) = n\\ln a$**.\n` +
            `${green("2) Applications :")} $\\ln x > 0 \\iff x > 1$ ; $(1+t)^n \\ge K \\iff n \\ge \\frac{\\ln K}{\\ln(1+t)}$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Rappeler la dérivée de $\\ln(x)$ et $\\lim_{x\\to+\\infty}\\frac{\\ln x}{x}$",
          tissageEnseignant:
            "- Donner les limites usuelles de $\\ln$, la dérivée de $\\ln(u(x))$ et l'interprétation de $(\\ln f(x))' = \\frac{f'(x)}{f(x)}$ (taux de croissance relatif)\n- Étudier une fonction économique complète avec $\\ln$ (Examen National Éco)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites, dérivées et étude de fonctions économiques avec $\\ln$ :")}`,
          evalEnseignant: "- Faire étudier une fonction de coût moyen ou bénéfice contenant $\\ln x$",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National Éco) :")} Soit $f(x) = x - 2 + 2\\frac{\\ln x}{x}$ (ou coût moyen $C_M(q) = q + 4 - 4\\ln q$) sur $]0; +\\infty[$.\n` +
            "1) Calculer les limites en $0^+$ et $+\\infty$, puis $C_M'(q)$ et le minimum du coût moyen.\n" +
            "2) Vérifier la concavité et tracer $\\mathcal{C}_{C_M}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Limites, dérivées et taux de croissance logarithmique :")}`,
          `${green("1) Limites :")} $\\lim_{x\\to 0^+} \\ln x = -\\infty$, $\\lim_{x\\to+\\infty} \\ln x = +\\infty$, $\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n} = 0$, $\\lim_{x\\to 0^+} x^n\\ln x = 0$, $\\lim_{x\\to 1}\\frac{\\ln x}{x-1} = 1$.\n` +
            `${green("2) Dérivée logarithmique :")} $(\\ln u(x))' = \\frac{u'(x)}{u(x)}$ mesure le **taux de croissance instantané** de $u$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to+\\infty} (2x - 3\\ln x)$ et $\\lim_{x\\to 0^+} (x^2\\ln x - \\frac{1}{x})$.`,
          `${blue("Exercice 2 :")} Résoudre $2(1{,}04)^n \\ge 3$ ($n \\in \\mathbb{N}$).`,
          `${blue("Exercice 3 :")} Le bénéfice est $B(x) = (x - 1)\\ln(x)$ sur $[1; 10]$. Étudier $B'(x)$ (via fonction auxiliaire), trouver le maximum et tracer $\\mathcal{C}_B$.`,
          `${red("Points de vigilance :")} Veiller à toujours poser les conditions d'existence ($u(x) > 0$) avant de résoudre une équation logarithmique.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S1-05 : Fonctions exponentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser $\\exp$, ses propriétés, limites, dérivées et modélisation de croissance/décroissance.",
    programContents:
      "- Fonction exponentielle népérienne $\\exp(x) = e^x$ : propriétés algébriques, équations et inéquations.\n- Limites usuelles ($\\frac{e^x}{x^n}, x^n e^x, \\frac{e^x-1}{x}$) et dérivée $(e^u)' = u'e^u$.\n- Modèles exponentiels en économie (saturation de marché, amortissement, fonction logistique) et fonctions mixtes $\\ln / \\exp$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, relier directement au Problème d'Analyse de l'Examen National Éco : étude de $f(x)$ avec $e^x$ ou $e^{-x}$, interprétation économique (valeur maximale, asymptote de saturation).",
    prerequisites: "- Fonctions logarithmes (2BAC Éco S1).",
    extensions: "- Calcul intégral (surplus économique, aire) au S2.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Résoudre $\\ln(y) = 2x + 1$",
          tissageEnseignant:
            "- Définir $\\exp$ comme réciproque de $\\ln$ et établir toutes les règles algébriques et résolutions d'équations\n- Calculer $(e^{u(x)})'$ et les limites usuelles de $\\exp$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Fonction exponentielle, limites et dérivées :")}`,
          evalEnseignant: "- Faire résoudre des équations $a e^{2x} + b e^x + c = 0$ et calculer des limites en $\\pm\\infty$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre $e^{2x} - 4e^x + 3 = 0$ et $2e^{-0{,}1t} \\le 0{,}5$.\n` +
            "2) Calculer $\\lim_{x\\to+\\infty} (x - 1)e^{-x}$ et $\\lim_{x\\to+\\infty} \\frac{e^x - 2}{e^x + 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Exponentielle : propriétés, limites et dérivée :")}`,
          `${green("1) Propriétés :")} $\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $e^{a+b}=e^a e^b$ ; $(e^x)' = e^x$ ; **$(e^{u})' = u'e^u$**.\n` +
            `${green("2) Limites usuelles :")} $\\lim_{x\\to+\\infty} \\frac{e^x}{x^n} = +\\infty$ ; $\\lim_{x\\to -\\infty} x^n e^x = 0$ ; $\\lim_{x\\to 0} \\frac{e^x-1}{x} = 1$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la limite de la fonction de saturation $V(t) = \\frac{1000}{1 + 9e^{-0{,}4t}}$ quand $t \\to +\\infty$ ?",
          tissageEnseignant:
            "- Étudier un problème complet de synthèse type Examen National Sc. Économiques (étude mathématique + application économique en gestion)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Modèles exponentiels en économie et problème de synthèse :")}`,
          evalEnseignant: "- Faire résoudre un problème complet (variations, asymptote, point d'inflexion, bénéfice maximal)",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National Éco) :")} La demande (en milliers) en fonction du prix $x \\in [0; 6]$ est modélisée par $f(x) = (x + 1)e^{-0{,}5x}$.\n` +
            "1) Calculer $\\lim_{x\\to +\\infty} f(x)$ et $f'(x) = \\frac{1}{2}(1 - x)e^{-0{,}5x}$.\n" +
            "2) Dresser le tableau de variations, déterminer le prix maximisant la recette $R(x) = x f(x)$ et calculer l'élasticité $E_f(x)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Modélisation exponentielle en économie :")}`,
          `${green("Modèles classiques :")}\n` +
            "• **Amortissement / obsolescence :** $V(t) = V_0\\, e^{-kt}$ ($k > 0$).\n" +
            "• **Courbe logistique (diffusion d'un produit) :** $N(t) = \\frac{M}{1 + A e^{-kt}}$ tend vers le plafond de saturation $M$ et admet un point d'inflexion à $N = \\frac{M}{2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre $\\ln(e^x + 2) = 3$ et $e^x + 2e^{-x} = 3$.`,
          `${blue("Exercice 2 :")} Étudier $f(x) = (2x - 3)e^x + 1$ sur $\\mathbb{R}$ (limites, variations, tangente en $0$, tracé).`,
          `${blue("Exercice 3 :")} Le coût marginal est $C_m(q) = 10 + 4e^{0{,}2q}$. Vérifier qu'il est croissant et déterminer $C_m(0)$.`,
          `${red("Points de vigilance :")} Toujours penser à factoriser par $e^x$ en $+\\infty$ pour lever les formes indéterminées du type $e^x - x$.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S2-06 : Calcul intégral (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul intégral",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer des primitives et des intégrales définies (linéarité, intégration par parties).\n- Calculer des aires, valeurs moyennes et surplus du consommateur/producteur.",
    programContents:
      "- Primitives usuelles ($u'u^r, \\frac{u'}{u}, u'e^u$) et intégrale définie $\\int_a^b f(x)dx = [F(x)]_a^b$.\n- Propriétés (linéarité, Chasles, positivité, valeur moyenne) et intégration par parties.\n- Calcul d'aires planes et applications économiques : coût total à partir du coût marginal, **surplus du consommateur** et **surplus du producteur**.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, éviter le changement de variable complexe et les sommes de Riemann. Relier l'intégrale aux indicateurs économiques (valeur moyenne sur $[a;b]$, surplus économique).",
    prerequisites: "- Dérivation, $\\ln$ et $\\exp$ (2BAC Éco S1).",
    extensions: "- Partie finale du Problème d'Analyse de l'Examen National Sc. Économiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment retrouver le coût total $C(q)$ si l'on connaît le coût marginal $C'(q)$ et les coûts fixes $C(0)$ ?",
          tissageEnseignant:
            "- Donner le tableau des primitives usuelles ($u'u^r, \\frac{u'}{u}, u'e^u$) et définir $\\int_a^b f(x)dx$\n- Appliquer la linéarité, Chasles et la formule d'intégration par parties",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Primitives, intégrales et intégration par parties :")}`,
          evalEnseignant: "- Faire calculer des intégrales avec $\\ln$, $e^x$ et par IPP",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) $\\int_1^e \\frac{2\\ln x + 1}{x}dx$ ; $\\qquad$ 2) $\\int_0^1 (2x + 1)e^x dx$ (par IPP) ; $\\qquad$ 3) $\\int_1^e \\ln x\\,dx$ (par IPP).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Primitives, intégrale et intégration par parties :")}`,
          `${green("1) Primitives usuelles :")} $\\int u'u^r = \\frac{u^{r+1}}{r+1}$ ($r\\neq -1$), $\\int \\frac{u'}{u} = \\ln|u|$, $\\int u'e^u = e^u$.\n` +
            `${green("2) Intégrale et IPP :")} $\\int_a^b f(x)dx = [F(x)]_a^b = F(b) - F(a)$ et :\n` +
            "$$\\int_a^b u'(x)v(x)dx = [u(x)v(x)]_a^b - \\int_a^b u(x)v'(x)dx$$",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Que représente géométriquement $\\int_0^{q_e} [D(q) - p_e]\\,dq$ ?",
          tissageEnseignant:
            "- Calculer des aires planes (en $\\text{cm}^2$) et la valeur moyenne $\\mu = \\frac{1}{b-a}\\int_a^b f(x)dx$\n- Calculer et interpréter le surplus du consommateur et le coût moyen cumulé",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Aires, valeur moyenne et surplus économiques :")}`,
          evalEnseignant: "- Faire calculer l'aire sous une courbe et un surplus du consommateur à l'équilibre",
        }),
        tissageEvaluation: [
          `${red("Activité :")} La fonction de demande inverse est $p = D(q) = 20 e^{-0{,}1q}$ et le prix d'équilibre est $p_e = 20 e^{-1}$ pour $q_e = 10$.\n` +
            "Calculer la valeur moyenne de $D(q)$ sur $[0; 10]$ et le surplus du consommateur $S_C = \\int_0^{10} (D(q) - p_e)\\,dq$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Calcul d'aires et applications économiques :")}`,
          `${green("1) Aire et valeur moyenne :")}\n` +
            "• Aire entre $\\mathcal{C}_f$ et $(Ox)$ sur $[a;b]$ : $\\mathcal{A} = \\left(\\int_a^b |f(x)|\\,dx\\right) \\times \\|\\vec{i}\\|\\|\\vec{j}\\|$.\n" +
            "• Valeur moyenne de $f$ sur $[a;b]$ : $\\mu = \\frac{1}{b-a}\\int_a^b f(x)dx$.\n" +
            `${green("2) Économie :")} $C(q) = C(0) + \\int_0^q C_m(t)dt$ ; Surplus du consommateur : $S_C = \\int_0^{q_e} (D(q) - p_e)dq$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $I = \\int_0^2 x e^{-x}dx$ par IPP.`,
          `${blue("Exercice 2 :")} Un coût marginal est $C_m(q) = 4q + \\frac{10}{q+1}$ avec $C(0) = 50$. Trouver $C(q)$ et la valeur moyenne de $C_m$ sur $[0; 4]$.`,
          `${blue("Exercice 3 :")} Calculer l'aire entre $f(x) = \\frac{x+2}{x}$ et $y = 1$ sur $[1; e]$ (unité $2\\text{ cm}$).`,
          `${red("Points de vigilance :")} Veiller à éviter les techniques d'intégration abstraites (changement de variable, sommes de Riemann).`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S2-07 : Probabilités (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer probabilités conditionnelles, probabilités totales et tester l'indépendance.\n- Étudier une variable aléatoire discrète et appliquer la loi binomiale.",
    programContents:
      "- Réinvestissement du dénombrement ($n^p, A_n^p, C_n^p$) et équiprobabilité.\n- Probabilité conditionnelle $P_A(B)$, arbres pondérés, formule des probabilités totales et formule de Bayes.\n- Indépendance d'événements ; variable aléatoire discrète ($E(X), V(X), \\sigma(X)$) et loi binomiale $\\mathcal{B}(n; p)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, privilégier les contextes d'entreprise, de contrôle qualité, de sondages marketing et de tirages. Les lois continues ne sont pas au programme.",
    prerequisites: "- Dénombrement (1BAC Éco S2).",
    extensions: "- Statistiques inférentielles et gestion des risques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment exprimer la probabilité qu'un produit choisi au hasard soit défectueux sachant deux usines ?",
          tissageEnseignant:
            "- Modéliser par un arbre pondéré et appliquer les probabilités conditionnelles et totales\n- Tester l'indépendance de deux événements ($P(A\\cap B) = P(A)P(B)$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Conditionnement, probabilités totales et indépendance :")}`,
          evalEnseignant: "- Faire résoudre un problème complet de contrôle qualité par arbre pondéré",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un magasin s'approvisionne auprès de deux fournisseurs $F_1$ ($70\\%$) et $F_2$ ($30\\%$). Le taux de défaut est de $3\\%$ chez $F_1$ et $5\\%$ chez $F_2$.\n` +
            "1) Construire l'arbre pondéré et calculer la probabilité $P(D)$ qu'un article choisi soit défectueux.\n" +
            "2) Sachant qu'un article est défectueux, quelle est la probabilité qu'il provienne de $F_1$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Probabilités conditionnelles et indépendance :")}`,
          `${green("Formules fondamentales :")}\n` +
            "• $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ ($P(A)>0$) $\\implies P(A \\cap B) = P(A) P_A(B)$.\n" +
            "• **Probabilités totales :** $P(B) = P(A_1)P_{A_1}(B) + \\dots + P(A_k)P_{A_k}(B)$.\n" +
            "• **Indépendance :** $A$ et $B$ indépendants $\\iff P(A \\cap B) = P(A)\\cdot P(B)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h 30",
        planification: makePlanif({
          warmup: "- Comment calculer le gain moyen (espérance) d'un jeu ou d'un investissement aléatoire ?",
          tissageEnseignant:
            "- Déterminer la loi de probabilité d'une variable aléatoire discrète et calculer $E(X), V(X), \\sigma(X)$\n- Appliquer la loi binomiale $\\mathcal{B}(n; p)$ à un prélèvement de taille $n$ avec remise",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Variables aléatoires et loi binomiale :")}`,
          evalEnseignant: "- Faire calculer la loi de probabilité d'un gain et utiliser $\\mathcal{B}(n;p)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un lot contient $10\\%$ de pièces défectueuses. On prélève $4$ pièces avec remise et on note $X$ le nombre de pièces défectueuses.\n` +
            "1) Quelle est la loi de $X$ ? Calculer $P(X = 0)$ et $P(X \\ge 1)$.\n" +
            "2) Calculer l'espérance $E(X)$ et l'écart-type $\\sigma(X)$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variables aléatoires discrètes et loi binomiale :")}`,
          `${green("1) Espérance et variance :")} $E(X) = \\sum x_i p_i$ ; $V(X) = \\sum x_i^2 p_i - (E(X))^2$ ; $\\sigma(X) = \\sqrt{V(X)}$.\n` +
            `${green("2) Loi binomiale $\\mathcal{B}(n; p)$ :")} Pour $n$ épreuves indépendantes de probabilité de succès $p$ :\n` +
            "$$P(X = k) = C_n^k\\, p^k (1-p)^{n-k} \\quad ; \\quad E(X) = np \\quad ; \\quad V(X) = np(1-p)$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Dans un stock de $8$ ordinateurs dont $3$ portables, on choisit simultanément $3$ ordinateurs. Loi du nombre $X$ de portables et $E(X)$.`,
          `${blue("Exercice 2 (National Éco) :")} La probabilité qu'un client achète en ligne est $p = 0{,}25$. Sur $6$ clients indépendants, calculer $P(\\text{« au moins 1 achète »})$.`,
          `${blue("Exercice 3 :")} Dans un sondage, $40\\%$ aiment le produit $A$, $50\\%$ le produit $B$, et $20\\%$ les deux. $A$ et $B$ sont-ils indépendants ?`,
          `${red("Points de vigilance :")} En 2BAC Éco, les lois continues (normale, exponentielle) ne figurent pas au programme.`,
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 2ECO-S2-08 : Statistiques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Représenter un nuage de points à deux variables et déterminer le point moyen $G(\\bar{x}, \\bar{y})$.\n- Calculer la covariance, le coefficient de corrélation linéaire $r$ et la droite de régression (moindres carrés).",
    programContents:
      "- Série statistique double $(x_i; y_i)$, nuage de points et point moyen $G(\\bar{x}; \\bar{y})$.\n- Variance $V(X), V(Y)$, covariance $\\text{Cov}(X,Y)$ et coefficient de corrélation linéaire $r = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y}$.\n- Ajustement affine par la méthode des **moindres carrés** ($y = ax + b$) et prévisions économiques (ventes, PIB, chiffre d'affaires).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, ce chapitre spécifique à la filière Éco est quasiment systématique à l'Examen National : maîtriser la formule de covariance, le calcul de $a = \\frac{\\text{Cov}(X,Y)}{V(X)}$ et $b = \\bar{y} - a\\bar{x}$, et l'interprétation de $|r|$ proche de $1$.",
    prerequisites: "- Statistique à une variable (1BAC Éco S2).",
    extensions: "- Économétrie et séries chronologiques en enseignement supérieur.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment relier le budget publicitaire $x_i$ et le chiffre d'affaires $y_i$ sur un graphique ?",
          tissageEnseignant:
            "- Définir nuage de points, point moyen $G(\\bar{x}; \\bar{y})$, covariance $\\text{Cov}(X,Y)$ et coefficient de corrélation linéaire $r$\n- Interpréter le signe et la proximité de $|r|$ à $1$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Série statistique double, covariance et corrélation linéaire :")}`,
          evalEnseignant: "- Faire calculer $G(\\bar{x}; \\bar{y})$, $\\text{Cov}(X,Y)$ et $r$ sur un tableau de 5 années",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le chiffre d'affaires $y_i$ (en MDH) en fonction du rang de l'année $x_i$ est :\n` +
            `<table class="fiche-table"><thead><tr><th>Rang $x_i$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th></tr></thead><tbody>` +
            `<tr><td><strong>CA $y_i$</strong></td><td>$12$</td><td>$15$</td><td>$17$</td><td>$20$</td><td>$26$</td></tr></tbody></table>\n` +
            "1) Représenter le nuage de points et placer $G(\\bar{x}; \\bar{y})$.\n" +
            "2) Calculer $V(X)$, $V(Y)$, $\\text{Cov}(X,Y)$ et le coefficient de corrélation linéaire $r$. Conclure.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Nuage de points, covariance et corrélation :")}`,
          `${green("1) Point moyen et variances :")} $G(\\bar{x}; \\bar{y})$ avec $\\bar{x} = \\frac{1}{n}\\sum x_i$, $\\bar{y} = \\frac{1}{n}\\sum y_i$, $V(X) = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$.\n` +
            `${green("2) Covariance et corrélation linéaire :")}\n` +
            "• **Covariance :** $\\text{Cov}(X, Y) = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y}) = \\left(\\frac{1}{n}\\sum_{i=1}^n x_i y_i\\right) - \\bar{x}\\bar{y}$.\n" +
            "• **Corrélation linéaire :** **$r = \\frac{\\text{Cov}(X,Y)}{\\sigma_X\\, \\sigma_Y} \\in [-1; 1]$**. Plus $|r|$ est proche de $1$ (ex. $|r| \\ge 0{,}87$), plus la corrélation affine entre $X$ et $Y$ est forte.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Par quel point passe toujours la droite d'ajustement affine ?",
          tissageEnseignant:
            "- Donner la méthode des moindres carrés et les formules de la droite de régression de $y$ en $x$ ($D_{y/x} : y = ax + b$)\n- Réaliser des prévisions à court terme (ou changement de variable non linéaire $Z = \\ln Y$)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Ajustement affine (moindres carrés) et prévisions :")}`,
          evalEnseignant: "- Faire déterminer la droite de régression de l'activité et prévoir $y$ pour $x = 8$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} En reprenant la série de la séance 1 :\n` +
            ggbBlock({
              type: "plot",
              caption: "Droite de régression de y en x par les moindres carrés : y = 3.3x + 8.1",
              xMin: 0,
              xMax: 7,
              yMin: 5,
              yMax: 32,
              grid: true,
              functions: [{ expr: "3.3 * x + 8.1", label: "D(y/x)", color: "#dc2626" }],
            }) +
            "1) Déterminer l'équation réduite $y = ax + b$ de la droite de régression de $y$ en $x$.\n" +
            "2) Vérifier qu'elle passe par $G(3; 18)$ et estimer le chiffre d'affaires pour l'année de rang $x = 8$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Droite de régression par les moindres carrés :")}`,
          `${green("Droite de régression de $y$ en $x$ ($D_{y/x}$) :")} C'est la droite $y = ax + b$ qui minimise $\\sum_{i=1}^n (y_i - (ax_i + b))^2$ :\n` +
            "$$a = \\frac{\\text{Cov}(X, Y)}{V(X)} = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} \\qquad \\text{et} \\qquad b = \\bar{y} - a\\bar{x}$$\n" +
            "Elle passe toujours par le point moyen **$G(\\bar{x}; \\bar{y})$**. (Pour $D_{x/y} : x = a'y + b'$, $a' = \\frac{\\text{Cov}(X,Y)}{V(Y)}$ et $r^2 = a \\cdot a'$).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\bar{x}, \\bar{y}, V(X), \\text{Cov}(X,Y)$ et $y = ax + b$ pour $(1;4), (2;6), (3;9), (4;11), (5;15)$.`,
          `${blue("Exercice 2 :")} On donne $G(5; 20)$, $V(X) = 4$, $V(Y) = 16$ et $\\text{Cov}(X,Y) = 7{,}2$. Calculer $r$ et l'équation de $D_{y/x}$.`,
          `${blue("Exercice 3 :")} Si $a = 2{,}5$ dans $D_{y/x}$ et $a' = 0{,}36$ dans $D_{x/y}$, calculer $|r|$ et justifier le sens de la corrélation.`,
          `${red("Points de vigilance :")} Toujours vérifier que $|r| \\le 1$ et que la droite $y = ax + b$ passe bien par $G(\\bar{x}; \\bar{y})$.`,
        ].join("<br><br>")
      ),
    ],
  },
];
