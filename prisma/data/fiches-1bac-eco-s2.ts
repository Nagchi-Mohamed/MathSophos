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

export const FICHES_1BAC_ECO_S2: FicheSeedRecord[] = [
  // =========================================================================
  // 1ECO-S2-06 : Limites et continuité (6h)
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
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Simplifier $\\frac{x^2 - 4}{x - 2}$ pour $x \\neq 2$",
          tissageEnseignant:
            "- Introduire les limites en $\\pm\\infty$ et en $x_0$ (droite/gauche) pour polynômes, rationnelles et radicaux simples\n- Déduire les asymptotes horizontale $y = b$ et verticale $x = x_0$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Calcul des limites et asymptotes parallèles aux axes :")}\n${green("- Règles en $\\pm\\infty$, en $x_0$ et levée de F.I. :")}\n${green("- Asymptotes horizontale et verticale :")}`,
          evalEnseignant:
            "- Faire calculer des limites par factorisation / conjugué et interpréter asymptotiquement",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $C_M(q) = 20 + \\frac{500}{q}$ le coût moyen unitaire pour $q > 0$ unités.` +
            ggbBlock({
              type: "plot",
              title: "Coût moyen C_M(q) = 20 + 500/q et asymptotes",
              caption: "Asymptote verticale $q=0$ (coûts fixes dilués) et asymptote horizontale $y=20$ (coût marginal plancher)",
              xMin: 0,
              xMax: 50,
              yMin: 0,
              yMax: 120,
              grid: true,
              functions: [{ expr: "20 + 500/x", label: "C_M(q)", color: "#2563eb", domain: [4.8, 50] }],
              asymptotes: [{ axis: "y", value: 20, label: "y = 20", color: "#dc2626" }],
            }) +
            "Calculer $\\lim_{q\\to 0^+} C_M(q)$ et $\\lim_{q\\to +\\infty} C_M(q)$. Interpréter économiquement et graphiquement.",
          `${red("Application 1 :")} Calculer : $\\lim_{x\\to +\\infty} \\frac{3x^2 - 2x + 1}{x^2 + 5}$ ; $\\lim_{x\\to 3^+} \\frac{2x + 1}{x - 3}$ ; $\\lim_{x\\to 2} \\frac{x^2 - 4}{x^2 - x - 2}$ ; $\\lim_{x\\to 4} \\frac{\\sqrt{x} - 2}{x - 4}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites de fonctions et asymptotes :")}`,
          "• En $\\pm\\infty$, un polynôme se comporte comme son monôme de **plus haut degré** et une fraction rationnelle comme le **quotient de ses termes de plus haut degré**.\n" +
            "• **Formes indéterminées ($\\frac{0}{0}, \\frac{\\infty}{\\infty}, +\\infty-\\infty$) :** Factoriser $(x - x_0)$ pour les polynômes ou utiliser la **quantité conjuguée** pour les racines.\n" +
            "• **Asymptote horizontale :** $\\lim_{x\\to \\pm\\infty} f(x) = b \\implies y = b$. **Asymptote verticale :** $\\lim_{x\\to x_0^\\pm} f(x) = \\pm\\infty \\implies x = x_0$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est l'image de $2$ si $f(x) = x^2 + 1$ ? Comparer avec $\\lim_{x\\to 2} f(x)$",
          tissageEnseignant:
            "- Définir la continuité en $x_0$, à droite/gauche (cas des tarifs par tranches) et sur un intervalle\n- Donner les propriétés algébriques des fonctions continues usuelles",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Continuité en un point et sur un intervalle :")}\n${green("- Définition ($\\lim_{x\\to x_0} f(x) = f(x_0)$) et continuité latérale :")}\n${green("- Fonctions continues usuelles et raccordement :")}`,
          evalEnseignant:
            "- Faire vérifier la continuité en un point de raccordement ($f(x)$ par morceaux)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un tarif d'électricité est modélisé par $f(x) = \\begin{cases} x^2 + 1 & \\text{si } x \\le 2 \\\\ 3x - 1 & \\text{si } x > 2 \\end{cases}$.\n` +
            "Calculer $f(2)$, $\\lim_{x\\to 2^-} f(x)$ et $\\lim_{x\\to 2^+} f(x)$. Y a-t-il un « saut » en $x = 2$ ?",
          `${red("Application 2 :")} Déterminer le paramètre $a \\in \\mathbb{R}$ pour que $g(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{si } x \\neq 3 \\\\ a & \\text{si } x = 3 \\end{cases}$ soit continue en $3$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Continuité d'une fonction :")}`,
          "• $f$ est **continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ (soit $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$).\n" +
            "• **Opérations :** Les polynômes sont continus sur $\\mathbb{R}$ ; les rationnelles sur leur domaine $D_f$ ; $\\sqrt{u}$ là où $u$ est continue et $u \\ge 0$.",
          `${green("Remarque :")} Une fonction définie par morceaux (tarif dégressif, barème) peut être continue à droite/gauche sans être continue au point de jonction si les limites latérales diffèrent.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 6 : « Limites et continuité d'une fonction »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 6 : « Limites et continuité d'une fonction » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 6 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Calculer $\\lim_{x\\to 1} \\frac{x^2 + 2x - 3}{x^2 - 1}$ et $\\lim_{x\\to +\\infty} \\frac{2x^3 - x}{x^3 + 4x}$. Préciser les asymptotes.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Soit $f(x) = \\begin{cases} \\frac{\\sqrt{x+2} - 2}{x - 2} & \\text{si } x > 2 \\\\ ax + \\frac{1}{2} & \\text{si } x \\le 2 \\end{cases}$. Calculer $\\lim_{x\\to 2^+} f(x)$ puis trouver $a$ pour que $f$ soit continue en $2$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-07 : Dérivabilité (10h)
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
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Calculer $\\lim_{x\\to 2} \\frac{x^2 - 4}{x - 2}$",
          tissageEnseignant:
            "- Définir $f'(a)$, la tangente $y = f'(a)(x-a) + f(a)$, et donner toutes les formules de dérivation ($x^n, \\sqrt{u}, u^n, uv, u/v$)\n- Relier signe de $f'$ aux variations et extrema",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Dérivabilité, tangente et fonctions dérivées :")}\n${red("II. Variations et extrema d'une fonction :")}`,
          evalEnseignant:
            "- Faire calculer des dérivées, des tangentes et dresser le tableau de variations de fonctions rationnelles",
        }),
        tissageEvaluation: [`${red("Activité :")} Soit $f(x) = x^3 - 3x^2 - 9x + 15$. Calculer $f'(x)$, dresser son tableau de signes et de variations, et écrire l'équation de la tangente en $x_0 = 0$.`].join("<br><br>"),
        cours: [`${red("I. Nombre dérivé et calcul des dérivées :")}`,
          "• **$f'(a) = \\lim_{x\\to a} \\frac{f(x)-f(a)}{x-a}$** ; **tangente en $a$ :** $y = f'(a)(x-a)+f(a)$.\n" +
            "• **Formules :** $(x^n)' = nx^{n-1}$ ; $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$ ; $(uv)' = u'v + uv'$ ; $\\left(\\frac{u}{v}\\right)' = \\frac{u'v-uv'}{v^2}$ ; $(u^n)' = nu'u^{n-1}$ ; $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer $f'(x)$ puis étudier les variations de : $a)\\; f(x) = \\frac{x^2 + 4}{x}$ ($x > 0$) ; $b)\\; g(x) = \\sqrt{2x + 3}$ ; $c)\\; h(x) = (x^2 - 1)^3$.`].join("<br><br>"),
        cours: [`${red("II. Variations et extrema :")}`,
          "• $f'(x) \\ge 0$ sur $I \\implies f$ croissante sur $I$ ; $f'(x) \\le 0 \\implies f$ décroissante. Un extremum local correspond à un changement de signe de $f'$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Exprimer $C_M(q) = \\frac{C(q)}{q}$ et dériver ce quotient par rapport à $q$",
          tissageEnseignant:
            "- Définir le coût marginal $C_m(q) = C(q+1)-C(q) \\approx C'(q)$ et démontrer le théorème économique : $C'_M(q) = 0 \\iff C_m(q) = C_M(q)$\n- Introduire l'élasticité ponctuelle $E(p) = p\\frac{D'(p)}{D(p)}$ et le profit maximal ($R_m = C_m$)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Applications économiques de la dérivation :")}\n${green("- Coût marginal, coût moyen minimal ($C_m = C_M$) :")}\n${green("- Recette marginale et élasticité ponctuelle :")}`,
          evalEnseignant:
            "- Faire résoudre un sujet type Bac sur coût moyen minimal, profit maximal et calcul d'élasticité",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une entreprise fabrique $q \\in [1; 20]$ milliers d'unités pour un coût $C(q) = q^3 - 12q^2 + 60q$ (en kDH).` +
            ggbBlock({
              type: "plot",
              caption: "Coût moyen C_M(q) = q^2 - 12q + 60 minimal en q=6 (où C_m = C_M = 24)",
              xMin: 0,
              xMax: 14,
              yMin: 0,
              yMax: 120,
              grid: true,
              functions: [
                { expr: "x^2 - 12*x + 60", label: "C_M(q)", color: "#2563eb" },
                { expr: "3*x^2 - 24*x + 60", label: "C_m(q)", color: "#dc2626" },
              ],
            }) +
            "1) Calculer $C_M(q) = \\frac{C(q)}{q}$ et le coût marginal $C_m(q) = C'(q)$.\n" +
            "2) Vérifier que $C_M(q)$ est minimal lorsque $q = 6$, et comparer $C_M(6)$ et $C_m(6)$.",
          `${red("Application 2 :")} La demande d'un bien selon son prix $p \\in [1; 10]$ est $D(p) = \\frac{200}{p^2 + 1}$. Calculer l'élasticité $E(p)$ pour $p = 3$ et interpréter une hausse de $1\\%$ du prix.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Coût marginal, optimum et élasticité :")}`,
          "• **Coût marginal :** $C_m(q) = C'(q)$ *(coût approximatif de la $(q+1)$-ième unité)*.\n" +
            "• **Coût moyen minimal :** $C'_M(q) = \\left(\\frac{C(q)}{q}\\right)' = \\frac{qC'(q) - C(q)}{q^2} = 0 \\iff C'(q) = \\frac{C(q)}{q} \\iff$ **$C_m(q) = C_M(q)$** *(la courbe de $C_m$ coupe celle de $C_M$ en son minimum !)*.\n" +
            "• **Bénéfice maximal :** $B'(q) = R'(q) - C'(q) = 0 \\iff R_m(q) = C_m(q)$.\n" +
            "• **Élasticité :** $E_f(x) = x\\frac{f'(x)}{f(x)}$ *(pourcentage de variation de $f$ pour une hausse de $1\\%$ de $x$ : demande élastique si $|E| > 1$, inélastique si $|E| < 1$)*.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 7 : « Dérivabilité »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 7 : « Dérivabilité »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 7 : « Dérivabilité »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 7 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $C(q) = q^2 + 10q + 100$. Déterminer $C_M(q)$, $C_m(q)$, et trouver la quantité $q_0$ qui minimise $C_M(q)$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Une entreprise vend un produit au prix unitaire $p = 90\\text{ DH}$ avec un coût total $C(q) = q^3 - 15q^2 + 90q + 200$ ($q \\in [1; 15]$).\n" +
            "  1) Exprimer le bénéfice $B(q)$, étudier ses variations et déterminer $q$ maximisant le profit.\n" +
            "  2) Vérifier que pour cette quantité optimale, la recette marginale égale le coût marginal.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-08 : Dénombrement (6h)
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
          warmup: "- Combien de codes PIN à 4 chiffres peut-on former avec les chiffres $0$ à $9$ ?",
          tissageEnseignant:
            "- Utiliser un arbre de choix, le principe additif ($\\text{card}(A\\cup B)$) et le principe multiplicatif\n- Dénombrer $p$-listes ($n^p$), arrangements ($A_n^p$) et permutations ($n!$)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Principe fondamental, $p$-listes, arrangements et permutations :")}\n${green("- Inclusion-exclusion et principe multiplicatif :")}\n${green("- Modèles avec ordre ($n^p$, $A_n^p$, $n!$) :")}`,
          evalEnseignant:
            "- Faire modéliser des tirages successifs avec ou sans remise, codes et classements",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un conseil d'administration compte $12$ membres ($7$ femmes et $5$ hommes). On veut élire un bureau composé d'un Président, d'un Vice-président et d'un Trésorier.` +
            ggbBlock({
              type: "tree",
              title: "Arbre de choix — Composition d'un poste / tirage",
              caption: "Distinguer l'ordre ($A_n^p$ pour postes distincts) du choix simultané ($C_n^p$ pour un comité)",
              root: {
                label: "Tirage",
                children: [
                  { label: "Femme", prob: "7", color: "#2563eb", children: [{ label: "F", prob: "6", color: "#2563eb" }, { label: "H", prob: "5", color: "#059669" }] },
                  { label: "Homme", prob: "5", color: "#059669", children: [{ label: "F", prob: "7", color: "#2563eb" }, { label: "H", prob: "4", color: "#059669" }] },
                ],
              },
            }) +
            "1) Sans restriction (pas de cumul), combien de bureaux possibles ?\n" +
            "2) Combien contiennent au moins une femme ? (utiliser le complémentaire).",
          `${red("Application 1 :")} Dans un sondage de $100$ clients : $65$ aiment le produit $A$, $45$ aiment $B$ et $20$ aiment les deux. Combien n'aiment aucun des deux ?`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Cardinaux, $p$-listes, arrangements et permutations :")}`,
          "• **Principe additif :** $\\text{card}(A \\cup B) = \\text{card}(A) + \\text{card}(B) - \\text{card}(A \\cap B)$ ; $\\text{card}(\\bar{A}) = \\text{card}(E) - \\text{card}(A)$.\n" +
            "• **$p$-liste (avec ordre et répétition) :** $n^p$ (tirages successifs **avec remise**).\n" +
            "• **Arrangement (avec ordre, sans répétition) :** $A_n^p = n(n-1)\\cdots(n-p+1) = \\frac{n!}{(n-p)!}$ (tirages successifs **sans remise**).\n" +
            "• **Permutation ($p=n$) :** $n! = n\\times(n-1)\\times\\dots\\times 1$ ($0!=1$).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle différence entre élire 3 postes distincts et choisir une délégation de 3 personnes ?",
          tissageEnseignant:
            "- Introduire les combinaisons $C_n^p$ (tirage simultané, sans ordre), leurs propriétés et le binôme de Newton\n- Synthétiser l'arbre de décision : Ordre ? Remise ?",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Combinaisons $C_n^p$ et modélisation des tirages :")}\n${green("- Formule de $C_n^p$, Pascal et binôme de Newton :")}\n${green("- Tableau récapitulatif des modèles :")}`,
          evalEnseignant:
            "- Faire dénombrer des lots défectueux / conformes dans un contrôle de qualité économique",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un lot de $10$ pièces contient $3$ pièces défectueuses et $7$ bonnes. Un contrôleur prélève **simultanément** $3$ pièces.\n` +
            "1) Quel est le nombre total de prélèvements possibles ?\n" +
            "2) Combien de prélèvements contiennent exactement $1$ pièce défectueuse ? Au moins $1$ pièce défectueuse ?",
          `${red("Application 2 :")} Résoudre $C_n^2 = 45$ puis développer $(2x + 1)^4$.`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Combinaisons et choix du modèle :")}`,
          "• **Combinaison (sans ordre, sans répétition) :** $C_n^p = \\binom{n}{p} = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$ (tirage **simultané**).\n" +
            "• **Propriétés :** $C_n^p = C_n^{n-p}$ ; $C_n^{p-1} + C_n^p = C_{n+1}^p$ (Pascal) ; $(a+b)^n = \\sum_{k=0}^n C_n^k a^{n-k}b^k$.\n" +
            "• **Réflexe « au moins un » :** Compter le total moins le cas contraire « aucun » !",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 8 : « Dénombrement »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 8 : « Dénombrement » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 8 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Une caisse contient $6$ billets de $100\\text{ DH}$ et $4$ billets de $200\\text{ DH}$. On tire simultanément $3$ billets. Dénombrer les tirages dont la somme vaut $400\\text{ DH}$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** Une entreprise forme un comité de $4$ cadres parmi $5$ financiers et $4$ informaticiens. Dénombrer les comités comprenant au moins $2$ informaticiens, puis le nombre si $M.$ Ali et $Mme$ Salma refusent de siéger ensemble.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 1ECO-S2-09 : Statistique (6h)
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
          warmup: "- Comment déterminer la médiane d'une série de $20$ salaires ?",
          tissageEnseignant:
            "- Consolider moyenne pondérée $\\bar{x}$, médiane $Me = Q_2$, et introduire les quartiles $Q_1, Q_3$ et la boîte à moustaches\n- Calculer médiane et quartiles par interpolation linéaire dans le cas des classes",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Paramètres de position (Moyenne, médiane et quartiles) :")}\n${green("- Séries discrètes et séries en classes :")}\n${green("- Interpolation linéaire et diagramme en boîte :")}`,
          evalEnseignant:
            "- Faire calculer $\\bar{x}, Q_1, Me, Q_3$ sur une distribution de salaires regroupée en classes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Les salaires mensuels (en kDH) de $40$ employés sont répartis : $[4; 6[$ ($8$), $[6; 8[$ ($14$), $[8; 10[$ ($12$), $[10; 14[$ ($6$).` +
            ggbBlock({
              type: "chart",
              chartType: "histogram",
              title: "Distribution des salaires (kDH) — 40 employés",
              caption: "Effectifs par classe : classe modale $[6; 8[$ avec $14$ employés",
              labels: ["[4;6[", "[6;8[", "[8;10[", "[10;14["],
              values: [8, 14, 12, 6],
              xLabel: "Salaire (kDH)",
              yLabel: "Effectif",
              color: "#7c3aed",
            }) +
            "Dresser la ligne des ECC / FCC, calculer le salaire moyen $\\bar{x}$ (via centres de classes) et estimer $Me$ par interpolation linéaire.",
          `${red("Application 1 :")} Pour la série ci-dessus, déterminer $Q_1$, $Q_3$ et l'écart interquartile $Q_3 - Q_1$, puis tracer le diagramme en boîte.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Paramètres de position et quartiles :")}`,
          "• **Moyenne :** $\\bar{x} = \\frac{1}{N}\\sum n_i x_i$ (en classes : $x_i$ = centre de classe).\n" +
            "• **Quartiles :** $Q_1$ est la plus petite valeur telle qu'au moins $25\\%$ des données soient $\\le Q_1$ ($\\text{FCC} \\ge 0{,}25$) ; $Me = Q_2$ ($50\\%$) ; $Q_3$ ($75\\%$).\n" +
            "• **Interpolation linéaire ($[a; b[$ contenant $50\\%$) :** $Me = a + (b - a)\\frac{0{,}5N - \\text{ECC}_{\\text{préc}}}{n_{\\text{classe}}}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle limite présente la moyenne seule pour comparer deux portefeuilles de même rendement moyen ?",
          tissageEnseignant:
            "- Définir variance $V(X)$, écart-type $\\sigma = \\sqrt{V}$ et démontrer la formule pratique de König-Huygens\n- Introduire le coefficient de variation $CV = \\frac{\\sigma}{\\bar{x}}$ et la linéarité sous $Y = aX + b$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("II. Dispersion : variance, écart-type et coefficient de variation :")}\n${green("- Formule de König-Huygens et linéarité :")}\n${green("- Comparaison économique via $CV = \\frac{\\sigma}{\\bar{x}}$ :")}`,
          evalEnseignant:
            "- Faire comparer l'homogénéité de deux séries économiques via $\\sigma$ et $CV$, et calculer la nouvelle $(\\bar{y}, \\sigma_y)$ après augmentation",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On étudie la série $\\{2, 4, 6, 8\\}$ ($N=4$, $\\bar{x}=5$).\n` +
            "1) Calculer $V = \\frac{1}{N}\\sum (x_i - \\bar{x})^2$ puis vérifier qu'elle égale $\\left(\\frac{1}{N}\\sum x_i^2\\right) - \\bar{x}^2$.\n" +
            "2) On augmente toutes les valeurs de $10\\%$ ($y_i = 1{,}1 x_i$). Que deviennent $\\bar{y}$ et $\\sigma_y$ ?",
          `${red("Application 2 :")} Un atelier $A$ produit des pièces de diamètre moyen $50\\text{ mm}$ ($\\sigma_A = 1{,}2$) ; un atelier $B$ des pièces de diamètre $20\\text{ mm}$ ($\\sigma_B = 0{,}8$). Quel atelier est le plus régulier relativement (comparer $CV_A$ et $CV_B$) ?`,
        ].join("<br><br>"),
        cours: [
          `${red("II. Variance, écart-type et coefficient de variation :")}`,
          "• **Variance & Formule de König-Huygens :**\n" +
            "$$V(X) = \\frac{1}{N}\\sum n_i(x_i - \\bar{x})^2 = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2 \\qquad ; \\qquad \\sigma(X) = \\sqrt{V(X)}$$\n" +
            "• **Linéarité ($y_i = ax_i + b$) :** $\\bar{y} = a\\bar{x} + b$, $V(Y) = a^2 V(X)$ et **$\\sigma(Y) = |a|\\sigma(X)$** *(la translation $+b$ ne change pas la dispersion !)*.\n" +
            "• **Coefficient de variation :** $CV = \\frac{\\sigma}{\\bar{x}}$ (sans unité, mesure la dispersion relative en $\\%$).",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 2 h aux exercices de la série N° 9 : « Statistique »",
        "2 h",
        "Séance d’exercices",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Consacrer 2 h aux exercices progressifs de la série N° 9 : « Statistique » (application directe, consolidation et synthèse)\n- Donner des recommandations méthodologiques aux apprenants",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 9 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Pour la série $(x_i; n_i) : (10; 4), (12; 6), (15; 8), (18; 2)$, calculer $\\bar{x}$, $V(X)$ (König-Huygens), $\\sigma(X)$ et $CV$.",
          `${red("2. Exercices d'entraînement & Synthèse :")}\n` +
            "• **Exercice 2 :** La distribution des primes d'une entreprise a une moyenne $\\bar{x} = 3200\\text{ DH}$ et un écart-type $\\sigma = 400\\text{ DH}$. La direction propose deux options : (1) ajouter $300\\text{ DH}$ à chacun, ou (2) augmenter chaque prime de $10\\%$. Comparer les nouvelles moyennes, écarts-types et coefficients de variation.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
