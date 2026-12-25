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
const STREAM = "LETTRES_HUMAINES";
const TEXTBOOK = "Manuel officiel 2BAC Lettres";

export const FICHES_2BAC_LSH: FicheSeedRecord[] = [
  // =========================================================================
  // 2LSH-S1-01 : Les suites numériques (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Réinvestir les formules des suites arithmétiques et géométriques (terme général, somme, monotonie).\n- Calculer la limite d'une suite de référence ($n, n^2, \\frac{1}{n}, q^n$) et d'une suite rationnelle simple en $+\\infty$.\n- Étudier une suite $u_{n+1} = au_n + b$ guidée par une suite auxiliaire géométrique.",
    programContents:
      "- Rappels : suites arithmétiques et géométriques (terme général, somme, monotonie).\n- Limites en $+\\infty$ des suites usuelles ($n, n^2, \\sqrt{n}, \\frac{1}{n}, q^n$ selon $q$).\n- Opérations simples sur les limites et étude guidée de $u_{n+1} = au_n + b$ via $v_n = u_n - \\ell$.",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de 2BAC Lettres & Sciences Humaines, rester clair, progressif et concret : éviter les suites adjacentes, la récurrence difficile et l'IAF. Centrer l'entraînement sur l'exercice classique de l'Examen National LSH.",
    prerequisites: "- Suites arithmétiques et géométriques (1BAC Lettres S1).",
    extensions: "- Exercice de suites à l'Examen National 2BAC Lettres.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment passer d'un terme au suivant dans une suite arithmétique ? Et dans une suite géométrique ?",
          tissageEnseignant:
            "- Consolider terme général, somme et monotonie des suites arithmétiques et géométriques\n- Introduire les limites en $+\\infty$ de $n, n^2, \\frac{1}{n}, q^n$ (selon la position de $q$ par rapport à $1$)",
          tracesEnseignant: `- Structurer :\n${red("I. Rappels : suites arithmétiques et géométriques :")}\n${red("II. Limites usuelles en $+\\infty$ :")}`,
          evalEnseignant:
            "- Faire reconnaître la nature d'une suite, calculer une somme et trouver des limites simples",
        }),
        tissageEvaluation: [`${red("Activité 1 (Épargne) :")} Ali dépose $500\\text{ DH}$ le premier mois, puis augmente son dépôt de $50\\text{ DH}$ chaque mois ($u_n$). Sarah dépose $500\\text{ DH}$ placés à $5\\%$ par mois ($w_n$).\n` +
            "1) Identifier la nature de $(u_n)$ et $(w_n)$, puis calculer $u_{10}$ et $w_{10}$.\n" +
            "2) Quelle somme totale Ali aura-t-il économisée après $12$ mois ?"].join("<br><br>"),
        cours: [`${red("I. Suites arithmétiques et géométriques :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Type</th><th>Relation</th><th>Terme général</th><th>Somme $u_0+\\dots+u_n$</th></tr><tr><td>Arithmétique (raison $r$)</td><td>$u_{n+1}=u_n+r$</td><td>$u_n=u_0+nr$</td><td>$(n+1)\\frac{u_0+u_n}{2}$</td></tr><tr><td>Géométrique (raison $q$)</td><td>$u_{n+1}=q\\cdot u_n$</td><td>$u_n=u_0\\cdot q^n$</td><td>$u_0\\frac{1-q^{n+1}}{1-q}$ ($q\\neq 1$)</td></tr></table>'].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer $\\lim_{n\\to+\\infty}(3n+1)$, $\\lim_{n\\to+\\infty}\\frac{4n-1}{2n+5}$, $\\lim_{n\\to+\\infty}\\left(\\frac{1}{3}\\right)^n$ et $\\lim_{n\\to+\\infty}(1{,}2)^n$.`].join("<br><br>"),
        cours: [`${red("II. Limites usuelles ($n \\to +\\infty$) :")}`,
          "• $\\lim n = +\\infty$, $\\lim n^2 = +\\infty$, $\\lim \\sqrt{n} = +\\infty$, $\\lim \\frac{1}{n} = 0$, $\\lim \\frac{1}{n^2} = 0$.\n" +
            "• **Pour $q^n$ :** si **$q > 1$**, $\\lim q^n = +\\infty$ ; si **$-1 < q < 1$**, **$\\lim q^n = 0$** ; si $q = 1$, $\\lim q^n = 1$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Confondre $\\lim \\left(\\frac{1}{2}\\right)^n = 0$ et $\\lim 2^n = +\\infty$.\n" +
          "• Oublier la formule $u_n = u_p + (n-p)r$ quand la suite commence à $u_1$ au lieu de $u_0$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Si $v_n = 4 \\times \\left(\\frac{1}{2}\\right)^n$, que vaut $\\lim_{n\\to+\\infty} v_n$ ?",
          tissageEnseignant:
            "- Traiter la démarche pas à pas de l'exercice type Bac Lettres : $u_{n+1} = au_n + b$ avec suite auxiliaire $v_n = u_n - \\ell$\n- Montrer graphiquement la stabilisation des termes vers $\\ell$",
          tracesEnseignant: `- Compléter :\n${red("III. Méthode type Bac Lettres ($u_{n+1} = au_n + b$) :")}`,
          evalEnseignant:
            "- Faire traiter en autonomie un exercice complet de type Examen National LSH",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Type National Lettres) :")} Soit $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$. On pose $v_n = u_n - 6$.` +
            ggbBlock({
              type: "plot",
              title: "Convergence de u_{n+1} = 0.5 u_n + 3",
              caption: "Évolution de la suite vers sa limite $\\ell = 6$ (intersection de $y=0{,}5x+3$ et $y=x$)",
              xMin: 0,
              xMax: 8,
              yMin: 0,
              yMax: 8,
              grid: true,
              functions: [
                { expr: "0.5*x + 3", label: "y = 0.5x + 3", color: "#2563eb", domain: [0, 8] },
                { expr: "x", label: "y = x", color: "#64748b", dashed: true },
              ],
              points: [
                { x: 2, y: 4, label: "u0=2->u1=4", color: "#d97706" },
                { x: 6, y: 6, label: "Limite l=6", color: "#059669" },
              ],
            }) +
            "1) Calculer $u_1$, $u_2$ et $v_0$.\n" +
            "2) Montrer que $v_{n+1} = \\frac{1}{2}v_n$ (suite géométrique), puis exprimer $v_n$ et $u_n$ en fonction de $n$.\n" +
            "3) Calculer $\\lim_{n\\to+\\infty} u_n$ et la somme $S_n = v_0 + v_1 + \\dots + v_n$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Étude guidée de $u_{n+1} = au_n + b$ :")}`,
          "1. On calcule $v_0 = u_0 - \\ell$.\n" +
            "2. On écrit $v_{n+1} = u_{n+1} - \\ell = a u_n + b - \\ell$ et on factorise par $a$ pour retrouver **$v_{n+1} = a v_n$**.\n" +
            "3. On écrit **$v_n = v_0 \\cdot a^n$**, puis **$u_n = v_n + \\ell = v_0 a^n + \\ell$**.\n" +
            "4. Si $-1 < a < 1$, alors $a^n \\to 0$ donc **$\\lim_{n\\to+\\infty} u_n = \\ell$**.\n" +
            `${green("Exemple rédigé :")} Pour $u_0=2$, $u_{n+1}=\\frac{1}{2}u_n+3$ et $v_n=u_n-6$ : $v_{n+1} = \\frac{1}{2}u_n - 3 = \\frac{1}{2}(u_n - 6) = \\frac{1}{2}v_n$, $v_0 = -4$, donc $u_n = 6 - 4\\left(\\frac{1}{2}\\right)^n \\to 6$.`,
        ].join("<br><br>"),
        notes:
          `${green("Conseil pédagogique :")}\n` +
          "• Insister sur le signe négatif de $v_0$ quand $u_0 < \\ell$ : écrire $-4\\left(\\frac{1}{2}\\right)^n$ et non $(-2)^n$ !",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 1 : « Les suites numériques »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Soit $(u_n)$ arithmétique telle que $u_0 = 3$ et $r = 4$. Calculer $u_{15}$ et $S = u_0 + u_1 + \\dots + u_{15}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Calculer $\\lim_{n\\to+\\infty} \\frac{5n^2 + 3}{n^2 - 1}$ et $\\lim_{n\\to+\\infty} \\left(2 - 5\\left(\\frac{2}{3}\\right)^n\\right)$.",
          `${red("3. Type Examen National Lettres :")}\n` +
            "• **Ex 3 :** Soit $u_0 = 1$ et $u_{n+1} = \\frac{1}{3}u_n + 4$. Poser $v_n = u_n - 6$. Montrer que $(v_n)$ est géométrique, trouver $u_n$, $\\lim u_n$ et $\\sum_{k=0}^n v_k$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S1-02 : Les fonctions numériques (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les fonctions numériques",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites aux bornes et identifier les asymptotes verticales et horizontales.\n- Dériver polynômes et fonctions homographiques, dresser le tableau de variations, déterminer une tangente.\n- Représenter graphiquement la courbe $\\mathcal{C}_f$ et lire graphiquement le nombre de solutions de $f(x) = m$.",
    programContents:
      "- Domaine, limites aux bornes et asymptotes horizontales/verticales.\n- Dérivation des polynômes ($\\deg \\le 3$) et fonctions homographiques $\\frac{ax+b}{cx+d}$, signe de $f'(x)$, variations et extrema.\n- Tangente, point d'inflexion simple et tracé complet de $\\mathcal{C}_f$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, consolider l'étude complète des fonctions polynômes et homographiques en vue de $\\ln$ et $\\exp$. Exclure la trigonométrie, Rolle et TAF.",
    prerequisites: "- Limites et dérivation (1BAC Lettres S2).",
    extensions: "- Étude de fonctions simples avec $\\ln$ et $\\exp$ (2BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment factoriser $f'(x) = 3x^2 - 6x$ et dresser son tableau de signes ?",
          tissageEnseignant:
            "- Réviser limites aux bornes, asymptotes $x = a$ et $y = b$\n- Consolider dérivation de polynômes, extrema locaux, tangente et point d'inflexion d'une cubique",
          tracesEnseignant: `- Structurer :\n${red("I. Limites, asymptotes et dérivées usuelles :")}\n${red("II. Étude d'un polynôme de degré 3 :")}`,
          evalEnseignant:
            "- Faire dresser le tableau complet et tracer un polynôme de degré $3$",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} Soit $g(x) = x^3 - 3x^2 + 4$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              title: "Cubique g(x) = x^3 - 3x^2 + 4 et tangente",
              caption: "Maximum local en $(0;4)$, minimum local en $(2;0)$, point d'inflexion en $(1;2)$",
              xMin: -1.5,
              xMax: 3.5,
              yMin: -2,
              yMax: 6,
              grid: true,
              functions: [{ expr: "x^3 - 3*x^2 + 4", label: "g(x)", color: "#2563eb", domain: [-1.5, 3.5] }],
              tangents: [{ at: 1, expr: "x^3 - 3*x^2 + 4", label: "T en (1;2)", color: "#dc2626" }],
              points: [
                { x: 0, y: 4, label: "Max (0;4)", color: "#059669" },
                { x: 2, y: 0, label: "Min (2;0)", color: "#059669" },
                { x: 1, y: 2, label: "I(1;2)", color: "#7c3aed" },
              ],
            }) +
            "1) Calculer $\\lim_{\\pm\\infty} g(x)$ et $g'(x) = 3x(x - 2)$.\n" +
            "2) Dresser le tableau de variations, déterminer le point d'inflexion ($g''(x)=0$) et tracer $\\mathcal{C}_g$.",
        ].join("<br><br>"),
        cours: [`${red("I. Limites et asymptotes :")}`,
          "• En $\\pm\\infty$, un polynôme a même limite que son **terme de plus haut degré** ; une fraction rationnelle a même limite que le **quotient des termes de plus haut degré**.\n" +
            "• $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty \\implies$ **asymptote verticale** $x = a$.\n" +
            "• $\\lim_{x\\to\\pm\\infty} f(x) = b \\implies$ **asymptote horizontale** $y = b$."].join("<br><br>"),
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
        tissageEvaluation: "",
        cours: [`${red("II. Dérivation, tangente et inflexion :")}`,
          "• $(x^n)' = nx^{n-1}$ ; $f' \\ge 0 \\implies f$ croissante ; $f' \\le 0 \\implies f$ décroissante.\n" +
            "• **Tangente en $x_0$ :** $y = f'(x_0)(x - x_0) + f(x_0)$.\n" +
            "• **Point d'inflexion :** $f''$ s'annule en $x_0$ en changeant de signe *(la courbe traverse sa tangente)*."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Se tromper dans les racines de $ax^2 + bx + c$ ou le signe de $a$ à l'extérieur des racines.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la valeur interdite de $f(x) = \\frac{2x + 3}{x - 1}$ ?",
          tissageEnseignant:
            "- Maîtriser l'étude complète d'une fonction homographique $f(x) = \\frac{ax+b}{cx+d}$ (4 limites, 2 asymptotes, centre de symétrie, dérivée $\\frac{ad-bc}{(cx+d)^2}$)\n- Apprendre à discuter graphiquement le nombre de solutions de $f(x) = m$",
          tracesEnseignant: `- Compléter :\n${red("III. Fonction homographique et asymptotes :")}\n${red("IV. Lecture graphique et symétrie :")}`,
          evalEnseignant:
            "- Faire tracer l'hyperbole $f(x) = \\frac{2x+3}{x-1}$ avec ses asymptotes et sa tangente en $x_0 = 2$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Soit $f(x) = \\frac{2x + 3}{x - 1}$ sur $\\mathbb{R}\\setminus\\{1\\}$.` +
            ggbBlock({
              type: "plot",
              title: "Hyperbole f(x) = (2x+3)/(x-1) et asymptotes",
              caption: "Asymptote verticale $x=1$, asymptote horizontale $y=2$ et centre de symétrie $\\Omega(1;2)$",
              xMin: -6,
              xMax: 8,
              yMin: -6,
              yMax: 10,
              grid: true,
              functions: [
                { expr: "(2*x + 3)/(x - 1)", label: "f(x)", color: "#2563eb", domain: [-6, 0.45] },
                { expr: "(2*x + 3)/(x - 1)", label: "", color: "#2563eb", domain: [1.55, 8] },
              ],
              asymptotes: [
                { axis: "x", value: 1, label: "x = 1", color: "#dc2626" },
                { axis: "y", value: 2, label: "y = 2", color: "#059669" },
              ],
              points: [{ x: 1, y: 2, label: "Centre (1;2)", color: "#7c3aed" }],
            }) +
            "1) Calculer les 4 limites aux bornes et préciser les deux asymptotes.\n" +
            "2) Calculer $f'(x) = \\frac{-5}{(x-1)^2}$, dresser le tableau de variations et écrire la tangente en $x_0 = 2$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonction homographique $f(x) = \\frac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$) :")}`,
          "• Domaine : $D_f = \\mathbb{R} \\setminus \\left\\{-\\frac{d}{c}\\right\\}$.\n" +
            "• **Asymptotes :** verticale $x = -\\frac{d}{c}$ et horizontale $y = \\frac{a}{c}$.\n" +
            "• **Dérivée :** **$f'(x) = \\frac{ad - bc}{(cx + d)^2}$** (de signe constant : même signe que $ad - bc$).\n" +
            "• **Centre de symétrie :** $\\Omega\\left(-\\frac{d}{c}; \\frac{a}{c}\\right)$.",
          `${red("IV. Résolution graphique de $f(x) = m$ :")}`,
          "Le nombre de solutions de $f(x) = m$ est le nombre de points d'intersection de $\\mathcal{C}_f$ avec la droite horizontale $y = m$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Oublier la double barre verticale en $x = -\\frac{d}{c}$ dans le tableau de variations.\n" +
          "• Relier les deux branches de l'hyperbole à travers l'asymptote verticale !",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 2 : « Les fonctions numériques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Les fonctions numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Les fonctions numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Donner le domaine, les asymptotes et la dérivée de $f(x) = \\frac{3x - 1}{x + 2}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Étudier et tracer $g(x) = -x^3 + 3x + 2$, puis discuter selon $m$ le nombre de solutions de $g(x) = m$.",
          `${red("3. Type Examen National Lettres :")}\n` +
            "• **Ex 3 :** Soit $h(x) = \\frac{x + 1}{x - 2}$. Calculer les 4 limites, dresser le tableau de variations, trouver l'équation de la tangente en $x = 3$ et tracer $\\mathcal{C}_h$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S2-03 : Fonctions logarithmes (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions logarithmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la fonction $\\ln$, ses valeurs remarquables, son signe et ses propriétés algébriques.\n- Résoudre des équations et inéquations simples avec $\\ln$ en respectant le domaine.\n- Dériver et étudier des fonctions simples de la forme $ax + b + c\\ln x$.",
    programContents:
      "- Définition de $\\ln$ sur $]0; +\\infty[$, valeurs ($\\ln 1 = 0, \\ln e = 1$) et signe.\n- Propriétés algébriques ($\\ln(ab)$, $\\ln(a/b)$, $\\ln(a^n)$), équations et inéquations simples.\n- Dérivée $(\\ln x)' = \\frac{1}{x}$, limites usuelles et étude de fonctions simples avec $\\ln$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, limiter les études aux fonctions simples avec $\\ln$ (sans croissances comparées difficiles ni intégration par parties).",
    prerequisites: "- Les fonctions numériques (2BAC LSH S1).",
    extensions: "- Fonctions exponentielles (2BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la valeur de $\\ln 1$ et $\\ln e$ ? Peut-on calculer $\\ln(-2)$ ?",
          tissageEnseignant:
            "- Introduire $\\ln$ sur $]0; +\\infty[$, son signe et ses propriétés algébriques\n- Entraîner systématiquement à déterminer le domaine avant de résoudre une équation/inéquation avec $\\ln$",
          tracesEnseignant: `- Structurer :\n${red("I. Définition, signe et algèbre de $\\ln$ :")}\n${red("II. Équations et inéquations avec $\\ln$ :")}`,
          evalEnseignant:
            "- Faire résoudre $\\ln(2x-4)=0$, $\\ln x + \\ln(x-1) = \\ln 2$ et $(\\ln x)^2 - 3\\ln x + 2 = 0$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} 1) À la calculatrice, comparer $\\ln(2) + \\ln(3)$ et $\\ln(6)$, puis $\\ln(8)$ et $3\\ln(2)$.\n` +
            "2) Résoudre dans $\\mathbb{R}$ (en commençant par le domaine $D_E$) : $\\ln(2x - 4) = 0$ et $\\ln x + \\ln(x - 1) = \\ln 2$."].join("<br><br>"),
        cours: [`${red("I. Définition, signe et propriétés :")}`,
          "• $D_{\\ln} = ]0; +\\infty[$ ; $\\ln 1 = 0$ ; $\\ln e = 1$ ($e \\approx 2{,}72$).\n" +
            "• **Signe :** $\\ln x < 0$ sur $]0; 1[$ ; $\\ln 1 = 0$ ; $\\ln x > 0$ sur $]1; +\\infty[$.\n" +
            "• **Algèbre ($a, b > 0, n \\in \\mathbb{Z}$) :** $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b$ ; $\\ln\\left(\\frac{1}{a}\\right) = -\\ln a$ ; $\\ln(a^n) = n\\ln a$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Résoudre $\\ln(3x - 5) \\le \\ln(x + 1)$ et simplifier $A = \\ln(e^3) + \\ln\\left(\\frac{1}{e}\\right) - 2\\ln 1$.`].join("<br><br>"),
        cours: [`${red("II. Équations et inéquations :")}`,
          "Pour $u(x) > 0$ et $v(x) > 0$ :\n" +
            "• $\\ln u = \\ln v \\iff u = v$ ; $\\ln u < \\ln v \\iff u < v$ ; $\\ln u = k \\iff u = e^k$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Accepter $x = -1$ comme solution de $\\ln x + \\ln(x-1) = \\ln 2$ alors que $x$ doit être $> 1$ !",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $x \\mapsto \\ln x$ ?",
          tissageEnseignant:
            "- Donner $(\\ln x)' = \\frac{1}{x}$, $(\\ln(ax+b))' = \\frac{a}{ax+b}$ et les limites $\\lim_{0^+}\\ln x = -\\infty$, $\\lim_{+\\infty}\\ln x = +\\infty$\n- Étudier et tracer $f(x) = x - 2\\ln x$",
          tracesEnseignant: `- Compléter :\n${red("III. Limites, dérivées et étude de $f(x) = ax + b + c\\ln x$ :")}`,
          evalEnseignant:
            "- Faire dresser le tableau de variations et tracer $f(x) = x - 2\\ln x$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Soit $f(x) = x - 2\\ln x$ sur $]0; +\\infty[$.` +
            ggbBlock({
              type: "plot",
              title: "Étude de f(x) = x - 2 ln(x)",
              caption: "Asymptote verticale $x=0$, minimum global en $(2; 2 - 2\\ln 2 \\approx 0{,}61)$",
              xMin: -0.3,
              xMax: 7,
              yMin: 0,
              yMax: 5.5,
              grid: true,
              functions: [{ expr: "x - 2*log(x)", label: "f(x)", color: "#2563eb", domain: [0.08, 7] }],
              asymptotes: [{ axis: "x", value: 0, label: "x = 0", color: "#dc2626" }],
              points: [{ x: 2, y: 0.614, label: "Min (2;0.61)", color: "#059669" }],
            }) +
            "1) Calculer $\\lim_{x\\to 0^+} f(x)$ et interpréter géométriquement.\n" +
            "2) Calculer $f'(x) = \\frac{x - 2}{x}$, dresser le tableau de variations et trouver le minimum de $f$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Limites et dérivées de $\\ln$ :")}`,
          "• **Limites :** $\\lim_{x\\to 0^+} \\ln x = -\\infty$ *(asymptote verticale $x = 0$)* et $\\lim_{x\\to +\\infty} \\ln x = +\\infty$.\n" +
            "• **Dérivées :** **$(\\ln x)' = \\frac{1}{x} > 0$** (donc $\\ln$ strictement croissante) et $(\\ln(ax+b))' = \\frac{a}{ax+b}$.\n" +
            "• **Tangente en $x_0 = 1$ à $\\ln$ :** $y = x - 1$.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce :")}\n` +
          "• Pour $f'(x) = 1 - \\frac{2}{x}$, toujours mettre au même dénominateur $\\frac{x-2}{x}$ afin de lire le signe sur $]0;+\\infty[$ immédiatement.",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 3 : « Fonctions logarithmes »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Fonctions logarithmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Fonctions logarithmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $\\ln(3x - 5) = \\ln(x + 1)$ et $\\ln x = 2$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Résoudre $(\\ln x)^2 - 3\\ln x + 2 = 0$ (poser $X = \\ln x$) et simplifier $\\ln 16 - 2\\ln 2$.",
          `${red("3. Type Examen National Lettres :")}\n` +
            "• **Ex 3 :** Soit $g(x) = 2x - 1 + \\ln x$ sur $]0; +\\infty[$. Étudier limites, sens de variation et équation de la tangente au point d'abscisse $x = 1$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S2-04 : Fonctions exponentielles (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Fonctions exponentielles",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Connaître la fonction $\\exp(x) = e^x$, sa positivité, ses propriétés algébriques et sa dérivée.\n- Résoudre des équations/inéquations simples avec $e^x$ (dont $e^{2x} + b e^x + c = 0$).\n- Étudier et tracer une fonction simple de type $(x + a)e^x$ ou $ax + b - e^x$.",
    programContents:
      "- Définition de $e^x$ comme réciproque de $\\ln$, positivité ($e^x > 0$), valeurs remarquables.\n- Propriétés algébriques ($e^{a+b}, e^{-a}, e^{na}$), équations et inéquations simples.\n- Limites usuelles, dérivées $(e^x)' = e^x$, $(e^{ax+b})' = a e^{ax+b}$ et études simples.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, préparer directement l'épreuve du Bac Lettres (résolution avec $X = e^x$, étude de $(x-1)e^x$ ou $x - e^x$). Exclure les équations différentielles.",
    prerequisites: "- Fonctions logarithmes (2BAC LSH S2).",
    extensions: "- Épreuve du Baccalauréat 2BAC Lettres & Sciences Humaines.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quel est le signe de $e^x$ ? Que vaut $e^0$, $e^1$ et $e^{\\ln 5}$ ?",
          tissageEnseignant:
            "- Introduire $e^x$ comme réciproque de $\\ln$, ses règles de calcul et la positivité stricte $e^x > 0$\n- Entraîner à résoudre $e^x = k$, $e^{2x} + b e^x + c = 0$ et $e^x \\ge k$",
          tracesEnseignant: `- Structurer :\n${red("I. Définition, positivité et algèbre de $e^x$ :")}\n${red("II. Équations et inéquations exponentielles :")}`,
          evalEnseignant:
            "- Faire résoudre $e^{2x} - 5e^x + 6 = 0$ et $e^x - 1 \\ge 0$",
        }),
        tissageEvaluation: [
          `${red("Activité 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $e^x = 3$, $e^x = -2$ *(attention !)* et $e^x - 1 \\ge 0$.\n` +
            "2) En posant $X = e^x$, résoudre $e^{2x} - 5e^x + 6 = 0$ et $e^{2x} - e^x - 2 = 0$ *(penser à écarter $X < 0$)*.",
        ].join("<br><br>"),
        cours: [`${red("I. Propriétés fondamentales de $e^x$ :")}`,
          "• $D_{\\exp} = \\mathbb{R}$ ; **$\\forall x \\in \\mathbb{R},\\; e^x > 0$** ; $e^0 = 1$, $e^1 = e \\approx 2{,}72$.\n" +
            "• **Lien avec $\\ln$ :** $\\ln(e^x) = x$ ($x \\in \\mathbb{R}$) et $e^{\\ln y} = y$ ($y > 0$).\n" +
            "• **Algèbre :** $e^{a+b} = e^a e^b$, $e^{a-b} = \\frac{e^a}{e^b}$, $e^{-a} = \\frac{1}{e^a}$, $(e^a)^n = e^{na}$."].join("<br><br>"),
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
        tissageEvaluation: "",
        cours: [`${red("II. Équations et inéquations :")}`,
          "• $e^a = e^b \\iff a = b$ ; $e^a < e^b \\iff a < b$ ; $e^x = k$ ($k > 0$) $\\iff x = \\ln k$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $x = \\ln(-1)$ alors que $e^x = -1$ n'a **aucune solution**.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée du produit $(x - 1)e^x$ ?",
          tissageEnseignant:
            "- Donner les limites ($\\lim_{-\\infty} e^x = 0$, $\\lim_{+\\infty} e^x = +\\infty$) et dérivées $(e^x)'=e^x$, $(e^{ax+b})'=ae^{ax+b}$\n- Étudier et tracer $f(x) = (x - 1)e^x$ (avec symétrie par rapport à $y = x$ avec $\\ln$)",
          tracesEnseignant: `- Compléter :\n${red("III. Limites, dérivées et étude de fonctions avec $e^x$ :")}`,
          evalEnseignant:
            "- Faire dresser le tableau de variations et tracer $f(x) = (x - 1)e^x$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Type National Lettres) :")} Soit $f(x) = (x - 1)e^x$ sur $\\mathbb{R}$.` +
            ggbBlock({
              type: "plot",
              title: "Courbe de f(x) = (x - 1)e^x",
              caption: "Asymptote horizontale $y=0$ en $-\\infty$, minimum global en $(0; -1)$, racine en $x=1$",
              xMin: -4,
              xMax: 2.2,
              yMin: -1.6,
              yMax: 5,
              grid: true,
              functions: [{ expr: "(x - 1)*exp(x)", label: "f(x)", color: "#2563eb", domain: [-4, 2.2] }],
              asymptotes: [{ axis: "y", value: 0, label: "y = 0", color: "#dc2626" }],
              points: [
                { x: 0, y: -1, label: "Min (0;-1)", color: "#059669" },
                { x: 1, y: 0, label: "(1;0)", color: "#7c3aed" },
              ],
            }) +
            "1) Calculer $f'(x) = x e^x$ et justifier que le signe de $f'(x)$ est celui de $x$.\n" +
            "2) Dresser le tableau de variations, déterminer la tangente en $x = 1$ et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Limites et dérivées :")}`,
          "• $\\lim_{x\\to -\\infty} e^x = 0$ ; $\\lim_{x\\to +\\infty} e^x = +\\infty$ ; $\\lim_{x\\to -\\infty} x e^x = 0$ ; $\\lim_{x\\to +\\infty} \\frac{e^x}{x} = +\\infty$.\n" +
            "• **$(e^x)' = e^x$** et **$(e^{ax+b})' = a\\,e^{ax+b}$**.\n" +
            "• **Astuce signe :** comme $e^x > 0$ toujours, le signe de $P(x)e^x$ est simplement le signe de $P(x)$.",
        ].join("<br><br>"),
        notes:
          `${green("GeoGebra :")} tracer $y = \\ln x$, $y = e^x$ et $y = x$ sur le même repère pour relier les deux chapitres du semestre !`,
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 4 : « Fonctions exponentielles »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Fonctions exponentielles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Fonctions exponentielles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $e^{2x-1} = e^{x+3}$ et simplifier $\\frac{e^{3x}\\cdot e^{-x}}{(e^x)^2}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Résoudre $e^{2x} - e^x - 2 = 0$ et $e^x - 3 > 0$.",
          `${red("3. Type Examen National Lettres :")}\n` +
            "• **Ex 3 :** Soit $g(x) = 2x - e^x$ sur $\\mathbb{R}$. Calculer $g'(x)$, déterminer le maximum de $g$ (en $x = \\ln 2$) et l'équation de la tangente en $x = 0$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2LSH-S2-05 : Probabilités (8h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Maîtriser le vocabulaire probabiliste et les propriétés élémentaires ($P(\\bar{A}), P(A \\cup B)$).\n- Calculer des probabilités en situation d'équiprobabilité à l'aide des arbres et du dénombrement ($C_n^p, A_n^p, n^p$).",
    programContents:
      "- Expérience aléatoire, univers $\\Omega$, événement certain/impossible, contraire $\\bar{A}$, réunion et intersection.\n- Équiprobabilité : $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ et $P(\\bar{A}) = 1 - P(A)$.\n- Réinvestissement du dénombrement : tirages simultanés ($C_n^p$), successifs sans remise ($A_n^p$) et avec remise ($n^p$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC LSH, s'en tenir à l'équiprobabilité sur des situations concrètes d'urnes, dés ou pièces. Exclure les probabilités conditionnelles complexes, la loi binomiale et les lois continues.",
    prerequisites: "- Dénombrement (1BAC Lettres S2).",
    extensions: "- Culture statistique en sciences humaines et sociales.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- On lance un dé équilibré à $6$ faces : quelle est la probabilité d'obtenir un nombre pair ? Un $7$ ?",
          tissageEnseignant:
            "- Fixer le vocabulaire ($\\Omega$, événement contraire $\\bar{A}$, réunion, intersection) et les axiomes simples\n- Représenter des expériences à deux étapes par un arbre de dénombrement",
          tracesEnseignant: `- Structurer :\n${red("I. Vocabulaire probabiliste et propriétés :")}\n${red("II. Arbres de choix et événement contraire :")}`,
          evalEnseignant:
            "- Faire calculer $P(\\bar{A})$ (« au moins un ») et $P(A \\cup B)$ sur des tirages simples",
        }),
        tissageEvaluation: [
          `${red("Activité 1 (Lancers de pièce) :")} On lance deux fois une pièce équilibrée (Pile $P$, Face $F$).` +
            ggbBlock({
              type: "tree",
              title: "Arbre de deux lancers équilibrés",
              caption: "Univers $\\Omega = \\{PP, PF, FP, FF\\}$ : $P(\\text{au moins un } P) = 1 - P(FF) = \\frac{3}{4}$",
              root: {
                label: "Départ",
                children: [
                  {
                    label: "P",
                    prob: "1/2",
                    color: "#2563eb",
                    children: [
                      { label: "PP", prob: "1/2", color: "#059669" },
                      { label: "PF", prob: "1/2", color: "#059669" },
                    ],
                  },
                  {
                    label: "F",
                    prob: "1/2",
                    color: "#7c3aed",
                    children: [
                      { label: "FP", prob: "1/2", color: "#059669" },
                      { label: "FF", prob: "1/2", color: "#dc2626" },
                    ],
                  },
                ],
              },
            }) +
            "1) Écrire l'univers $\\Omega$ et donner $\\text{card}(\\Omega)$.\n" +
            "2) Calculer la probabilité d'avoir : $A$ « deux Piles », $B$ « au moins un Pile » (utiliser $\\bar{B}$).",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propriétés fondamentales :")}`,
          "• Pour tout événement $A$ : **$0 \\le P(A) \\le 1$** ; $P(\\Omega) = 1$ ; $P(\\emptyset) = 0$.\n" +
            "• **Événement contraire :** **$P(\\bar{A}) = 1 - P(A)$** *(très utile pour « au moins un » : son contraire est « aucun »)*.\n" +
            "• **Réunion :** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ *(et si $A, B$ incompatibles, $P(A \\cup B) = P(A) + P(B)$)*.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Donner une probabilité $> 1$ ou $< 0$ (alerte immédiate !).",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quelle est la différence entre un tirage simultané et un tirage successif sans remise ?",
          tissageEnseignant:
            "- Appliquer la formule d'équiprobabilité $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ aux 3 types de tirages ($C_n^p, A_n^p, n^p$)\n- Résoudre un exercice complet d'urne typé Examen National Lettres",
          tracesEnseignant: `- Compléter :\n${red("III. Équiprobabilité et choix du modèle ($C_n^p, A_n^p, n^p$) :")}`,
          evalEnseignant:
            "- Faire distinguer rapidement les 3 modèles et calculer la probabilité de « même couleur » et « au moins une »",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Urne — Type National Lettres) :")} Une urne contient $4$ boules blanches et $3$ boules rouges indiscernables au toucher. On tire **simultanément** $2$ boules.\n` +
            "1) Calculer $\\text{card}(\\Omega) = C_7^2 = 21$.\n" +
            "2) Calculer la probabilité de : $A$ « $2$ blanches », $B$ « $2$ boules de même couleur », $C$ « au moins une rouge » ($C = \\bar{A}$).",
          `${red("Application 2 :")} Un sac contient $5$ jetons numérotés $1, 2, 3, 4, 5$. On tire **successivement sans remise** $2$ jetons. Calculer la probabilité d'obtenir deux numéros impairs.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Équiprobabilité et tableau des tirages :")}`,
          "Lorsque toutes les issues ont la même chance de se réaliser : **$P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$**.\n" +
            '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Type de tirage</th><th>Ordre ?</th><th>Répétition ?</th><th>Outil</th></tr><tr><td>Simultané</td><td>Non</td><td>Non</td><td>$C_n^p = \\frac{n!}{p!(n-p)!}$</td></tr><tr><td>Successif sans remise</td><td>Oui</td><td>Non</td><td>$A_n^p = \\frac{n!}{(n-p)!}$</td></tr><tr><td>Successif avec remise</td><td>Oui</td><td>Oui</td><td>$n^p$</td></tr></table>',
        ].join("<br><br>"),
        notes:
          `${green("Astuce Examen National :")}\n` +
          "• Pour « tirer $1$ blanche et $1$ rouge » en successif, NE PAS oublier de multiplier par le nombre d'ordres ($2$ : $(B,R)$ ou $(R,B)$) !",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 5 : « Probabilités »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 3 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Probabilités »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Probabilités »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Calculer $C_8^2$, $A_6^2$ et $5^2$. Donner $P(\\bar{A})$ si $P(A) = \\frac{3}{7}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Un sac contient $4$ boules vertes et $2$ jaunes. On tire $2$ boules **avec remise**. Calculer $P(\\text{2 vertes})$ et $P(\\text{couleurs différentes})$.",
          `${red("3. Type Examen National Lettres :")}\n` +
            "• **Ex 3 :** Une boîte contient $5$ boules rouges et $3$ vertes. On tire **simultanément** $3$ boules. Calculer la probabilité d'obtenir : 1) $3$ rouges ; 2) $2$ rouges et $1$ verte ; 3) au moins une boule verte.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
