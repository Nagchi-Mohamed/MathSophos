import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_2BAC;
const STREAM = "SC_ECONOMIE";
const TEXTBOOK = "Manuel officiel 2BAC Sc. Économiques";

export const FICHES_2BAC_ECO: FicheSeedRecord[] = [
  // 2ECO-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Limites et continuité",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la continuité d'une fonction en un point et sur un intervalle.\n- Appliquer le Théorème des Valeurs Intermédiaires (TVI) à des problèmes économiques (point mort, équilibre offre-demande).\n- Déterminer la fonction réciproque $f^{-1}$ d'une fonction continue strictement monotone et manipuler les puissances rationnelles.",
    programContents:
      "- Continuité sur un intervalle et prolongement par continuité.\n- Image d'un intervalle et TVI.\n- Fonction réciproque $f^{-1}$ et racines $n$-ièmes.",
    pedagogicalGuidelines: "Contextualiser avec l'économie (point mort, équilibre de marché). La trigonométrie avancée et $\\arctan$ sont hors programme.",
    prerequisites: "- Limites et continuité (1BAC Éco).",
    extensions: "- Dérivation, suites, $\\ln$, $\\exp$ (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider continuité, image d'un intervalle, TVI et bijection réciproque sur des fonctions économiques.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Continuité et TVI :")}\n${red("2) Fonction réciproque $f^{-1}$ :")}`,
          evalEnseignant: "- Proposer des applications du TVI à la recherche du point mort et au calcul de $f^{-1}$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le bénéfice d'une entreprise est $B(q) = -q^3 + 6q^2 - 20$ ($q \\in [1; 4]$). Montrer que $B(q) = 0$ admet une unique solution $q_0 \\in ]2; 3[$ (seuil de rentabilité).`,
          `${red("Application :")} Soit $f(x) = x^3 + x + 1$ sur $[0; +\\infty[$. Montrer que $f$ admet une réciproque $f^{-1}$ sur $[1; +\\infty[$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Continuité et TVI :")}`,
          "Si $f$ est continue et strictement monotone sur $[a; b]$ et $k$ est compris entre $f(a)$ et $f(b)$, alors $f(x) = k$ admet une **unique solution** dans $[a; b]$.",
          `${red("2) Fonction réciproque :")}`,
          "Si $f$ est continue et strictement monotone sur $I$, elle réalise une bijection de $I$ sur $J = f(I)$ et $f^{-1}$ a même sens de variation.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices typés Examen National Éco combinant continuité et TVI."),
    ],
  },

  // 2ECO-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et applications",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée de fonctions composées et de $f^{-1}$.\n- Étudier les branches infinies, la concavité et les points d'inflexion.\n- Optimiser des fonctions économiques (élasticité, coût moyen, coût marginal, profit maximal).",
    programContents:
      "- Dérivabilité et opérations ($(g\\circ f)'$, $(f^{-1})'$).\n- Asymptotes, concavité et points d'inflexion.\n- Applications économiques : coût marginal, élasticité, seuil optimal.",
    pedagogicalGuidelines: "Toujours lier les résultats d'analyse à l'interprétation économique. Rolle, TAF et IAF sont hors programme.",
    prerequisites: "- Dérivation (1BAC Éco), continuité (2BAC Éco).",
    extensions: "- Fonctions $\\ln$, $\\exp$ et intégrales (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider dérivées composées, concavité ($f''$) et points d'inflexion, avec interprétation économique (rendements croissants/décroissants).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Dérivation, concavité et inflexion :")}\n${red("2) Applications économiques :")}`,
          evalEnseignant: "- Proposer une étude de coût total $C(q)$ avec point d'inflexion et coût moyen minimal.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $C(q) = q^3 - 9q^2 + 30q + 16$ ($q \\ge 1$). Calculer $C'(q)$ et $C''(q)$ ; trouver le point d'inflexion et le minimum de $C_M(q) = \\frac{C(q)}{q}$.`,
          `${red("Application :")} Calculer $(f^{-1})'(5)$ pour $f(x) = x^3 + x + 3$ (sachant $f(1) = 5$).`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Dérivation et concavité :")}`,
          "• $(g\\circ f)'(x) = f'(x) g'(f(x))$ ; $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$.\n" +
            "• Point d'inflexion lorsque $f''(x)$ s'annule en changeant de signe (passage de rendements croissants à décroissants).",
          `${red("2) Optimum économique :")}`,
          "Le coût moyen $C_M(q) = \\frac{C(q)}{q}$ est minimal lorsque $C'_M(q) = 0 \\iff C'(q) = C_M(q)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes économiques avec coût, recette, profit et élasticité."),
    ],
  },

  // 2ECO-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la convergence d'une suite monotone bornée et calculer des limites de suites usuelles ($q^n$).\n- Étudier des suites arithmético-géométriques $u_{n+1} = au_n + b$ et récurrentes $u_{n+1} = f(u_n)$.\n- Modéliser l'évolution d'un capital, d'un emprunt ou d'une population.",
    programContents:
      "- Convergence des suites monotones bornées.\n- Suites arithmético-géométriques et suites auxiliaires géométriques.\n- Suites $u_{n+1} = f(u_n)$ ($f(\\ell) = \\ell$).",
    pedagogicalGuidelines: "Exercices typés Examen National Sciences Économiques. Suites adjacentes abstraites hors programme.",
    prerequisites: "- Suites (1BAC Éco), continuité (2BAC Éco).",
    extensions: "- Modèles macroéconomiques et financiers.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter les limites de suites géométriques $q^n$, la convergence monotone et la résolution complète de $u_{n+1} = au_n + b$.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limites et convergence monotone :")}\n${red("2) Suites $u_{n+1} = au_n + b$ et $u_{n+1} = f(u_n)$ :")}`,
          evalEnseignant: "- Proposer deux exercices typés Bac Éco (suite auxiliaire + modélisation d'abonnés/capital).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un capital évolue selon $u_0 = 50$ et $u_{n+1} = 0{,}8 u_n + 40$. Poser $v_n = u_n - 200$, montrer que $(v_n)$ est géométrique, trouver $u_n$ et $\\lim_{n\\to+\\infty} u_n$.`,
          `${red("Application :")} Soit $w_0 = 2$ et $w_{n+1} = \\frac{3w_n + 2}{w_n + 2}$. Montrer $1 \\le w_n \\le 2$, monotonie et calculer $\\lim w_n$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limites et convergence :")}`,
          "$\\lim_{n\\to+\\infty} q^n = 0$ si $|q| < 1$ et $+\\infty$ si $q > 1$. Toute suite croissante majorée (ou décroissante minorée) converge.",
          `${red("2) Suites $u_{n+1} = f(u_n)$ :")}`,
          "Si $(u_n)$ converge vers $\\ell$ et $f$ est continue en $\\ell$, alors $f(\\ell) = \\ell$. Pour $u_{n+1} = a u_n + b$ ($a \\neq 1$), $v_n = u_n - \\frac{b}{1-a}$ est géométrique de raison $a$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des problèmes économiques avec suites arithmético-géométriques et sommes."),
    ],
  },

  // 2ECO-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions logarithmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la fonction $\\ln$, ses propriétés algébriques, équations/inéquations, limites remarquables et dérivée.\n- Étudier des fonctions économiques comportant $\\ln$ et calculer le taux de croissance logarithmique.",
    programContents:
      "- Fonction logarithme népérien $\\ln$.\n- Limites usuelles et dérivée $(\\ln u)' = \\frac{u'}{u}$.\n- Étude de fonctions et applications économiques.",
    pedagogicalGuidelines: "Inclure le calcul du taux de croissance / élasticité logarithmique et l'étude de fonctions de coût/demande.",
    prerequisites: "- Dérivation (2BAC Éco).",
    extensions: "- Fonctions exponentielles et calcul intégral (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter $\\ln$, ses limites ($x\\ln x$, $\\frac{\\ln x}{x}$), sa dérivée et une étude complète économique.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonction $\\ln$, limites et dérivée :")}\n${red("2) Applications économiques :")}`,
          evalEnseignant: "- Proposer des équations/inéquations avec $\\ln$ et une étude de bénéfice logarithmique.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier $B(x) = x - 2 - \\ln x$ sur $]0; +\\infty[$ (limites, dérivée, minimum, signe) et résoudre $\\ln(x+1) + \\ln(x) = \\ln 6$.`,
          `${red("Application :")} Le coût total (en kDH) est $C(q) = q + 10 + 4\\ln(q + 1)$. Étudier la croissance de $C$ et calculer le coût marginal pour $q = 3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Règles, limites et dérivée de $\\ln$ :")}`,
          "$\\ln(ab)=\\ln a + \\ln b$ ; $(\\ln u)' = \\frac{u'}{u}$ ; $\\lim_{0^+} x\\ln x = 0$ ; $\\lim_{+\\infty}\\frac{\\ln x}{x} = 0$.",
          `${red("2) Taux de croissance :")}`,
          "La variation relative d'une fonction positive $f$ s'approxime par la dérivée de $\\ln f(t)$ : $(\\ln f(t))' = \\frac{f'(t)}{f(t)}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer un problème d'analyse économique du Bac avec fonction $\\ln$ et lecture graphique."),
    ],
  },

  // 2ECO-S1-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser la fonction $\\exp(x) = e^x$, ses propriétés algébriques, équations/inéquations, limites usuelles et dérivée.\n- Modéliser des phénomènes de croissance, saturation (courbe logistique) ou actualisation continue.",
    programContents:
      "- Fonction exponentielle $\\exp(x) = e^x$.\n- Limites remarquables et dérivée $(e^u)' = u'e^u$.\n- Étude de fonctions mixtes avec $\\ln$ et $\\exp$ en économie.",
    pedagogicalGuidelines: "Inclure des fonctions mixtes avec $\\ln$ et $\\exp$ préparant directement le Problème du Bac National.",
    prerequisites: "- Fonctions logarithmes (2BAC Éco).",
    extensions: "- Calcul intégral (2BAC Éco S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter $\\exp$, ses limites de croissance comparée et l'étude de fonctions économiques mixtes.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Fonction exponentielle, limites et dérivée :")}`,
          evalEnseignant: "- Proposer des résolutions d'équations exponentielles et une étude complète typée Bac Éco.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $e^{2x} - 4e^x + 3 = 0$ et étudier $f(x) = (2x - 1)e^{-x} + 1$ sur $[0; +\\infty[$ (asymptote $y = 1$).` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = (2x - 1)e^(-x) + 1 avec asymptote y = 1",
              xMin: -0.5,
              xMax: 6,
              yMin: -0.5,
              yMax: 2.5,
              grid: true,
              functions: [{ expr: "(2*x - 1)*exp(-x) + 1", label: "Cf", color: "#2563eb" }],
              asymptotes: [{ axis: "y", value: 1, label: "y=1", color: "#dc2626" }],
            }),
          `${red("Application :")} Un chiffre d'affaires est modélisé par $f(t) = \\frac{100}{1 + 4e^{-0{,}5t}}$ ($t \\ge 0$). Calculer $f(0)$, $\\lim_{+\\infty} f(t)$ et vérifier que $f$ est croissante.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Propriétés, limites et dérivée :")}`,
          "$e^x > 0$, $(e^u)' = u'e^u$, $\\lim_{+\\infty}\\frac{e^x}{x^n} = +\\infty$, $\\lim_{-\\infty} x^n e^x = 0$, $\\lim_0 \\frac{e^x-1}{x} = 1$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer un sujet complet du Bac Éco avec fonction exponentielle et suite associée."),
    ],
  },

  // 2ECO-S2-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Calcul intégral",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer des primitives usuelles et des intégrales définies (linéarité, Chasles, intégration par parties).\n- Calculer des aires planes, la valeur moyenne d'une fonction et le surplus du consommateur/producteur.",
    programContents:
      "- Primitives usuelles d'une fonction continue.\n- Intégrale définie et intégration par parties.\n- Calcul d'aires, valeur moyenne et applications économiques (surplus).",
    pedagogicalGuidelines: "Éviter les techniques d'intégration purement abstraites (changement de variable et sommes de Riemann sont hors programme).",
    prerequisites: "- Dérivation, $\\ln$, $\\exp$ (2BAC Éco).",
    extensions: "- Études économiques et probabilités continues post-bac.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter primitives usuelles, intégrale définie, IPP et calcul d'aire / valeur moyenne économique.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Primitives et intégrale définie (IPP) :")}\n${red("2) Aires, valeur moyenne et surplus :")}`,
          evalEnseignant: "- Proposer des calculs d'intégrales par IPP et un calcul de valeur moyenne / surplus.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer $\\int_1^e x\\ln x\\,dx$ et $\\int_0^1 (2x + 1)e^x\\,dx$ par parties.`,
          `${red("Application :")} Soit le coût marginal $C_m(q) = 2q + 3 - \\frac{1}{q+1}$ ($q \\ge 0$). Calculer $\\int_0^3 C_m(q)dq$ et en déduire la variation de coût total.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Primitives, intégrale et IPP :")}`,
          "$\\int_a^b f(x)dx = [F(x)]_a^b$. IPP : $\\int_a^b u'v\\,dx = [uv]_a^b - \\int_a^b u v'\\,dx$.",
          `${red("2) Valeur moyenne et aire :")}`,
          "• Valeur moyenne sur $[a; b]$ : $\\mu = \\frac{1}{b-a}\\int_a^b f(x)dx$.\n" +
            "• Aire entre $\\mathcal{C}_f$ et $(Ox)$ sur $[a; b]$ ($f \\ge 0$) : $\\left(\\int_a^b f(x)dx\\right) u.a.$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices du Bac Éco intégrant primitives, IPP et aire/surplus."),
    ],
  },

  // 2ECO-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer probabilités conditionnelles, probabilités totales (arbres pondérés) et tester l'indépendance.\n- Déterminer la loi d'une variable aléatoire discrète ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale.",
    programContents:
      "- Probabilité sur un univers fini et équiprobabilité.\n- Probabilité conditionnelle et arbres pondérés.\n- Indépendance d'événements.\n- Variable aléatoire ($E(X), V(X), \\sigma(X)$) et loi binomiale.",
    pedagogicalGuidelines: "Ancre les exercices dans des contextes d'entreprise, contrôle qualité, assurance et sondages. Lois continues hors programme.",
    prerequisites: "- Dénombrement (1BAC Éco).",
    extensions: "- Statistiques inférentielles.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter conditionnement, arbres pondérés, probabilités totales, variable aléatoire et loi binomiale.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Probabilité conditionnelle et arbres pondérés :")}\n${red("2) Variable aléatoire et loi binomiale :")}`,
          evalEnseignant: "- Proposer un exercice d'entreprise avec arbre pondéré + Bernoulli.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dans une usine, deux machines $M_1$ ($60\\%$ de la production) et $M_2$ ($40\\%$) produisent respectivement $2\\%$ et $5\\%$ de pièces défectueuses. Construire l'arbre pondéré, calculer $P(D)$ et $P_D(M_2)$.`,
          `${red("Application :")} On prélève $5$ pièces avec remise dans une production où $p = 0{,}04$ de défaut. Quelle est la probabilité d'avoir au plus $1$ pièce défectueuse ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Arbre pondéré et probabilités totales :")}`,
          "$P(A\\cap B) = P(A) P_A(B)$ ; $P(B) = \\sum P(A_i) P_{A_i}(B)$ ; indépendance $\\iff P(A\\cap B) = P(A)P(B)$.",
          `${red("2) Variable aléatoire et loi binomiale :")}`,
          "$E(X) = \\sum x_i p_i$, $V(X) = \\sum x_i^2 p_i - (E(X))^2$. Pour $X \\sim \\mathcal{B}(n;p)$ : $P(X=k) = C_n^k p^k (1-p)^{n-k}$, $E(X)=np$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer deux exercices complets d'annales du Bac Économie (urnes + arbres pondérés)."),
    ],
  },

  // 2ECO-S2-08
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistiques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Représenter un nuage de points à deux variables et déterminer le point moyen $G(\\bar{x}, \\bar{y})$.\n- Calculer la covariance $\\text{Cov}(X, Y)$, le coefficient de corrélation linéaire $r$ et l'équation de la droite d'ajustement affine par la méthode des moindres carrés ($y = ax + b$) pour faire des prévisions.",
    programContents:
      "- Série statistique double $(x_i, y_i)$ et nuage de points.\n- Point moyen $G(\\bar{x}, \\bar{y})$.\n- Covariance et coefficient de corrélation linéaire $r$.\n- Droite de régression de $y$ en $x$ par la méthode des moindres carrés et prévisions.",
    pedagogicalGuidelines: "Privilégier des applications économiques réelles de prévision de ventes, PIB ou demande.",
    prerequisites: "- Statistique (1BAC Éco).",
    extensions: "- Économétrie et séries temporelles.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Introduire le nuage de points, le point moyen $G$, puis les formules de covariance, corrélation $r$ et droite des moindres carrés.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Nuage de points et point moyen $G$ :")}\n${red("2) Covariance, corrélation et droite de régression :")}`,
          evalEnseignant: "- Proposer un calcul complet de $(x_i, y_i)$ jusqu'à la prévision de $y$ pour un rang futur.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les ventes annuelles d'une entreprise (en MDH) sur $5$ ans ($x_i = 1, 2, 3, 4, 5$) sont $y_i = 12, 15, 19, 21, 25$. Placer le nuage de points, calculer $\\bar{x}, \\bar{y}, V(X), V(Y), \\text{Cov}(X,Y)$, le coefficient $r$ et la droite de régression.` +
            ggbBlock({
              type: "plot",
              caption: "Nuage de points et droite d'ajustement linéaire y = 3.2 x + 8.8",
              xMin: 0,
              xMax: 7,
              yMin: 5,
              yMax: 32,
              grid: true,
              functions: [{ expr: "3.2*x + 8.8", label: "y=3.2x+8.8", color: "#dc2626" }],
              points: [
                { x: 1, y: 12, color: "#2563eb" },
                { x: 2, y: 15, color: "#2563eb" },
                { x: 3, y: 19, label: "G(3;18.4)", color: "#16a34a" },
                { x: 4, y: 21, color: "#2563eb" },
                { x: 5, y: 25, color: "#2563eb" },
              ],
            }),
          `${red("Application :")} Estimer les ventes prévues pour l'année de rang $x = 8$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Point moyen et covariance :")}`,
          "• $G(\\bar{x}; \\bar{y})$ avec $\\bar{x} = \\frac{1}{N}\\sum x_i$, $\\bar{y} = \\frac{1}{N}\\sum y_i$.\n" +
            "• **Covariance :** $\\text{Cov}(X, Y) = \\frac{1}{N}\\sum_{i=1}^N x_i y_i - \\bar{x}\\bar{y}$.",
          `${red("2) Corrélation linéaire et droite des moindres carrés :")}`,
          "• **Coefficient de corrélation :** $r = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y} \\in [-1; 1]$ (ajustement pertinent si $|r|$ est proche de $1$).\n" +
            "• **Droite de régression de $y$ en $x$ :** $y = ax + b$ passant par $G(\\bar{x}; \\bar{y})$ avec **$a = \\frac{\\text{Cov}(X,Y)}{V(X)}$** et **$b = \\bar{y} - a\\bar{x}$**.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de prévision économique et de changement de variable pour linéariser un nuage exponentiel $z_i = \\ln y_i$."),
    ],
  },
];
