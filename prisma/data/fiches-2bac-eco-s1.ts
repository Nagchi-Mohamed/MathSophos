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
const STREAM = "SC_ECONOMIE";
const TEXTBOOK = "Manuel officiel 2BAC Sc. Économiques";

export const FICHES_2BAC_ECO_S1: FicheSeedRecord[] = [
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
          warmup: "- Quand dit-on qu'une fonction $f$ est continue en $x_0$ ?",
          tissageEnseignant:
            "- Définir continuité en $x_0$ (à droite/gauche), image d'un intervalle et **TVI** appliqué au prix d'équilibre et au point mort\n- Introduire la fonction réciproque $f^{-1}$ et les racines $n$-ièmes $\\sqrt[n]{x}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Continuité et Théorème des Valeurs Intermédiaires (TVI) :")}\n${red("II. Fonction réciproque $f^{-1}$ et $\\sqrt[n]{x}$ :")}`,
          evalEnseignant:
            "- Faire déterminer le point mort par TVI + dichotomie et calculer $f^{-1}$ sur des cas simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} L'offre et la demande d'un bien selon son prix $p \\in [1; 10]$ sont $O(p) = p^3 - 1$ et $D(p) = \\frac{120}{p}$.\n` +
            "Poser $f(p) = O(p) - D(p)$, étudier sa continuité et sa monotonie, et prouver par le TVI l'existence d'un unique prix d'équilibre $p^* \\in ]3; 4[$.",
          `${red("Application 1 :")} 1) Soit $g(x) = x^3 + x - 5$. Montrer que $g$ réalise une bijection $\\mathbb{R} \\to \\mathbb{R}$, et encadrer l'unique solution de $g(x)=0$ dans $[1; 2]$ à $0{,}25$ près.\n` +
            "2) Soit $h(x) = \\sqrt[3]{2x + 1}$. Résoudre $h(x) = 3$ et calculer $h^{-1}(y)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Continuité et TVI :")}`,
          "• $f$ continue en $x_0 \\iff \\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$.\n" +
            "• **TVI (Unicité) :** Si $f$ est continue et **strictement monotone** sur $[a; b]$ avec $f(a)\\cdot f(b) < 0$, alors $f(x) = 0$ admet une **unique** solution $\\alpha \\in ]a; b[$. *(Méthode de dichotomie : diviser $[a;b]$ par 2 à chaque étape.)*",
          `${red("II. Fonction réciproque $f^{-1}$ et $\\sqrt[n]{x}$ :")}`,
          "• Si $f$ est continue et strictement monotone sur $I$, elle admet une bijection réciproque $f^{-1} : f(I) \\to I$ continue, de même sens de variation, symétrique par rapport à $y = x$.\n" +
            "• $\\sqrt[n]{x} = x^{\\frac{1}{n}}$ ($x \\ge 0$) : $(\\sqrt[n]{x})^n = x$ ; $\\lim_{x\\to 1} \\frac{\\sqrt[3]{x}-1}{x-1} = \\frac{1}{3}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $B(q) = q^3 - 6q^2 + 15q - 18$ le bénéfice ($q \\ge 0$). Montrer que $B$ est strictement croissante et s'annule en un unique seuil de rentabilité $q_0 \\in ]2; 3[$.",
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Rappeler la formule de dérivée de $\\sqrt{u(x)}$ et de $(g \\circ f)(x)$",
          tissageEnseignant:
            "- Consolider $(g \\circ f)'$ et la dérivée de la réciproque $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$\n- Relier le signe de $f''$ (concavité/convexité/point d'inflexion) à l'évolution du coût marginal ($C''(q) = C'_m(q)$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivées composées et dérivée de $f^{-1}$ :")}\n${red("II. Concavité ($f''$), point d'inflexion et microéconomie :")}`,
          evalEnseignant:
            "- Faire calculer $(f^{-1})'(y_0)$, étudier le point d'inflexion d'un coût total $C(q)$ et optimiser un bénéfice",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le coût total de production de $q \\in [0; 10]$ tonnes est $C(q) = q^3 - 9q^2 + 30q + 50$ (en kDH).\n` +
            "1) Calculer le coût marginal $C_m(q) = C'(q)$ et sa dérivée $C''(q)$.\n" +
            "2) Étudier le signe de $C''(q)$ : pour quelle quantité $q_0$ le coût marginal est-il minimal (point d'inflexion de $C$) ?",
          `${red("Application 1 :")} Soit $f(x) = x^3 + 2x + 1$. Calculer $(f^{-1})'(4)$, puis dériver $h(x) = \\sqrt[3]{x^2 + 7}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivée composée et réciproque :")}`,
          "• $(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$. Pour $u > 0$ : $(\\sqrt[n]{u})' = \\frac{u'}{n\\sqrt[n]{u^{n-1}}}$.\n" +
            "• $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$ lorsque $y_0 = f(x_0)$ et $f'(x_0) \\neq 0$.",
          `${red("II. Concavité ($f''$) et interprétation économique :")}`,
          "• $f'' \\ge 0 \\implies$ **convexe** ($\\cup$, coût marginal croissant = rendements décroissants) ; $f'' \\le 0 \\implies$ **concave** ($\\cap$, coût marginal décroissant = rendements croissants).\n" +
            "• Si $f''$ s'annule en $q_0$ en changeant de signe : **point d'inflexion** (le coût marginal passe d'une phase décroissante à croissante).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Une fonction de coût est $C(q) = 0{,}5q^3 - 6q^2 + 35q + 20$. Déterminer la quantité de production correspondant au point d'inflexion et la valeur minimale du coût marginal.",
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
          warmup: "- Quelle est la limite de $(0{,}85)^n$ quand $n \\to +\\infty$ ?",
          tissageEnseignant:
            "- Donner limites de référence ($q^n$, $n^p$, $\\frac{1}{n^p}$), comparaison/gendarmes et convergence monotone\n- Traiter l'exercice type Bac Éco : $u_{n+1} = au_n + b$ (ou homographique) $\\to$ suite auxiliaire géométrique $v_n$ $\\to$ expression en $n$ $\\to$ limite à long terme",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites et critères de convergence de suites :")}\n${red("II. Suites $u_{n+1} = au_n + b$ et modélisation économique :")}`,
          evalEnseignant:
            "- Faire résoudre un exercice complet d'évolution de clientèle ou de capital (type Examen National Éco)",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National Éco) :")} Un opérateur a $200\\,000$ abonnés en $2024$. Chaque année, il perd $15\\%$ de ses anciens abonnés mais en gagne $60\\,000$ nouveaux ($u_0 = 200$, en milliers, $u_{n+1} = 0{,}85u_n + 60$).\n` +
            "1) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n < 400$ et que $(u_n)$ est croissante.\n" +
            "2) Poser $v_n = u_n - 400$, exprimer $v_n$ puis $u_n$ en fonction de $n$, et calculer $\\lim_{n\\to+\\infty} u_n$. Interpréter.",
          `${red("Application 1 :")} Calculer $\\lim_{n\\to+\\infty} \\frac{4^n - 2^n}{4^n + 3^n}$ et étudier $u_0 = 1,\\; u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$ via $v_n = \\frac{u_n - 1}{u_n + 2}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites et convergence :")}`,
          "• **Suite géométrique $q^n$ :** $\\lim q^n = 0$ si $|q| < 1$ ; $+\\infty$ si $q > 1$.\n" +
            "• **Théorème monotone :** Toute suite croissante majorée (ou décroissante minorée) converge.\n" +
            "• **Théorème du point fixe :** Si $u_{n+1} = f(u_n)$ converge vers $\\ell$ et $f$ est continue en $\\ell$, alors **$f(\\ell) = \\ell$**.",
          `${red("II. Méthode type Bac Éco ($u_{n+1} = au_n + b$, $|a| < 1$) :")}`,
          "• On résout $\\ell = a\\ell + b \\implies \\ell = \\frac{b}{1 - a}$, puis **$v_n = u_n - \\ell$** est géométrique de raison $a$ :\n" +
            "$$u_n = \\ell + (u_0 - \\ell)a^n \\xrightarrow[n\\to+\\infty]{} \\ell \\qquad (\\text{équilibre à long terme})$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $u_0 = 5$ et $u_{n+1} = \\frac{3}{4}u_n + 2$. Montrer que $u_n \\le 8$, que $(u_n)$ est croissante, exprimer $u_n$ via $v_n = u_n - 8$ et calculer $\\lim u_n$.",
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment isoler $n$ dans l'équation $(1{,}06)^n = 2$ (temps de doublement d'un capital) ?",
          tissageEnseignant:
            "- Consolider propriétés algébriques, limites usuelles ($\\frac{\\ln x}{x}$, $x\\ln x$, $\\frac{\\ln(1+x)}{x}$) et dérivée $\\frac{u'}{u}$\n- Appliquer à l'économie : temps de doublement d'un capital ($\\ln(1+i)^n$), taux de croissance logarithmique $\\frac{f'(x)}{f(x)}$ et étude complète d'une fonction de coût/bénéfice avec $\\ln$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propriétés, limites et dérivées de $\\ln$ :")}\n${red("II. Applications économiques et étude de fonctions avec $\\ln$ :")}`,
          evalEnseignant:
            "- Faire déterminer la durée $n$ minimale de placement et étudier une fonction de coût avec $\\ln(x+1)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un capital $C_0$ est placé à $6\\%$ l'an à intérêts composés ($C_n = C_0(1{,}06)^n$).\n` +
            "À l'aide du logarithme népérien, trouver le nombre minimal d'années $n$ pour que le capital double ($C_n \\ge 2C_0$).",
          `${red("Application 1 :")} 1) Résoudre $2\\ln x - \\ln(x+2) = 0$ et calculer $\\lim_{x\\to +\\infty} (2x - 3\\ln x)$.\n` +
            "2) Étudier les variations et le minimum de $C_M(q) = q + 2 - 4\\ln q$ sur $[1; 10]$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Fonction $\\ln$ : algèbre, limites et dérivée :")}`,
          "• $\\ln(ab) = \\ln a + \\ln b$, $\\ln\\frac{a}{b} = \\ln a - \\ln b$, $\\ln(a^n) = n\\ln a$, $\\ln 1 = 0$, $\\ln e = 1$.\n" +
            "• **Limites :** $\\lim_{0^+}\\ln x = -\\infty$, $\\lim_{+\\infty}\\ln x = +\\infty$, $\\lim_{+\\infty}\\frac{\\ln x}{x^n} = 0$, $\\lim_{0^+} x^n\\ln x = 0$, $\\lim_0 \\frac{\\ln(1+x)}{x} = 1$.\n" +
            "• **Dérivée :** $(\\ln u)' = \\frac{u'}{u}$ (c'est le **taux de croissance instantané** de $u$).",
          `${red("II. Application financière :")}`,
          "• $(1+i)^n \\ge K \\iff n\\ln(1+i) \\ge \\ln K \\iff n \\ge \\frac{\\ln K}{\\ln(1+i)}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $f(x) = x - 1 - 2\\ln x$ sur $]0; +\\infty[$. Étudier ses variations, tracer $\\mathcal{C}_f$ et vérifier le signe de $f(x)$ sur $[1; +\\infty[$.",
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la limite de $x e^{-x}$ quand $x \\to +\\infty$ ?",
          tissageEnseignant:
            "- Consolider $e^x > 0$, algèbre, limites usuelles ($\\frac{e^x}{x^n}, x^n e^x$) et dérivée $(e^u)' = u'e^u$\n- Modéliser et étudier des fonctions de demande/saturation ou bénéfice exponentiel (fonction logistique $f(t) = \\frac{M}{1 + a e^{-kt}}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Exponentielle : propriétés, limites et dérivation :")}\n${red("II. Modèles exponentiels économiques et fonction logistique :")}`,
          evalEnseignant:
            "- Faire traiter un sujet type National Éco avec $(ax+b)e^{-cx}$ et fonction logistique (seuil de saturation)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le chiffre d'affaires mensuel (en kDH) après $t \\ge 0$ mois de lancement est $f(t) = \\frac{120}{1 + 5e^{-0{,}4t}}$.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe logistique f(t) = 120/(1 + 5*e^(-0.4t)) avec asymptote de saturation y = 120",
              xMin: 0,
              xMax: 15,
              yMin: 0,
              yMax: 140,
              grid: true,
              functions: [{ expr: "120 / (1 + 5 * exp(-0.4 * x))", label: "f(t)", color: "#2563eb", domain: [0, 15] }],
              asymptotes: [{ axis: "y", value: 120, label: "Saturation y=120", color: "#dc2626" }],
            }) +
            "1) Calculer $f(0)$ et $\\lim_{t\\to +\\infty} f(t)$ (plafond de saturation).\n" +
            "2) Calculer $f'(t)$ et montrer que $f$ est strictement croissante, puis résoudre $f(t) \\ge 90$.",
          `${red("Application 1 :")} Soit $B(x) = (4x - 2)e^{-0{,}5x} + 1$ sur $[0; +\\infty[$. Étudier $B'(x)$ et trouver le bénéfice maximal.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Rappels et outils d'analyse sur $e^x$ :")}`,
          "• $\\forall x \\in \\mathbb{R},\\; e^x > 0$ ; $(e^u)' = u'e^u$ ; $\\lim_{+\\infty} \\frac{e^x}{x^n} = +\\infty$ ; $\\lim_{-\\infty} x^n e^x = 0$ ; $\\lim_{+\\infty} x^n e^{-x} = 0$.",
          `${red("II. Modèles exponentiels économiques :")}`,
          "• **Courbe logistique** $f(t) = \\frac{M}{1 + a e^{-kt}}$ ($k, a > 0$) : croissante de $\\frac{M}{1+a}$ vers l'asymptote de saturation **$y = M$**, avec point d'inflexion lorsque $f(t) = \\frac{M}{2}$ *(taux de diffusion maximal)*.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $e^{2x} - 4e^x + 3 = 0$ et calculer $\\lim_{x\\to +\\infty} (2x + 1)e^{-x}$.",
          `${red("2. Exercices d'entraînement (Type National Sc. Éco) :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = x - 1 + (2x - 1)e^{-x}$ sur $[0; +\\infty[$. Montrer que $y = x - 1$ est asymptote oblique en $+\\infty$, calculer $f'(x)$ et dresser le tableau de variations.",
        ].join("<br><br>")
      ),
    ],
  },
];
