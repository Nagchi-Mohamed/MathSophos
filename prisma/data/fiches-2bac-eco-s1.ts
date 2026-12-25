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
      "- Étudier la continuité d'une fonction en un point, à droite, à gauche et sur un intervalle.\n- Déterminer l'image d'un intervalle par une fonction continue et appliquer le TVI (existence, unicité, dichotomie).\n- Justifier l'existence de la fonction réciproque $f^{-1}$, déterminer son expression et manipuler les racines $n$-ièmes $\\sqrt[n]{x}$.",
    programContents:
      "- Continuité en un point, à droite/gauche et sur un intervalle (opérations, composée).\n- Image d'un segment ou intervalle par une fonction continue et Théorème des Valeurs Intermédiaires (TVI) : point mort économique, équilibre offre-demande.\n- Fonction réciproque $f^{-1}$ d'une fonction continue strictement monotone, symétrie par rapport à $y = x$, et racines $n$-ièmes $\\sqrt[n]{x}$ ($n \\ge 2$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, appliquer systématiquement la continuité et le TVI à des situations de gestion (seuil de rentabilité, prix d'équilibre, amortissement). Éviter la définition formelle avec $(\\varepsilon, \\alpha)$, la trigonométrie avancée et $\\arctan$.",
    prerequisites: "- Limites usuelles, dérivation et tableau de variations (1BAC Sc. Éco).",
    extensions: "- Dérivation de $f^{-1}$, fonctions $\\ln$ et $\\exp$, et suites récurrentes $u_{n+1} = f(u_n)$.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup:
            "- Quand dit-on graphiquement qu'une courbe est tracée « sans lever le crayon » ? Quelle est l'égalité correspondante en $x_0$ ?",
          tissageEnseignant:
            "- Formaliser la continuité en $x_0$ (à droite/gauche) et sur un intervalle (polynômes, rationnelles, $\\sqrt{u}$, composée)\n- Montrer comment lire l'image $f(I)$ sur un tableau de variations\n- Énoncer le TVI et son corollaire d'unicité, puis l'appliquer au prix d'équilibre et à la dichotomie",
          tracesEnseignant: `- Structurer au tableau :\n${red("I. Continuité en un point et sur un intervalle :")}\n${red("II. Image d'un intervalle et TVI (seuil de rentabilité) :")}`,
          evalEnseignant:
            "- Faire vérifier la continuité en un point de raccordement et encadrer un seuil de rentabilité par dichotomie à $0{,}25$ près",
        }),
        tissageEvaluation: [`${red("Activité 1 (Marché marocain) :")} Sur un marché local, l'offre et la demande d'huile d'olive (en tonnes) selon le prix $p \\in [1; 5]$ (en dizaines de DH/L) sont modélisées par $O(p) = p^3 - 1$ et $D(p) = \\frac{120}{p}$.` +
            ggbBlock({
              type: "plot",
              title: "Équilibre Offre-Demande et TVI",
              caption: "Intersection unique $O(p)=D(p)$ pour $p^* \\in ]3;4[$ : illustration géométrique du TVI",
              xMin: 0.8,
              xMax: 5.2,
              yMin: 0,
              yMax: 130,
              grid: true,
              animation: {
                slider: "p",
                min: 1,
                max: 5,
                step: 0.05,
                defaultValue: 3.38,
                autoPlay: true,
                description: "Déplacer le prix p pour comparer O(p) et D(p)",
              },
              functions: [
                { expr: "x^3 - 1", label: "O(p)", color: "#2563eb", domain: [1, 5] },
                { expr: "120 / x", label: "D(p)", color: "#dc2626", domain: [1, 5] },
              ],
              points: [{ x: 3.34, y: 36.2, label: "Equilibre", color: "#059669" }],
            }) +
            "1) Poser $f(p) = O(p) - D(p)$. Justifier la continuité et la stricte monotonie de $f$ sur $[1; 5]$.\n" +
            "2) Calculer $f(3)$ et $f(4)$, puis prouver qu'il existe un unique prix d'équilibre $p^* \\in ]3; 4[$."].join("<br><br>"),
        cours: [`${red("I. Continuité en un point et sur un intervalle :")}`,
          "• $f$ est **continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$, ce qui équivaut à : $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$.\n" +
            "• **Fonctions continues usuelles :** polynômes sur $\\mathbb{R}$ ; fonctions rationnelles sur leur domaine $D_f$ ; $x \\mapsto \\sqrt{u(x)}$ sur $\\{x : u(x) \\ge 0\\}$ (si $u$ continue) ; somme, produit, quotient ($v \\neq 0$) et composée $g \\circ f$ de fonctions continues."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Soit $h(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{si } x \\neq 2 \\\\ a & \\text{si } x = 2 \\end{cases}$. Déterminer $a$ pour que $h$ soit continue en $2$.\n` +
            "2) Soit $g(x) = x^3 + x - 5$. Montrer que $g(x) = 0$ admet une unique solution $\\alpha \\in ]1; 2[$ et l'encadrer à $0{,}25$ près par dichotomie."].join("<br><br>"),
        cours: [`${red("II. Image d'un intervalle et TVI :")}`,
          "• **Image d'un segment $[a; b]$ :** si $f$ est continue sur $[a; b]$, alors $f([a; b]) = [m; M]$ (où $m = \\min$ et $M = \\max$). Si $f$ est strictement croissante, $f([a; b]) = [f(a); f(b)]$ ; si strictement décroissante, $f([a; b]) = [f(b); f(a)]$.\n" +
            "• **Théorème des Valeurs Intermédiaires (TVI) :** si $f$ est **continue** sur $[a; b]$ et $f(a)\\cdot f(b) \\le 0$, alors $f(x) = 0$ admet **au moins** une solution dans $[a; b]$.\n" +
            "• **Corollaire d'unicité :** si $f$ est **continue et strictement monotone** sur $I$ et $0 \\in f(I)$ *(en pratique $f(a)\\cdot f(b) < 0$)*, alors $f(x) = 0$ admet une **unique** solution $\\alpha \\in ]a; b[$.\n" +
            `${green("Méthode (Dichotomie) :")} pour encadrer $\\alpha \\in ]a; b[$, on teste le signe de $f\\left(\\frac{a+b}{2}\\right)$ : on conserve le sous-intervalle où $f$ change de signe. Après $n$ étapes, la précision est $\\frac{b - a}{2^n}$.`,
          `${green("Exemple rédigé :")} Pour $g(x) = x^3 + x - 5$ sur $[1; 2]$ : $g(1) = -3 < 0$, $g(2) = 5 > 0$, $g'(x) = 3x^2 + 1 > 0$. On teste $g(1{,}5) = -0{,}125 < 0 \\implies \\alpha \\in ]1{,}5; 2[$, puis $g(1{,}75) = 2{,}11 > 0 \\implies \\alpha \\in ]1{,}5; 1{,}75[$ (amplitude $0{,}25$).`].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Oublier de vérifier la **continuité** avant d'appliquer le TVI.\n" +
          "• Confondre « au moins une solution » (TVI simple) et « une unique solution » (nécessite la stricte monotonie).\n" +
          "• Se tromper dans les crochets ouverts/fermés de l'image $f(]a; b])$.\n" +
          `${green("Conseil :")} faire vérifier les valeurs de $f$ à la calculatrice (mode TABLE) pour accélérer la dichotomie.`,
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Pour $x \\ge 0$, si $y = x^2 + 3$, comment exprimer $x$ en fonction de $y$ ?",
          tissageEnseignant:
            "- Introduire le théorème de la bijection réciproque $f^{-1}$ et la symétrie géométrique par rapport à $y = x$\n- Présenter les racines $n$-ièmes $\\sqrt[n]{x}$, les puissances rationnelles $x^r$ et leur intérêt en taux de croissance annuel moyen (TCAM)",
          tracesEnseignant: `- Compléter le cours :\n${red("III. Fonction réciproque $f^{-1}$ :")}\n${red("IV. Racines $n$-ièmes $\\sqrt[n]{x}$ et taux moyen :")}`,
          evalEnseignant:
            "- Faire déterminer $J = f(I)$ et l'expression de $f^{-1}(x)$, puis calculer un TCAM avec $\\sqrt[n]{x}$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (TCAM d'une entreprise) :")} Le chiffre d'affaires d'une PME de Casablanca passe de $200\\text{ kDH}$ à $266{,}2\\text{ kDH}$ en $3$ ans.` +
            ggbBlock({
              type: "plot",
              title: "Fonction réciproque et symétrie y = x",
              caption: "Symétrie de $f(x)=x^2+1$ ($x\\ge 0$) et $f^{-1}(x)=\\sqrt{x-1}$ par rapport à la droite $y=x$",
              xMin: -0.5,
              xMax: 5.5,
              yMin: -0.5,
              yMax: 5.5,
              grid: true,
              functions: [
                { expr: "x^2 + 1", label: "f(x)", color: "#2563eb", domain: [0, 2.1] },
                { expr: "sqrt(x - 1)", label: "f^-1(x)", color: "#dc2626", domain: [1, 5.4] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
            }) +
            "1) Sachant que $(1 + t)^3 = \\frac{266{,}2}{200} = 1{,}331$, trouver le taux annuel moyen $t$ à l'aide de $\\sqrt[3]{1{,}331}$.\n" +
            "2) Expliquer pourquoi la fonction $f(t) = (1 + t)^3$ est bijective sur $[0; +\\infty[$.",
          `${red("Application 2 :")} Soit $f(x) = \\sqrt{2x - 1} + 3$ sur $I = \\left[\\frac{1}{2}; +\\infty\\right[$.\n` +
            "1) Justifier que $f$ admet une réciproque $f^{-1}$ définie sur $J$ à préciser.\n" +
            "2) Déterminer l'expression de $f^{-1}(x)$ pour $x \\in J$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Fonction réciproque $f^{-1}$ :")}`,
          "Si $f$ est **continue et strictement monotone** sur un intervalle $I$, alors $f$ réalise une bijection de $I$ sur $J = f(I)$ et admet une **fonction réciproque** $f^{-1} : J \\to I$ telle que :\n" +
            "• $\\forall x \\in I,\\; \\forall y \\in J : y = f(x) \\iff x = f^{-1}(y)$ ;\n" +
            "• $f^{-1}$ est continue et strictement monotone de **même sens** que $f$ ;\n" +
            "• Dans un repère orthonormé, $\\mathcal{C}_{f^{-1}}$ et $\\mathcal{C}_f$ sont **symétriques par rapport à la droite $y = x$**.",
          `${red("IV. Racines $n$-ièmes et puissances rationnelles :")}`,
          "• Pour $n \\in \\mathbb{N}^*$ ($n \\ge 2$) et $x \\ge 0$, $\\sqrt[n]{x}$ est l'unique réel $y \\ge 0$ vérifiant $y^n = x$. On note $\\sqrt[n]{x} = x^{1/n}$ et $\\sqrt[n]{x^p} = x^{p/n}$ ($x > 0$).\n" +
            "• **Règles ($a, b > 0$) :** $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$ ; $\\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ ; $\\sqrt[n]{a^n} = a$ ; $\\lim_{x\\to+\\infty} \\sqrt[n]{x} = +\\infty$.\n" +
            "• **Application (TCAM) :** si une grandeur est multipliée par $C$ sur $n$ périodes, le taux moyen par période est $t = \\sqrt[n]{C} - 1$.",
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Laisser la variable $y$ au lieu de réécrire $f^{-1}(x)$ à la fin, ou oublier de préciser l'intervalle $J = f(I)$.\n" +
          "• Écrire $\\sqrt[3]{a + b} = \\sqrt[3]{a} + \\sqrt[3]{b}$ (faux !).\n" +
          `${green("Astuce GeoGebra :")} utiliser la commande Symétrie(f, y = x) pour visualiser $\\mathcal{C}_{f^{-1}}$ en direct.`,
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 1 : « Limites et continuité »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Limites et continuité »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Limites et continuité »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Étudier la continuité en $x_0 = 1$ de $f(x) = \\begin{cases} \\frac{\\sqrt{x+3}-2}{x-1} & x > 1 \\\\ \\frac{1}{4}x^2 & x \\le 1 \\end{cases}$.\n" +
            "• **Ex 2 :** Calculer un TCAM si le PIB passe de $1000$ à $1216{,}7$ milliards DH en $3$ ans, puis résoudre $\\sqrt[3]{2x + 1} = 3$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 3 :** Soit $B(q) = q^3 - 6q^2 + 15q - 18$ le bénéfice ($q \\ge 0$). Montrer que $B$ est strictement croissante et s'annule en un unique seuil de rentabilité $q_0 \\in ]2; 3[$. Encadrer $q_0$ à $0{,}25$ près.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 4 :** Soit $f(x) = x^2 - 4x + 5$ sur $I = [2; +\\infty[$. Justifier l'existence de $f^{-1}$ sur $J$ à préciser, calculer $f^{-1}(x)$ et vérifier le signe de $f(x) - 2$.",
        ].join("<br><br>"),
          }
        ]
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
      "- Calculer les dérivées composées, de racines $n$-ièmes et de fonctions réciproques $(f^{-1})'$.\n- Étudier la concavité, les points d'inflexion ($f''$) et optimiser des fonctions économiques (coût moyen, bénéfice, élasticité).",
    programContents:
      "- Dérivée d'une fonction composée $(g \\circ f)'$ et dérivée de la fonction réciproque $(f^{-1})'$.\n- Dérivée seconde $f''$, concavité, convexité et points d'inflexion : rendements croissants/décroissants.\n- Optimisation économique : coût marginal, coût moyen minimal, profit maximal et élasticité de la demande.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, relier systématiquement le signe de $f'$ et $f''$ aux concepts de microéconomie. Les théorèmes de Rolle, TAF et IAF sont hors programme.",
    prerequisites: "- Dérivabilité (1BAC Éco) et continuité / réciproque (2BAC Éco S1).",
    extensions: "- Études complètes des fonctions économiques avec $\\ln$ et $\\exp$.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Rappeler les dérivées de $u^n$, $\\sqrt{u}$ et la formule de la tangente en $x_0$.",
          tissageEnseignant:
            "- Établir $(g \\circ f)'(x) = f'(x)\\cdot g'(f(x))$, $(\\sqrt[n]{u})'$ et $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$\n- Rappeler l'équation de la tangente et son lien avec le coût marginal $C_m(q) \\approx C(q+1) - C(q)$",
          tracesEnseignant: `- Structurer :\n${red("I. Dérivées composées et $\\sqrt[n]{u}$ :")}\n${red("II. Dérivée de la fonction réciproque $(f^{-1})'$ :")}`,
          evalEnseignant:
            "- Faire calculer $(f^{-1})'(y_0)$ sans expliciter $f^{-1}$ et dériver des fonctions composées issues de coûts",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Soit $f(x) = x^3 + 2x + 1$ sur $\\mathbb{R}$.\n` +
            "1) Montrer que $f$ réalise une bijection de $\\mathbb{R}$ sur $\\mathbb{R}$, puis calculer $f(1)$ et $f'(1)$.\n" +
            "2) En déduire que $f^{-1}$ est dérivable en $4$ et calculer $(f^{-1})'(4)$ sans chercher l'expression de $f^{-1}$.\n" +
            "3) Écrire l'équation de la tangente à $\\mathcal{C}_{f^{-1}}$ au point d'abscisse $4$."].join("<br><br>"),
        cours: [`${red("I. Dérivée d'une fonction composée :")}`,
          "• Si $f$ est dérivable en $x$ et $g$ dérivable en $f(x)$, alors **$(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$**.\n" +
            "• **Conséquences ($u$ dérivable) :** $(u^n)' = n u' u^{n-1}$ ; $(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ ($u > 0$) ; **$(\\sqrt[n]{u})' = \\frac{u'}{n\\sqrt[n]{u^{n-1}}}$** ($u > 0$).\n" +
            "• **Tangente en $x_0$ :** $y = f'(x_0)(x - x_0) + f(x_0)$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer la dérivée de $h_1(x) = (2x^2 - 3x + 1)^4$ et de $h_2(x) = \\sqrt[3]{x^2 + 7}$.`].join("<br><br>"),
        cours: [`${red("II. Dérivée de la fonction réciproque :")}`,
          "Soit $f$ continue strictement monotone sur $I$ et $y_0 = f(x_0)$. Si $f$ est dérivable en $x_0$ et **$f'(x_0) \\neq 0$**, alors $f^{-1}$ est dérivable en $y_0$ et :\n" +
            "$$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)} = \\frac{1}{f'(f^{-1}(y_0))}$$\n" +
            `${green("Exemple rédigé :")} Pour $f(x)=x^3+2x+1$, $f(1)=4$ et $f'(x)=3x^2+2$, d'où $f'(1)=5 \\neq 0$ et $(f^{-1})'(4) = \\frac{1}{5}$.`].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $(f^{-1})'(4) = \\frac{1}{f'(4)}$ au lieu de $\\frac{1}{f'(f^{-1}(4))} = \\frac{1}{f'(1)}$.\n" +
          "• Oublier la condition $f'(x_0) \\neq 0$ (sinon la tangente à $\\mathcal{C}_{f^{-1}}$ est verticale).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Que signifie graphiquement une tangente située sous la courbe ?",
          tissageEnseignant:
            "- Définir concavité, convexité et point d'inflexion via le signe de $f''$\n- Interpréter $C'(q)$ (coût marginal), $C_M(q) = \\frac{C(q)}{q}$ (coût moyen) et montrer que le coût moyen est minimal lorsque $C_M(q) = C_m(q)$",
          tracesEnseignant: `- Structurer :\n${red("III. Convexité, concavité et point d'inflexion ($f''$) :")}\n${red("IV. Applications microéconomiques :")}`,
          evalEnseignant:
            "- Faire déterminer le point d'inflexion d'un coût total et le minimum du coût moyen",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Loi des rendements) :")} Le coût total de production de $q \\in [0; 9]$ tonnes est $C(q) = q^3 - 9q^2 + 30q + 50$ (en kDH).` +
            ggbBlock({
              type: "plot",
              title: "Coût total C(q) et point d'inflexion",
              caption: "Coût total $C(q)=q^3-9q^2+30q+50$ : concave avant $q_0=3$, convexe après (tangente d'inflexion en rouge)",
              xMin: 0,
              xMax: 8.5,
              yMin: 40,
              yMax: 280,
              grid: true,
              animation: {
                slider: "q",
                min: 0.5,
                max: 8,
                step: 0.1,
                defaultValue: 3,
                autoPlay: true,
                description: "Observer la pente (coût marginal) minimale en q = 3",
              },
              functions: [{ expr: "x^3 - 9*x^2 + 30*x + 50", label: "C(q)", color: "#2563eb", domain: [0, 8.5] }],
              tangents: [{ at: 3, expr: "x^3 - 9*x^2 + 30*x + 50", label: "T en q=3", color: "#dc2626" }],
              points: [{ x: 3, y: 86, label: "Inflexion (3;86)", color: "#059669" }],
            }) +
            "1) Calculer $C_m(q) = C'(q)$ et $C''(q)$.\n" +
            "2) Étudier le signe de $C''(q)$ et interpréter économiquement le changement en $q_0 = 3$.",
          `${red("Application 2 :")} Pour $C(q) = q^3 - 6q^2 + 20q + 16$ ($q > 0$), calculer $C_M(q) = \\frac{C(q)}{q}$ et vérifier qu'à l'optimum de coût moyen on a $C_M(q^*) = C_m(q^*)$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Convexité, concavité et point d'inflexion :")}`,
          "Soit $f$ deux fois dérivable sur un intervalle $I$ :\n" +
            "• **$f''(x) \\ge 0$** sur $I \\implies f$ est **convexe** ($\\cup$) : $\\mathcal{C}_f$ est au-dessus de ses tangentes ($f'$ croissante).\n" +
            "• **$f''(x) \\le 0$** sur $I \\implies f$ est **concave** ($\\cap$) : $\\mathcal{C}_f$ est en dessous de ses tangentes ($f'$ décroissante).\n" +
            "• Si $f''$ s'annule en $x_0$ **en changeant de signe**, alors $I(x_0; f(x_0))$ est un **point d'inflexion** (la courbe traverse sa tangente).",
          `${red("IV. Outils de microéconomie :")}`,
          "• **Coût marginal :** $C_m(q) = C'(q)$ ; **Coût moyen :** $C_M(q) = \\frac{C(q)}{q}$ (minimal quand $C'_M(q) = 0 \\iff C_m(q) = C_M(q)$).\n" +
            "• **Bénéfice maximal :** $B(q) = R(q) - C(q)$ est maximal lorsque $R'(q) = C'(q)$ (recette marginale = coût marginal).\n" +
            "• **Élasticité de la demande :** $e(p) = \\frac{p \\cdot D'(p)}{D(p)}$ (élastique si $|e(p)| > 1$, inélastique si $|e(p)| < 1$).",
        ].join("<br><br>"),
        notes:
          `${red("Point de vigilance :")}\n` +
          "• $f''(x_0) = 0$ ne suffit PAS pour un point d'inflexion (ex. $f(x) = x^4$ en $0$) : il faut vérifier le **changement de signe** de $f''$.\n" +
          `${green("GeoGebra :")} afficher la tangente glissante pour faire constater visuellement qu'elle traverse $\\mathcal{C}_C$ au point d'inflexion.`,
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 2 : « Dérivation et applications économiques »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Dérivation et applications économiques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Dérivation et applications économiques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Soit $f(x) = x^3 - 6x^2 + 9x + 2$. Déterminer les intervalles de convexité/concavité et le point d'inflexion.\n" +
            "• **Ex 2 :** Soit $g(x) = 2x + x^3$ sur $\\mathbb{R}$. Calculer $(g^{-1})'(3)$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 3 :** Une entreprise produit $q \\in [0; 10]$ articles pour un coût $C(q) = 0{,}5q^3 - 6q^2 + 35q + 20$ et vend chaque unité $25\\text{ kDH}$. Déterminer la quantité maximisant le bénéfice et le point d'inflexion du coût.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 4 :** Une demande est $D(p) = \\frac{100}{p+2}$ ($p \\ge 1$). Calculer l'élasticité $e(p)$ et interpréter une hausse de $1\\%$ du prix quand $p = 3$.",
        ].join("<br><br>"),
          }
        ]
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
      "- Calculer la limite d'une suite (références, gendarmes, convergence monotone).\n- Étudier les suites arithmético-géométriques $u_{n+1} = au_n + b$ et homographiques via une suite auxiliaire $v_n$.\n- Modéliser l'évolution d'un capital, d'une dette ou d'une clientèle.",
    programContents:
      "- Limites de référence ($q^n, n^p, \\frac{1}{n^p}$), opérations, théorèmes de comparaison et convergence monotone.\n- Suites arithmético-géométriques $u_{n+1} = au_n + b$ via $v_n = u_n - \\ell$, et suites homographiques.\n- Théorème du point fixe pour $u_{n+1} = f(u_n)$ ($f$ continue $\\implies f(\\ell) = \\ell$) et applications financières.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, entraîner intensivement au schéma type Examen National : récurrence + monotonie + convergence + suite auxiliaire géométrique $v_n$ + expression en $n$ + limite et interprétation économique. Pas de suites adjacentes ni d'IAF.",
    prerequisites: "- Suites arithmétiques et géométriques (1BAC Éco) et continuité.",
    extensions: "- Actualisation, remboursement d'emprunts et équilibres dynamiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la limite de $(0{,}85)^n$ quand $n \\to +\\infty$ ? Et celle de $(1{,}05)^n$ ?",
          tissageEnseignant:
            "- Fixer les limites de référence ($q^n$, $n^p$, $\\frac{1}{n^p}$), la comparaison et les gendarmes\n- Énoncer le théorème de convergence monotone et le théorème du point fixe $f(\\ell) = \\ell$",
          tracesEnseignant: `- Structurer :\n${red("I. Limites de référence et critères de convergence :")}\n${red("II. Suite récurrente $u_{n+1} = f(u_n)$ et point fixe :")}`,
          evalEnseignant:
            "- Faire calculer des limites de suites géométriques/rationnelles et montrer qu'une suite est convergente sans calculer sa limite d'abord",
        }),
        tissageEvaluation: [`${red("Activité 1 (Convergence vers un équilibre) :")} Observer les premiers termes de $u_0 = 200$ et $u_{n+1} = 0{,}85u_n + 60$ (en milliers d'abonnés d'un opérateur marocain).` +
            ggbBlock({
              type: "plot",
              title: "Suite récurrente u_{n+1} = 0.85 u_n + 60",
              caption: "Convergence de la suite $(u_n)$ vers le point fixe $\\ell = 400$ (intersection avec $y=x$)",
              xMin: 0,
              xMax: 500,
              yMin: 0,
              yMax: 500,
              grid: true,
              functions: [
                { expr: "0.85*x + 60", label: "f(x)", color: "#2563eb", domain: [0, 500] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
              points: [
                { x: 200, y: 230, label: "u0->u1", color: "#d97706" },
                { x: 400, y: 400, label: "Equilibre (400;400)", color: "#059669" },
              ],
            }) +
            "1) Calculer $u_1, u_2, u_3$ : la suite semble-t-elle croissante ? Vers quelle valeur se stabilise-t-elle ?\n" +
            "2) Résoudre $f(x) = x$ et vérifier par récurrence que $\\forall n \\in \\mathbb{N},\\; u_n < 400$."].join("<br><br>"),
        cours: [`${red("I. Limites de référence et critères de convergence :")}`,
          "• **Limites usuelles ($n\\to+\\infty$) :** $\\lim n^p = +\\infty$, $\\lim \\frac{1}{n^p} = 0$ ($p \\ge 1$), $\\lim \\sqrt{n} = +\\infty$.\n" +
            "• **Suite géométrique $q^n$ :** $\\lim q^n = 0$ si **$|q| < 1$** ; $\\lim q^n = +\\infty$ si $q > 1$ ; $\\lim q^n = 1$ si $q = 1$ ; pas de limite si $q \\le -1$.\n" +
            "• **Théorème des gendarmes :** si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$.\n" +
            "• **Convergence monotone :** toute suite **croissante et majorée** (ou **décroissante et minorée**) est **convergente**."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer $\\lim_{n\\to+\\infty} \\frac{4^n - 2^n}{4^n + 3^n}$, $\\lim_{n\\to+\\infty} \\frac{3n^2 - 1}{2n^2 + 5}$ et $\\lim_{n\\to+\\infty} \\frac{(-1)^n}{n + 1}$.`].join("<br><br>"),
        cours: [`${red("II. Théorème du point fixe :")}`,
          "Si $u_{n+1} = f(u_n)$ converge vers $\\ell \\in I$ et si $f$ est **continue en $\\ell$**, alors $\\ell$ vérifie **$f(\\ell) = \\ell$** *(l'abscisse de l'intersection de $\\mathcal{C}_f$ et de $y = x$)*."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Confondre « croissante et majorée par $M$ » avec « converge vers $M$ » (elle converge vers $\\ell \\le M$ !).\n" +
          "• Oublier de mettre en facteur le terme de base la plus grande dans $\\frac{4^n - 2^n}{4^n + 3^n}$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Comment montrer qu'une suite $(v_n)$ est géométrique de raison $q$ ?",
          tissageEnseignant:
            "- Maîtriser la méthode standard Bac Éco pour $u_{n+1} = au_n + b$ via $v_n = u_n - \\ell$\n- Traiter aussi le cas d'une suite homographique $u_{n+1} = \\frac{au_n + b}{cu_n + d}$ et la somme des termes $\\sum u_k$",
          tracesEnseignant: `- Structurer :\n${red("III. Méthode type Bac Éco : $u_{n+1} = au_n + b$ :")}\n${red("IV. Sommes et suites homographiques :")}`,
          evalEnseignant:
            "- Faire résoudre de bout en bout un problème d'évolution de capital avec versement annuel constant",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Plan d'épargne) :")} Un parent place $10\\,000\\text{ DH}$ à $4\\%$ par an et ajoute $2\\,000\\text{ DH}$ chaque année : $C_0 = 10$ et $C_{n+1} = 1{,}04 C_n + 2$ (en kDH).\n` +
            "1) Poser $v_n = C_n + 50$. Montrer que $(v_n)$ est géométrique de raison $1{,}04$.\n" +
            "2) Exprimer $C_n$ en fonction de $n$, et calculer le capital disponible après $10$ ans.",
          `${red("Application 2 :")} Soit $u_0 = 1$ et $u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$. Poser $v_n = \\frac{u_n - 1}{u_n + 2}$, montrer que $(v_n)$ est géométrique de raison $\\frac{2}{5}$ et calculer $\\lim_{n\\to+\\infty} u_n$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Suite arithmético-géométrique $u_{n+1} = au_n + b$ ($a \\neq 1$) :")}`,
          "1. On résout $\\ell = a\\ell + b \\implies \\ell = \\frac{b}{1 - a}$.\n" +
            "2. On pose **$v_n = u_n - \\ell$**, alors $v_{n+1} = a v_n$ : $(v_n)$ est géométrique de raison $a$ et de premier terme $v_0 = u_0 - \\ell$.\n" +
            "3. Donc $v_n = v_0 a^n$ et **$u_n = \\ell + (u_0 - \\ell)a^n$**.\n" +
            "4. Si $|a| < 1$, alors $a^n \\to 0$ donc **$\\lim_{n\\to+\\infty} u_n = \\ell$** *(équilibre de long terme)*.",
          `${red("IV. Somme des termes :")}`,
          "• Pour $(v_n)$ géométrique de raison $q \\neq 1$ : $\\sum_{k=0}^{n} v_k = v_0 \\frac{1 - q^{n+1}}{1 - q}$.\n" +
            "• Donc pour $u_k = v_k + \\ell$ : $\\sum_{k=0}^{n} u_k = v_0 \\frac{1 - a^{n+1}}{1 - a} + (n + 1)\\ell$.",
          `${green("Rappel récurrence :")} 1) Initialisation ($n = 0$) ; 2) Hérédité (supposer $P(n)$, prouver $P(n+1)$) ; 3) Conclusion.`,
        ].join("<br><br>"),
        notes:
          `${red("Erreurs fréquentes :")}\n` +
          "• Écrire $n$ termes au lieu de $n + 1$ termes dans la somme de $k = 0$ à $n$.\n" +
          "• Calculer $v_{n+1}/v_n$ quand $v_n$ peut s'annuler (préférer exprimer $v_{n+1} = q v_n$ directement !).",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 3 : « Les suites numériques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 3 : « Les suites numériques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 3 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Soit $u_0 = 5$ et $u_{n+1} = \\frac{3}{4}u_n + 2$. Montrer que $u_n < 8$, que $(u_n)$ est croissante, exprimer $u_n$ via $v_n = u_n - 8$ et calculer $\\lim u_n$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Un opérateur télécom a $200\\,000$ abonnés, perd $15\\%$ par an et en recrute $60\\,000$ ($u_{n+1}=0{,}85u_n+60$). Déterminer la limite et le nombre d'années pour dépasser $350\\,000$ abonnés.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 3 :** Soit $u_0 = 2$ et $u_{n+1} = \\frac{5u_n - 1}{u_n + 3}$. Montrer par récurrence que $u_n > 1$, étudier la monotonie, poser $v_n = \\frac{1}{u_n - 1}$ (arithmétique) et calculer $\\lim u_n$.",
        ].join("<br><br>"),
          }
        ]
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
      "- Maîtriser la fonction $\\ln$, ses propriétés algébriques, équations et inéquations.\n- Calculer les limites de référence et dérivées $(\\ln u)' = \\frac{u'}{u}$ (taux de croissance logarithmique).\n- Résoudre des problèmes financiers (durée de placement) et étudier une fonction économique avec $\\ln$.",
    programContents:
      "- Définition de $\\ln$ sur $]0; +\\infty[$, propriétés algébriques, équations et inéquations.\n- Dérivée $(\\ln u)' = \\frac{u'}{u}$, limites usuelles ($\\frac{\\ln x}{x^n}, x^n\\ln x, \\frac{\\ln(1+x)}{x}$).\n- Étude complète de fonctions économiques comportant $\\ln$ et logarithme décimal $\\log(x)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, inclure systématiquement le taux de croissance logarithmique $\\frac{f'(x)}{f(x)}$ et la recherche d'une durée de placement à intérêts composés via $\\ln(1+i)^n$.",
    prerequisites: "- Dérivation et fonctions réciproques (2BAC Éco S1).",
    extensions: "- Fonctions exponentielles et calcul intégral (S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment déterminer $n$ tel que $(1{,}06)^n = 2$ (temps de doublement d'un capital) ?",
          tissageEnseignant:
            "- Définir $\\ln$ comme primitive de $\\frac{1}{x}$ s'annulant en $1$, dresser son graphe et ses propriétés algébriques\n- Résoudre des équations/inéquations avec $\\ln$ (ensemble de définition obligatoire) et calculer une durée de placement",
          tracesEnseignant: `- Structurer :\n${red("I. Fonction $\\ln$, graphe et propriétés algébriques :")}\n${red("II. Équations, inéquations et intérêts composés :")}`,
          evalEnseignant:
            "- Faire résoudre des équations $\\ln u = \\ln v$ et calculer un temps de doublement de capital",
        }),
        tissageEvaluation: [`${red("Activité 1 (Placement bancaire) :")} Un capital $C_0 = 50\\,000\\text{ DH}$ est placé à $6\\%$ l'an à intérêts composés : $C_n = C_0(1{,}06)^n$.` +
            ggbBlock({
              type: "plot",
              title: "Courbe de ln(x) et tangente en x = 1",
              caption: "Graphe de $y = \\ln(x)$ : signe négatif sur $]0;1[$, nul en $1$, positif sur $]1;+\\infty[$ et tangente $y=x-1$",
              xMin: -0.3,
              xMax: 7,
              yMin: -2.8,
              yMax: 2.5,
              grid: true,
              functions: [{ expr: "log(x)", label: "ln(x)", color: "#2563eb", domain: [0.07, 7] }],
              tangents: [{ at: 1, expr: "log(x)", label: "T: y=x-1", color: "#dc2626" }],
              points: [
                { x: 1, y: 0, label: "(1;0)", color: "#059669" },
                { x: 2.718, y: 1, label: "(e;1)", color: "#7c3aed" },
              ],
            }) +
            "1) Résoudre $C_n \\ge 2 C_0$ à l'aide de $\\ln$ et conclure en années entières.\n" +
            "2) Vérifier la formule rapide des banquiers : « règle de 72 », $n \\approx \\frac{72}{6} = 12$ ans."].join("<br><br>"),
        cours: [`${red("I. Propriétés algébriques et signe de $\\ln$ :")}`,
          "• $D_{\\ln} = ]0; +\\infty[$ ; $\\ln 1 = 0$ ; $\\ln e = 1$ ($e \\approx 2{,}718$) ; $\\ln x > 0 \\iff x > 1$.\n" +
            "• Pour $a, b > 0$ et $r \\in \\mathbb{Q}$ : $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln\\frac{a}{b} = \\ln a - \\ln b$ ; $\\ln\\frac{1}{a} = -\\ln a$ ; $\\ln(a^r) = r\\ln a$.\n" +
            "• **Bijection :** $\\ln a = \\ln b \\iff a = b$ et $\\ln a < \\ln b \\iff a < b$.\n" +
            "• **Logarithme décimal :** $\\log(x) = \\frac{\\ln x}{\\ln 10}$ (avec $\\log(10^n) = n$)."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Résoudre dans $\\mathbb{R}$ : 1) $\\ln(2x - 3) = \\ln(x + 1)$ ; 2) $(\\ln x)^2 - 3\\ln x + 2 \\le 0$.`].join("<br><br>"),
        cours: [`${red("II. Application financière (Intérêts composés) :")}`,
          "Pour $i > 0$ et $K > 1$ : $(1 + i)^n \\ge K \\iff n\\ln(1 + i) \\ge \\ln K \\iff n \\ge \\frac{\\ln K}{\\ln(1 + i)}$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Oublier le domaine d'existence $u(x) > 0$ avant de simplifier $\\ln(u) + \\ln(v) = \\ln(uv)$.\n" +
          "• Écrire $\\ln(a + b) = \\ln a + \\ln b$ (faux !).",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Quelle est la dérivée de $x \\mapsto \\ln(x^2 + 1)$ ?",
          tissageEnseignant:
            "- Donner les limites de référence ($\\frac{\\ln x}{x^n}, x^n\\ln x, \\frac{\\ln(1+x)}{x}$) et la dérivée $(\\ln u)' = \\frac{u'}{u}$\n- Traiter l'étude complète d'une fonction de coût moyen avec $\\ln$ et le taux de croissance logarithmique",
          tracesEnseignant: `- Compléter :\n${red("III. Limites usuelles et dérivation de $\\ln u$ :")}\n${red("IV. Étude économique et taux de croissance :")}`,
          evalEnseignant:
            "- Faire lever des formes indéterminées avec $\\ln$ et étudier le minimum de $C_M(q) = q + 2 - 4\\ln q$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Coût moyen) :")} Le coût moyen (en kDH) d'une production $q \\in [1; 10]$ est $C_M(q) = q + 2 - 4\\ln q$.\n` +
            "1) Calculer $C'_M(q) = \\frac{q - 4}{q}$ et dresser le tableau de variations de $C_M$.\n" +
            "2) Pour quelle production $q^*$ le coût moyen est-il minimal ? Calculer ce coût minimal.",
          `${red("Application 2 :")} Calculer $\\lim_{x\\to+\\infty}(2x - 3\\ln x)$, $\\lim_{x\\to 0^+} x^2 \\ln x$ et $\\lim_{x\\to 0} \\frac{\\ln(1+3x)}{x}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Limites de référence :")}`,
          "• $\\lim_{x\\to 0^+} \\ln x = -\\infty$ ; $\\lim_{x\\to +\\infty} \\ln x = +\\infty$.\n" +
            "• **Croissances comparées ($n \\ge 1$) :** $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x^n} = 0$ ; $\\lim_{x\\to 0^+} x^n \\ln x = 0$.\n" +
            "• **Taux d'accroissement :** $\\lim_{x\\to 0} \\frac{\\ln(1 + x)}{x} = 1$ et $\\lim_{x\\to 1} \\frac{\\ln x}{x - 1} = 1$.",
          `${red("IV. Dérivée et taux de croissance :")}`,
          "• Si $u > 0$ et dérivable : **$(\\ln u)' = \\frac{u'}{u}$** (et $(\\ln |u|)' = \\frac{u'}{u}$ si $u \\neq 0$).\n" +
            "• En économie, $\\frac{f'(t)}{f(t)} = (\\ln f(t))'$ mesure le **taux de croissance instantané** de $f$.\n" +
            "• **Inégalité utile :** $\\forall x > 0,\\; \\ln x \\le x - 1$ (égalité ssi $x = 1$).",
        ].join("<br><br>"),
        notes:
          `${red("Astuce :")}\n` +
          "• Pour $\\lim_{+\\infty}(ax + b\\ln x)$, mettre $x$ en facteur : $x\\left(a + b\\frac{\\ln x}{x}\\right)$.\n" +
          "• Sur la fiche élève, rappeler la distinction entre $\\ln$ (base $e$) et $\\log$ (base $10$, utilisé en pH, échelle de Richter, indices).",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 4 : « Fonctions logarithmes »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 4 : « Fonctions logarithmes »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 4 : « Fonctions logarithmes »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 4 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $2\\ln x - \\ln(x + 2) = 0$ et $\\ln(x - 1) + \\ln(x + 1) \\ge \\ln 3$.\n" +
            "• **Ex 2 :** Calculer la dérivée de $f(x) = x\\ln x - x$ et $g(x) = \\ln\\left(\\frac{x+1}{x}\\right)$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 3 :** Soit $f(x) = x - 1 - 2\\ln x$ sur $]0; +\\infty[$. Étudier les variations, dresser le tableau, montrer que $f(x) = 0$ admet deux solutions dont $x = 1$ et une autre $\\alpha \\in ]3; 4[$.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 4 :** Une PME investit $120\\text{ kDH}$ à $5{,}5\\%$ par an. Déterminer la durée minimale pour dépasser $200\\text{ kDH}$. Puis étudier $B(q) = 20 - q + 4\\ln q$ sur $[1; 15]$ et son maximum.",
        ].join("<br><br>"),
          }
        ]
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
      "- Maîtriser la fonction $\\exp(x) = e^x$ : propriétés algébriques, équations, limites et dérivées.\n- Modéliser et étudier des phénomènes de croissance, de saturation (fonction logistique) ou d'amortissement économique.",
    programContents:
      "- Fonction exponentielle népérienne $\\exp(x) = e^x$ : réciproque de $\\ln$, positivité, algèbre, équations/inéquations.\n- Limites usuelles ($\\frac{e^x}{x^n}, x^n e^x, \\frac{e^x - 1}{x}$) et dérivée $(e^u)' = u'e^u$.\n- Modèles exponentiels économiques (saturation de marché, amortissement, fonction logistique) et fonctions mixtes $\\ln/\\exp$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC Sciences Économiques, relier directement au Problème d'Analyse de l'Examen National Éco : étude de $(ax+b)e^{-cx}$, asymptote oblique ou horizontale, interprétation du plafond de saturation et du point d'inflexion.",
    prerequisites: "- Fonctions logarithmes et dérivation (2BAC Éco S1).",
    extensions: "- Calcul intégral : aires et surplus économique (S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la fonction réciproque de $\\ln$ ? Quel est son signe sur $\\mathbb{R}$ ?",
          tissageEnseignant:
            "- Définir $\\exp(x) = e^x$, ses propriétés algébriques, la résolution de $e^{2x} + b e^x + c = 0$ et le lien $a^x = e^{x\\ln a}$\n- Établir les limites de référence et la dérivée $(e^u)' = u'e^u$",
          tracesEnseignant: `- Structurer :\n${red("I. Propriétés algébriques, équations et $a^x$ :")}\n${red("II. Limites usuelles et dérivation $(e^u)'$ :")}`,
          evalEnseignant:
            "- Faire résoudre des équations $e^{2x} - 4e^x + 3 = 0$ et lever des F.I. avec $e^x$ et $e^{-x}$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} 1) Résoudre dans $\\mathbb{R}$ : $e^{2x} - 4e^x + 3 = 0$ (poser $X = e^x > 0$) et $e^{1 - 2x} \\le 1$.\n` +
            "2) Vérifier sur la calculatrice que $\\frac{e^x}{x}$ devient très grand pour $x = 5, 10, 20$, et que $x e^{-x} \\to 0$."].join("<br><br>"),
        cours: [`${red("I. Propriétés de $e^x$ et exponentielle de base $a > 0$ :")}`,
          "• $D_{\\exp} = \\mathbb{R}$ ; **$\\forall x \\in \\mathbb{R},\\; e^x > 0$** ; $e^0 = 1$ ; $\\ln(e^x) = x$ et $e^{\\ln y} = y$ ($y > 0$).\n" +
            "• **Algèbre :** $e^{a+b} = e^a e^b$ ; $e^{a-b} = \\frac{e^a}{e^b}$ ; $e^{-a} = \\frac{1}{e^a}$ ; $(e^a)^r = e^{ra}$.\n" +
            "• **Équations :** $e^a = e^b \\iff a = b$ ; $e^a < e^b \\iff a < b$.\n" +
            "• **Base $a > 0$ :** $a^x = e^{x\\ln a}$ et $(a^x)' = (\\ln a)\\,a^x$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer $\\lim_{x\\to+\\infty}(2x + 1)e^{-x}$, $\\lim_{x\\to-\\infty} x e^{2x}$, et dériver $f(x) = (4x - 2)e^{-0{,}5x}$.`].join("<br><br>"),
        cours: [`${red("II. Limites usuelles et dérivées :")}`,
          "• $\\lim_{-\\infty} e^x = 0$ ; $\\lim_{+\\infty} e^x = +\\infty$ ; $\\lim_{+\\infty} \\frac{e^x}{x^n} = +\\infty$ ; $\\lim_{-\\infty} x^n e^x = 0$ ; $\\lim_{+\\infty} x^n e^{-x} = 0$ ; $\\lim_0 \\frac{e^x - 1}{x} = 1$.\n" +
            "• **Dérivée :** $(e^x)' = e^x$ et **$(e^u)' = u' e^u$**."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Garder une racine négative $X < 0$ après le changement de variable $X = e^x$.\n" +
          "• Oublier le facteur $-0{,}5$ en dérivant $e^{-0{,}5x}$.",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "1 h",
        planification: makePlanif({
          warmup: "- Que signifie une asymptote horizontale $y = 120$ pour l'évolution d'un chiffre d'affaires ?",
          tissageEnseignant:
            "- Étudier un modèle logistique complet $f(t) = \\frac{M}{1 + a e^{-kt}}$ (saturation et diffusion maximale en $M/2$)\n- Traiter le plan d'étude complet d'une fonction de type National Éco : $f(x) = x - 1 + (2x - 1)e^{-x}$",
          tracesEnseignant: `- Compléter :\n${red("III. Courbe logistique et saturation de marché :")}\n${red("IV. Plan d'étude type Examen National :")}`,
          evalEnseignant:
            "- Faire étudier un modèle de saturation et une fonction avec asymptote oblique",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Saturation de marché) :")} Le chiffre d'affaires mensuel (en kDH) après $t \\ge 0$ mois de lancement d'un service est $f(t) = \\frac{120}{1 + 5e^{-0{,}4t}}$.` +
            ggbBlock({
              type: "plot",
              title: "Courbe logistique et saturation du marché",
              caption: "Fonction $f(t) = \\frac{120}{1 + 5e^{-0{,}4t}}$ avec asymptote de saturation $y = 120$ et point d'inflexion à $y=60$",
              xMin: 0,
              xMax: 15,
              yMin: 0,
              yMax: 140,
              grid: true,
              functions: [{ expr: "120 / (1 + 5 * exp(-0.4 * x))", label: "f(t)", color: "#2563eb", domain: [0, 15] }],
              asymptotes: [{ axis: "y", value: 120, label: "Saturation y=120", color: "#dc2626" }],
              points: [
                { x: 0, y: 20, label: "f(0)=20", color: "#7c3aed" },
                { x: 4.02, y: 60, label: "Inflexion (M/2)", color: "#059669" },
              ],
            }) +
            "1) Calculer $f(0)$ et $\\lim_{t\\to +\\infty} f(t)$ (plafond de saturation).\n" +
            "2) Calculer $f'(t)$, prouver que $f$ est strictement croissante et résoudre $f(t) \\ge 90$.",
          `${red("Application 2 :")} Soit $B(x) = (4x - 2)e^{-0{,}5x} + 1$ sur $[0; +\\infty[$. Étudier $B'(x)$ et trouver le bénéfice maximal.`,
        ].join("<br><br>"),
        cours: [
          `${red("III. Modèles exponentiels économiques :")}`,
          "• **Dépréciation / amortissement :** $V(t) = V_0 e^{-kt}$ ($k > 0$) ; temps de demi-vie $t_{1/2} = \\frac{\\ln 2}{k}$.\n" +
            "• **Courbe logistique :** $f(t) = \\frac{M}{1 + a e^{-kt}}$ ($k, a > 0$) : croissante de $\\frac{M}{1+a}$ vers l'asymptote **$y = M$**. Son point d'inflexion a lieu lorsque **$f(t) = \\frac{M}{2}$**, soit $t = \\frac{\\ln a}{k}$ *(rythme de croissance maximal)*.",
          `${red("IV. Plan type d'asymptote oblique :")}`,
          "Si $f(x) = ax + b + g(x)$ avec $\\lim_{\\pm\\infty} g(x) = 0$, la droite $\\Delta : y = ax + b$ est **asymptote oblique** à $\\mathcal{C}_f$, et la position relative dépend du signe de $g(x)$.",
        ].join("<br><br>"),
        notes:
          `${green("Astuce Examen National :")}\n` +
          "• Pour factoriser $f'(x)$ avec $e^{-x}$, toujours mettre $e^{-x} > 0$ en facteur : le signe de $f'(x)$ se réduit immédiatement à un polynôme !",
      },
      makeExercicesSession(
        "- Consacrer 3 h aux exercices de la série N° 5 : « Fonctions exponentielles »",
        "3 h",
        "Séances d’exercices (1 × 2 h + 1 × 1 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 5 : « Fonctions exponentielles »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (1 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 5 : « Fonctions exponentielles »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 5 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Résoudre $e^{2x} - 5e^x + 6 = 0$, $e^x > 4$, et calculer $\\lim_{x\\to+\\infty}(3x - 2)e^{-x}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Un équipement acheté $80\\,000\\text{ DH}$ se déprécie selon $V(t) = 80 e^{-0{,}2t}$. Calculer sa valeur après $5$ ans et le temps pour qu'elle passe sous $20\\,000\\text{ DH}$.",
          `${red("3. Type Examen National Sc. Éco :")}\n` +
            "• **Ex 3 :** Soit $f(x) = x - 1 + (2x - 1)e^{-x}$ sur $[0; +\\infty[$. Montrer que $y = x - 1$ est asymptote oblique en $+\\infty$, étudier la position relative, calculer $f'(x)$ et dresser le tableau de variations.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
