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

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_ECONOMIE";
const TEXTBOOK = "Manuel officiel 1BAC Sc. Économiques";

export const FICHES_1BAC_ECO_S1: FicheSeedRecord[] = [
  // =========================================================================
  // 1ECO-S1-01 : Notions de logique (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Identifier propositions, quantificateurs ($\\forall, \\exists$) et principaux connecteurs logiques.\n- Utiliser les raisonnements directs, par contre-exemple, par contraposition et par récurrence sur des exemples algébriques et économiques.",
    programContents:
      "- Propositions, fonctions propositionnelles et quantificateurs ($\\forall, \\exists$).\n- Connecteurs logiques : négation, conjonction, disjonction, implication, équivalence.\n- Raisonnements usuels : déduction directe, contre-exemple, contraposition, disjonction des cas et récurrence.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, initier les élèves à la logique à travers des situations algébriques et économiques concrètes sans formalisme excessif ni développement théorique des tables de vérité complexes.",
    prerequisites: "- Calcul numérique, ordre et équations dans $\\mathbb{R}$ (TC).",
    extensions: "- Suites numériques, équations/systèmes et étude de fonctions économiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la négation de « Tous les produits coûtent moins de $100\\text{ DH}$ » ?",
          tissageEnseignant:
            "- Distinguer proposition et fonction propositionnelle ; utiliser $\\forall$ et $\\exists$ et leurs négations\n- Introduire les connecteurs $\\land, \\lor, \\implies, \\iff$ et lois de Morgan sur des situations algébriques et économiques",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions, quantificateurs et connecteurs :")}\n${green("- Quantificateurs ($\\forall, \\exists$) et négation :")}\n${green("- Connecteurs ($\\land, \\lor, \\implies, \\iff$) :")}`,
          evalEnseignant:
            "- Faire traduire des phrases en écriture quantifiée, donner leur valeur de vérité et leur négation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un économiste étudie le bénéfice $B(q) = -q^2 + 10q - 16$ selon la quantité $q \\ge 0$.` +
            ggbBlock({
              type: "plot",
              title: "Quantificateurs et bénéfice B(q) = -q^2 + 10q - 16",
              caption: "$(\\exists q \\ge 0),\\; B(q)>0$ est VRAIE (entre $2$ et $8$), mais $(\\forall q \\ge 0),\\; B(q)>0$ est FAUSSE",
              xMin: 0,
              xMax: 10,
              yMin: -16,
              yMax: 10,
              grid: true,
              functions: [{ expr: "-x^2 + 10*x - 16", label: "B(q)", color: "#2563eb", domain: [0, 10] }],
              points: [
                { x: 2, y: 0, label: "q=2", color: "#dc2626" },
                { x: 5, y: 9, label: "Max (5;9)", color: "#059669" },
                { x: 8, y: 0, label: "q=8", color: "#dc2626" },
              ],
            }) +
            "1) Déterminer la valeur de vérité de : $(\\exists q \\in \\mathbb{R}^+),\\; B(q) > 0$ et $(\\forall q \\in \\mathbb{R}^+),\\; B(q) > 0$.\n" +
            "2) Formuler la négation de ces deux propositions.",
          `${red("Application 1 :")} Donner la valeur de vérité et la négation de :\n` +
            "$P_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 + 4 > 0$ ; $P_2 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; y > 2x$ ; $P_3 : (\\forall x \\in \\mathbb{R}),\\; (x > 3 \\implies x^2 > 9)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions, quantificateurs et connecteurs :")}`,
          `${green("Définitions :")} • Une **proposition** est vraie ($V$) ou fausse ($F$). Une **fonction propositionnelle** $P(x)$ dépend d'une variable $x \\in E$.\n` +
            "• **Quantificateur universel ($\\forall$) :** $\\forall x \\in E,\\; P(x)$ ; **existentiel ($\\exists$) :** $\\exists x \\in E,\\; P(x)$.\n" +
            "• **Négation :** $\\overline{\\forall x \\in E, P(x)} \\iff \\exists x \\in E, \\overline{P(x)}$ et $\\overline{\\exists x \\in E, P(x)} \\iff \\forall x \\in E, \\overline{P(x)}$.",
          `${green("Connecteurs logiques :")} • **Conjonction ($P \\land Q$)** vraie ssi $P$ et $Q$ sont vraies. **Disjonction ($P \\lor Q$)** vraie ssi l'une au moins est vraie.\n` +
            "• **Lois de Morgan :** $\\overline{P \\land Q} \\iff \\overline{P} \\lor \\overline{Q}$ et $\\overline{P \\lor Q} \\iff \\overline{P} \\land \\overline{Q}$.\n" +
            "• **Implication ($P \\implies Q$) :** équivaut à sa contraposée $\\overline{Q} \\implies \\overline{P}$ ; négation : **$P \\land \\overline{Q}$**. **Équivalence :** $P \\iff Q$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Pour montrer que $P \\implies Q$ par contraposition, que démontre-t-on ?",
          tissageEnseignant:
            "- Pratiquer contre-exemple, contraposition, disjonction des cas et raisonnement par récurrence sur des formules de sommes et majorations",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Les modes de raisonnement :")}\n${green("- Contre-exemple, contraposition, disjonction des cas :")}\n${green("- Principe de récurrence :")}`,
          evalEnseignant:
            "- Faire rédiger des preuves par disjonction des cas et par récurrence",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On veut montrer par récurrence que $\\forall n \\in \\mathbb{N}^*,\\; 1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$.\n` +
            "Vérifier pour $n = 1$, puis exprimer $1 + 2 + \\dots + n + (n+1)$ sous l'hypothèse de récurrence.",
          `${red("Application 2 :")} 1) Réfuter par contre-exemple : « $\\forall x \\in \\mathbb{R}^*,\\; x + \\frac{1}{x} \\ge 2$ ».\n` +
            "2) Résoudre $|x - 3| \\le 2x$ par disjonction des cas.\n" +
            "3) Montrer par récurrence que $\\forall n \\in \\mathbb{N},\\; (1{,}05)^n \\ge 1 + 0{,}05n$ *(inégalité de Bernoulli utile en intérêts)*.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Les modes de raisonnement :")}`,
          "• **Contre-exemple :** exhiber $x_0$ vérifiant $\\overline{P(x_0)}$ pour nier $\\forall x, P(x)$ *(dans App. 2-1, $x_0 = -1$ donne $-2 < 2$)*.\n" +
            "• **Contraposition :** prouver $\\overline{Q} \\implies \\overline{P}$ au lieu de $P \\implies Q$.\n" +
            "• **Disjonction des cas :** traiter séparément des cas complémentaires ($x \\ge 3$ et $x < 3$, ou $n$ pair/impair).\n" +
            "• **Principe de récurrence :** 1) Initialisation en $n_0$ ; 2) Hérédité : supposer $P(n)$ et démontrer $P(n+1)$ ; 3) Conclusion.",
          `${green("Démonstration (Inégalité de Bernoulli) :")} Pour $n=0$ : $1 \\ge 1$. Si $(1{,}05)^n \\ge 1 + 0{,}05n$, en multipliant par $1{,}05 > 0$ : $(1{,}05)^{n+1} \\ge (1 + 0{,}05n)(1 + 0{,}05) = 1 + 0{,}05(n+1) + (0{,}05)^2 n \\ge 1 + 0{,}05(n+1)$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 1 : « Notions de logique »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 1 : « Notions de logique » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Écrire la négation de : $\\forall x \\in [0; 10],\\; (f(x) \\ge 0 \\land f(x) \\le 50)$, et montrer par contraposition que $x \\neq 1 \\implies \\frac{x+1}{x-1} \\neq 1$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Montrer par récurrence que $\\forall n \\in \\mathbb{N}^*,\\; \\sum_{k=1}^n 2^{k-1} = 2^n - 1$ et $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S1-02 : Équations, inéquations et systèmes (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre équations/inéquations du 2nd degré et systèmes linéaires à 2 ou 3 inconnues.\n- Modéliser et résoudre graphiquement un problème de programmation linéaire à 2 variables (optimisation d'un coût ou d'un profit sous contraintes).",
    programContents:
      "- Équations et inéquations du 2nd degré dans $\\mathbb{R}$ (factorisation, signe du trinôme, somme/produit des racines).\n- Systèmes linéaires $2\\times 2$ et $3\\times 3$ (pivot de Gauss, déterminant $2\\times 2$).\n- Programmation linéaire à deux variables : régionnement du plan, polygone des contraintes et recherche d'un optimum (profit maximal ou coût minimal).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, la programmation linéaire est un objectif central de la filière : traduire des contraintes de production/budget en inéquations, tracer le polygone des contraintes réalisables et déterminer graphiquement le sommet optimal (droite de niveau de la fonction objectif).",
    prerequisites: "- Équations du 2nd degré et systèmes $2\\times 2$ (TC).",
    extensions: "- Calcul matriciel (1BAC Éco S1) et recherche opérationnelle / gestion.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Résoudre $x^2 - 5x + 6 = 0$ et donner le signe de $x^2 - 5x + 6$",
          tissageEnseignant:
            "- Consolider le trinôme du 2nd degré ($\\Delta$, factorisation, signe, somme $S = -\\frac{b}{a}$ et produit $P = \\frac{c}{a}$ des racines)\n- Résoudre les systèmes linéaires $2\\times 2$ (déterminant) et $3\\times 3$ par la méthode du pivot de Gauss",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Trinôme du second degré (Somme, produit et signe) :")}\n${red("II. Systèmes linéaires $2\\times 2$ et $3\\times 3$ (Pivot de Gauss) :")}`,
          evalEnseignant:
            "- Faire résoudre des inéquations rationnelles et un système $3\\times 3$ issu d'un problème de prix/quantités",
        }),
        tissageEvaluation: [`${red("Activité :")} 1) Trouver deux nombres dont la somme vaut $15$ et le produit vaut $56$ (résoudre $x^2 - Sx + P = 0$).\n` +
            "2) Un client achète $2$ cahiers, $1$ stylo et $3$ gommes pour $47\\text{ DH}$ ; un autre $1$ cahier, $2$ stylos et $1$ gomme pour $34\\text{ DH}$ ; un troisième $3$ cahiers, $1$ stylo et $2$ gommes pour $55\\text{ DH}$. Traduire en système $3\\times 3$."].join("<br><br>"),
        cours: [`${red("I. Second degré : signe, somme et produit :")}`,
          "• Soit $P(x) = ax^2 + bx + c$ ($a \\neq 0$) de discriminant $\\Delta = b^2 - 4ac$ :\n" +
            "  — Si $\\Delta > 0$ : deux racines $x_1, x_2$, $P(x) = a(x-x_1)(x-x_2)$ ; signe de **$a$ à l'extérieur** et de **$-a$ entre $x_1$ et $x_2$**. De plus : **$S = x_1+x_2 = -\\frac{b}{a}$** et **$P = x_1 x_2 = \\frac{c}{a}$**.\n" +
            "• Deux réels ont pour somme $S$ et produit $P$ ssi ils sont solutions de **$X^2 - SX + P = 0$**."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $\\frac{x^2 - 3x - 4}{x - 2} \\le 0$.\n` +
            "2) Résoudre par pivot de Gauss : $\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}$."].join("<br><br>"),
        cours: [`${red("II. Systèmes linéaires $3\\times 3$ (Méthode du pivot de Gauss) :")}`,
          `${green("Principe :")} On conserve la ligne $L_1$, puis on élimine $x$ dans $L_2$ et $L_3$ par combinaisons ($L_2 \\leftarrow L_2 - \\alpha L_1$, $L_3 \\leftarrow L_3 - \\beta L_1$), puis on élimine $y$ dans $L_3$ pour obtenir un **système triangulaire** facile à remonter.`].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Quelle région du plan vérifie $x + 2y \\le 6$ (tester le point $O(0;0)$) ?",
          tissageEnseignant:
            "- Modéliser un problème économique de production sous contraintes en système d'inéquations linéaires\n- Tracer le polygone des contraintes réalisables et optimiser une fonction objectif $Z = ax + by$ (sommets ou droites parallèles de niveau)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Programmation linéaire à deux variables :")}\n${green("- Régionnement du plan et polygone des contraintes :")}\n${green("- Recherche graphique de l'optimum (profit max / coût min) :")}`,
          evalEnseignant:
            "- Faire résoudre un problème complet de programmation linéaire de gestion",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une entreprise fabrique $x$ tables et $y$ chaises ($x, y \\ge 0$). Chaque table exige $2\\text{ h}$ d'atelier et $3\\text{ m}^2$ de bois ; chaque chaise $1\\text{ h}$ d'atelier et $1\\text{ m}^2$ de bois. On dispose de $80\\text{ h}$ d'atelier et $100\\text{ m}^2$ de bois. Profit unitaire : $300\\text{ DH}$ par table et $120\\text{ DH}$ par chaise.` +
            ggbBlock({
              type: "plot",
              caption: "Droites frontières : 2x + y = 80 (atelier) et 3x + y = 100 (bois)",
              xMin: -5,
              xMax: 50,
              yMin: -5,
              yMax: 105,
              grid: true,
              animation: {
                slider: "Z",
                min: 0,
                max: 12000,
                step: 400,
                defaultValue: 10800,
                autoPlay: true,
                description: "Translater la droite de profit 300x + 120y = Z vers le sommet B(20;40)",
              },
              functions: [
                { expr: "80 - 2*x", label: "2x+y=80", color: "#2563eb" },
                { expr: "100 - 3*x", label: "3x+y=100", color: "#dc2626" },
              ],
              points: [{ x: 20, y: 40, label: "Optimum B(20;40)", color: "#059669" }],
            }) +
            "1) Écrire le système des contraintes et hachurer le polygone admissible.\n" +
            "2) Calculer le profit $Z = 300x + 120y$ aux sommets du polygone pour trouver la production optimale.",
          `${red("Application 2 :")} Maximiser $Z = 40x + 50y$ sous les contraintes : $x \\ge 0, y \\ge 0, x + 2y \\le 10, 2x + y \\le 11$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Programmation linéaire (Optimisation sous contraintes) :")}`,
          `${green("Méthode en 5 étapes :")}\n` +
            "1) **Variables :** Poser $x, y \\ge 0$ (quantités).\n" +
            "2) **Contraintes :** Traduire en système d'inéquations $a_i x + b_i y \\le c_i$ (ou $\\ge c_i$).\n" +
            "3) **Polygone des solutions réalisables :** Tracer chaque droite frontière $a_i x + b_i y = c_i$ et tester $O(0;0)$ pour hachurer le demi-plan exclu.\n" +
            "4) **Théorème fondamental :** L'optimum (maximum ou minimum) de la fonction objectif $Z = px + qy$ est atteint en **au moins un sommet** du polygone des contraintes.\n" +
            "5) **Conclusion :** Calculer les coordonnées des sommets (intersections de droites), évaluer $Z$ en chaque sommet (ou tracer la droite de niveau $Z = 0$ et la translater parallèlement) et conclure.",
          `${green("Exemple résolu (Activité) :")} Les sommets du polygone sont $O(0;0)$, $A(0;80)$, $B(20;40)$ et $C(\\frac{100}{3};0)$. On trouve $Z(B) = 300(20)+120(40) = 10\\,800\\text{ DH}$ (maximum !).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 2 : « Équations, inéquations et systèmes »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Équations, inéquations et systèmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Équations, inéquations et systèmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Résoudre $2x^2 - 7x + 3 \\ge 0$ et résoudre par pivot de Gauss $\\begin{cases} x - y + 2z = 5 \\\\ 2x + y - z = 4 \\\\ 3x - 2y + z = 7 \\end{cases}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 (Coût minimal) :** Une usine doit fournir au moins $12$ tonnes de produit $A$ et $10$ tonnes de produit $B$. Le fournisseur $X$ livre $(2\\text{t de } A, 1\\text{t de } B)$ par lot à $4000\\text{ DH}$ ; le fournisseur $Y$ livre $(1\\text{t de } A, 2\\text{t de } B)$ par lot à $5000\\text{ DH}$. Combien de lots commander chez $X$ et $Y$ pour minimiser le coût total ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S1-03 : Généralités sur les fonctions (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Généralités sur les fonctions",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier le domaine de définition, la parité, la monotonie et les extrema d'une fonction.\n- Tracer des courbes usuelles et modéliser des fonctions économiques (coût total $C(q)$, recette $R(q)$, bénéfice $B(q)$).",
    programContents:
      "- Domaine de définition, parité, fonctions majorées, minorées, bornées.\n- Sens de variation (taux d'accroissement), extrema et comparaison de deux fonctions.\n- Représentations graphiques usuelles et fonctions économiques : coût total $C(q)$, coût moyen $C_M(q) = \\frac{C(q)}{q}$, recette $R(q)$ et bénéfice $B(q) = R(q) - C(q)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, relier systématiquement l'étude des fonctions à la gestion et à l'économie : déterminer graphiquement ou algébriquement le seuil de rentabilité ($R(q) = C(q)$) et le bénéfice maximal.",
    prerequisites: "- Généralités sur les fonctions (TC).",
    extensions: "- Limites, continuité et dérivabilité (coût marginal) au S2.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Déterminer $D_f$ de $f(x) = \\frac{\\sqrt{x+2}}{x - 1}$",
          tissageEnseignant:
            "- Consolider domaine, parité, bornage et étude de monotonie via le taux d'accroissement $T(a, b) = \\frac{f(a)-f(b)}{a-b}$\n- Identifier les extrema d'une fonction par inégalités algébriques",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Domaine, parité, bornage et taux d'accroissement :")}\n${green("- Parité et bornage :")}\n${green("- Taux d'accroissement et extrema :")}`,
          evalEnseignant:
            "- Faire étudier monotonie et extrema d'une fonction homographique ou du second degré par le taux d'accroissement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{3x}{x^2 + 1}$.\n` +
            "1) Vérifier que $D_f = \\mathbb{R}$ et que $f$ est impaire.\n" +
            "2) Calculer $T(a,b) = \\frac{f(a)-f(b)}{a-b} = \\frac{3(1-ab)}{(a^2+1)(b^2+1)}$ et en déduire la monotonie sur $[0; 1]$ et $[1; +\\infty[$.",
          `${red("Application 1 :")} Montrer que $g(x) = x + \\frac{4}{x}$ ($x > 0$) admet $4$ comme minimum sur $]0; +\\infty[$ et étudier ses variations sur $]0; 2]$ et $[2; +\\infty[$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Propriétés générales et variations :")}`,
          "• **Parité ($D_f$ symétrique) :** $f$ **paire** $\\iff f(-x)=f(x)$ (symétrie $(Oy)$) ; **impaire** $\\iff f(-x)=-f(x)$ (symétrie $O$).\n" +
            "• **Fonction bornée :** $m \\le f(x) \\le M$ sur $I$.\n" +
            "• **Taux d'accroissement ($a \\neq b$) :** $T(a, b) = \\frac{f(a) - f(b)}{a - b}$. Si $T > 0$ sur $I$, $f$ est strictement **croissante** ; si $T < 0$, strictement **décroissante**.",
          `${green("Démonstration (App. 1) :")} $g(x) - 4 = \\frac{x^2 - 4x + 4}{x} = \\frac{(x - 2)^2}{x} \\ge 0$ pour tout $x > 0$, et $g(2) = 4$, donc $4$ est le minimum de $g$ sur $]0; +\\infty[$.`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment calcule-t-on le bénéfice lorsqu'on connaît la recette $R(q)$ et le coût total $C(q)$ ?",
          tissageEnseignant:
            "- Introduire les fonctions économiques fondamentales : coût fixe, coût variable, coût total $C(q)$, coût moyen $C_M(q) = \\frac{C(q)}{q}$, recette $R(q) = p\\cdot q$, bénéfice $B(q) = R(q) - C(q)$\n- Déterminer algébriquement et graphiquement le seuil de rentabilité (point mort) et l'optimum",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Fonctions économiques : coûts, recette, bénéfice et point mort :")}\n${green("- Définitions économiques :")}\n${green("- Seuil de rentabilité et maximisation du profit :")}`,
          evalEnseignant:
            "- Faire traiter un problème économique complet de gestion (courbes $C(q)$ et $R(q)$, seuil de rentabilité, bénéfice maximal)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une PME produit $q \\in [0; 60]$ appareils. Le coût total en DH est $C(q) = 20q^2 + 600q + 8000$ et chaque appareil est vendu $2000\\text{ DH}$ ($R(q) = 2000q$).` +
            ggbBlock({
              type: "plot",
              caption: "Seuil de rentabilité : B(q) = -20q^2 + 1400q - 8000 (en centaines de DH)",
              xMin: 0,
              xMax: 65,
              yMin: -100,
              yMax: 200,
              grid: true,
              functions: [{ expr: "(-20*x^2 + 1400*x - 8000)/100", label: "B(q)/100", color: "#2563eb" }],
            }) +
            "1) Exprimer le coût moyen $C_M(q)$ pour $q > 0$, puis le bénéfice $B(q)$.\n" +
            "2) Déterminer l'intervalle de rentabilité ($B(q) > 0$) et le bénéfice maximal.",
          `${red("Application 2 :")} Le prix unitaire dépend de la demande $q$ : $p(q) = 120 - 2q$ et $C(q) = q^2 + 20q + 300$. Exprimer $R(q) = q\\cdot p(q)$, puis déterminer $q$ maximisant le profit $B(q)$ et le bénéfice max.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Modélisation des fonctions économiques :")}`,
          "• **Coût total $C(q)$** ($q$ quantité produite) = coûts fixes $C(0)$ + coûts variables.\n" +
            "• **Coût moyen :** $C_M(q) = \\frac{C(q)}{q}$ ($q > 0$, coût d'une unité).\n" +
            "• **Recette totale :** $R(q) = p \\times q$ (où $p$ est le prix de vente unitaire).\n" +
            "• **Bénéfice (Profit) :** $B(q) = R(q) - C(q)$.\n" +
            "• **Seuil de rentabilité (Point mort) :** quantité à partir de laquelle l'entreprise réalise un profit, c'est-à-dire **$R(q) \\ge C(q) \\iff B(q) \\ge 0$** *(graphiquement : $\\mathcal{C}_R$ au-dessus de $\\mathcal{C}_C$)*. ",
          `${green("Exemple résolu (Activité) :")} $B(q) = -20q^2 + 1400q - 8000 = -20(q-35)^2 + 16500$. Le bénéfice maximal est $16\\,500\\text{ DH}$ pour $q = 35$ unités.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 3 : « Généralités sur les fonctions »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Généralités sur les fonctions »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Généralités sur les fonctions »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Étudier la parité et le sens de variation sur $[0; +\\infty[$ de $f(x) = \\frac{x^2}{x^2 + 2}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Le coût total de fabrication de $q \\in [1; 50]$ tonnes est $C(q) = q^2 + 40q + 900$ (en milliers de DH).\n" +
            "  1) Montrer que le coût moyen $C_M(q) = q + 40 + \\frac{900}{q}$ atteint son minimum pour $q = 30$ tonnes.\n" +
            "  2) Si le prix de vente est $120\\text{ kDH/t}$, déterminer pour quelles quantités la production est rentable.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S1-04 : Suites numériques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la monotonie d'une suite et maîtriser les suites arithmétiques et géométriques (terme général, somme).\n- Appliquer aux mathématiques financières : intérêts simples, intérêts composés et annuités.",
    programContents:
      "- Généralités sur les suites numériques, monotonie et suites bornées.\n- Suites arithmétiques et suites géométriques (terme général, somme).\n- Mathématiques financières : intérêts simples (progression arithmétique), intérêts composés (progression géométrique), valeur acquise d'une suite d'annuités constantes.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, la limite d'une suite relève de la 2BAC. Mettre l'accent sur la modélisation de la capitalisation (intérêts simples vs composés) et le calcul des annuités constantes.",
    prerequisites: "- Pourcentages et logique (récurrence).",
    extensions: "- Limites de suites et actualisation en 2BAC Sciences Économiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Un salaire de $6000\\text{ DH}$ augmente de $4\\%$ par an : combien vaut-il au bout d'un an ?",
          tissageEnseignant:
            "- Consolider monotonie, suites bornées et formules de terme général et somme des suites arithmétiques et géométriques\n- Introduire les suites arithmético-géométriques via une suite auxiliaire",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Suites numériques, arithmétiques et géométriques :")}\n${green("- Monotonie, terme général et sommes :")}\n${green("- Suite auxiliaire pour $u_{n+1} = au_n + b$ :")}`,
          evalEnseignant:
            "- Faire calculer des termes généraux, des sommes et étudier une suite $u_{n+1} = au_n + b$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On verse $2000\\text{ DH}$ sur un livret puis chaque mois $500\\text{ DH}$ supplémentaires ($u_0 = 2000, u_{n+1} = u_n + 500$).` +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Croissance linéaire (intérêts simples) vs exponentielle (composés)",
              caption: "Capital acquis (kDH) sur 15 ans à 8% : intérêts simples vs intérêts composés",
              labels: ["0", "3", "6", "9", "12", "15"],
              values: [10, 12.6, 15.9, 20.0, 25.2, 31.7],
              xLabel: "Années",
              yLabel: "Capital (kDH)",
              color: "#059669",
            }) +
            "Comparer avec un livret rapportant $0{,}5\\%$ par mois ($v_0 = 2000, v_{n+1} = 1{,}005\\,v_n$). Exprimer $u_n$ et $v_n$ en fonction de $n$.",
          `${red("Application 1 :")} Soit $u_0 = 100$ et $u_{n+1} = 0{,}8\\,u_n + 40$. Poser $v_n = u_n - 200$. Montrer que $(v_n)$ est géométrique, puis exprimer $u_n$ en fonction de $n$ et calculer $\\sum_{k=0}^9 u_k$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Suites arithmétiques, géométriques et récurrentes :")}`,
          "• **Monotonie :** $(u_n)$ croissante $\\iff u_{n+1} - u_n \\ge 0$ ; décroissante $\\iff u_{n+1} - u_n \\le 0$.\n" +
            "• **Arithmétique ($u_{n+1}-u_n = r$) :** $u_n = u_p + (n-p)r$ ; $\\sum_{k=p}^n u_k = \\frac{(n-p+1)(u_p+u_n)}{2}$.\n" +
            "• **Géométrique ($v_{n+1} = q\\,v_n$) :** $v_n = v_p\\,q^{n-p}$ ; $\\sum_{k=p}^n v_k = v_p\\frac{1-q^{n-p+1}}{1-q}$ ($q\\neq 1$).\n" +
            "• **Arithmético-géométrique ($u_{n+1}=au_n+b$, $a\\neq 1$) :** $v_n = u_n - \\frac{b}{1-a}$ est géométrique de raison $a$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la somme géométrique $a + a(1+i) + \\dots + a(1+i)^{n-1}$ ?",
          tissageEnseignant:
            "- Relier intérêts simples à une suite arithmétique et intérêts composés à une suite géométrique\n- Démontrer la formule de valeur acquise d'une suite d'annuités constantes $V_n = a\\frac{(1+i)^n - 1}{i}$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Applications aux mathématiques financières :")}\n${green("- Intérêts simples vs intérêts composés :")}\n${green("- Valeur acquise d'annuités constantes :")}`,
          evalEnseignant:
            "- Faire résoudre des problèmes de placement financier, comparaison de taux et capitalisation d'annuités",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un capital initial $C_0 = 50\\,000\\text{ DH}$ est placé au taux annuel de $6\\%$.\n` +
            "1) Calculer la valeur acquise au bout de $5$ ans à intérêts simples, puis à intérêts composés.\n" +
            "2) Un épargnant dépose $a = 10\\,000\\text{ DH}$ à la fin de chaque année pendant $5$ ans au taux composé $i = 5\\%$. Écrire la valeur acquise de chaque versement juste après le 5e versement et sommer.",
          `${red("Application 2 :")} 1) Quel capital placer à intérêts composés au taux $4{,}5\\%$ pendant $8$ ans pour obtenir $100\\,000\\text{ DH}$ ?\n` +
            "2) Calculer la valeur acquise après $10$ versements annuels constants de $12\\,000\\text{ DH}$ placés à $5\\%$ l'an.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Mathématiques financières :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;">' +
            '<tr style="background:#dbeafe;"><th>Notion</th><th>Formule</th><th>Nature de la suite</th></tr>' +
            "<tr><td><b>Intérêts simples</b> ($C_0$, taux $t$, $n$ périodes)</td><td>$I_n = C_0\\cdot t\\cdot n$ ; $C_n = C_0(1 + n\\,t)$</td><td>Suite <b>arithmétique</b> ($r = C_0\\,t$)</td></tr>" +
            "<tr><td><b>Intérêts composés</b> ($C_0$, taux $i$, $n$ ans)</td><td>$C_n = C_0(1 + i)^n$</td><td>Suite <b>géométrique</b> ($q = 1 + i$)</td></tr>" +
            "<tr><td><b>Annuités constantes</b> (fin de période, $a$, taux $i$)</td><td>$V_n = a\\,\\frac{(1 + i)^n - 1}{i}$</td><td>Somme géométrique de raison $1+i$</td></tr>" +
            "</table>",
          `${green("Démonstration (Annuités) :")} Le $k$-ième versement (effectué à la fin de l'année $k$) reste placé $n - k$ années et vaut $a(1+i)^{n-k}$. La valeur acquise totale est :\n` +
            "$$V_n = \\sum_{k=1}^n a(1+i)^{n-k} = a\\,[1 + (1+i) + \\dots + (1+i)^{n-1}] = a\\frac{(1+i)^n - 1}{(1+i) - 1} = a\\frac{(1+i)^n - 1}{i}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 4 : « Les suites numériques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Un capital de $40\\,000\\text{ DH}$ est placé à $5\\%$ intérêts composés pendant $6$ ans. Calculer le capital acquis et l'intérêt total produit.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Une entreprise prévoit d'épargner $25\\,000\\text{ DH}$ par an pendant $8$ ans au taux composé $4\\%$. Quelle somme aura-t-elle au moment du 8e versement ? Quelle annuité constante $a$ faudrait-il verser pour réunir $300\\,000\\text{ DH}$ en $8$ ans ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S1-05 : Calcul matriciel (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul matriciel",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Effectuer les opérations sur les matrices (addition, multiplication par un réel, produit matriciel pour ordres compatibles $2\\times 2$ et $3\\times 3$).\n- Calculer le déterminant d'une matrice carrée d'ordre 2 ou 3 et déterminer son inverse $A^{-1}$ lorsqu'il existe.\n- Résoudre un système linéaire $AX = B$ par inversion matricielle.",
    programContents:
      "- Définition d'une matrice de taille $p \\times q$, matrices particulières (nulle, identité $I_n$, transposée).\n- Somme de matrices, produit par un réel, produit matriciel (non commutativité).\n- Déterminant d'ordre 2 et 3 (règle de Sarrus) ; inverse $A^{-1}$ d'une matrice inversible ; résolution d'un système $AX = B$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, le calcul matriciel vise à manipuler des tableaux de données économiques et à résoudre des systèmes linéaires $AX=B$ ($2\\times 2$ et $3\\times 3$). Pour l'ordre 3, donner l'inverse soit via la comatrice soit en vérifiant $A \\cdot P(A) = k I_3$ ou par système.",
    prerequisites: "- Systèmes linéaires $2\\times 2$ et $3\\times 3$ (1BAC Éco S1).",
    extensions: "- Tableaux entrées-sorties (Léontief) et gestion économique.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Représenter sous forme de tableau $2\\times 3$ les ventes de 2 magasins sur 3 produits",
          tissageEnseignant:
            "- Définir matrice $p\\times q$, matrices carrée/diagonale/identité $I_n$/transposée ${}^t A$, et les opérations ($+, \\lambda A$, produit matriciel ligne $\\times$ colonne)\n- Illustrer la non-commutativité ($AB \\neq BA$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Matrices et opérations matricielles :")}\n${green("- Vocabulaire, addition et multiplication par un réel :")}\n${green("- Produit matriciel et propriétés :")}`,
          evalEnseignant:
            "- Faire calculer des produits matriciels $2\\times 3 \\times 3\\times 2$ et vérifier que $AB \\neq BA$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une usine produit 2 modèles $M_1, M_2$ nécessitant respectivement $(3\\text{ kg bois}, 2\\text{ h})$ et $(4\\text{ kg bois}, 5\\text{ h})$. Matrice des besoins $A = \\begin{pmatrix} 3 & 4 \\\\ 2 & 5 \\end{pmatrix}$, matrice des prix unitaires $P = \\begin{pmatrix} 20 & 50 \\end{pmatrix}$. Calculer le produit $P \\times A$ et interpréter économiquement.`,
          `${red("Application 1 :")} Soient $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & -1 \\end{pmatrix}$ et $B = \\begin{pmatrix} 2 & -1 \\\\ 3 & 1 \\end{pmatrix}$. Calculer $2A - 3B$, $AB$, $BA$ et ` +
            "${}^t A$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Matrices et opérations :")}`,
          "• Une **matrice de taille $p \\times q$** a $p$ lignes et $q$ colonnes : $A = (a_{ij})$. Sa **transposée** ${}^t A$ échange lignes et colonnes (taille $q \\times p$). L'**identité** $I_n$ a des $1$ sur la diagonale et $0$ ailleurs.\n" +
            "• **Addition & Produit par $\\lambda$ :** définis terme à terme (même taille).\n" +
            "• **Produit $C = A \\times B$** ($A$ de taille $p \\times m$, $B$ de taille $m \\times q$) : le coefficient $c_{ij} = \\sum_{k=1}^m a_{ik}b_{kj}$ (produit de la ligne $i$ de $A$ par la colonne $j$ de $B$).\n" +
            "• **Attention :** Le produit est associatif et distributif sur $+$, mais **non commutatif** ($AB \\neq BA$) et $AB = 0$ n'implique pas $A=0$ ou $B=0$ !",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Calculer le déterminant $\\begin{vmatrix} 3 & 4 \\\\ 2 & 5 \\end{vmatrix}$",
          tissageEnseignant:
            "- Calculer $\\det(A)$ d'ordre $2$ et $3$ (règle de Sarrus / développement)\n- Définir l'inverse $A^{-1}$ ($AA^{-1}=I_n$), formule d'ordre 2 et détermination d'ordre 3 (comatrice ou relation polynomiale), puis résolution de $AX = B$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Déterminant, matrice inverse $A^{-1}$ et systèmes $AX = B$ :")}\n${green("- Calcul du déterminant (ordre 2 et 3) :")}\n${green("- Inversion de matrice et application aux systèmes :")}`,
          evalEnseignant:
            "- Faire inverser une matrice $2\\times 2$ et une $3\\times 3$ (via $A^2 - \\dots$) pour résoudre un système économique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}$. Calculer $\\det(A) = 2\\times 3 - 1\\times 5$, puis vérifier que $A \\cdot \\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix} = I_2$. En déduire la solution de $\\begin{cases} 2x + y = 7 \\\\ 5x + 3y = 19 \\end{cases}$.`,
          `${red("Application 2 :")} Soit $M = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix}$.\n` +
            "1) Calculer $\\det(M)$ par Sarrus.\n" +
            "2) Vérifier que $M^3 - 3M^2 + 3M - 2I_3 = 0$ *(ou calculer $M^{-1} = \\frac{1}{2}\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix}$)* et résoudre $MX = \\begin{pmatrix} 5 \\\\ 7 \\\\ 6 \\end{pmatrix}$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Déterminant, inverse et systèmes linéaires :")}`,
          "• **Ordre 2 :** Si $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ et **$\\det(A) = ad - bc \\neq 0$**, alors $A$ est inversible et :\n" +
            "$$A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$\n" +
            "• **Ordre 3 (Sarrus) :** $\\det(A) \\neq 0 \\iff A$ est inversible. Si l'on établit $A\\cdot B = k I_3$ ($k \\neq 0$), alors $A^{-1} = \\frac{1}{k}B$.\n" +
            "• **Résolution de $AX = B$ :** Si $A$ est inversible, l'unique solution est **$X = A^{-1}B$**.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Croire que $AB = BA$ pour deux matrices carrées (le produit matriciel n'est PAS commutatif !).\n" +
          "• Écrire $A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ au lieu d'échanger $a,d$ et changer le signe de $b,c$.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 5 : « Calcul matriciel »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Calcul matriciel »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Calcul matriciel »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer l'inverse de $A = \\begin{pmatrix} 4 & 3 \\\\ 5 & 4 \\end{pmatrix}$ et résoudre $\\begin{cases} 4x + 3y = 11 \\\\ 5x + 4y = 14 \\end{cases}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 2 \\\\ 1 & 1 & 1 \\end{pmatrix}$.\n" +
            "  1) Calculer $\\det(A)$, $A^2$ et vérifier la relation matricielle liant $A^2$, $A$ et $I_3$ pour en déduire $A^{-1}$ (ou utiliser le système $AX=Y$).\n" +
            "  2) Résoudre un problème de mélange économique à 3 produits via $X = A^{-1}B$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
