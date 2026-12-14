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

export const FICHES_2BAC_ECO_S2: FicheSeedRecord[] = [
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Si $C_m(q) = C'(q)$, comment retrouver $C(q) - C(0)$ à l'aide d'une intégrale ?",
          tissageEnseignant:
            "- Rappeler primitives ($u'u^r, \\frac{u'}{u}, u'e^u$) et définir $\\int_a^b f(x)dx = F(b) - F(a)$\n- Pratiquer l'**intégration par parties** ($\\int x e^{-ax}dx$, $\\int \\ln x\\,dx$) et les applications économiques : valeur moyenne, aire, coût total, **surplus du consommateur** et **du producteur**",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Primitives, intégrale définie et IPP :")}\n${red("II. Aires et surplus économique (consommateur / producteur) :")}`,
          evalEnseignant:
            "- Faire calculer des intégrales par IPP, une valeur moyenne et le surplus au point d'équilibre $(q_e, p_e)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les fonctions de demande et d'offre sont $p = D(q) = 40 - 0{,}5q$ et $p = O(q) = 10 + q$.` +
            ggbBlock({
              type: "plot",
              caption: "Équilibre offre/demande en q_e = 20, p_e = 30 et surplus du consommateur",
              xMin: 0,
              xMax: 35,
              yMin: 0,
              yMax: 45,
              grid: true,
              functions: [
                { expr: "40 - 0.5*x", label: "Demande", color: "#2563eb", domain: [0, 35] },
                { expr: "10 + x", label: "Offre", color: "#dc2626", domain: [0, 35] },
              ],
            }) +
            "1) Trouver le point d'équilibre $(q_e; p_e)$ ($D(q_e) = O(q_e)$).\n" +
            "2) Calculer le surplus du consommateur $SC = \\int_0^{q_e} [D(q) - p_e]\\,dq$ et le surplus du producteur $SP = \\int_0^{q_e} [p_e - O(q)]\\,dq$.",
          `${red("Application 1 :")} Calculer par IPP : $\\int_0^2 x e^{-0{,}5x}\\,dx$ et $\\int_1^e \\ln x\\,dx$, puis la valeur moyenne de $f(x) = \\frac{e^x}{e^x + 1}$ sur $[0; 1]$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Primitives, intégrale et IPP :")}`,
          "• $\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)$ ; **IPP :** $\\int_a^b u'(x)v(x)\\,dx = [u(x)v(x)]_a^b - \\int_a^b u(x)v'(x)\\,dx$.\n" +
            "• **Valeur moyenne sur $[a; b]$ :** $\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.",
          `${red("II. Applications économiques :")}`,
          "• **Coût total :** $C(q) = C(0) + \\int_0^q C_m(t)\\,dt$.\n" +
            "• **Surplus du consommateur :** $SC = \\int_0^{q_e} D(q)\\,dq - p_e q_e$.\n" +
            "• **Surplus du producteur :** $SP = p_e q_e - \\int_0^{q_e} O(q)\\,dq$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer l'aire entre $\\mathcal{C}_f$ ($f(x) = (x+1)e^{-x}$), $(Ox)$, $x = 0$ et $x = 2$ (en $\\text{cm}^2$, unité $2\\text{ cm}$).",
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
          warmup: "- Dans une entreprise, $60\\%$ viennent de l'usine A (avec $3\\%$ de défauts) et $40\\%$ de B ($5\\%$ de défauts) : dresser l'arbre",
          tissageEnseignant:
            "- Consolider équiprobabilité, conditionnement $P_A(B)$, probabilités totales, **formule de Bayes** $P_B(A)$ et indépendance\n- Maîtriser les variables aléatoires ($E(X), V(X), \\sigma(X)$) et la loi binomiale $\\mathcal{B}(n; p)$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Conditionnement, probabilités totales et formule de Bayes :")}\n${red("II. Variable aléatoire discrète et loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          evalEnseignant:
            "- Faire résoudre un exercice type Bac Éco : contrôle qualité (Bayes) + variable aléatoire + $\\mathcal{B}(n; p)$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Reprendre les usines $A$ ($60\\%$, $3\\%$ défauts) et $B$ ($40\\%$, $5\\%$ défauts).\n` +
            "1) Calculer la probabilité $P(D)$ qu'une pièce choisie au hasard soit défectueuse.\n" +
            "2) Sachant qu'une pièce est défectueuse, calculer $P_D(A)$ *(formule de Bayes)*.",
          `${red("Application 1 :")} Dans un lot de $100$ articles ($5\\%$ défectueux), on prélève avec remise $6$ articles et soit $X$ le nombre d'articles défectueux. Calculer $P(X = 0)$, $P(X \\ge 1)$, $E(X)$ et $\\sigma(X)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Probabilité conditionnelle et Bayes :")}`,
          "• $P_A(B) = \\frac{P(A \\cap B)}{P(A)}$ ; **Probabilités totales :** $P(B) = \\sum P(A_i)P_{A_i}(B)$ ; **Bayes :** $P_B(A_1) = \\frac{P(A_1)P_{A_1}(B)}{P(B)}$.\n" +
            "• **Indépendance :** $P(A \\cap B) = P(A)\\cdot P(B)$.",
          `${red("II. Variable aléatoire et loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          "• $E(X) = \\sum x_i p_i$ ; $V(X) = \\sum x_i^2 p_i - [E(X)]^2$ ; $\\sigma(X) = \\sqrt{V(X)}$.\n" +
            "• **Loi binomiale $\\mathcal{B}(n; p)$ :** $P(X = k) = C_n^k p^k (1-p)^{n-k}$, $E(X) = np$, $V(X) = np(1-p)$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Un sac contient $5$ billets de $100\\text{ DH}$ et $3$ billets de $200\\text{ DH}$. On tire simultanément $2$ billets et soit $X$ la somme obtenue. Déterminer la loi de $X$ et $E(X)$.",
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
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment déterminer l'équation d'une droite passant par $G(\\bar{x}; \\bar{y})$ de pente $a$ ?",
          tissageEnseignant:
            "- Définir nuage de points, point moyen $G(\\bar{x}; \\bar{y})$ et **covariance** $\\text{Cov}(X, Y) = \\frac{1}{n}\\sum x_i y_i - \\bar{x}\\bar{y}$\n- Calculer le **coefficient de corrélation linéaire** $r$, puis déterminer la **droite de régression** de $y$ en $x$ par la méthode des **moindres carrés** pour réaliser des prévisions",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nuage de points, covariance et corrélation linéaire :")}\n${red("II. Droite de régression par les moindres carrés et prévisions :")}`,
          evalEnseignant:
            "- Faire traiter un sujet complet d'Examen National Éco (tableau de calculs $\\sum x_i, \\sum y_i, \\sum x_i^2, \\sum x_i y_i$, $r$, droite de régression, prévision)",
        }),
        tissageEvaluation: [
          `${red("Activité (Type National Éco) :")} Le chiffre d'affaires $y_i$ (en MDH) selon le budget publicitaire $x_i$ (en kDH) sur $5$ ans est :\n` +
            '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>$x_i$</th><td>$2$</td><td>$4$</td><td>$6$</td><td>$8$</td><td>$10$</td></tr><tr><th>$y_i$</th><td>$14$</td><td>$19$</td><td>$25$</td><td>$29$</td><td>$33$</td></tr></table>' +
            "1) Calculer $\\bar{x}$, $\\bar{y}$, $V(X)$, $V(Y)$ et $\\text{Cov}(X, Y)$.\n" +
            "2) Calculer $r$, déterminer la droite d'ajustement $y = ax + b$, et prévoir $y$ pour $x = 12$.",
          `${red("Application 1 :")} Si $\\bar{x} = 5$, $\\bar{y} = 20$, $V(X) = 4$, $V(Y) = 16$ et $\\text{Cov}(X, Y) = 7{,}6$, calculer $r$ et l'équation de la droite de régression de $y$ en $x$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Série double, covariance et corrélation :")}`,
          "• **Point moyen :** $G(\\bar{x}; \\bar{y})$ avec $\\bar{x} = \\frac{1}{n}\\sum x_i$ et $\\bar{y} = \\frac{1}{n}\\sum y_i$.\n" +
            "• **Variance & Covariance :** $V(X) = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$ ; **$\\text{Cov}(X, Y) = \\frac{1}{n}\\sum x_i y_i - \\bar{x}\\bar{y}$**.\n" +
            "• **Coefficient de corrélation linéaire :** **$r = \\frac{\\text{Cov}(X, Y)}{\\sqrt{V(X)\\cdot V(Y)}}$** ($-1 \\le r \\le 1$). Si $|r| \\ge 0{,}87$, la corrélation linéaire est **forte** et un ajustement affine est pertinent.",
          `${red("II. Droite de régression (moindres carrés) :")}`,
          "La droite d'ajustement de $y$ en $x$ passe par **$G(\\bar{x}; \\bar{y})$** et a pour équation **$y = ax + b$** avec :\n" +
            "$$a = \\frac{\\text{Cov}(X, Y)}{V(X)} \\qquad \\text{et} \\qquad b = \\bar{y} - a\\bar{x}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** À partir d'une série de $6$ années ($x_i \\in \\{1..6\\}$), vérifier $\\sum x_i = 21$, $\\sum x_i^2 = 91$, calculer $V(X)$, puis sachant $\\sum y_i = 150$, $\\sum x_i y_i = 612$, trouver $y = ax + b$ et prévoir l'année $8$.",
        ].join("<br><br>")
      ),
    ],
  },
];
