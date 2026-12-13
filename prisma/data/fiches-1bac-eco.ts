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

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "SC_ECONOMIE";
const TEXTBOOK = "Manuel officiel 1BAC Sc. Économiques";

export const FICHES_1BAC_ECO: FicheSeedRecord[] = [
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
          warmup: "- La phrase « le chiffre d'affaires augmente de $10\\%$ » est-elle une proposition mathématique ?",
          tissageEnseignant:
            "- Définir proposition, fonction propositionnelle et quantificateurs $\\forall$ et $\\exists$\n- Énoncer la négation d'une proposition quantifiée et introduire les connecteurs $\\land$, $\\lor$, $\\implies$, $\\iff$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions, quantificateurs et connecteurs :")}\n${green("- $\\forall$, $\\exists$ et négation :")}\n${green("- Connecteurs $\\neg, \\land, \\lor, \\implies, \\iff$ :")}`,
          evalEnseignant: "- Faire traduire des conditions économiques en écriture quantifiée puis les nier",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Traduire avec des quantificateurs puis donner la négation :\n` +
            "1) « Pour toute quantité $q \\ge 0$, le coût total $C(q)$ est strictement positif » ;\n" +
            "2) « Il existe au moins un mois où les ventes dépassent $500$ unités ».\n" +
            "3) Donner la négation de : $(P \\implies Q)$ dans « Si la demande augmente, alors le prix augmente ».",
          `${red("Application :")} Déterminer la valeur de vérité de :\n` +
            "• $(\\forall x \\in \\mathbb{R}),\\; x^2 + 1 \\ge 2x$ ; $\\qquad$ • $(\\exists x \\in \\mathbb{R}),\\; x^2 + x + 1 = 0$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions, quantificateurs et opérations logiques :")}`,
          `${green("1) Propositions et quantificateurs :")}\n` +
            "• Une **proposition** est un énoncé vrai ($V$) ou faux ($F$).\n" +
            "• **$\\forall$** (« pour tout ») a pour négation **$\\exists$** (« il existe au moins un ») : $\\overline{(\\forall x\\in E),\\; P(x)} \\iff (\\exists x\\in E),\\; \\overline{P(x)}$.",
          `${green("2) Connecteurs et lois de négation :")}\n` +
            "• $\\overline{P \\land Q} \\iff \\overline{P} \\lor \\overline{Q}$ $\\qquad$ • $\\overline{P \\lor Q} \\iff \\overline{P} \\land \\overline{Q}$.\n" +
            "• Implication $P \\implies Q$ : fausse uniquement si $P$ vraie et $Q$ fausse ; sa négation est $P \\land \\overline{Q}$.\n" +
            "• Équivalence $P \\iff Q$ signifie $(P \\implies Q)$ et $(Q \\implies P)$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment montrer qu'une règle économique annoncée « pour tout produit » est fausse ?",
          tissageEnseignant:
            "- Illustrer les modes de raisonnement : contre-exemple, contraposition, disjonction des cas et principe de récurrence",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Modes de raisonnement mathématique :")}\n${green("- Contre-exemple, contraposition, disjonction des cas :")}\n${green("- Raisonnement par récurrence :")}`,
          evalEnseignant: "- Faire démontrer une inégalité par récurrence et une propriété par contraposition",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Réfuter par un contre-exemple : « Pour tous réels $a, b > 0$, $\\sqrt{a+b} = \\sqrt{a}+\\sqrt{b}$ ».\n` +
            "2) Montrer par contraposition : pour tout $n \\in \\mathbb{N}$, si $n^2$ est impair alors $n$ est impair.\n" +
            "3) Démontrer par récurrence que pour tout $n \\in \\mathbb{N}^*$, $\\sum_{k=1}^{n} 2k = n(n+1)$.",
          `${red("Application :")} Soit $u_0 = 1000$ et $u_{n+1} = 1{,}05 u_n$ (capital placé à $5\\%$). Montrer par récurrence que $u_n \\ge 1000$ pour tout $n \\in \\mathbb{N}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Modes de raisonnement :")}`,
          `${green("1) Contre-exemple, contraposition, disjonction :")}\n` +
            "• **Contre-exemple :** exhiber un cas particulier qui rend la proposition fausse.\n" +
            "• **Contraposition :** prouver $\\overline{Q} \\implies \\overline{P}$ pour établir $P \\implies Q$.\n" +
            "• **Disjonction des cas :** découper le problème en sous-cas exhaustifs (ex. $x\\ge 0$ et $x<0$).",
          `${green("2) Principe de récurrence :")}\n` +
            "Pour prouver $P(n)$ pour tout $n \\ge n_0$ : vérifier $P(n_0)$ (**initialisation**), puis prouver que $P(n) \\implies P(n+1)$ (**hérédité**), enfin **conclure**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Donner la négation de : $(\\forall x \\in [0; +\\infty[),\\; (x > 3 \\implies x^2 > 9)$ et $(\\exists x \\in \\mathbb{R}),\\; x^2 - 4x + 5 = 0$.`,
          `${blue("Exercice 2 :")} Résoudre dans $\\mathbb{R}$ par équivalences : $\\sqrt{3x + 4} = x$ (attention au domaine !).`,
          `${blue("Exercice 3 :")} Montrer par récurrence que pour tout $n \\in \\mathbb{N}$, $1 + 3 + 5 + \\dots + (2n+1) = (n+1)^2$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ne pas exiger de preuves abstraites de logique pure sans lien avec le calcul ou l'économie.",
        ].join("<br><br>")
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
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Rappeler l'expression du discriminant $\\Delta$ et la factorisation de $ax^2+bx+c$",
          tissageEnseignant:
            "- Consolider la résolution d'équations et inéquations du 2nd degré et les relations somme/produit\n- Résoudre des systèmes $3\\times 3$ par la méthode du pivot de Gauss",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Trinôme du 2nd degré et systèmes $3\\times 3$ :")}\n${green("- Somme $S$, produit $P$ et signe du trinôme :")}\n${green("- Résolution d'un système $3\\times 3$ par pivot de Gauss :")}`,
          evalEnseignant: "- Faire résoudre une équation paramétrique simple et un système économique $3\\times 3$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{R}$ : $\\frac{2x - 1}{x + 2} \\le \\frac{x + 1}{x - 1}$.\n` +
            "2) Un artisan fabrique 3 modèles $A, B, C$. Résoudre par Gauss le système de production :\n" +
            "$\\begin{cases} x + y + z = 30 \\\\ 2x + y - z = 25 \\\\ x + 3y + 2z = 65 \\end{cases}$.",
          `${red("Application :")} Déterminer deux réels dont la somme vaut $14$ et le produit vaut $45$ à l'aide de $X^2 - SX + P = 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Second degré et systèmes linéaires $3\\times 3$ :")}`,
          `${green("1) Relations somme-produit :")} Si $x_1, x_2$ sont racines de $ax^2+bx+c=0$ ($a\\neq 0$), alors $S = x_1+x_2 = -\\frac{b}{a}$ et $P = x_1 x_2 = \\frac{c}{a}$. Réciproquement, deux nombres de somme $S$ et produit $P$ sont solutions de $X^2 - SX + P = 0$.`,
          `${green("2) Méthode du pivot de Gauss ($3\\times 3$) :")}\n` +
            "On élimine successivement une inconnue entre les lignes par combinaisons linéaires ($L_i \\leftarrow \\alpha L_i + \\beta L_1$) pour obtenir un système triangulaire puis résoudre par substitution remontante.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle région du plan représente l'inéquation $x + 2y \\le 6$ ?",
          tissageEnseignant:
            "- Enseigner la méthode graphique de résolution d'un programme linéaire à 2 variables :\n  1) Mise en équation des contraintes\n  2) Polygone des contraintes (domaine réalisable)\n  3) Fonction objectif $Z = ax + by$ et balayage par droites parallèles",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Programmation linéaire (optimisation économique) :")}\n${green("- Polygone des contraintes et sommets :")}\n${green("- Recherche graphique du maximum / minimum :")}`,
          evalEnseignant: "- Faire résoudre un problème complet de maximisation du profit",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une entreprise fabrique $x$ tables et $y$ chaises ($x\\ge 0, y\\ge 0$) sous contraintes :\n` +
            "$\\begin{cases} 2x + y \\le 100 \\text{ (bois)} \\\\ x + y \\le 80 \\text{ (main d'œuvre)} \\\\ x \\le 40 \\text{ (marché)} \\end{cases}$, avec un bénéfice $B(x,y) = 300x + 200y$ (en DH).\n" +
            ggbBlock({
              type: "geometry",
              caption: "Polygone des contraintes : 2x + y <= 100, x + y <= 80, x <= 40 (x,y >= 0)",
              xRange: [-1, 10],
              yRange: [-1, 10],
              ggbCommands: [
                "O=(0,0)",
                "A=(4,0)",
                "B=(4,2)",
                "C=(2,6)",
                "D=(0,8)",
                "Polygon(O,A,B,C,D)",
                "ShowLabel(O,true)",
                "ShowLabel(A,true)",
                "ShowLabel(B,true)",
                "ShowLabel(C,true)",
                "ShowLabel(D,true)",
              ],
            }) +
            "1) Tracer le polygone des contraintes (échelle $1\\text{ unité} = 10\\text{ pièces}$).\n" +
            "2) Calculer les coordonnées des sommets et déterminer le couple $(x;y)$ maximisant $B$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Programmation linéaire à deux variables :")}`,
          `${green("Méthode de résolution graphique :")}\n` +
            "1. **Variables et contraintes :** identifier $x \\ge 0, y \\ge 0$ et traduire chaque contrainte par une inéquation linéaire $a_i x + b_i y \\le c_i$.\n" +
            "2. **Domaine réalisable :** tracer les droites frontières et hachurer les demi-plans qui ne conviennent pas ; on obtient un polygone convexe dont on calcule les sommets.\n" +
            "3. **Fonction objectif $Z = ax + by$ :** l'optimum (maximum ou minimum) sur un domaine borné est toujours atteint en au moins un **sommet** du polygone (méthode des sommets ou glissement de la droite $ax+by = k$).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre dans $\\mathbb{R}$ : $(-2x^2 + 5x - 2)(x + 3) \\ge 0$.`,
          `${blue("Exercice 2 :")} Résoudre par la méthode du pivot de Gauss : $\\begin{cases} 2x - y + z = 5 \\\\ x + 2y - z = 4 \\\\ 3x + y + 2z = 13 \\end{cases}$.`,
          `${blue("Exercice 3 :")} Une coopérative produit $x$ litres d'huile d'olive et $y$ litres d'huile d'argan ($x\\ge 10, y\\ge 5$) avec $x + y \\le 50$ et $2x + y \\le 80$. Maximiser le profit $P = 40x + 120y$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien vérifier le demi-plan conservé en testant un point (souvent $O(0;0)$).",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment déterminer le domaine de définition de $\\frac{x+1}{x-3}$ et $\\sqrt{2x-4}$ ?",
          tissageEnseignant:
            "- Consolider domaine, parité, fonctions bornées et comparaison algébrique/graphique\n- Réinvestir le taux d'accroissement $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$ pour la monotonie",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Domaine, parité, monotonie et fonctions bornées :")}\n${green("- Rappels et taux d'accroissement :")}\n${green("- Fonctions majorées, minorées, bornées :")}`,
          evalEnseignant: "- Faire étudier les variations et bornes d'une fonction homographique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{2x + 1}{x - 1}$ définie sur $D_f = \\mathbb{R} \\setminus \\{1\\}$.\n` +
            "1) Calculer le taux de variation de $f$ entre $x_1$ et $x_2$ et en déduire les variations de $f$ sur $]1; +\\infty[$.\n" +
            "2) Vérifier que $f(x) = 2 + \\frac{3}{x - 1}$ et en déduire que $f$ est minorée par $2$ sur $]1; +\\infty[$.",
          `${red("Application :")} Étudier la parité de $g(x) = \\frac{x^3}{x^2 + 1}$ et montrer que $|h(x)| < 1$ pour $h(x) = \\frac{x}{x^2+1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Propriétés générales des fonctions :")}`,
          `${green("1) Domaine, parité et fonctions bornées :")}\n` +
            "• $f$ est **paire** ($\\forall x\\in D_f, -x\\in D_f$ et $f(-x)=f(x)$) $\\iff \\mathcal{C}_f$ symétrique par rapport à $(Oy)$.\n" +
            "• $f$ est **impaire** ($f(-x)=-f(x)$) $\\iff \\mathcal{C}_f$ symétrique par rapport à $O$.\n" +
            "• $f$ est **bornée** sur $I$ s'il existe $m, M$ tels que $\\forall x \\in I,\\; m \\le f(x) \\le M$.",
          `${green("2) Monotonie par le taux d'accroissement :")}\n` +
            "Pour $x_1 \\neq x_2 \\in I$, $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$ : si $T \\ge 0$ (resp. $T \\le 0$), $f$ est croissante (resp. décroissante) sur $I$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment une entreprise calcule-t-elle son bénéfice à partir du prix de vente et du coût de fabrication ?",
          tissageEnseignant:
            "- Introduire les fonctions économiques fondamentales : $C(q)$, $C_M(q)$, $R(q)$ et $B(q)$\n- Étudier graphiquement et algébriquement le seuil de rentabilité ($B(q) \\ge 0$) et l'optimum d'une fonction quadratique",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Fonctions économiques (Coût, Recette, Bénéfice) :")}\n${green("- Modélisation et seuil de rentabilité :")}`,
          evalEnseignant: "- Faire étudier un bénéfice quadratique et déterminer la plage de rentabilité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Pour une quantité $q \\in [0; 40]$ produite et vendue au prix unitaire $p = 90\\text{ DH}$, le coût total est $C(q) = 2q^2 + 10q + 450$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Recette R(q) = 90q et Coût total C(q) = 2q^2 + 10q + 450 (en dizaines)",
              xMin: 0,
              xMax: 40,
              yMin: 0,
              yMax: 4000,
              grid: true,
              functions: [
                { expr: "90 * x", label: "R(q)", color: "#16a34a" },
                { expr: "2 * x^2 + 10 * x + 450", label: "C(q)", color: "#dc2626" },
              ],
            }) +
            "1) Exprimer la recette $R(q)$ et le bénéfice $B(q) = R(q) - C(q)$.\n" +
            "2) Déterminer l'intervalle de production rentable ($B(q) > 0$) et la quantité $q_0$ maximisant le bénéfice.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Fonctions économiques usuelles :")}`,
          `${green("Définitions économiques (pour une quantité $q > 0$) :")}\n` +
            "• **Coût total $C(q)$ :** somme des coûts fixes $C(0)$ et des coûts variables.\n" +
            "• **Coût moyen $C_M(q) = \\frac{C(q)}{q}$ :** coût unitaire moyen de production.\n" +
            "• **Recette totale $R(q) = p \\times q$ :** produit du prix de vente unitaire par la quantité vendue.\n" +
            "• **Bénéfice $B(q) = R(q) - C(q)$ :** l'entreprise réalise un profit lorsque $R(q) > C(q)$ (points morts / seuils de rentabilité lorsque $R(q) = C(q)$).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Déterminer le domaine de définition de $f(x) = \\frac{\\sqrt{x+2}}{x^2 - 4}$.`,
          `${blue("Exercice 2 :")} Étudier les variations et tracer l'allure de $g(x) = x^2 - 4x + 5$ sur $\\mathbb{R}$.`,
          `${blue("Exercice 3 :")} Le coût de fabrication de $q$ objets ($q\\in [1; 50]$) est $C(q) = q^2 + 20q + 400$ et le prix de vente unitaire est $100\\text{ DH}$. Calculer $C_M(20)$, puis trouver pour quelles quantités l'entreprise est bénéficiaire et son bénéfice maximal.`,,
          `${red("Points de vigilance :")} ` + "- Bien distinguer coût total $C(q)$, coût moyen $C_M(q)$ et bénéfice $B(q)$.",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle somme obtient-on si un capital de $10\\,000\\text{ DH}$ rapporte $6\\%$ par an pendant 1 an ?",
          tissageEnseignant:
            "- Rappeler suites arithmétiques et géométriques (définition, terme général, somme)\n- Traiter un exemple de suite arithmético-géométrique $u_{n+1} = au_n + b$ via suite auxiliaire",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Suites arithmétiques et suites géométriques :")}\n${green("- Terme général, monotonie et somme :")}`,
          evalEnseignant: "- Faire résoudre un exercice sur les deux suites et une suite auxiliaire",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un loyer initial de $3000\\text{ DH}$ augmente soit de $120\\text{ DH}$ par an (suite $u_n$), soit de $3{,}5\\%$ par an (suite $v_n$).\n` +
            "1) Exprimer $u_n$ et $v_n$ en fonction de $n$ et calculer $u_5$ et $v_5$.\n" +
            "2) Calculer la somme totale payée en $6$ ans ($n=0$ à $5$) dans les deux formules.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Suites arithmétiques et géométriques :")}`,
          `${green("1) Suite arithmétique ($u_{n+1} = u_n + r$) :")}\n` +
            "• $u_n = u_0 + nr$ (ou $u_p + (n-p)r$) ; croissante si $r > 0$, décroissante si $r < 0$.\n" +
            "• Somme de $N$ termes consécutifs : $S = N \\times \\frac{\\text{premier terme} + \\text{dernier terme}}{2}$.",
          `${green("2) Suite géométrique ($v_{n+1} = q\\, v_n$) :")}\n` +
            "• $v_n = v_0\\, q^n$ (ou $v_p\\, q^{n-p}$).\n" +
            "• Si $q \\neq 1$ : $S = \\text{premier terme} \\times \\frac{1 - q^{\\text{nb de termes}}}{1 - q}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre un placement à intérêts simples et un placement à intérêts composés ?",
          tissageEnseignant:
            "- Modéliser les intérêts simples par une suite arithmétique $C_n = C_0(1 + nt)$\n- Modéliser les intérêts composés par une suite géométrique $C_n = C_0(1 + t)^n$\n- Établir la formule de valeur acquise d'une suite d'annuités constantes de fin de période",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Applications en mathématiques financières :")}\n${green("- Intérêts simples et intérêts composés :")}\n${green("- Annuités constantes de placement :")}`,
          evalEnseignant: "- Faire calculer la valeur acquise d'un plan d'épargne annuel",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un capital $C_0 = 20\\,000\\text{ DH}$ est placé au taux annuel de $4{,}5\\%$. Calculer la valeur acquise au bout de $5$ ans à intérêts simples puis à intérêts composés.\n` +
            "2) Un épargnant verse à la fin de chaque année une annuité constante $a = 5\\,000\\text{ DH}$ pendant $6$ ans au taux composé $t = 4\\%$. Calculer la valeur acquise $V_6$ juste après le $6^e$ versement.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Mathématiques financières :")}`,
          `${green("1) Intérêts simples vs Intérêts composés :")}\n` +
            "• **Intérêts simples** (court terme) : l'intérêt annuel $I = C_0\\, t$ est constant $\\implies C_n = C_0(1 + n\\,t)$.\n" +
            "• **Intérêts composés** (moyen/long terme) : les intérêts produisent eux-mêmes des intérêts $\\implies C_n = C_0(1 + t)^n$.",
          `${green("2) Annuités constantes de fin de période :")}\n` +
            "La valeur acquise $V_n$ juste après $n$ versements annuels égaux $a$ placés au taux $t$ ($t > 0$) est la somme des termes d'une suite géométrique de raison $(1+t)$ :\n" +
            "$$V_n = a\\,\\frac{(1 + t)^n - 1}{t}$$",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Soit $u_0 = 5$ et $u_{n+1} = 0{,}8 u_n + 4$. Montrer que $v_n = u_n - 20$ est géométrique et exprimer $u_n$ en fonction de $n$.`,
          `${blue("Exercice 2 :")} Un capital de $50\\,000\\text{ DH}$ est placé à intérêts composés à $5\\%$ par an. Calculer le capital au bout de $4$ ans.`,
          `${blue("Exercice 3 :")} Calculer la valeur acquise au bout de $10$ ans par un plan d'épargne de $a = 4\\,000\\text{ DH}$ versés en fin d'année au taux annuel de $3{,}5\\%$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à ne pas traiter la limite des suites (programme 2BAC) ni le calcul logarithmique du nombre d'années.",
        ].join("<br><br>")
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
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Comment organiser les prix de 3 articles dans 2 magasins sous forme de tableau ?",
          tissageEnseignant:
            "- Définir matrice $(p\\times q)$, somme, produit par un scalaire et produit matriciel ($L\\times C$)\n- Insister sur la condition de compatibilité et sur $AB \\neq BA$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Matrices et opérations algébriques :")}\n${green("- Somme, produit par un réel et produit matriciel :")}`,
          evalEnseignant: "- Faire effectuer des produits de matrices $2\\times 2$ et $3\\times 3$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On donne $A = \\begin{pmatrix} 2 & -1 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 1 & 2 \\\\ 0 & -3 \\end{pmatrix}$.\n` +
            "Calculer $2A - 3B$, puis $AB$ et $BA$. Que constate-t-on ?",
          `${red("Application :")} Une usine produit 2 biens $P_1, P_2$ nécessitant des matières $M_1, M_2, M_3$. Modéliser par $Q \\times U$ le besoin total de matières pour une commande donnée.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Matrices et opérations :")}`,
          `${green("1) Vocabulaire et somme :")} Une matrice $A = (a_{ij})$ de format $n \\times p$ comporte $n$ lignes et $p$ colonnes. L'addition $A + B$ exige le **même format** (terme à terme).\n` +
            "La matrice identité d'ordre $n$ ($I_n$) vérifie $A I_n = I_n A = A$.",
          `${green("2) Produit matriciel :")} Le produit $C = AB$ n'existe que si le **nombre de colonnes de $A$** égale le **nombre de lignes de $B$** ($(n\\times p) \\cdot (p\\times m) \\to (n\\times m)$), avec :\n` +
            "$$c_{ij} = \\sum_{k=1}^{p} a_{ik}\\, b_{kj}$$\n" +
            "**Attention :** en général $AB \\neq BA$ et $AB = 0$ n'entraîne pas $A = 0$ ou $B = 0$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment résoudre $ax = b$ dans $\\mathbb{R}$ lorsque $a \\neq 0$ ?",
          tissageEnseignant:
            "- Calculer $\\det(A)$ d'ordre 2 et d'ordre 3 (Sarrus) et énoncer le critère d'inversibilité $\\det(A) \\neq 0$\n- Donner la formule explicite de $A^{-1}$ en ordre 2 et résoudre $AX = B \\iff X = A^{-1}B$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Déterminant, inverse et résolution de $AX = B$ :")}`,
          evalEnseignant: "- Faire inverser une matrice $2\\times 2$ et résoudre un système $2\\times 2$ ou $3\\times 3$ par $A^{-1}B$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$.\n` +
            "1) Calculer $\\det(A)$, vérifier que $A$ est inversible et déterminer $A^{-1}$.\n" +
            "2) En déduire la solution du système $\\begin{cases} 3x + 2y = 14 \\\\ 5x + 4y = 26 \\end{cases}$.",
          `${red("Application (ordre 3) :")} Soit $M = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix}$. Calculer $\\det(M)$ par Sarrus et vérifier que $N = \\frac{1}{2}\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix}$ vérifie $MN = I_3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Déterminant, matrice inverse et systèmes :")}`,
          `${green("1) Critère d'inversibilité :")} Une matrice carrée $A$ est **inversible** (il existe $A^{-1}$ telle que $AA^{-1} = A^{-1}A = I_n$) si et seulement si **$\\det(A) \\neq 0$**.\n` +
            "• Ordre 2 : si $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ et $\\det(A) = ad - bc \\neq 0$, alors :\n" +
            "$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$",
          `${green("2) Résolution d'un système carré $AX = B$ :")}\n` +
            "Si $\\det(A) \\neq 0$, le système admet une unique solution : **$X = A^{-1} B$**.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $A^2 - 5A + 4I_2$ pour $A = \\begin{pmatrix} 2 & 1 \\\\ 2 & 3 \\end{pmatrix}$, puis en déduire $A^{-1}$.`,
          `${blue("Exercice 2 :")} Résoudre par inversion matricielle : $\\begin{cases} 4x - 3y = 5 \\\\ 2x + y = 5 \\end{cases}$.`,
          `${blue("Exercice 3 :")} Calculer $\\det(B)$ pour $B = \\begin{pmatrix} 2 & 1 & -1 \\\\ 1 & 0 & 2 \\\\ 3 & 1 & 1 \\end{pmatrix}$ et vérifier l'inversibilité de $B$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à l'ordre du produit $X = A^{-1} B$ (jamais $B A^{-1}$, qui n'a pas même format ni sens).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-01 : Limites et continuité (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites et continuité",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites de fonctions polynômes, rationnelles et irrationnelles simples en $x_0$ et en $\\pm\\infty$.\n- Identifier les asymptotes horizontales et verticales.\n- Reconnaître la continuité d'une fonction en un point et sur un intervalle.",
    programContents:
      "- Limites usuelles, opérations, levée de formes indéterminées (factorisation, expression conjuguée), limites à droite/gauche.\n- Asymptotes parallèles aux axes ($x=a$, $y=b$).\n- Continuité en un point, à droite/gauche et sur un intervalle ; continuité des polynômes, rationnelles et $\\sqrt{u}$ ($u\\ge 0$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, rester au niveau opérationnel sur des polynômes, rationnelles et irrationnelles simples (pas de limites trigonométriques ni de TVI formel, vu en 2BAC Éco).",
    prerequisites: "- Généralités sur les fonctions (1BAC Éco S1).",
    extensions: "- Dérivabilité (1BAC Éco S2) et étude approfondie (2BAC Éco).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Que devient $\\frac{1000}{q} + 50$ lorsque la quantité produite $q$ devient très grande ?",
          tissageEnseignant:
            "- Donner les limites de référence et la règle des termes dominants en $\\pm\\infty$\n- Enseigner la levée des FI $\\frac{0}{0}$ et $\\infty - \\infty$ et l'identification des asymptotes V et H",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites et asymptotes :")}\n${green("- Calcul de limites et levée des FI :")}\n${green("- Asymptotes horizontale et verticale :")}`,
          evalEnseignant: "- Faire calculer des limites de fonctions rationnelles et irrationnelles simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer :\n` +
            "1) $\\lim_{x\\to +\\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$ ; $\\qquad$ 2) $\\lim_{x\\to 2} \\frac{x^2 - 4}{x - 2}$ ; $\\qquad$ 3) $\\lim_{x\\to 1} \\frac{\\sqrt{x+3}-2}{x-1}$.\n" +
            "4) Un coût moyen est $C_M(q) = 20 + \\frac{500}{q}$ ($q>0$). Calculer $\\lim_{q\\to +\\infty} C_M(q)$ et interpréter.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites d'une fonction et asymptotes :")}`,
          `${green("1) Règles pratiques :")}\n` +
            "• En $\\pm\\infty$, un polynôme (resp. fraction rationnelle) a même limite que son terme dominant (resp. quotient des termes dominants).\n" +
            "• En $x_0$, une FI $\\frac{0}{0}$ se lève en factorisant par $(x - x_0)$ ou en multipliant par l'expression conjuguée.\n" +
            "• **Asymptotes :** $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty \\implies x = a$ asymptote verticale ; $\\lim_{x\\to\\pm\\infty} f(x) = b \\implies y = b$ asymptote horizontale.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle particularité graphique présente une courbe continue sur un intervalle ?",
          tissageEnseignant:
            "- Définir la continuité en $x_0$ ($\\lim_{x\\to x_0} f(x) = f(x_0)$), à droite et à gauche\n- Étudier des fonctions définies par morceaux (barèmes fiscaux, tarification par tranches)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Continuité en un point et sur un intervalle :")}\n${green("- Fonctions continues usuelles et raccordements :")}`,
          evalEnseignant: "- Faire trouver la valeur d'un paramètre pour raccorder continûment une fonction par morceaux",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{si } x \\neq 3 \\\\ a & \\text{si } x = 3 \\end{cases}$.\n` +
            "Quelle valeur donner à $a$ pour que $f$ soit continue en $3$ ?",
          `${red("Application :")} Un tarif d'électricité est modélisé par morceaux : étudier la continuité au seuil de tranche $x_0 = 100$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Continuité d'une fonction :")}`,
          `${green("1) Continuité en $x_0$ :")} $f$ est **continue en $x_0 \\in D_f$** si $\\lim_{x\\to x_0} f(x) = f(x_0)$.\n` +
            "• $f$ est continue en $x_0$ ssi elle est continue à droite et à gauche en $x_0$ ($\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$).",
          `${green("2) Continuité sur un intervalle :")}\n` +
            "Toute fonction polynôme est continue sur $\\mathbb{R}$ ; toute fonction rationnelle est continue sur son domaine de définition ; si $u \\ge 0$ est continue, $\\sqrt{u}$ est continue.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\lim_{x\\to +\\infty} \\frac{4x - 1}{2x + 3}$, $\\lim_{x\\to 1^+} \\frac{x+2}{x-1}$ et $\\lim_{x\\to -2} \\frac{x^2 + 3x + 2}{x + 2}$.`,
          `${blue("Exercice 2 :")} Déterminer $m$ pour que $g(x) = \\begin{cases} 2x + m & \\text{si } x < 1 \\\\ x^2 + 3 & \\text{si } x \\ge 1 \\end{cases}$ soit continue en $1$.`,
          `${blue("Exercice 3 :")} Donner les asymptotes parallèles aux axes de $f(x) = \\frac{3x - 5}{x - 2}$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à éviter les fonctions trigonométriques et le TVI (réservé à la 2BAC).",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-02 : Dérivabilité (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivabilité",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer le nombre dérivé, la tangente et la dérivée des fonctions polynômes, rationnelles et irrationnelles simples.\n- Utiliser le signe de $f'$ pour étudier les variations et déterminer les extrema.\n- Appliquer la dérivation en économie : coût marginal $C_m(q) \\approx C'(q)$, coût moyen minimal et élasticité ponctuelle.",
    programContents:
      "- Nombre dérivé en $a$, équation de la tangente.\n- Dérivée des fonctions usuelles et opérations ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$).\n- Monotonie, extrema et étude de courbes ; applications économiques : coût marginal $C_m(q) \\approx C'(q)$, coût moyen minimal ($C_M'(q) = 0 \\iff C_m = C_M$) et élasticité $E(x) = x\\frac{f'(x)}{f(x)}$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, ce chapitre (10h) est fondamental : il fournit aux économistes les outils d'analyse marginale ($C_m(q) = C'(q)$, recette marginale $R_m$, bénéfice maximal quand $R_m = C_m$) et l'élasticité.",
    prerequisites: "- Limites et continuité (1BAC Éco S2).",
    extensions: "- Étude complète des fonctions (ln/exp) en 2BAC Éco et microéconomie.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Rappeler la limite du taux d'accroissement $\\frac{f(x)-f(a)}{x-a}$",
          tissageEnseignant:
            "- Définir $f'(a)$ et l'équation de la tangente $y = f'(a)(x-a) + f(a)$\n- Établir le tableau des dérivées et les opérations ($u+v$, $uv$, $u/v$, $u^n$, $\\sqrt{u}$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nombre dérivé et calcul de dérivées :")}\n${green("- Définition, tangente et tableau des dérivées :")}`,
          evalEnseignant: "- Faire dériver des polynômes, quotients et $\\sqrt{ax+b}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Pour $f(x) = x^2 - 3x + 1$, calculer $f'(2)$ et l'équation de la tangente en $x_0 = 2$.\n` +
            "2) Calculer $g'(x)$ pour $g_1(x) = 2x^3 - 5x^2 + 4$, $g_2(x) = \\frac{3x - 1}{x + 2}$ et $g_3(x) = \\sqrt{4x + 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Nombre dérivé et fonction dérivée :")}`,
          `${green("1) Nombre dérivé et tangente :")} $f'(a) = \\lim_{x\\to a} \\frac{f(x)-f(a)}{x-a}$ (si limite finie). La tangente en $(a; f(a))$ a pour équation **$y = f'(a)(x-a)+f(a)$**.\n` +
            "**Règle de dérivabilité et continuité :** toute fonction dérivable en $a$ est continue en $a$.",
          `${green("2) Opérations :")}\n` +
            "• $(x^n)' = nx^{n-1}$ ; $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ ; $(u^n)' = nu'u^{n-1}$.\n" +
            "• $(uv)' = u'v + uv'$ ; $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment trouver le maximum d'une courbe tracée à partir du signe de sa pente ?",
          tissageEnseignant:
            "- Énoncer le lien entre signe de $f'$ et variations, puis extrema locaux\n- Étudier une fonction économique complète et tracer sa courbe représentative",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Variations, extrema et tracé de courbes :")}`,
          evalEnseignant: "- Faire dresser le tableau de variations d'un cube ou d'une fonction rationnelle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{x^2 + 4}{x}$ définie sur $]0; +\\infty[$.\n` +
            "1) Calculer $f'(x) = \\frac{x^2 - 4}{x^2}$, étudier son signe et dresser le tableau de variations.\n" +
            "2) En déduire le minimum de $f$ sur $]0; +\\infty[$ et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variations et extrema :")}`,
          `${green("Théorème :")} Sur un intervalle $I$, si $f'(x) \\ge 0$ (resp. $\\le 0$), $f$ est croissante (resp. décroissante) sur $I$.\n` +
            "Si $f'$ s'annule en changeant de signe en $x_0$, $f(x_0)$ est un extremum local de $f$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Que représente l'augmentation du coût lorsqu'on produit une unité supplémentaire ?",
          tissageEnseignant:
            "- Définir le coût marginal $C_m(q) = C(q+1) - C(q) \\approx C'(q)$\n- Démontrer que le coût moyen $C_M(q)$ est minimal lorsque $C_M(q) = C_m(q)$\n- Définir l'élasticité ponctuelle $E(x) = x\\frac{f'(x)}{f(x)}$ (demande par rapport au prix)",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Applications économiques de la dérivation :")}\n${green("- Coût marginal, coût moyen minimal et élasticité :")}`,
          evalEnseignant: "- Faire optimiser une fonction de coût moyen et calculer une élasticité de demande",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Le coût total de production de $q \\in [1; 20]$ tonnes est $C(q) = q^3 - 12q^2 + 60q + 128$ (en milliers de DH).\n` +
            ggbBlock({
              type: "plot",
              caption: "Coût moyen C_M(q) = q^2 - 12q + 60 + 128/q et Coût marginal C'(q) = 3q^2 - 24q + 60",
              xMin: 1,
              xMax: 15,
              yMin: 0,
              yMax: 160,
              grid: true,
              functions: [
                { expr: "x^2 - 12*x + 60 + 128/x", label: "CM(q)", color: "#2563eb" },
                { expr: "3*x^2 - 24*x + 60", label: "Cm(q)", color: "#dc2626" },
              ],
            }) +
            "1) Calculer le coût marginal $C_m(q) \\approx C'(q)$ et le coût moyen $C_M(q) = \\frac{C(q)}{q}$.\n" +
            "2) Vérifier que $C_M'(q) = \\frac{2(q-8)(q^2+2q+8)}{q^2}$, en déduire le minimum du coût moyen et vérifier qu'alors $C_M(8) = C_m(8)$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Analyse marginale et élasticité :")}`,
          `${green("1) Coût marginal et recette marginale :")}\n` +
            "• Le **coût marginal** $C_m(q) \\approx C'(q)$ mesure le supplément de coût pour produire une unité additionnelle.\n" +
            "• Le **coût moyen $C_M(q) = \\frac{C(q)}{q}$** a pour dérivée $C_M'(q) = \\frac{qC'(q) - C(q)}{q^2}$ : il est optimal (minimal) lorsque **$C_m(q) = C_M(q)$**.",
          `${green("2) Élasticité ponctuelle :")} Pour une fonction $f$ dérivable, $E_f(x) = x\\,\\frac{f'(x)}{f(x)}$ mesure la variation relative (en $\\%$) de $f(x)$ pour une variation de $+1\\%$ de $x$.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $f'(x)$ et dresser le tableau de variations de $f(x) = -x^3 + 3x^2 + 9x - 2$ sur $\\mathbb{R}$.`,
          `${blue("Exercice 2 :")} Une entreprise fabrique $q$ unités ($C(q) = 0{,}5q^2 + 10q + 200$). Trouver la quantité minimisant le coût moyen $C_M(q)$.`,
          `${blue("Exercice 3 :")} La demande $D(p)$ en fonction du prix $p$ est $D(p) = \\frac{2000}{p^2}$. Calculer son élasticité par rapport au prix et interpréter.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à éviter les fonctions trigonométriques et le théorème de Rolle.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-03 : Dénombrement (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Construire des arbres de choix et appliquer le principe multiplicatif.\n- Calculer et utiliser $p$-listes ($n^p$), arrangements $A_n^p$, permutations $n!$ et combinaisons $C_n^p$ pour modéliser des situations concrètes.",
    programContents:
      "- Cardinal d'un ensemble fini, principe additif ($\\text{card}(A\\cup B)$) et principe multiplicatif (arbre de choix).\n- Arrangements avec répétition ($n^p$), arrangements sans répétition ($A_n^p$), permutations ($n!$).\n- Combinaisons ($C_n^p$) : propriétés, formule du binôme et modélisation des tirages.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, distinguer clairement l'ordre et la remise à travers un tableau de choix ($p$-liste, $A_n^p$, $C_n^p$), sans théorie abstraite sur les applications bijectives.",
    prerequisites: "- Ensembles et bases de logique.",
    extensions: "- Calcul des probabilités en 2BAC Sciences Économiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Combien de tenues différentes peut-on former avec 3 chemises et 4 pantalons ?",
          tissageEnseignant:
            "- Introduire le cardinal et les principes additif et multiplicatif (arbre)\n- Définir les $p$-listes ($n^p$), arrangements ($A_n^p$) et permutations ($n!$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Principes de dénombrement, $p$-listes et arrangements :")}`,
          evalEnseignant: "- Faire dénombrer des codes PIN et des classements de podium",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On dispose des chiffres $\\{1, 2, 3, 4, 5\\}$.\n` +
            "1) Combien de codes à $3$ chiffres peut-on former (répétition autorisée) ?\n" +
            "2) Combien de nombres de $3$ chiffres tous distincts ?\n" +
            "3) Combien de permutations des $5$ chiffres ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Principes fondamentaux, $p$-listes et arrangements :")}`,
          `${green("1) Principes additif et multiplicatif :")}\n` +
            "• **Additif :** $\\text{card}(A \\cup B) = \\text{card}(A) + \\text{card}(B) - \\text{card}(A \\cap B)$.\n" +
            "• **Multiplicatif :** si une tâche comporte $p$ étapes avec $n_1, n_2, \\dots, n_p$ choix, le nombre total d'issues est $n_1 \\times n_2 \\times \\dots \\times n_p$.",
          `${green("2) Modèles ordonnés :")}\n` +
            "• **Tirage successif avec remise ($p$-liste) :** ordre + remise $\\implies n^p$.\n" +
            "• **Tirage successif sans remise (arrangement $p \\le n$) :** ordre sans remise $\\implies A_n^p = \\frac{n!}{(n-p)!}$.\n" +
            "• **Permutation de $n$ éléments :** $n! = n(n-1)\\cdots 2\\cdot 1$ (avec $0! = 1$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre élire {Président, Trésorier} et choisir un comité de 2 membres parmi 10 ?",
          tissageEnseignant:
            "- Définir les combinaisons $C_n^p$ (tirages simultanés, sans ordre ni remise)\n- Présenter le triangle de Pascal et synthétiser le choix de l'outil ($n^p$, $A_n^p$, $C_n^p$)",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Combinaisons $C_n^p$ et synthèse des tirages :")}`,
          evalEnseignant: "- Faire résoudre des tirages de boules contenant « au moins » ou « exactement »",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $5$ boules rouges et $4$ boules vertes. On tire simultanément $3$ boules.\n` +
            "1) Dénombrer le total de tirages possibles.\n" +
            "2) Dénombrer les tirages comprenant : a) exactement $2$ rouges ; b) au moins une boule verte.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Combinaisons et tableau récapitulatif :")}`,
          `${green("1) Combinaisons :")} Le nombre de parties de $p$ éléments parmi $n$ est **$C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$**, avec $C_n^p = C_n^{n-p}$ et $C_n^p + C_n^{p+1} = C_{n+1}^{p+1}$.`,
          `<table class="fiche-table"><thead><tr><th>Type de tirage ($p$ parmi $n$)</th><th>Ordre ?</th><th>Remise ?</th><th>Formule</th></tr></thead><tbody>` +
            `<tr><td>Successif avec remise</td><td>Oui</td><td>Oui</td><td>$n^p$</td></tr>` +
            `<tr><td>Successif sans remise</td><td>Oui</td><td>Non</td><td>$A_n^p$</td></tr>` +
            `<tr><td>Simultané (sous-ensemble)</td><td>Non</td><td>Non</td><td>$C_n^p$</td></tr></tbody></table>`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Une société choisit un bureau (Directeur, Comptable, Secrétaire) parmi $8$ candidats. Combien de bureaux possibles ?`,
          `${blue("Exercice 2 :")} Combien de commissions de $4$ personnes comprenant $2$ femmes et $2$ hommes peut-on former parmi $6$ femmes et $5$ hommes ?`,
          `${blue("Exercice 3 :")} Une urne contient $4$ jetons blancs et $3$ noirs. On tire successivement et sans remise $3$ jetons. Combien de tirages donnent des jetons de la même couleur ?`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien traduire « au moins un » par le complémentaire : Total − « aucun ».",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-04 : Statistique (6h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Statistique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer et interpréter les paramètres de position (moyenne, médiane, quartiles $Q_1, Q_2, Q_3$).\n- Calculer variance, écart-type, écart interquartile et coefficient de variation $CV = \\frac{\\sigma}{\\bar{x}}$.",
    programContents:
      "- Paramètres de position (mode, moyenne $\\bar{x}$, médiane $Me$, quartiles $Q_1, Q_3$) pour séries discrètes et regroupées en classes.\n- Paramètres de dispersion : étendue, écart interquartile $Q_3 - Q_1$, variance $V$, écart-type $\\sigma = \\sqrt{V}$ et coefficient de variation $CV = \\frac{\\sigma}{\\bar{x}}$.\n- Linéarité de $\\bar{x}$ et de $\\sigma$ sous $y_i = ax_i + b$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Sciences Économiques, comparer la dispersion de deux séries économiques (salaires, ventes) à l'aide du couple $(\\bar{x}, \\sigma)$, de l'écart interquartile et du coefficient de variation $CV$. Utiliser la formule de König-Huygens pour calculer rapidement la variance.",
    prerequisites: "- Statistiques descriptives (TC).",
    extensions: "- Statistiques à deux variables et probabilités (2BAC Sc. Économiques).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment calcule-t-on la moyenne d'une série regroupée en classes $[a_i; b_i[$ ?",
          tissageEnseignant:
            "- Réviser mode, moyenne $\\bar{x}$, médiane et définir les quartiles $Q_1, Q_2, Q_3$ (ECC / interpolation linéaire pour les classes)\n- Interpréter les boîtes à moustaches",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Paramètres de position (moyenne, médiane, quartiles) :")}`,
          evalEnseignant: "- Faire calculer $\\bar{x}$, $Me$, $Q_1$ et $Q_3$ sur une série de salaires en classes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les salaires mensuels (en milliers de DH) de $50$ employés d'une PME sont :\n` +
            `<table class="fiche-table"><thead><tr><th>Salaires</th><th>$[3;5[$</th><th>$[5;7[$</th><th>$[7;9[$</th><th>$[9;11[$</th></tr></thead><tbody>` +
            `<tr><td><strong>Effectifs</strong></td><td>$10$</td><td>$20$</td><td>$15$</td><td>$5$</td></tr></tbody></table>\n` +
            "Calculer les centres de classes, la moyenne $\\bar{x}$, la classe médiane et estimer $Me$ et $Q_1$ par interpolation linéaire.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Paramètres de position :")}`,
          `${green("1) Moyenne, médiane et quartiles :")}\n` +
            "• **Moyenne :** $\\bar{x} = \\frac{1}{N}\\sum_{i=1}^p n_i x_i$ ($x_i$ centre de classe pour une série continue).\n" +
            "• **Médiane $Me$ ($= Q_2$) :** valeur partageant la série ordonnée en $50\\% / 50\\%$.\n" +
            "• **Quartiles $Q_1$ et $Q_3$ :** au moins $25\\%$ (resp. $75\\%$) des valeurs sont $\\le Q_1$ (resp. $\\le Q_3$). En série continue, on utilise les fréquences cumulées croissantes et l'interpolation linéaire.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Deux ateliers ont même salaire moyen $6000\\text{ DH}$ : pourquoi leurs écarts entre salaires peuvent-ils être très différents ?",
          tissageEnseignant:
            "- Définir variance $V$ (et formule de König-Huygens), écart-type $\\sigma = \\sqrt{V}$, écart interquartile $Q_3 - Q_1$ et coefficient de variation $CV = \\frac{\\sigma}{\\bar{x}}$\n- Énoncer les propriétés de changement affine $y = ax + b$",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Paramètres de dispersion et changement affine :")}`,
          evalEnseignant: "- Faire comparer l'homogénéité de deux séries à l'aide de $\\sigma$ et $CV$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer la variance $V$, l'écart-type $\\sigma$ et le coefficient de variation $CV = \\frac{\\sigma}{\\bar{x}}$ pour la série de salaires de la séance 1.\n` +
            "Si tous les salaires augmentent de $10\\%$ puis reçoivent une prime fixe de $500\\text{ DH}$ ($y = 1{,}1x + 0{,}5$), quels deviennent $\\bar{y}$ et $\\sigma_y$ ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Paramètres de dispersion :")}`,
          `${green("1) Variance, écart-type et coefficient de variation :")}\n` +
            "• **Variance :** $V = \\frac{1}{N}\\sum_{i=1}^p n_i(x_i - \\bar{x})^2 = \\left(\\frac{1}{N}\\sum_{i=1}^p n_i x_i^2\\right) - \\bar{x}^2$ (König-Huygens).\n" +
            "• **Écart-type :** $\\sigma = \\sqrt{V}$ (même unité que les données).\n" +
            "• **Coefficient de variation :** $CV = \\frac{\\sigma}{\\bar{x}}$ (sans unité ; plus $CV$ est petit, plus la série est homogène).\n" +
            "• **Transformation affine ($y_i = ax_i + b$) :** $\\bar{y} = a\\bar{x} + b$ et $\\sigma_y = |a|\\sigma_x$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $\\bar{x}$, $V$, $\\sigma$ et $CV$ de la série discrète : valeurs $(10, 12, 15, 18, 20)$ d'effectifs $(3, 7, 10, 6, 4)$.`,
          `${blue("Exercice 2 :")} On compare les rendements de deux fonds $A$ ($\\bar{x}_A = 8\\%, \\sigma_A = 2\\%$) et $B$ ($\\bar{x}_B = 12\\%, \\sigma_B = 4{,}5\\%$). Lequel est relativement le moins dispersé (via $CV$) ?`,
          `${blue("Exercice 3 :")} Déterminer $Me$, $Q_1$, $Q_3$ et l'écart interquartile sur une série de $40$ notes.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien retenir le carré dans la formule de König-Huygens : moyenne des carrés moins carré de la moyenne.",
        ].join("<br><br>")
      ),
    ],
  },
];
