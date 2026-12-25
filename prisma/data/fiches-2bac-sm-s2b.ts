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
const STREAM = "SC_MATH_A";
const TEXTBOOK = "Al Moufid en Mathématiques 2BAC SM";

export const FICHES_2BAC_SM_S2B: FicheSeedRecord[] = [
  // =========================================================================
  // 2SM-S2-11 : Structures algébriques (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Structures algébriques",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Étudier une loi de composition interne (associativité, commutativité, élément neutre, symétrique) et les morphismes.\n- Reconnaître un groupe, un sous-groupe, un anneau (commutatif, unitaire, intègre) et un corps.",
    programContents:
      "- Loi de composition interne (LCI) : partie stable, associativité, commutativité, neutre, symétrique, distributivité.\n- Structure de **groupe**, sous-groupes ($H\\neq\\emptyset$ et $\\forall x,y\\in H, xy^{-1}\\in H$) et **morphismes de groupes**.\n- Structures d'**anneau** (commutatif, unitaire, diviseurs de zéro, anneau intègre) et de **corps** ; exemples $(M_2(\\mathbb{R}), +, \\times)$ et $(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, concrétiser systématiquement sur les lois sur $\\mathbb{R}$, les matrices carrées d'ordre 2 et $\\mathbb{Z}/n\\mathbb{Z}$. Ne pas aborder les groupes quotients formels ni la théorie de Galois.",
    prerequisites: "- Logique, ensembles/applications (1BAC SM) et matrices/arithmétique.",
    extensions: "- Espaces vectoriels (2BAC SM S2) et algèbre générale.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- La soustraction est-elle associative sur $\\mathbb{R}$ ?",
          tissageEnseignant:
            "- Définir LCI, partie stable, associativité, commutativité, élément neutre, symétrique (unicité) et morphismes\n- Définir **groupe**, caractérisation d'un **sous-groupe**, et transfert de structure via isomorphisme",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Lois de composition interne (LCI) :")}\n${red("II. Groupes, sous-groupes et morphismes de groupes :")}`,
          evalEnseignant:
            "- Faire vérifier qu'une loi $x * y = x + y - 3$ ou $x + y + xy$ munit un ensemble d'une structure de groupe via un isomorphisme",
        }),
        tissageEvaluation: [`${red("Activité :")} Sur $E = ]-1; +\\infty[$, on définit $x * y = x + y + xy$.\n` +
            "1) Vérifier que $E$ est stable pour $*$ (factoriser $x + y + xy + 1 = (x+1)(y+1)$).\n" +
            "2) Étudier associativité, commutativité, élément neutre et symétrique dans $(E; *)$, puis considérer $f : (\\mathbb{R}_+^*; \\times) \\to (E; *),\\; t \\mapsto t - 1$."].join("<br><br>"),
        cours: [`${red("I. Lois de composition interne :")}`,
          "• **LCI sur $E$ :** application $E \\times E \\to E$, $(x, y) \\mapsto x * y$. Une partie $H \\subset E$ est **stable** si $\\forall x, y \\in H,\\; x * y \\in H$.\n" +
            "• **Neutre $e$** (unique s'il existe) : $\\forall x, x*e = e*x = x$. **Symétrique $x'$** (unique si $*$ associative) : $x * x' = x' * x = e$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Montrer que $\\mathbb{U}_n = \\{z \\in \\mathbb{C} \\mid z^n = 1\\}$ est un sous-groupe de $(\\mathbb{C}^*; \\times)$.\n` +
            "2) Sur $\\mathbb{R}\\setminus\\{2\\}$, on pose $x \\top y = 2x + 2y - xy - 2$. En utilisant $f(x) = 2 - x$, montrer que $(\\mathbb{R}\\setminus\\{2\\}; \\top)$ est isomorphe à $(\\mathbb{R}^*; \\times)$."].join("<br><br>"),
        cours: [`${red("II. Groupes, sous-groupes et morphismes :")}`,
          "• **Groupe $(G; *)$ :** LCI associative, admettant un neutre $e$, et tout $x \\in G$ est symétrisable. (Si de plus $*$ commutative : groupe **abélien**.)\n" +
            "• **Sous-groupe $H \\subset G$ :** $H \\neq \\emptyset$, $H$ stable par $*$ et $\\forall x \\in H, x^{-1} \\in H$ $\\iff$ **$H \\neq \\emptyset$ et $\\forall x, y \\in H,\\; x * y^{-1} \\in H$**.\n" +
            "• **Morphisme $f : (G; *) \\to (G'; \\top)$ :** $\\forall x,y \\in G,\\; f(x * y) = f(x) \\top f(y)$ *(alors $f(e_G)=e_{G'}$, $f(x^{-1})=f(x)^{-1}$, et si $f$ est bijective surjectivement : $f$ transfère la structure de groupe !)*. "].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Pour montrer un sous-groupe, oublier de vérifier $H \\neq \\emptyset$ (tester le neutre $e \\in H$ !).\n" +
          "• Croire qu'un anneau commutatif unitaire sans inversibles est un corps ($\\mathbb{Z}/6\\mathbb{Z}$ n'est même pas intègre : $\\bar{2}\\cdot\\bar{3}=\\bar{0}$).",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Dans $\\mathbb{Z}/6\\mathbb{Z}$, calculer $\\bar{2} \\times \\bar{3}$ : qu'observe-t-on ?",
          tissageEnseignant:
            "- Définir **anneau** (commutatif, unitaire, diviseur de zéro, anneau intègre) et **corps** ($\\mathbb{K}^*$ est un groupe)\n- Étudier en détail les deux exemples canoniques du Bac SM : $(M_2(\\mathbb{R}), +, \\times)$ et $(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$ ($n$ premier $\\iff$ corps)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Anneaux et corps :")}\n${red("IV. Étude de $(M_2(\\mathbb{R}), +, \\times)$ et $(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$ :")}`,
          evalEnseignant:
            "- Faire étudier un sous-anneau ou sous-corps de $M_2(\\mathbb{R})$ (type $M(a,b) = \\begin{pmatrix} a & b \\\\ -b & a \\end{pmatrix}$ isomorphe à $\\mathbb{C}$) et $(\\mathbb{Z}/p\\mathbb{Z}, +, \\times)$",
        }),
        tissageEvaluation: [`${red("Activité :")} Soit $F = \\left\\{ M(a; b) = \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix} \\Big|\\; a, b \\in \\mathbb{R} \\right\\} \\subset M_2(\\mathbb{R})$.\n` +
            "1) Vérifier que $M(a;b) + M(a';b') = M(a+a'; b+b')$ et $M(a;b)\\times M(a';b') = M(aa'-bb'; ab'+ba')$.\n" +
            "2) En considérant $\\varphi : \\mathbb{C} \\to F,\\; a + ib \\mapsto M(a; b)$, en déduire que $(F; +; \\times)$ est un **corps commutatif**."].join("<br><br>"),
        cours: [`${red("III. Anneaux et corps :")}`,
          "• **Anneau $(A; +; \\times)$ :** $(A; +)$ groupe abélien ; $\\times$ associative et distributive sur $+$. Si $\\times$ commutative : anneau commutatif ; s'il y a un neutre $1_A$ pour $\\times$ : **unitaire**.\n" +
            "• **Anneau intègre :** Anneau commutatif unitaire ($1_A \\neq 0_A$) **sans diviseur de zéro** : $xy = 0_A \\implies x = 0_A \\text{ ou } y = 0_A$.\n" +
            "• **Corps $(\\mathbb{K}; +; \\times)$ :** Anneau unitaire ($1 \\neq 0$) tel que **tout élément non nul est inversible** pour $\\times$ (tout corps est un anneau intègre)."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 2 :")} 1) Montrer que $(\\mathbb{Z}/6\\mathbb{Z}, +, \\times)$ est un anneau commutatif unitaire **non intègre** (trouver des diviseurs de zéro).\n` +
            "2) Montrer que $(\\mathbb{Z}/5\\mathbb{Z}, +, \\times)$ est un corps et résoudre dans $\\mathbb{Z}/5\\mathbb{Z}$ : $\\bar{2}x + \\bar{4} = \\bar{1}$."].join("<br><br>"),
        cours: [`${red("IV. Exemples fondamentaux :")}`,
          "• **$(M_2(\\mathbb{R}), +, \\times)$ :** anneau unitaire **non commutatif** et **non intègre**. $A \\in M_2(\\mathbb{R})$ est inversible $\\iff \\det(A) \\neq 0$.\n" +
            "• **$(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$ :** anneau commutatif unitaire. Il est **intègre $\\iff$ corps $\\iff n$ est premier**."].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 11 : « Structures algébriques »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 11 : « Structures algébriques »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 11 : « Structures algébriques »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 11 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $G = ]-1; 1[$ muni de $x * y = \\frac{x+y}{1+xy}$. Montrer que $(G; *)$ est un groupe abélien (utiliser $f(t) = \\frac{e^t-1}{e^t+1}$ ou calcul direct).",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM) :")}\n` +
            "• **Exercice 2 :** Soit $E = \\left\\{ A(x) = \\begin{pmatrix} 1+x & x \\\\ -x & 1-x \\end{pmatrix} \\mid x \\in \\mathbb{R} \\right\\}$.\n" +
            "  1) Calculer $A(x)\\cdot A(y)$ et montrer que $(E; \\times)$ est un groupe abélien isomorphe à $(\\mathbb{R}; +)$.\n" +
            "  2) En déduire $[A(x)]^n$ pour tout $n \\in \\mathbb{Z}$ et la matrice inverse $[A(x)]^{-1}$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-12 : Espaces vectoriels (10h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Espaces vectoriels",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Vérifier qu'un ensemble est un $\\mathbb{R}$-espace vectoriel ou un sous-espace vectoriel.\n- Étudier la liberté, le caractère générateur et former une base d'un espace vectoriel de dimension finie.",
    programContents:
      "- Loi de composition externe, définition d'un $\\mathbb{K}$-espace vectoriel ($\\mathbb{K}=\\mathbb{R}$ ou $\\mathbb{C}$) et règles de calcul.\n- Sous-espaces vectoriels (SEV) : caractérisation par stabilité de $\\lambda u + \\mu v$.\n- Combinaisons linéaires, familles libres (indépendance linéaire), familles génératrices, **bases** et **dimension finie** (coordonnées dans une base).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, travailler sur des exemples concrets : $\\mathbb{R}^2$, $\\mathbb{R}^3$, $M_2(\\mathbb{R})$, polynômes $\\mathbb{R}_n[X]$ et espaces de fonctions. La diagonalisation et le théorème du rang relèvent du supérieur.",
    prerequisites: "- Structures algébriques et vecteurs de l'espace.",
    extensions: "- Algèbre linéaire en classes préparatoires (CPGE) et Université.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Dans $\\mathbb{R}^3$, que signifie $\\lambda u + \\mu v$ ?",
          tissageEnseignant:
            "- Définir loi externe et $\\mathbb{K}$-espace vectoriel (exemples $\\mathbb{R}^n$, $M_2(\\mathbb{R})$, $\\mathbb{R}[X]$, $\\mathcal{F}(I,\\mathbb{R})$)\n- Caractériser un **sous-espace vectoriel (SEV)** par $0_E \\in F$ (ou $F\\neq\\emptyset$) et $\\forall u,v \\in F, \\forall \\alpha, \\beta \\in \\mathbb{K},\\; \\alpha u + \\beta v \\in F$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. $\\mathbb{K}$-espaces vectoriels :")}\n${red("II. Sous-espaces vectoriels (SEV) :")}`,
          evalEnseignant:
            "- Faire vérifier qu'une partie de $\\mathbb{R}^3$ ou $M_2(\\mathbb{R})$ est un SEV (ou réfuter quand $0_E \\notin F$ ou non linéaire)",
        }),
        tissageEvaluation: [`${red("Activité :")} Parmi les sous-ensembles de $\\mathbb{R}^3$ suivants, lesquels sont des sous-espaces vectoriels ?\n` +
            "$F_1 = \\{(x; y; z) \\in \\mathbb{R}^3 \\mid x + 2y - z = 0\\}$ ; $F_2 = \\{(x; y; z) \\mid x + y = 1\\}$ ; $F_3 = \\{(x; y; z) \\mid x^2 + y^2 = 0\\}$."].join("<br><br>"),
        cours: [`${red("I. $\\mathbb{K}$-espaces vectoriels ($\\mathbb{K} = \\mathbb{R}$ ou $\\mathbb{C}$) :")}`,
          "• $(E; +; \\cdot)$ est un $\\mathbb{K}$-espace vectoriel ssi $(E; +)$ est un groupe abélien et la loi externe $\\cdot : \\mathbb{K} \\times E \\to E$ vérifie : $1\\cdot u = u$, $(\\alpha\\beta)u = \\alpha(\\beta u)$, $(\\alpha+\\beta)u = \\alpha u + \\beta u$ et $\\alpha(u+v) = \\alpha u + \\alpha v$.\n" +
            "• **Règles :** $0_\\mathbb{K}\\cdot u = 0_E$ ; $\\alpha \\cdot 0_E = 0_E$ ; $\\alpha u = 0_E \\iff (\\alpha = 0 \\text{ ou } u = 0_E)$."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} 1) Montrer que $S = \\{f \\in \\mathcal{F}(\\mathbb{R}, \\mathbb{R}) \\mid f(1) = 0\\}$ et $P = \\{f \\text{ paires}\\}$ sont des SEV de $\\mathcal{F}(\\mathbb{R}, \\mathbb{R})$.\n` +
            "2) Vérifier si $G = \\{M \\in M_2(\\mathbb{R}) \\mid AM = MA\\}$ (commutant de $A$) est un SEV de $M_2(\\mathbb{R})$."].join("<br><br>"),
        cours: [`${red("II. Sous-espaces vectoriels (SEV) :")}`,
          `${green("Théorème de caractérisation :")} $F \\subset E$ est un SEV de $E$ ssi :\n` +
            "1) **$0_E \\in F$** (donc $F \\neq \\emptyset$) ; $\\quad$ 2) **$\\forall u, v \\in F,\\; \\forall \\alpha, \\beta \\in \\mathbb{K},\\; \\alpha u + \\beta v \\in F$**.\n" +
            "• **Intersection :** L'intersection de deux SEV est toujours un SEV. *(Attention : la réunion $F_1 \\cup F_2$ n'est un SEV que si $F_1 \\subset F_2$ ou $F_2 \\subset F_1$ !)*"].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Oublier de vérifier $0_E \\in F$ pour un SEV (ex. $x + y = 1$ n'est PAS un SEV !).\n" +
          "• Confondre « famille libre » et « famille génératrice » : en dimension $n$, vérifier le cardinal $p = n$ économise la moitié du travail !",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quand dit-on que deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont linéairement indépendants ?",
          tissageEnseignant:
            "- Définir combinaison linéaire, **famille libre** (liée), **famille génératrice** ($\\text{Vect}$), **base** et **dimension finie**\n- Démontrer l'unicité des coordonnées dans une base et la règle d'or en dimension $n$ (famille libre de $n$ vecteurs = base)",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Familles libres, génératrices, bases et dimension :")}\n${green("- Indépendance linéaire et sous-espace engendré :")}\n${green("- Bases canoniques et dimension finie :")}`,
          evalEnseignant:
            "- Faire déterminer une base et la dimension d'un SEV de $\\mathbb{R}^3$ ou $M_2(\\mathbb{R})$ et décomposer un vecteur dans une base",
        }),
        tissageEvaluation: [
          `${red("Activité :")} On considère $F = \\{(x; y; z) \\in \\mathbb{R}^3 \\mid x - 2y + z = 0\\}$.` +
            ggbBlock({
              type: "geometry",
              title: "Base (e_1, e_2) d'un plan vectoriel F de R^3",
              caption: "Tout vecteur $u \\in F$ s'écrit de manière unique $u = y\\,e_1 + z\\,e_2$ ($\\dim F = 2$)",
              xRange: [-1, 4],
              yRange: [-0.8, 3.2],
              showGrid: true,
              showAxes: false,
              points: {
                O: { x: 0, y: 0, color: "#1e293b", offset: [-12, -10] },
                E1: { x: 2.2, y: 0.4, label: "e1", color: "#2563eb" },
                E2: { x: 0.8, y: 1.9, label: "e2", color: "#059669" },
                U: { x: 3.0, y: 2.3, label: "e1+e2", color: "#dc2626" },
              },
              polygons: [{ points: ["O", "E1", "U", "E2"], fill: "#dbeafe", fillOpacity: 0.3, stroke: "#64748b" }],
              vectors: [
                { from: "O", to: "E1", color: "#2563eb" },
                { from: "O", to: "E2", color: "#059669" },
                { from: "O", to: "U", color: "#dc2626" },
              ],
            }) +
            "1) En exprimant $x = 2y - z$, écrire tout $u \\in F$ sous la forme $y\\,e_1 + z\\,e_2$ ($e_1=(2;1;0), e_2=(-1;0;1)$).\n" +
            "2) Vérifier que $(e_1, e_2)$ est libre dans $\\mathbb{R}^3$, donc forme une base de $F$ ($\\dim F = 2$).",
          `${red("Application 2 :")} 1) Montrer que $B = (u_1(1;1;0), u_2(1;0;1), u_3(0;1;1))$ est une base de $\\mathbb{R}^3$ et déterminer les coordonnées de $w(3; 1; 2)$ dans $B$.\n` +
            "2) Étudier la liberté de $(1, \\cos x, \\sin x)$ dans $\\mathcal{F}(\\mathbb{R}, \\mathbb{R})$.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Familles libres, bases et dimension :")}`,
          "• **Famille libre :** $(u_1, \\dots, u_p)$ est libre ssi $\\left(\\sum_{i=1}^p \\alpha_i u_i = 0_E \\implies \\alpha_1 = \\dots = \\alpha_p = 0\\right)$. *(Sinon elle est **liée**.)*\n" +
            "• **Famille génératrice :** Tout $x \\in E$ s'écrit $\\sum_{i=1}^p \\alpha_i u_i$ *(on note $E = \\text{Vect}(u_1, \\dots, u_p)$)*.\n" +
            "• **Base :** Famille **à la fois libre et génératrice** (tout $x \\in E$ a des **coordonnées uniques**).\n" +
            "• **Dimension finie :** Toutes les bases d'un EV ont même cardinal, appelé $\\dim(E)$ : $\\dim(\\mathbb{R}^n) = n$, $\\dim(M_2(\\mathbb{R})) = 4$, $\\dim(\\mathbb{R}_n[X]) = n+1$. Dans un EV de dimension $n$, **toute famille libre (ou génératrice) de $n$ vecteurs est une base** !",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 12 : « Espaces vectoriels »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 4 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 12 : « Espaces vectoriels »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 12 : « Espaces vectoriels »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 12 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** Soit $F = \\{(x; y; z) \\in \\mathbb{R}^3 \\mid x+y+z=0 \\text{ et } 2x-y+z=0\\}$. Donner une base et la dimension de $F$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM) :")}\n` +
            "• **Exercice 2 :** Dans $M_2(\\mathbb{R})$, on considère $F = \\left\\{ M(a;b) = \\begin{pmatrix} a+b & -b \\\\ 2b & a-b \\end{pmatrix} \\mid (a;b)\\in\\mathbb{R}^2 \\right\\}$.\n" +
            "  1) Montrer que $F$ est un sous-espace vectoriel de $M_2(\\mathbb{R})$, déterminer une base $(I_2, J)$ de $F$ et $\\dim(F)$.\n" +
            "  2) Calculer $J^2$ et en déduire $A^n$ pour $A = M(1; 1)$.",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },

  // =========================================================================
  // 2SM-S2-13 : Probabilités (12h)
  // =========================================================================
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Probabilités",
    duration: "12h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer des probabilités dans un espace fini, probabilités conditionnelles et formule des probabilités totales.\n- Étudier l'indépendance d'événements et d'épreuves répétées.\n- Déterminer la loi d'une variable aléatoire (espérance, variance, écart-type) et la loi binomiale.",
    programContents:
      "- Univers fini, probabilité, équiprobabilité (réinvestissement du dénombrement : $C_n^p, A_n^p, n^p$).\n- Probabilité conditionnelle $P_A(B) = \\frac{P(A\\cap B)}{P(A)}$, arbres pondérés, formule des probabilités totales et indépendance ($P(A\\cap B) = P(A)P(B)$).\n- Variable aléatoire discrète : loi de probabilité, espérance $E(X)$, variance $V(X)$, écart-type $\\sigma(X)$.\n- Schéma de Bernoulli et **loi binomiale** $\\mathcal{B}(n; p)$ : $P(X=k) = C_n^k p^k (1-p)^{n-k}$, $E(X)=np$, $V(X)=np(1-p)$.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 2BAC SM, distinguer nettement les épreuves indépendantes (schéma de Bernoulli) des tirages successifs sans remise. Les lois continues (normale, exponentielle) ne figurent pas au programme marocain du lycée.",
    prerequisites: "- Dénombrement (1BAC SM S2).",
    extensions: "- Statistiques inférentielles et probabilités supérieures.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        title: "la séance 1",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la formule de $P(A \\cup B)$ et celle de l'équiprobabilité ?",
          tissageEnseignant:
            "- Consolider espace probabilisé fini, équiprobabilité $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ et formules ensemblistes\n- Définir probabilité conditionnelle $P_A(B)$, arbres pondérés, formule des **probabilités totales** et **indépendance** de deux événements",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Probabilité sur un univers fini et équiprobabilité :")}\n${red("II. Probabilité conditionnelle, probabilités totales et indépendance :")}`,
          evalEnseignant:
            "- Faire traiter un tirage simultané / successif dans une urne puis un arbre pondéré à deux niveaux (test / deux urnes)",
        }),
        tissageEvaluation: [`${red("Activité :")} Une boîte $U_1$ contient $3$ boules rouges et $2$ noires ; une boîte $U_2$ contient $2$ rouges et $4$ noires. On choisit $U_1$ avec probabilité $\\frac{1}{3}$ (ou $U_2$ avec $\\frac{2}{3}$), puis on tire une boule.` +
            ggbBlock({
              type: "tree",
              title: "Arbre pondéré — Choix d'une urne (U1 / U2)",
              caption: "Probabilités totales : $P(R) = \\frac{1}{3}\\cdot\\frac{3}{5} + \\frac{2}{3}\\cdot\\frac{2}{6} = \\frac{19}{45}$",
              root: {
                label: "Tirage",
                children: [
                  {
                    label: "U1",
                    prob: "1/3",
                    color: "#2563eb",
                    children: [
                      { label: "R", prob: "3/5", color: "#dc2626" },
                      { label: "N", prob: "2/5", color: "#475569" },
                    ],
                  },
                  {
                    label: "U2",
                    prob: "2/3",
                    color: "#7c3aed",
                    children: [
                      { label: "R", prob: "1/3", color: "#dc2626" },
                      { label: "N", prob: "2/3", color: "#475569" },
                    ],
                  },
                ],
              },
            }) +
            "1) Dresser l'arbre pondéré et calculer $P(R)$ par la formule des probabilités totales.\n" +
            "2) Sachant que la boule tirée est rouge, quelle est la probabilité qu'elle provienne de $U_1$ ?"].join("<br><br>"),
        cours: [`${red("I. Probabilité et équiprobabilité :")}`,
          "• $0 \\le P(A) \\le 1$, $P(\\Omega) = 1$, $P(\\emptyset) = 0$, $P(\\bar{A}) = 1 - P(A)$, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.\n" +
            "• **Équiprobabilité :** $P(A) = \\frac{\\text{card}(A)}{\\text{card}(\\Omega)}$ *(réinvestissement de $n^p, A_n^p, C_n^p$)*."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 1 :")} Une urne contient $4$ boules blanches et $3$ rouges. On tire simultanément $3$ boules.\n` +
            "Calculer la probabilité d'avoir : $A$ « $3$ blanches » ; $B$ « au moins une rouge » ; et vérifier si deux événements donnés sont indépendants."].join("<br><br>"),
        cours: [`${red("II. Conditionnement, probabilités totales et indépendance :")}`,
          "• **Probabilité conditionnelle ($P(A) > 0$) :** $P_A(B) = \\frac{P(A \\cap B)}{P(A)} \\iff P(A \\cap B) = P(A)\\cdot P_A(B)$.\n" +
            "• **Formule des probabilités totales :** Si $(A_1, \\dots, A_k)$ est une partition de $\\Omega$, alors **$P(B) = \\sum_{i=1}^k P(A_i)\\cdot P_{A_i}(B)$**.\n" +
            "• **Indépendance :** $A$ et $B$ sont indépendants ssi **$P(A \\cap B) = P(A)\\cdot P(B)$** *(ou $P_A(B) = P(B)$)*."].join("<br><br>"),
        notes: `${red("Erreurs fréquentes :")}\n` +
          "• Confondre **événements incompatibles** ($A \\cap B = \\emptyset$) et **événements indépendants** ($P(A \\cap B) = P(A)P(B)$).\n" +
          "• Confondre $P_A(B)$ et $P_B(A)$ : toujours écrire $P(A \\cap B) = P(A)\\cdot P_A(B)$ avant d'inverser.",
      },
      {
        id: "session-3",
        title: "la séance 3",
        duration: "2 h",
        kind: "seance",
        planification: makePlanif({
          warmup: "- Quelle est la différence entre loi d'une V.A. tirée sans remise et loi binomiale ?",
          tissageEnseignant:
            "- Définir variable aléatoire discrète $X$, loi de probabilité ($\\sum p_i = 1$), espérance $E(X)$, variance $V(X) = E(X^2) - [E(X)]^2$ et écart-type $\\sigma(X)$\n- Étudier le schéma de Bernoulli et démontrer les formules de la **loi binomiale** $\\mathcal{B}(n; p)$",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("III. Variables aléatoires discrètes ($E(X), V(X), \\sigma(X)$) :")}\n${red("IV. Schéma de Bernoulli et loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          evalEnseignant:
            "- Faire déterminer la loi d'une V.A., calculer $(E, V, \\sigma)$ et reconnaître une loi binomiale",
        }),
        tissageEvaluation: [`${red("Activité :")} On lance $4$ fois de suite une pièce truquée donnant Pile avec probabilité $p = \\frac{1}{3}$. Soit $X$ le nombre de Pile obtenus.` +
            ggbBlock({
              type: "chart",
              chartType: "bar",
              title: "Distribution de la loi binomiale B(4 ; 1/3)",
              caption: "Probabilités $P(X=k)$ pour $k\\in\\{0,1,2,3,4\\}$ : $E(X) = \\frac{4}{3} \\approx 1{,}33$",
              labels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              values: [0.1975, 0.3951, 0.2963, 0.0988, 0.0123],
              xLabel: "Nombre de succès k",
              yLabel: "P(X = k)",
              color: "#2563eb",
            }) +
            "1) Identifier la loi de $X$ et calculer $P(X = k)$ pour $k \\in \\{0, 1, 2, 3, 4\\}$.\n" +
            "2) Vérifier que $\\sum_{k=0}^4 P(X=k) = 1$ (binôme de Newton) et calculer $E(X)$."].join("<br><br>"),
        cours: [`${red("III. Variable aléatoire discrète :")}`,
          "• **Loi de probabilité :** ensemble des couples $(x_i ; p_i = P(X = x_i))$ avec $\\sum_{i=1}^m p_i = 1$.\n" +
            "• **Espérance mathématique :** $E(X) = \\sum_{i=1}^m x_i p_i$. *(Linéarité : $E(aX+b) = aE(X)+b$.)*\n" +
            "• **Variance & Écart-type :** $V(X) = E(X^2) - [E(X)]^2 = \\left(\\sum x_i^2 p_i\\right) - [E(X)]^2$ ; $\\sigma(X) = \\sqrt{V(X)}$ *(et $V(aX+b) = a^2 V(X)$)*."].join("<br><br>"),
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
        tissageEvaluation: [`${red("Application 2 :")} Une urne contient $3$ boules numérotées $1$ et $2$ boules numérotées $2$. On tire simultanément $2$ boules et soit $X$ la somme des numéros tirés.\n` +
            "Donner la loi de probabilité de $X$, puis calculer $E(X)$, $V(X)$ et $\\sigma(X)$."].join("<br><br>"),
        cours: [`${red("IV. Loi binomiale $\\mathcal{B}(n; p)$ :")}`,
          "• En répétant $n$ épreuves de Bernoulli **identiques et indépendantes** de succès $p$, le nombre de succès $X$ suit **$\\mathcal{B}(n; p)$** :\n" +
            "$$\\forall k \\in \\{0, \\dots, n\\},\\quad P(X = k) = C_n^k\\, p^k\\, (1 - p)^{n - k} \\qquad ; \\qquad E(X) = np \\quad ; \\quad V(X) = np(1 - p)$$"].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        "- Consacrer 4 h aux exercices de la série N° 13 : « Probabilités »",
        "4 h",
        "Séances d’exercices (2 × 2 h)",
        [
          {
            etape: "Séance 5 (2 h)",
            apprenant: "- Traiter individuellement les exercices d'application directe de la série\n- Présenter les résultats et corriger les erreurs au tableau",
            methodologie: "Individuelle / Collectif",
            enseignant: "- Proposer et accompagner la résolution des exercices d'application directe de la série N° 13 : « Probabilités »\n- Vérifier la maîtrise des définitions et propriétés de base",
          },
          {
            etape: "Séance 6 (2 h)",
            apprenant: "- Revoir les points mal assimilés et refaire les exercices types ciblés\n- Poser des questions de clarification",
            methodologie: "Différenciée / Collectif",
            enseignant: "- Organiser une séance de soutien et remédiation à partir de la série N° 13 : « Probabilités »\n- Préparer les apprenants à l'évaluation sommative",
          },
          {
            etape: "Exercices types",
            apprenant: "- Exemples d'exercices extraits de la série N° 13 (support complémentaire)",
            methodologie: "Individuelle / Collectif",
            enseignant: [
          `${red("1. Exercices d'application directe :")}\n` +
            "• **Exercice 1 :** $X$ suit $\\mathcal{B}(6; 0{,}25)$. Calculer $P(X = 0)$, $P(X \\ge 1)$, $E(X)$ et $\\sigma(X)$.",
          `${red("2. Exercices d'entraînement & Synthèse (Type National SM) :")}\n` +
            "• **Exercice 2 :** Une urne contient $5$ boules blanches (numérotées $0,0,1,1,2$) et $3$ boules noires ($0,1,2$). On tire **simultanément** $3$ boules.\n" +
            "  1) Calculer la probabilité des événements : $A$ « obtenir $3$ boules de même couleur » et $B$ « le produit des numéros est nul ».\n" +
            "  2) Soit $X$ le nombre de boules blanches tirées : donner la loi de $X$ et $E(X)$.\n" +
            "  3) On répète cette épreuve $4$ fois de suite avec remise. Quelle est la probabilité d'obtenir l'événement $A$ au moins une fois ?",
        ].join("<br><br>"),
          }
        ]
      ),
    ],
  },
];
