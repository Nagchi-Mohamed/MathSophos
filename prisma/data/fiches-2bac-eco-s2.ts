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
      "- Calculer des primitives usuelles et des intégrales définies (linéarité, Chasles, intégration par parties).\n- Calculer des aires planes, la valeur moyenne d'une fonction et les surplus du consommateur / du producteur.",
    programContents:
      "- Primitives usuelles ($u'u^r, \\frac{u'}{u}, u'e^u$) et intégrale définie $\\int_a^b f(x)\\,dx = [F(x)]_a^b$.\n- Propriétés (linéarité, Chasles, positivité, valeur moyenne) et intégration par parties (IPP).\n- Calcul d'aires planes et applications économiques : coût total à partir du coût marginal, surplus du consommateur ($SC$) et du producteur ($SP$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, éviter le changement de variable complexe et les sommes de Riemann. Insister sur l'IPP simple ($\\int (ax+b)e^{-cx}\\,dx$, $\\int \\ln x\\,dx$) et les indicateurs économiques (valeur moyenne, $SC$, $SP$).",
    prerequisites: "- Dérivation, fonctions $\\ln$ et $\\exp$ (2BAC Éco S1).",
    extensions: "- Partie finale du Problème d'Analyse de l'Examen National Sc. Économiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Si $C_m(q) = C'(q)$, comment retrouver la variation $C(b) - C(a)$ du coût total ?",
          tissageEnseignant:
            "- Réviser le tableau des primitives usuelles ($u'u^r, \\frac{u'}{u}, u'e^u$)\n- Définir $\\int_a^b f(x)\\,dx = [F(x)]_a^b$, ses propriétés (linéarité, Chasles, positivité) et la technique d'**intégration par parties**",
          tracesEnseignant: `- Structurer :\n${red("I. Primitives usuelles et intégrale définie :")}\n${red("II. Propriétés et intégration par parties (IPP) :")}`,
          evalEnseignant:
            "- Faire calculer des primitives avec $\\ln$ et $e^u$, puis $\\int_0^2 x e^{-0{,}5x}\\,dx$ par IPP",
        }),
        tissageEvaluation: [`${red("Activité 1 (Du coût marginal au coût total) :")} Une entreprise a un coût marginal $C_m(q) = 3q^2 - 12q + 20$ (en kDH/tonne) et des coûts fixes $C(0) = 50\\text{ kDH}$.\n` +
            "1) Déterminer la primitive $C(q)$ de $C_m(q)$ vérifiant $C(0) = 50$.\n" +
            "2) Calculer $\\int_2^5 C_m(q)\\,dq$ et vérifier qu'elle est égale au surcoût $C(5) - C(2)$."].join("<br><br>"),
        cours: [`${red("I. Primitives usuelles et intégrale définie :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Forme $f$</th><td>$x^n$ ($n\\neq -1$)</td><td>$u\'u^n$</td><td>$\\frac{u\'}{u}$</td><td>$u\'e^u$</td><td>$\\frac{1}{\\sqrt{x}}$</td></tr><tr><th>Primitive $F$</th><td>$\\frac{x^{n+1}}{n+1}$</td><td>$\\frac{u^{n+1}}{n+1}$</td><td>$\\ln|u|$</td><td>$e^u$</td><td>$2\\sqrt{x}$</td></tr></table>' +
            "• **Intégrale définie :** pour $f$ continue sur $[a; b]$ et $F$ une primitive de $f$, $\\int_a^b f(x)\\,dx = \\big[F(x)\\big]_a^b = F(b) - F(a)$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer par IPP : $I = \\int_0^2 x e^{-0{,}5x}\\,dx$ et $J = \\int_1^e \\ln x\\,dx$. Calculer aussi $K = \\int_0^1 \\frac{e^x}{e^x + 1}\\,dx$.`].join("<br><br>"),
        cours: [`${red("II. Propriétés et IPP :")}`,
          "• **Linéarité :** $\\int_a^b (\\alpha f + \\beta g) = \\alpha\\int_a^b f + \\beta\\int_a^b g$ ; **Chasles :** $\\int_a^c f = \\int_a^b f + \\int_b^c f$ ; **Inversion :** $\\int_b^a f = -\\int_a^b f$.\n" +
            "• **Intégration par parties (IPP) :** $\\int_a^b u'(x)v(x)\\,dx = \\big[u(x)v(x)\\big]_a^b - \\int_a^b u(x)v'(x)\\,dx$.\n" +
            `${green("Règle ALPES :")} choisir $v(x)$ en priorité comme $\\ln$, puis polynôme, puis $e^x$.`].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Inverser les bornes $F(a) - F(b)$ au lieu de $F(b) - F(a)$.\n" +
          "• Oublier le signe « $-$ » devant la deuxième intégrale dans l'IPP (toujours mettre les crochets !).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Quelle est l'aire d'un triangle rectangle de base $20$ et de hauteur $10$ ?",
          tissageEnseignant:
            "- Relier l'intégrale à l'aire géométrique (en unités d'aire) et à la valeur moyenne $\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$\n- Illustrer et calculer le **surplus du consommateur** ($SC$) et le **surplus du producteur** ($SP$)",
          tracesEnseignant: `- Compléter :\n${red("III. Aires planes et valeur moyenne :")}\n${red("IV. Surplus du consommateur et du producteur :")}`,
          evalEnseignant:
            "- Faire calculer une aire entre deux courbes, une valeur moyenne et le surplus au point d'équilibre",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Surplus économique) :")} Les fonctions de demande et d'offre d'un produit sont $D(q) = 40 - 0{,}5q$ et $O(q) = 10 + q$.` +
            ggbBlock({
              type: "plot",
              title: "Équilibre offre/demande et surplus",
              caption: "Équilibre $(q_e=20; p_e=30)$ : l'aire bleue entre $D(q)$ et $p_e$ représente le surplus du consommateur",
              xMin: 0,
              xMax: 35,
              yMin: 0,
              yMax: 45,
              grid: true,
              functions: [
                { expr: "40 - 0.5*x", label: "Demande D(q)", color: "#2563eb", domain: [0, 35] },
                { expr: "10 + x", label: "Offre O(q)", color: "#dc2626", domain: [0, 35] },
              ],
              integrals: [{ expr: "40 - 0.5*x", from: 0, to: 20, color: "#2563eb", label: "Aire D(q)" }],
              points: [{ x: 20, y: 30, label: "E(20;30)", color: "#059669" }],
            }) +
            "1) Déterminer le point d'équilibre $(q_e; p_e)$ en résolvant $D(q_e) = O(q_e)$.\n" +
            "2) Calculer $SC = \\int_0^{q_e} [D(q) - p_e]\\,dq$ et $SP = \\int_0^{q_e} [p_e - O(q)]\\,dq$, puis vérifier graphiquement par l'aire des triangles.",
          `${red("Application 2 :")} Calculer la valeur moyenne du bénéfice $B(t) = 12 + 4e^{-0{,}5t}$ sur $[0; 4]$, puis l'aire comprise entre $\\mathcal{C}_f$ ($f(x) = x e^{-x}$), $(Ox)$, $x = 0$ et $x = 2$ (unité $2\\text{ cm}$).`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Aires planes et valeur moyenne :")}`,
          "• **Aire sous la courbe :** si $f \\ge 0$ sur $[a; b]$, $\\mathcal{A} = \\left(\\int_a^b f(x)\\,dx\\right)\\text{ u.a.}$ *(en général $\\int_a^b |f(x)|\\,dx$ u.a.)*. Entre $f$ et $g$ : $\\mathcal{A} = \\left(\\int_a^b |f(x) - g(x)|\\,dx\\right)\\text{ u.a.}$, où $1\\text{ u.a.} = \\|\\vec{i}\\| \\times \\|\\vec{j}\\|$.\n" +
            "• **Valeur moyenne sur $[a; b]$ :** $\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$.",
          `${red("IV. Applications économiques :")}`,
          "• **Coût total :** $C(q) = C(0) + \\int_0^q C_m(t)\\,dt$.\n" +
            "• **Surplus du consommateur :** $SC = \\int_0^{q_e} D(q)\\,dq - p_e q_e$.\n" +
            "• **Surplus du producteur :** $SP = p_e q_e - \\int_0^{q_e} O(q)\\,dq$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier de multiplier l'intégrale par $1\\text{ u.a.}$ (ex. si $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$, alors $1\\text{ u.a.} = 4\\text{ cm}^2$ et non $2\\text{ cm}^2$ !).\n" +
          `${green("Astuce :")} vérifier le signe de $f - g$ sur $[a; b]$ avant de calculer l'aire entre deux courbes.`,
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 6 : « Calcul intégral »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 6 : « Calcul intégral »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 6 : « Calcul intégral »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Calculer $\\int_1^4 \\left(2x - 1 + \\frac{1}{x}\\right)dx$, $\\int_0^1 (x+1)e^{-x}\\,dx$ et la valeur moyenne de $f(x) = \\frac{2x}{x^2+1}$ sur $[0; 2]$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Soit $f(x) = x - 1 + (2x-1)e^{-x}$. Calculer l'aire entre $\\mathcal{C}_f$, la droite $y = x - 1$, $x = 1$ et $x = 3$ (unité $2\\text{ cm}$).",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 3 :** Une demande est $D(q) = 50 e^{-0{,}1q}$ et le prix du marché est $p_e = 50 e^{-1}$. Trouver $q_e = 10$ et calculer le surplus du consommateur $SC$.",
        ].join("<br><br>"),
          }
        ]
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
      "- Calculer des probabilités par dénombrement ($n^p, A_n^p, C_n^p$) et équiprobabilité.\n- Appliquer la probabilité conditionnelle, les probabilités totales, la formule de Bayes et tester l'indépendance.\n- Déterminer la loi d'une variable aléatoire ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale $\\mathcal{B}(n; p)$.",
    programContents:
      "- Réinvestissement du dénombrement et équiprobabilité.\n- Probabilité conditionnelle $P_A(B)$, arbres pondérés, formule des probabilités totales et formule de Bayes.\n- Indépendance d'événements ; variable aléatoire discrète ($E(X), V(X), \\sigma(X)$) et loi binomiale $\\mathcal{B}(n; p)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, privilégier les situations d'entreprise, de contrôle qualité, de sondages marketing et de tirages. Les lois continues sont hors programme.",
    prerequisites: "- Dénombrement (1BAC Éco S2).",
    extensions: "- Statistiques inférentielles et gestion des risques financiers.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle différence entre « $P(A \\cap B)$ » et « $P_A(B)$ » sur un exemple d'enquête clients ?",
          tissageEnseignant:
            "- Consolider équiprobabilité et dénombrement ($C_n^p, A_n^p, n^p$)\n- Introduire les arbres pondérés, la formule des probabilités totales, la formule de Bayes $P_B(A)$ et l'indépendance",
          tracesEnseignant: `- Structurer :\n${red("I. Conditionnement et probabilités totales :")}\n${red("II. Formule de Bayes et indépendance :")}`,
          evalEnseignant:
            "- Faire construire un arbre pondéré complet, calculer $P(D)$ puis $P_D(A)$ sur un contrôle qualité",
        }),
        tissageEvaluation: [`${red("Activité 1 (Contrôle qualité) :")} Une entreprise marocaine achète $60\\%$ de ses composants chez le fournisseur $A$ (taux de défaut $3\\%$) et $40\\%$ chez $B$ (taux de défaut $5\\%$).` +
            ggbBlock({
              type: "tree",
              title: "Arbre pondéré — Contrôle qualité (A/B)",
              caption: "Probabilités totales : $P(D)=0{,}6\\times 0{,}03 + 0{,}4\\times 0{,}05 = 0{,}038$",
              root: {
                label: "Lot",
                children: [
                  {
                    label: "A",
                    prob: "0,6",
                    color: "#2563eb",
                    children: [
                      { label: "D", prob: "0,03", color: "#dc2626" },
                      { label: "non D", prob: "0,97", color: "#059669" },
                    ],
                  },
                  {
                    label: "B",
                    prob: "0,4",
                    color: "#7c3aed",
                    children: [
                      { label: "D", prob: "0,05", color: "#dc2626" },
                      { label: "non D", prob: "0,95", color: "#059669" },
                    ],
                  },
                ],
              },
            }) +
            "1) Calculer $P(A \\cap D)$ et $P(D)$.\n" +
            "2) Un composant prélevé au hasard est défectueux. Quelle est la probabilité qu'il provienne du fournisseur $A$ ($P_D(A)$) ?"].join("<br><br>"),
        cours: [`${red("I. Probabilité conditionnelle et probabilités totales :")}`,
          "• Si $P(A) > 0$ : **$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$**, d'où **$P(A \\cap B) = P(A)\\cdot P_A(B)$**.\n" +
            "• **Arbre pondéré :** la somme des probabilités issues d'un même nœud vaut $1$ ; la probabilité d'un chemin est le **produit** des probabilités rencontrées.\n" +
            "• **Probabilités totales :** si $\\{A_1, \\dots, A_k\\}$ partitionne $\\Omega$, $P(B) = \\sum_{i=1}^k P(A_i)\\cdot P_{A_i}(B)$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Les événements $A$ et $D$ sont-ils indépendants ? Justifier par le calcul.`].join("<br><br>"),
        cours: [`${red("II. Formule de Bayes et indépendance :")}`,
          "• **Bayes :** $P_B(A_1) = \\frac{P(A_1)\\cdot P_{A_1}(B)}{P(B)}$ *(inversion du conditionnement)*.\n" +
            "• **Indépendance :** $A$ et $B$ sont indépendants ssi **$P(A \\cap B) = P(A)\\cdot P(B)$** *(équivalent à $P_A(B) = P(B)$ si $P(A)>0$)*."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Confondre $P_A(D)$ (donné par l'énoncé : $0{,}03$) et $P_D(A)$ (question inversée par Bayes).\n" +
          "• Confondre événements **incompatibles** ($A \\cap B = \\emptyset$) et **indépendants** ($P(A\\cap B) = P(A)P(B)$).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- On lance une pièce équilibrée $5$ fois : reconnaître le schéma de Bernoulli.",
          tissageEnseignant:
            "- Définir une variable aléatoire discrète $X$, son tableau de loi, $E(X)$, $V(X)$ et $\\sigma(X)$\n- Formaliser la loi binomiale $\\mathcal{B}(n; p)$ et ses paramètres $E(X) = np$, $V(X) = np(1 - p)$",
          tracesEnseignant: `- Compléter :\n${red("III. Variable aléatoire discrète ($E, V, \\sigma$) :")}\n${red("IV. Loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          evalEnseignant:
            "- Faire dresser la loi d'une variable de gain et calculer $P(X \\ge 1)$ sous une loi binomiale",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Contrôle d'un lot) :")} Dans un grand stock contenant $5\\%$ d'articles défectueux, on prélève avec remise $6$ articles. Soit $X$ le nombre d'articles défectueux.\n` +
            "1) Justifier que $X$ suit la loi binomiale $\\mathcal{B}(6; 0{,}05)$.\n" +
            "2) Calculer $P(X = 0)$, $P(X = 1)$, $P(X \\ge 1)$, puis $E(X)$ et $\\sigma(X)$.",
          `${red("Application 2 :")} Un sac contient $5$ billets de $100\\text{ DH}$ et $3$ billets de $200\\text{ DH}$. On tire simultanément $2$ billets et $X$ est la somme obtenue. Dresser la loi de $X$ et calculer $E(X)$ (vérifier $\\sum p_i = 1$).`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Variable aléatoire discrète :")}`,
          "Si $X(\\Omega) = \\{x_1, \\dots, x_m\\}$ et $p_i = P(X = x_i)$ (avec $\\sum_{i=1}^m p_i = 1$) :\n" +
            "• **Espérance :** $E(X) = \\sum x_i p_i$ *(gain moyen théorique)*.\n" +
            "• **Variance (Koenig-Huygens) :** $V(X) = \\sum x_i^2 p_i - [E(X)]^2$ ; **Écart-type :** $\\sigma(X) = \\sqrt{V(X)}$.",
          `${red("IV. Loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          "Si on répète $n$ épreuves de Bernoulli **identiques et indépendantes** de probabilité de succès $p$, le nombre de succès $X$ vérifie :\n" +
            "$$P(X = k) = C_n^k p^k (1 - p)^{n - k} \\quad (0 \\le k \\le n)$$\n" +
            "$$E(X) = np \\qquad V(X) = np(1 - p) \\qquad \\sigma(X) = \\sqrt{np(1 - p)}$$\n" +
            `${green("Astuce :")} $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n$.`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier de vérifier $\\sum p_i = 1$ dans la loi de probabilité.\n" +
          "• Oublier le coefficient $C_n^k$ dans la loi binomiale.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 7 : « Probabilités »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Probabilités »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Probabilités »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** $P(A) = 0{,}4$, $P(B) = 0{,}5$ et $P(A \\cap B) = 0{,}2$. Calculer $P_A(B)$, $P(A \\cup B)$ et tester l'indépendance.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Un sac contient $4$ boules blanches et $6$ noires. On tire simultanément $3$ boules et $X$ est le nombre de blanches. Donner la loi de $X$, $E(X)$ et $V(X)$.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 3 :** Une banque accorde $70\\%$ de crédits à des salariés ($2\\%$ défauts) et $30\\%$ à des indépendants ($8\\%$ défauts). Calculer $P(D)$, $P_D(S)$, puis la probabilité qu'au moins $1$ dossier sur $5$ tirés avec remise soit en défaut.",
        ].join("<br><br>"),
          }
        ]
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
      "- Représenter un nuage de points $(x_i; y_i)$ et placer le point moyen $G(\\bar{x}; \\bar{y})$.\n- Calculer $V(X)$, $V(Y)$, $\\text{Cov}(X, Y)$ et le coefficient de corrélation linéaire $r$.\n- Déterminer la droite de régression par les moindres carrés ($y = ax + b$) et effectuer des prévisions fiables.",
    programContents:
      "- Série statistique double $(x_i; y_i)$, nuage de points et point moyen $G(\\bar{x}; \\bar{y})$.\n- Variances, covariance $\\text{Cov}(X, Y)$ et coefficient de corrélation linéaire $r$.\n- Ajustement affine par la méthode des moindres carrés ($y = ax + b$ et $x = a'y + b'$) et prévisions économiques.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, ce chapitre spécifique est quasi systématique à l'Examen National : exiger un tableau de calculs rigoureux ($x_i, y_i, x_i^2, y_i^2, x_i y_i$), la vérification que $G \\in (D)$, et l'interprétation économique de $|r|$ et de la prévision.",
    prerequisites: "- Statistique à une variable (1BAC Éco S2) et fonction affine.",
    extensions: "- Économétrie, séries chronologiques et modèles linéaires (Supérieur).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment tracer la droite « la plus proche » d'un ensemble de $5$ points dans un repère ?",
          tissageEnseignant:
            "- Définir série double, nuage de points et point moyen $G(\\bar{x}; \\bar{y})$\n- Introduire les variances, la **covariance** $\\text{Cov}(X, Y)$ et le **coefficient de corrélation linéaire** $r$ (interprétation de son signe et de $|r|$)",
          tracesEnseignant: `- Structurer :\n${red("I. Nuage de points et point moyen $G(\\bar{x}; \\bar{y})$ :")}\n${red("II. Variances, covariance et corrélation linéaire $r$ :")}`,
          evalEnseignant:
            "- Faire remplir le tableau complet de calcul et interpréter la force de la corrélation à partir de $r$",
        }),
        tissageEvaluation: [`${red("Activité 1 (Budget publicitaire et CA) :")} Une entreprise relève son budget publicitaire $x_i$ (en kDH) et son chiffre d'affaires $y_i$ (en MDH) sur $5$ ans :\n` +
            '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>$x_i$</th><td>$2$</td><td>$4$</td><td>$6$</td><td>$8$</td><td>$10$</td></tr><tr><th>$y_i$</th><td>$14$</td><td>$19$</td><td>$25$</td><td>$29$</td><td>$33$</td></tr></table>' +
            ggbBlock({
              type: "plot",
              title: "Nuage de points et droite de régression",
              caption: "Ajustement affine $y = 2{,}4x + 9{,}6$ passant par le point moyen $G(6; 24)$",
              xMin: 0,
              xMax: 12,
              yMin: 10,
              yMax: 40,
              grid: true,
              functions: [{ expr: "2.4*x + 9.6", label: "y = 2.4x + 9.6", color: "#dc2626", domain: [0, 12] }],
              points: [
                { x: 2, y: 14, label: "", color: "#2563eb" },
                { x: 4, y: 19, label: "", color: "#2563eb" },
                { x: 6, y: 24, label: "G(6;24)", color: "#059669" },
                { x: 8, y: 29, label: "", color: "#2563eb" },
                { x: 10, y: 33, label: "", color: "#2563eb" },
              ],
            }) +
            "1) Calculer $\\bar{x}$, $\\bar{y}$, $V(X)$, $V(Y)$ et $\\text{Cov}(X, Y)$.\n" +
            "2) Calculer $r$ et dire si un ajustement affine est pertinent."].join("<br><br>"),
        cours: [`${red("I. Point moyen et variances :")}`,
          "Pour une série double $(x_i; y_i)_{1\\le i\\le n}$ :\n" +
            "• $\\bar{x} = \\frac{1}{n}\\sum x_i$, $\\bar{y} = \\frac{1}{n}\\sum y_i$, point moyen **$G(\\bar{x}; \\bar{y})$**.\n" +
            "• **$V(X) = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$** et **$\\sigma_X = \\sqrt{V(X)}$** *(formule identique pour $Y$)*."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Si $r = -0{,}94$, comment évoluent $y$ et $x$ l'une par rapport à l'autre ?`].join("<br><br>"),
        cours: [`${red("II. Covariance et corrélation linéaire :")}`,
          "• **Covariance :** $\\text{Cov}(X, Y) = \\frac{1}{n}\\sum x_i y_i - \\bar{x}\\bar{y}$.\n" +
            "• **Coefficient de corrélation :** **$r = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\sigma_Y} = \\frac{\\text{Cov}(X, Y)}{\\sqrt{V(X)V(Y)}}$**.\n" +
            "• Toujours **$-1 \\le r \\le 1$**. Si **$|r| \\ge 0{,}87$**, la corrélation linéaire est **forte** (positive si $r > 0$, négative si $r < 0$)."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Trouver $|r| > 1$ (signe d'une erreur dans $\\bar{x}^2$ ou dans $\\sum x_i y_i$ !).\n" +
          "• Oublier de diviser $\\sum x_i y_i$ par $n$ avant de soustraire $\\bar{x}\\bar{y}$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Comment déterminer $b$ sachant que $y = ax + b$ passe par $G(6; 24)$ et que $a = 2{,}4$ ?",
          tissageEnseignant:
            "- Donner la droite des moindres carrés de $y$ en $x$ ($D_{y/x}$) et celle de $x$ en $y$ ($D_{x/y}$)\n- Montrer le lien $r^2 = a \\cdot a'$ et réaliser des prévisions économiques (et des ajustements non linéaires par $z = \\ln y$)",
          tracesEnseignant: `- Compléter :\n${red("III. Droite de régression (moindres carrés) :")}\n${red("IV. Prévisions et changement de variable ($z = \\ln y$) :")}`,
          evalEnseignant:
            "- Faire déterminer $D_{y/x}$, prévoir une valeur future et résoudre un cas d'ajustement exponentiel via $z = \\ln y$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Dans l'activité précédente ($V(X)=8$, $\\text{Cov}(X,Y)=19{,}2$, $G(6;24)$) :\n` +
            "1) Déterminer l'équation de la droite de régression $(D_{y/x}) : y = ax + b$.\n" +
            "2) Prévoir le chiffre d'affaires si le budget publicitaire atteint $12\\text{ kDH}$, puis estimer le budget nécessaire pour atteindre $48\\text{ MDH}$.",
          `${red("Application 2 (Ajustement exponentiel) :")} Les ventes $y$ croissent selon $y = \\alpha e^{\\beta x}$. En posant $z = \\ln y$, quelle relation linéaire obtient-on entre $z$ et $x$ ?`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Droites de régression (Moindres carrés) :")}`,
          "• **Droite de $y$ en $x$ :** $y = ax + b$ passe par **$G(\\bar{x}; \\bar{y})$**, avec :\n" +
            "$$a = \\frac{\\text{Cov}(X, Y)}{V(X)} \\qquad \\text{et} \\qquad b = \\bar{y} - a\\bar{x}$$\n" +
            "• **Droite de $x$ en $y$ :** $x = a'y + b'$ avec $a' = \\frac{\\text{Cov}(X, Y)}{V(Y)}$ et $b' = \\bar{x} - a'\\bar{y}$. On a toujours **$a \\cdot a' = r^2$**.\n" +
            "• Pour un ajustement parfait ($|r| = 1$), les deux droites sont confondues.",
          `${red("IV. Ajustement exponentiel :")}`,
          "Si le nuage a une allure exponentielle, on pose $z_i = \\ln y_i$, on ajuste $z = mx + p$, puis on revient à $y = e^{mx + p} = e^p (e^m)^x$.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce calculatrice :")}\n` +
          "• Vérifier systématiquement $a, b, r$ en mode `STAT -> A+BX` sur Casio fx-991EX/92 pour zéro erreur de calcul !",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 8 : « Statistiques »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 8 : « Statistiques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 8 : « Statistiques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** On donne $\\bar{x}=5$, $\\bar{y}=20$, $V(X)=4$, $V(Y)=16$ et $\\text{Cov}(X,Y)=7{,}6$. Calculer $r$, $D_{y/x}$ et prévoir $y$ pour $x = 9$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Sur $6$ années ($x_i \\in \\{1..6\\}$), on a $\\sum x_i = 21$, $\\sum x_i^2 = 91$, $\\sum y_i = 150$, $\\sum y_i^2 = 4150$ et $\\sum x_i y_i = 612$. Calculer $V(X)$, $V(Y)$, $\\text{Cov}(X,Y)$, $r$, la droite $y = ax + b$ et prévoir l'année $8$.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 3 :** Comparer $D_{y/x}$ et $D_{x/y}$ sur une série de prix/quantités, vérifier $a \\cdot a' = r^2$ et discuter la fiabilité d'une extrapolation lointaine.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
