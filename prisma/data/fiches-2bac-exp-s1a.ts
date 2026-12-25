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
const STREAM = "SC_PHYSIQUE";
const TEXTBOOK = "Al Moufid / Dimathème 2BAC PC-SVT";

export const FICHES_2BAC_EXP_S1A: FicheSeedRecord[] = [
  // =========================================================================
  // 2EXP-S1-01 : Limites et continuité (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Limites et continuité",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la continuité en un point (à droite, à gauche) et sur un intervalle.\n- Déterminer l'image d'un intervalle et appliquer le TVI (existence, unicité, dichotomie).\n- Justifier l'existence de la fonction réciproque $f^{-1}$, la tracer par symétrie et manipuler $\\sqrt[n]{x}$ et $x^r$ ($r \\in \\mathbb{Q}$).",
    programContents:
      "- Continuité en un point, à droite/gauche et sur un intervalle (opérations, composée).\n- Image d'un intervalle / segment par une fonction continue et Théorème des Valeurs Intermédiaires (TVI).\n- Fonction réciproque $f^{-1}$ et symétrie par rapport à $y = x$.\n- Fonction racine $n$-ième $\\sqrt[n]{x}$ et puissances rationnelles $x^r$ ($r \\in \\mathbb{Q}$).",
    pedagogicalGuidelines:
      "Conformément aux Orientations Pédagogiques de 2BAC PC-SVT, insister sur la maîtrise opérationnelle de la continuité, du TVI et de la fonction réciproque $\\sqrt[n]{x}$. Ne pas introduire la définition formelle avec $(\\varepsilon, \\alpha)$, ni la fonction $\\arctan$, ni la règle de L'Hôpital.",
    prerequisites: "- Limites et dérivation (1BAC Sc. Exp).",
    extensions: "- Dérivation de $f^{-1}$, suites récurrentes et fonctions $\\ln / \\exp$.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle égalité traduit que $f$ est continue en $x_0 = 2$ ?",
          tissageEnseignant:
            "- Définir continuité en $x_0$, à droite/gauche et sur un intervalle (opérations, composée)\n- Montrer comment déterminer $f(I)$ à partir du tableau de variations\n- Énoncer le TVI, son corollaire d'unicité et la méthode de dichotomie",
          tracesEnseignant: `- Structurer :\n${red("I. Continuité en un point et sur un intervalle :")}\n${red("II. Image d'un intervalle et TVI :")}`,
          evalEnseignant:
            "- Faire vérifier la continuité en un point de raccordement et montrer l'unicité de $\\alpha$ solution de $f(x)=0$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} 1) Soit $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3} & \\text{si } x \\neq 3 \\\\ a & \\text{si } x = 3 \\end{cases}$. Quelle valeur donner à $a$ pour que $f$ soit continue en $3$ ?` +
            ggbBlock({
              type: "plot",
              title: "TVI : unicité de la racine de g(x) = x^3 + 2x - 4",
              caption: "$g$ est continue et strictement croissante sur $[1;2]$ avec $g(1)=-1<0<g(2)=8$",
              xMin: 0,
              xMax: 2.4,
              yMin: -4,
              yMax: 9,
              grid: true,
              animation: {
                slider: "c",
                min: 0,
                max: 2.2,
                step: 0.05,
                defaultValue: 1.18,
                autoPlay: true,
                description: "Localiser la racine alpha où g(alpha)=0",
              },
              functions: [{ expr: "x^3 + 2*x - 4", label: "g(x)", color: "#2563eb", domain: [0, 2.4] }],
              points: [
                { x: 1, y: -1, label: "g(1)=-1", color: "#dc2626" },
                { x: 1.18, y: 0, label: "alpha", color: "#059669" },
                { x: 2, y: 8, label: "g(2)=8", color: "#dc2626" },
              ],
            }) +
            "2) Pour $g(x) = x^3 + 2x - 4$, vérifier $g(1)\\cdot g(2) < 0$, étudier sa monotonie et encadrer l'unique solution $\\alpha$ à $0{,}25$ près."].join("<br><br>"),
        cours: [`${red("I. Continuité d'une fonction :")}`,
          "• **$f$ est continue en $x_0$** ssi $\\lim_{x\\to x_0} f(x) = f(x_0)$ *(soit $\\lim_{x\\to x_0^+} f(x) = \\lim_{x\\to x_0^-} f(x) = f(x_0)$)*.\n" +
            "• **Continuité usuelle :** polynômes, $\\sin, \\cos$ sur $\\mathbb{R}$ ; rationnelles sur $D_f$ ; $\\sqrt{u}$ là où $u$ continue et $u \\ge 0$ ; composée $g\\circ f$ de fonctions continues.\n" +
            "• **Prolongement par continuité :** si $\\lim_{x\\to x_0} f(x) = \\ell \\in \\mathbb{R}$ ($x_0 \\notin D_f$), la fonction $\\tilde{f}$ définie par $\\tilde{f}(x_0)=\\ell$ est continue en $x_0$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Étudier la continuité en $x_0 = 1$ de $h(x) = \\begin{cases} \\frac{\\sqrt{x+3}-2}{x-1} & \\text{si } x > 1 \\\\ \\frac{1}{4}x^2 & \\text{si } x \\le 1 \\end{cases}$, et déterminer $f(]-1; 2])$ pour $f(x) = x^2$.`].join("<br><br>"),
        cours: [`${red("II. Image d'un intervalle et TVI :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Intervalle $I$</th><th>$f$ strict. croissante</th><th>$f$ strict. décroissante</th></tr><tr><td>$[a;b]$</td><td>$[f(a); f(b)]$</td><td>$[f(b); f(a)]$</td></tr><tr><td>$[a;b[$</td><td>$[f(a); \\lim_{b^-}f[$</td><td>$] \\lim_{b^-}f; f(a)]$</td></tr></table>' +
            "• **TVI (Unicité) :** si $f$ est **continue et strictement monotone** sur $[a; b]$ avec **$f(a)\\cdot f(b) < 0$**, alors $f(x) = 0$ admet une **unique** solution $\\alpha \\in ]a; b[$.\n" +
            `${green("Dichotomie :")} à chaque étape, remplacer $[a; b]$ par la moitié où $f$ change de signe (amplitude divisée par $2$).`].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Oublier la continuité ou la stricte monotonie dans la rédaction du TVI (toujours citer les **3 conditions** !).\n" +
          "• Pour $x \\mapsto x^2$ sur $]-1; 2]$, prendre $[f(-1); f(2)]$ au lieu de $[0; 4]$ (toujours passer par le tableau de variations !).",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Si $y = x^2 + 1$ ($x \\ge 0$), exprimer $x$ en fonction de $y$.",
          tissageEnseignant:
            "- Énoncer le théorème de la fonction réciproque $f^{-1}$ et la symétrie par rapport à $y = x$\n- Introduire $\\sqrt[n]{x}$, $x^r$ ($r \\in \\mathbb{Q}$), la comparaison de radicaux et la levée de F.I. cubiques",
          tracesEnseignant: `- Compléter :\n${red("III. Fonction réciproque $f^{-1}$ :")}\n${red("IV. Racine $n$-ième $\\sqrt[n]{x}$ et puissances rationnelles :")}`,
          evalEnseignant:
            "- Faire déterminer $J = f(I)$ et $f^{-1}(x)$, ordonner des radicaux et lever $\\lim_{x\\to 1}\\frac{\\sqrt[3]{x}-1}{x-1}$",
        }),
        tissageEvaluation: [`${red("Activité 2 :")} Soit $f(x) = x^2 - 2x + 3$ sur $I = [1; +\\infty[$.` +
            ggbBlock({
              type: "plot",
              title: "Symétrie de C_f et C_{f^-1} par rapport à y = x",
              caption: "$f(x) = x^2-2x+3$ sur $[1;+\\infty[$ et $f^{-1}(x)=1+\\sqrt{x-2}$ sur $[2;+\\infty[$",
              xMin: -0.5,
              xMax: 6,
              yMin: -0.5,
              yMax: 6,
              grid: true,
              functions: [
                { expr: "x^2 - 2*x + 3", label: "f(x)", color: "#2563eb", domain: [1, 3.5] },
                { expr: "1 + sqrt(x - 2)", label: "f^-1(x)", color: "#dc2626", domain: [2, 6] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
            }) +
            "1) Montrer que $f$ réalise une bijection de $[1; +\\infty[$ sur $J$ à préciser.\n" +
            "2) Résoudre $y = (x-1)^2 + 2$ ($x \\ge 1$) pour exprimer $f^{-1}(y)$ sur $J$."].join("<br><br>"),
        cours: [`${red("III. Fonction réciproque $f^{-1}$ :")}`,
          "Si $f$ est **continue et strictement monotone** sur $I$, elle admet une bijection réciproque $f^{-1} : J = f(I) \\to I$ :\n" +
            "• $y = f(x) \\; (x \\in I) \\iff x = f^{-1}(y) \\; (y \\in J)$ ;\n" +
            "• $f^{-1}$ est **continue**, de **même sens de variation** que $f$, et $\\mathcal{C}_{f^{-1}}$ est symétrique de $\\mathcal{C}_f$ par rapport à $y = x$.\n" +
            "• **Théorème de composition :** $\\lim_{x\\to x_0} f(x) = \\ell$ et $g$ continue en $\\ell \\implies \\lim_{x\\to x_0} g(f(x)) = g(\\ell)$."].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: [`${red("Application 2 :")} 1) Comparer $\\sqrt{2}$, $\\sqrt[3]{3}$ et $\\sqrt[6]{7}$ (exposant commun $6$).\n` +
            "2) Calculer $\\lim_{x\\to 1} \\frac{\\sqrt[3]{x} - 1}{x - 1}$ et $\\lim_{x\\to +\\infty} \\left(\\sqrt[3]{x^3 + 2x^2} - x\\right)$."].join("<br><br>"),
        cours: [`${red("IV. Racine $n$-ième ($\\sqrt[n]{x}$) et $x^r$ ($r \\in \\mathbb{Q}$) :")}`,
          "• Pour $n \\ge 2$ et $x \\ge 0$ : $y = \\sqrt[n]{x} \\iff (y \\ge 0 \\text{ et } y^n = x)$. On note $\\sqrt[n]{x^p} = x^{p/n}$ ($x > 0$).\n" +
            "• **Règles ($a,b > 0$) :** $\\sqrt[n]{ab} = \\sqrt[n]{a}\\sqrt[n]{b}$ ; $\\sqrt[np]{a^p} = \\sqrt[n]{a}$ ; $(\\sqrt[n]{a})^m = \\sqrt[n]{a^m}$ ; $\\lim_{x\\to +\\infty} \\sqrt[n]{x} = +\\infty$.\n" +
            "• **Identité cubique (indispensable !) :** $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, donc $\\sqrt[3]{u} - v = \\frac{u - v^3}{\\sqrt[3]{u^2} + v\\sqrt[3]{u} + v^2}$.\n" +
            `${green("Exemple rédigé :")} $\\lim_{x\\to 1}\\frac{\\sqrt[3]{x}-1}{x-1} = \\lim_{x\\to 1}\\frac{x-1}{(x-1)(\\sqrt[3]{x^2}+\\sqrt[3]{x}+1)} = \\frac{1}{3}$.`].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Choisir la mauvaise branche $\\pm\\sqrt{\\cdot}$ en résolvant $y = (x - 1)^2 + 2$ : toujours utiliser $x \\in I$ pour trancher le signe !\n" +
          "• Écrire le conjugué $\\sqrt[3]{u} + v$ au lieu de l'identité cubique $\\sqrt[3]{u^2} + v\\sqrt[3]{u} + v^2$.",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 1 : « Continuité (Partie 1) »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 1 : « Continuité (Partie 1) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 1 : « Continuité (Partie 1) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 1 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Calculer $\\lim_{x\\to 8} \\frac{\\sqrt[3]{x} - 2}{x - 8}$ et ordonner $\\sqrt{2}$, $\\sqrt[3]{3}$, $\\sqrt[6]{7}$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Soit $f(x) = \\frac{x}{x^2 + 1}$ sur $I = [1; +\\infty[$. Montrer que $f$ admet une réciproque $f^{-1}$ définie sur $J = \\left]0; \\frac{1}{2}\\right]$ et déterminer $f^{-1}(x)$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $g(x) = x^3 + x - 3$. Montrer qu'il existe une unique solution $\\alpha \\in ]1; 2[$ de $g(x) = 0$, encadrer $\\alpha$ à $0{,}25$ près, puis étudier $\\lim_{x\\to+\\infty}(\\sqrt[3]{x^3 + x} - x)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-02 : Dérivation et étude de fonctions (14h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Dérivation et étude de fonctions",
    duration: "14h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier la dérivabilité en un point (demi-tangentes, tangente verticale).\n- Calculer la dérivée d'une fonction composée $(g\\circ f)'$, de $(f^{-1})'$ et de $\\sqrt[n]{u}$.\n- Étudier branches infinies, concavité, points d'inflexion, symétries et tracer $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$.",
    programContents:
      "- Dérivabilité en $a$, à droite/gauche, tangentes/demi-tangentes, dérivabilité implique continuité.\n- Dérivée de $g \\circ f$, de la réciproque $f^{-1}$, de $\\sqrt[n]{u(x)}$ et $u^r$ ($r \\in \\mathbb{Q}^*$).\n- Concavité, points d'inflexion ($f''$), branches infinies, éléments de symétrie et plan complet d'étude avec TVI.",
    pedagogicalGuidelines:
      "ATTENTION selon les Orientations Pédagogiques de 2BAC PC-SVT : le théorème de Rolle, le TAF et l'IAF sont STRICTEMENT HORS PROGRAMME en PC/SVT (réservés aux SM) ! Ne jamais les mentionner ni les utiliser.",
    prerequisites: "- Limites et continuité (2BAC), dérivation (1BAC Sc. Exp).",
    extensions: "- Étude complète des fonctions $\\ln$ et $\\exp$ à l'Examen National PC/SVT.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est l'interprétation géométrique de $\\lim_{x\\to a^+} \\frac{f(x) - f(a)}{x - a} = +\\infty$ ?",
          tissageEnseignant:
            "- Rappeler dérivabilité en $a$, tangentes/demi-tangentes verticales et continuité\n- Établir $(g \\circ f)'$, $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$, $(\\sqrt[n]{u})'$ et $(u^r)'$",
          tracesEnseignant: `- Structurer :\n${red("I. Dérivabilité en un point et demi-tangentes :")}\n${red("II. Dérivées composées, réciproque $f^{-1}$ et $\\sqrt[n]{u}$ :")}`,
          evalEnseignant:
            "- Faire étudier la dérivabilité en $0^+$ de $\\sqrt[3]{x}$ et calculer $(f^{-1})'(y_0)$ sans expliciter $f^{-1}$",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} Soit $f(x) = x^3 + x - 2$ sur $\\mathbb{R}$.\n` +
            "1) Montrer que $f$ réalise une bijection $\\mathbb{R} \\to \\mathbb{R}$, puis calculer $f(1)$ et $f'(1)$.\n" +
            "2) En déduire que $f^{-1}$ est dérivable en $0$ et calculer $(f^{-1})'(0)$ sans expliciter $f^{-1}$, puis donner la tangente à $\\mathcal{C}_{f^{-1}}$ en $0$."].join("<br><br>"),
        cours: [`${red("I. Dérivabilité en $a$ et interprétation géométrique :")}`,
          "• Toute fonction dérivable en $a$ est continue en $a$ *(la réciproque est fausse : ex. $|x|$ en $0$)*.\n" +
            "• Si $\\lim_{x\\to a^+} \\frac{f(x)-f(a)}{x-a} = \\pm\\infty$ : **demi-tangente verticale** au point $A(a; f(a))$.\n" +
            "• Si $f'_d(a) \\neq f'_g(a)$ (finis) : **point anguleux**."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Étudier la dérivabilité en $0^+$ de $g(x) = \\sqrt[3]{x}$ et calculer les dérivées de $h(x) = \\sqrt[3]{x^2 + 1}$ et $k(x) = (x^2 + 2)^{3/2}$.`].join("<br><br>"),
        cours: [`${red("II. Formules de dérivation :")}`,
          "• **Composée :** $(g \\circ f)'(x) = f'(x) \\cdot g'(f(x))$.\n" +
            "• **Réciproque $f^{-1}$ :** si $f$ bijective, dérivable en $x_0$ avec **$f'(x_0) \\neq 0$**, alors $f^{-1}$ est dérivable en $y_0 = f(x_0)$ et **$(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$** *(si $f'(x_0)=0$, tangente verticale en $y_0$)*.\n" +
            "• **Puissances rationnelles ($u > 0$) :** $(\\sqrt[n]{u})' = \\frac{u'}{n\\sqrt[n]{u^{n-1}}}$ et **$(u^r)' = r\\,u'\\,u^{r-1}$** ($r \\in \\mathbb{Q}^*$)."].join("<br><br>"),
        notes: `${red("Attention Examen National :")}\n` +
          "• Toujours vérifier $f'(x_0) \\neq 0$ avant d'écrire $\\frac{1}{f'(x_0)}$.\n" +
          "• Ne JAMAIS mentionner Rolle, TAF ou IAF en PC/SVT (hors programme).",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Comment distinguer une branche parabolique de direction $(Ox)$ d'une branche de direction $(Oy)$ ?",
          tissageEnseignant:
            "- Consolider l'organigramme complet des branches infinies, la concavité ($f''$) et les éléments de symétrie\n- Combiner tableau de variations, TVI et tracé simultané de $\\mathcal{C}_f$ et $\\mathcal{C}_{f^{-1}}$",
          tracesEnseignant: `- Compléter :\n${red("III. Branches infinies, concavité et symétries :")}\n${red("IV. Plan complet d'étude d'une fonction :")}`,
          evalEnseignant:
            "- Faire réaliser l'étude complète de $f(x) = x - 2\\sqrt{x}$ et tracer $\\mathcal{C}_f$ et $\\mathcal{C}_{g^{-1}}$",
        }),
        tissageEvaluation: [
          `${red("Activité 2 :")} Soit $f(x) = x - 2\\sqrt{x}$ sur $[0; +\\infty[$.` +
            ggbBlock({
              type: "plot",
              title: "f(x) = x - 2√x : demi-tangente verticale et branche parabolique",
              caption: "Demi-tangente verticale en $0^+$, minimum en $(1;-1)$, racine en $x=4$ et branche parabolique de direction $y=x$",
              xMin: -0.4,
              xMax: 7,
              yMin: -1.8,
              yMax: 4,
              grid: true,
              animation: {
                slider: "x0",
                min: 0.2,
                max: 6,
                step: 0.1,
                defaultValue: 2.5,
                autoPlay: true,
                description: "Observer la pente f'(x0) de la tangente",
              },
              functions: [
                { expr: "x - 2*sqrt(x)", label: "f(x)", color: "#2563eb", domain: [0, 7] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
              tangents: [{ at: 2.5, expr: "x - 2*sqrt(x)", label: "T", color: "#dc2626" }],
              points: [
                { x: 1, y: -1, label: "Min (1;-1)", color: "#059669" },
                { x: 4, y: 0, label: "(4;0)", color: "#7c3aed" },
              ],
            }) +
            "1) Étudier la dérivabilité en $0^+$, les branches infinies en $+\\infty$ et dresser le tableau de variations.\n" +
            "2) Étudier la convexité ($f''$), puis tracer $\\mathcal{C}_f$ et la réciproque $g^{-1}$ de la restriction à $[1; +\\infty[$.",
        ].join("<br><br>"),
        cours: [`${red("III. Organigramme des branches infinies ($x \\to \\pm\\infty$) :")}`,
          '<table border="1" cellpadding="3" cellspacing="0" style="border-collapse:collapse;width:100%;font-size:10px;text-align:center;"><tr style="background:#dbeafe;"><th>Calcul</th><th>Condition</th><th>Interprétation géométrique</th></tr><tr><td>$\\lim f(x)$</td><td>$= b \\in \\mathbb{R}$</td><td>Asymptote horizontale $y = b$</td></tr><tr><td>$\\lim \\frac{f(x)}{x}$</td><td>$= 0$</td><td>Branche parabolique de direction $(Ox)$</td></tr><tr><td>$\\lim \\frac{f(x)}{x}$</td><td>$= \\pm\\infty$</td><td>Branche parabolique de direction $(Oy)$</td></tr><tr><td>$\\lim \\frac{f(x)}{x}=a\\neq 0$</td><td>$\\lim(f(x)-ax)=b$</td><td>Asymptote oblique $y = ax + b$</td></tr><tr><td>$\\lim \\frac{f(x)}{x}=a\\neq 0$</td><td>$\\lim(f(x)-ax)=\\pm\\infty$</td><td>Branche parabolique de direction $y = ax$</td></tr></table>'].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: "",
        cours: [`${red("IV. Concavité, inflexion et symétries :")}`,
          "• $f'' \\ge 0 \\implies$ convexe (courbe au-dessus des tangentes) ; $f'' \\le 0 \\implies$ concave ; changement de signe de $f'' \\implies$ **point d'inflexion**.\n" +
            "• Axe $x = a$ : $f(2a-x) = f(x)$ ; centre $\\Omega(a; b)$ : $f(2a-x) + f(x) = 2b$."].join("<br><br>"),
        notes: `${green("Astuce :")}\n` +
          "• Pour $f(x) = x - 2\\sqrt{x}$ en $+\\infty$, $\\frac{f(x)}{x} \\to 1$ puis $f(x) - x = -2\\sqrt{x} \\to -\\infty$ : c'est une **branche parabolique de direction la droite $y = x$** (et NON une asymptote !).",
      },
      makeExercicesSession(
        "- Consacrer 6 h aux exercices de la série N° 2 : « Dérivation et étude des fonctions (Partie 1) »",
        "6 h",
        "Séances d’exercices (3 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 2 : « Dérivation et étude des fonctions (Partie 1) »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Résoudre un problème de synthèse mobilisant l'ensemble du chapitre\n- Corriger collectivement et retenir les méthodes types",
            methodologie: "Collectif",
            enseignant: "- Traiter les problèmes de synthèse (type contrôle / examen) de la série N° 2 : « Dérivation et étude des fonctions (Partie 1) »\n- Mettre en lien les acquis du chapitre avec les chapitres précédents",
          },
          {
            etape: "Séance 7 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 2 : « Dérivation et étude des fonctions (Partie 1) »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 2 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Application directe :")}\n` +
            "• **Ex 1 :** Soit $f(x) = x^5 + 2x - 1$. Justifier l'existence de $f^{-1}$ sur $\\mathbb{R}$, puis calculer $(f^{-1})'(2)$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Étudier la concavité et les points d'inflexion de $u(x) = \\frac{x^3}{x^2 + 3}$, et vérifier que $\\Omega(0; 0)$ est centre de symétrie.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $f(x) = \\frac{\\sqrt{x}}{x + 1}$ sur $[0; +\\infty[$. Étudier dérivabilité en $0^+$, variations, et tracer $\\mathcal{C}_f$ ainsi que la réciproque $g^{-1}$ de la restriction de $f$ à $[1; +\\infty[$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2EXP-S1-03 : Les suites numériques (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier monotonie, caractère borné et convergence d'une suite numérique.\n- Calculer des limites (références $q^n, n^\\alpha$, gendarmes, comparaison).\n- Étudier $u_{n+1} = f(u_n)$ par suite auxiliaire, point fixe $f(\\ell) = \\ell$ ou majoration géométrique $|u_{n+1}-\\ell|\\le k|u_n-\\ell|$.",
    programContents:
      "- Limites de référence ($n^p, \\sqrt{n}, \\frac{1}{n^p}, q^n$) et opérations.\n- Théorèmes de comparaison, gendarmes et convergence monotone.\n- Suites récurrentes $u_{n+1} = f(u_n)$ ($f$ continue $\\implies f(\\ell) = \\ell$), suites auxiliaires et majoration géométrique par récurrence.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC PC-SVT, privilégier la méthode typique de l'Examen National (récurrence + monotonie + convergence + suite auxiliaire ou majoration géométrique). Ne pas aborder les suites adjacentes ni l'IAF.",
    prerequisites: "- Suites (1BAC Sc. Exp), continuité et dérivation (2BAC S1).",
    extensions: "- Suites couplées à une fonction $\\ln / \\exp$ ou une intégrale.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la limite quand $n \\to +\\infty$ de $(0{,}8)^n$, $\\left(\\frac{5}{3}\\right)^n$ et $\\frac{1}{\\sqrt{n}}$ ?",
          tissageEnseignant:
            "- Donner les limites de référence et opérations\n- Démontrer sur exemples les théorèmes de comparaison, des gendarmes et de convergence monotone",
          tracesEnseignant: `- Structurer :\n${red("I. Limites de référence et théorèmes d'ordre :")}\n${red("II. Théorème de convergence monotone :")}`,
          evalEnseignant:
            "- Faire calculer des limites avec $q^n$, radicaux et $\\sin n$, et prouver une convergence par récurrence",
        }),
        tissageEvaluation: [`${red("Activité 1 :")} 1) Déterminer la limite quand $n \\to +\\infty$ de : $a_n = \\frac{3^n - 2^n}{3^n + 2^n}$ et $b_n = \\frac{2n + \\sin n}{n + 1}$.\n` +
            "2) Soit $u_0 = 1$ et $u_{n+1} = \\sqrt{u_n + 2}$. Montrer par récurrence que $1 \\le u_n < 2$ et que $(u_n)$ est croissante. Que conclure ?"].join("<br><br>"),
        cours: [`${red("I. Limites de référence et théorèmes d'ordre :")}`,
          "• **Suite géométrique $q^n$ :** $\\lim q^n = +\\infty$ si $q > 1$ ; **$= 0$ si $-1 < q < 1$** ; $= 1$ si $q = 1$ ; pas de limite si $q \\le -1$.\n" +
            "• **Références ($p > 0$) :** $\\lim n^p = +\\infty$, $\\lim \\sqrt{n} = +\\infty$, $\\lim \\frac{1}{n^p} = 0$.\n" +
            "• **Comparaison :** si $u_n \\ge v_n$ et $\\lim v_n = +\\infty$, alors $\\lim u_n = +\\infty$.\n" +
            "• **Gendarmes :** si $v_n \\le u_n \\le w_n$ et $\\lim v_n = \\lim w_n = \\ell$, alors $\\lim u_n = \\ell$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Calculer $\\lim (\\sqrt{n^2 + 3n} - n)$ et $\\lim \\frac{3n^2 + (-1)^n n}{n^2 + 4}$.`].join("<br><br>"),
        cours: [`${red("II. Convergence monotone :")}`,
          "Toute suite **croissante et majorée** (ou **décroissante et minorée**) converge vers une limite finie $\\ell \\in \\mathbb{R}$."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Croire que la limite est obligatoirement le majorant trouvé par récurrence (non : $\\ell \\le M$ !).\n" +
          "• Oublier la rédaction en 3 étapes de la récurrence (Initialisation, Hérédité, Conclusion).",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Que vaut $\\lim_{n\\to+\\infty} u_n$ si $|u_{n+1} - 2| \\le \\frac{1}{3}|u_n - 2|$ ?",
          tissageEnseignant:
            "- Visualiser géométriquement une suite récurrente $u_{n+1} = f(u_n)$ et son point fixe\n- Traiter les 3 méthodes de l'Examen National : suite auxiliaire $v_n$, théorème du point fixe $f(\\ell) = \\ell$, et majoration géométrique $|u_{n+1}-\\ell| \\le k|u_n-\\ell|$",
          tracesEnseignant: `- Compléter :\n${red("III. Suites récurrentes $u_{n+1} = f(u_n)$ et point fixe :")}\n${red("IV. Majoration géométrique $|u_n - \\ell| \\le k^n |u_0 - \\ell|$ :")}`,
          evalEnseignant:
            "- Faire traiter un sujet complet de type Examen National PC/SVT",
        }),
        tissageEvaluation: [
          `${red("Activité 2 (Type National PC/SVT) :")} Soit $f(x) = \\frac{3x + 2}{x + 2}$ sur $[0; +\\infty[$, $u_0 = 0$ et $u_{n+1} = f(u_n)$.` +
            ggbBlock({
              type: "plot",
              title: "Suite récurrente u_{n+1} = (3u_n + 2)/(u_n + 2)",
              caption: "Convergence croissante de $u_0=0$ vers le point fixe $\\ell = 2$ (intersection avec $y=x$)",
              xMin: 0,
              xMax: 3,
              yMin: 0,
              yMax: 3,
              grid: true,
              functions: [
                { expr: "(3*x + 2)/(x + 2)", label: "f(x)", color: "#2563eb", domain: [0, 3] },
                { expr: "x", label: "y=x", color: "#64748b", dashed: true },
              ],
              points: [
                { x: 0, y: 1, label: "u0=0->u1=1", color: "#d97706" },
                { x: 1, y: 1.67, label: "u1->u2", color: "#7c3aed" },
                { x: 2, y: 2, label: "Point fixe l=2", color: "#059669" },
              ],
            }) +
            "1) Vérifier $f(x) - x = \\frac{(2-x)(x+1)}{x+2}$ et $f([0; 2]) \\subset [0; 2]$.\n" +
            "2) Prouver $0 \\le u_n < 2$, monotonie et $\\lim u_n$ via $f(\\ell) = \\ell$.\n" +
            "3) Vérifier par $v_n = \\frac{u_n - 2}{u_n + 1}$ (géométrique de raison $\\frac{1}{4}$).",
        ].join("<br><br>"),
        cours: [`${red("III. Théorème du point fixe ($u_{n+1} = f(u_n)$) :")}`,
          "Si $f$ est **continue** sur $I$, **$f(I) \\subset I$**, $u_0 \\in I$ et **$(u_n)$ converge** vers $\\ell \\in I$, alors **$\\ell$ est solution de $f(x) = x$**.\n" +
            "*(Si $f$ est croissante et $u_1 \\ge u_0$, $(u_n)$ est croissante ; si $u_1 \\le u_0$, $(u_n)$ est décroissante.)*"].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-4",
        kind: "seance",
        title: "la séance 4",
        duration: "2 h",
        planification: makePlanif({
          tissageEnseignant: "- Poursuivre avec les activités et applications liées à cette partie\n- Corriger collectivement et lever les difficultés",
          tracesEnseignant: "- Structurer la suite du cours (trace écrite, propriétés et exemples résolus)",
          evalEnseignant: "- Proposer des applications directes de consolidation",
        }),
        tissageEvaluation: "",
        cours: [`${red("IV. Majoration géométrique :")}`,
          "Si $\\forall n,\\; |u_{n+1} - \\ell| \\le k |u_n - \\ell|$ avec $0 < k < 1$, alors par récurrence $|u_n - \\ell| \\le k^n |u_0 - \\ell| \\to 0$, d'où **$\\lim_{n\\to+\\infty} u_n = \\ell$**.\n" +
            `${green("Suites $v_n = f(u_n)$ :")} si $\\lim u_n = \\ell$ et $f$ continue en $\\ell$, alors $\\lim f(u_n) = f(\\ell)$.`].join("<br><br>"),
        notes: `${green("Astuce Bac PC/SVT :")}\n` +
          "• Lorsque l'énoncé demande de déduire que $u_{n+1} - \\ell \\le k(u_n - \\ell)$, vérifier que $u_n \\ge \\ell$ puis utiliser la récurrence pour obtenir $0 \\le u_n - \\ell \\le k^n(u_0 - \\ell)$ !",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 3 : « Les suites numériques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 3 : « Les suites numériques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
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
            "• **Ex 1 :** Calculer $\\lim \\frac{5^n - 3^n}{5^n + 1}$ et $\\lim \\left(1 + \\frac{1}{n}\\right)$ via encadrement si nécessaire, et étudier $u_0=3,\\; u_{n+1}=\\frac{2}{5}u_n+3$.",
          `${red("2. Entraînement :")}\n` +
            "• **Ex 2 :** Soit $u_0 = \\frac{3}{2}$ et $u_{n+1} = \\frac{2u_n}{2u_n + 5}$. Montrer $u_n > 0$, puis $u_{n+1} \\le \\frac{2}{5}u_n$, en déduire $0 < u_n \\le \\left(\\frac{2}{5}\\right)^n u_0$ et $\\lim u_n$.",
          `${red("3. Type Examen National PC/SVT :")}\n` +
            "• **Ex 3 :** Soit $f(x) = x - 1 + \\ln x$ (ou $f(x) = \\frac{x+2}{x+1}$) : relier $u_{n+1} = f(u_n)$ à l'étude graphique de $f$ sur $[1; 2]$, prouver la convergence et calculer la limite.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
