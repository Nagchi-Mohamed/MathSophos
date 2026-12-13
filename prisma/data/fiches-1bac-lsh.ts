import { EducationalLevel } from "@prisma/client";
import {
  FicheSeedRecord,
  TOOLS_LYCEE,
  ggbBlock,
  makeExercicesSession,
  makePlanif,
  red,
} from "./fiche-helpers";

const LEVEL = EducationalLevel.LYCEE_1BAC;
const STREAM = "LETTRES_HUMAINES";
const TEXTBOOK = "Manuel officiel 1BAC Lettres";

export const FICHES_1BAC_LSH: FicheSeedRecord[] = [
  // 1LSH-S1-01
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Notions de logique",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Reconnaître une proposition et déterminer sa valeur de vérité.\n- Utiliser la négation, la conjonction (« et »), la disjonction (« ou »), l'implication (« $\\implies$ »), l'équivalence (« $\\iff$ ») et les quantificateurs simples ($\\forall, \\exists$).",
    programContents:
      "- Propositions et valeurs de vérité.\n- Opérations logiques : négation, conjonction, disjonction, implication et équivalence.\n- Quantificateurs $\\forall$ et $\\exists$ et négation d'énoncés simples.",
    pedagogicalGuidelines: "Rester très concret et accessible sans technicité algébrique lourde ni raisonnement par récurrence complexe.",
    prerequisites: "- Calcul numérique et comparaisons (TC Lettres).",
    extensions: "- Équations, inéquations et analyse (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Partir d'énoncés simples du quotidien et des mathématiques pour définir proposition, tables de vérité et négation des connecteurs et quantificateurs.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Proposition et opérations logiques :")}\n${red("2) Quantificateurs $\\forall$ et $\\exists$ :")}`,
          evalEnseignant: "- Proposer des tables de vérité simples, valeurs de vérité et négations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Dire si chacun des énoncés est vrai ou faux, puis écrire sa négation : « $2 + 3 = 5$ et $4 < 1$ » ; « $\\forall x \\in \\mathbb{R},\\; x^2 \\ge 0$ » ; « $\\exists x \\in \\mathbb{R},\\; 2x - 6 = 0$ ».`,
          `${red("Application :")} Écrire en utilisant $\\forall$ ou $\\exists$, puis donner la négation : « Tout nombre réel positif est supérieur à $-1$ » ; « Il existe un entier naturel pair premier ».`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Connecteurs logiques :")}`,
          "• **Négation ($\\overline{P}$) :** vraie ssi $P$ est fausse.\n" +
            "• **Conjonction ($P \\land Q$) :** vraie ssi $P$ et $Q$ sont vraies ; **Disjonction ($P \\lor Q$) :** vraie si au moins une est vraie.\n" +
            "• **Implication ($P \\implies Q$) :** fausse uniquement si $P$ est vraie et $Q$ fausse.",
          `${red("2) Quantificateurs :")}`,
          "La négation de « $\\forall x \\in E, P(x)$ » est « $\\exists x \\in E, \\overline{P(x)}$ », et réciproquement.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices de type Régional sur la valeur de vérité, les tables et la négation de propositions quantifiées."),
    ],
  },

  // 1LSH-S1-02
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Calcul numérique et pourcentages",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre des problèmes de proportionnalité directe et inverse et des problèmes d'échelles.\n- Calculer des pourcentages, taux d'évolution et pourcentages successifs à l'aide des coefficients multiplicateurs.",
    programContents:
      "- Proportionnalité directe et inverse ; quatrième proportionnelle.\n- Échelles.\n- Pourcentages, variations relatives et coefficients multiplicateurs ($1 \\pm \\frac{t}{100}$).",
    pedagogicalGuidelines: "Préparer directement les élèves aux exercices contextualisés de l'Examen Régional 1BAC Lettres.",
    prerequisites: "- Calcul numérique dans $\\mathbb{R}$ (TC Lettres).",
    extensions: "- Suites numériques et statistiques (1BAC LSH).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Travailler sur des situations concrètes de partages, échelles et variations de prix/populations.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Proportionnalité et échelles :")}\n${red("2) Pourcentages et évolutions successives :")}`,
          evalEnseignant: "- Proposer des problèmes de soldes, remises successives et évolutions démographiques.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un manuel coûte $80\\text{ DH}$. Son prix subit une baisse de $15\\%$ suivie d'une hausse de $10\\%$. Calculer le nouveau prix et le taux d'évolution global.`,
          `${red("Application :")} 1) Trois amis se partagent $6\\,000\\text{ DH}$ proportionnellement à $2$, $3$ et $5$. Quelle est la part de chacun ?\n` +
            "2) Après une remise de $20\\%$, un ordinateur coûte $4\\,000\\text{ DH}$. Quel était son prix initial ?",
        ].join("<br><br>"),
        cours: [
          `${red("1) Proportionnalité :")}`,
          "• Quatrième proportionnelle : $\\frac{a}{b} = \\frac{c}{x} \\implies x = \\frac{bc}{a}$.\n" +
            "• Proportionnalité inverse : le produit $x \\cdot y = k$ reste constant.",
          `${red("2) Pourcentages :")}`,
          "• Augmenter de $t\\%$ revient à multiplier par **$1 + \\frac{t}{100}$**.\n" +
            "• Diminuer de $t\\%$ revient à multiplier par **$1 - \\frac{t}{100}$**.\n" +
            "• **Pour retrouver la valeur initiale :** on divise le prix final par le coefficient multiplicateur.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices extraits d'annales du Régional 1BAC Lettres (démographie, commerce, partages)."),
    ],
  },

  // 1LSH-S1-03
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Équations, inéquations et systèmes",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Résoudre des équations et inéquations du 1er et du 2nd degré dans $\\mathbb{R}$ (discriminant $\\Delta$, signe du trinôme).\n- Résoudre un système de 2 équations du 1er degré à 2 inconnues et résoudre un problème concret par mise en équation ou en système.",
    programContents:
      "- Équations et inéquations du 1er degré ; signe de $ax + b$.\n- Équation du 2nd degré $ax^2 + bx + c = 0$ ($\\Delta = b^2 - 4ac$), factorisation et signe du trinôme.\n- Systèmes linéaires à 2 inconnues et problèmes concrets.",
    pedagogicalGuidelines: "Privilégier les applications directes et la mise en équation sans paramètres complexes.",
    prerequisites: "- Équations, inéquations et systèmes (TC Lettres).",
    extensions: "- Étude de fonctions (1BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider la résolution des équations et inéquations du 2nd degré par le discriminant $\\Delta$ et le tableau de signe.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Équations et inéquations du 2nd degré :")}`,
          evalEnseignant: "- Proposer des équations et inéquations quadratiques directes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $x^2 - 7x + 10 = 0$, dresser le tableau de signe de $x^2 - 7x + 10$ et résoudre $x^2 - 7x + 10 < 0$.`,
          `${red("Application :")} Résoudre : $a)\\; 2x^2 - 5x - 3 = 0$ ; $b)\\; -x^2 + 4x - 4 \\le 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Discriminant $\\Delta = b^2 - 4ac$ et signe du trinôme :")}`,
          "• $\\Delta > 0$ : $x_1 = \\frac{-b-\\sqrt{\\Delta}}{2a}$, $x_2 = \\frac{-b+\\sqrt{\\Delta}}{2a}$ ; signe contraire de $a$ entre $x_1$ et $x_2$, signe de $a$ à l'extérieur.\n" +
            "• $\\Delta = 0$ : $x_0 = -\\frac{b}{2a}$ ; toujours du signe de $a$. • $\\Delta < 0$ : aucune racine réelle, toujours du signe de $a$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Consolider la résolution des systèmes $2\\times 2$ (substitution, combinaison, déterminant) sur des problèmes du Régional.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("2) Systèmes de deux équations à deux inconnues :")}`,
          evalEnseignant: "- Proposer deux systèmes $2\\times 2$ et un problème concret à deux inconnues.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Résoudre $\\begin{cases} x + y = 35 \\\\ 2x + 4y = 94 \\end{cases}$ puis traduire un problème de billets ou de places de cinéma.`,
          `${red("Application :")} Un libraire vend $3$ cahiers et $2$ stylos pour $34\\text{ DH}$, et $5$ cahiers et $3$ stylos pour $55\\text{ DH}$. Trouver le prix de chaque article.`,
        ].join("<br><br>"),
        cours: [
          `${red("2) Systèmes linéaires $2\\times 2$ :")}`,
          "Pour $\\begin{cases} ax+by=c \\\\ a'x+b'y=c' \\end{cases}$, si $\\Delta = ab' - a'b \\neq 0$, le système admet un unique couple solution $(x;y)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices d'annales du Régional sur le 2nd degré et les systèmes."),
    ],
  },

  // 1LSH-S1-04
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 1,
    lessonTitle: "Les suites numériques",
    duration: "8h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les premiers termes d'une suite.\n- Reconnaître et caractériser une suite arithmétique ($u_{n+1} - u_n = r$) ou géométrique ($v_{n+1} = q v_n$).\n- Calculer le terme général et la somme de $n$ termes consécutifs.",
    programContents:
      "- Généralités sur les suites numériques.\n- Suites arithmétiques : définition, $u_n = u_p + (n-p)r$, somme des termes.\n- Suites géométriques : définition, $v_n = v_p q^{n-p}$, somme des termes.",
    pedagogicalGuidelines: "Insister sur les exercices types de l'Examen Régional. Les limites de suites et le raisonnement par récurrence formel sont hors programme.",
    prerequisites: "- Calcul numérique et pourcentages (1BAC LSH).",
    extensions: "- Applications économiques et démographiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter le vocabulaire des suites, puis étudier en détail les suites arithmétiques (terme général et somme).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Généralités :")}\n${red("2) Suites arithmétiques :")}`,
          evalEnseignant: "- Proposer des exercices directs de vérification de suite arithmétique et calcul de somme.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $(u_n)$ définie par $u_n = 3n + 2$. Calculer $u_0, u_1, u_2$ puis $u_{n+1} - u_n$. Conclure et calculer $u_0 + u_1 + \\dots + u_{10}$.`,
          `${red("Application :")} Soit $(u_n)$ arithmétique de raison $r = 5$ et $u_0 = -4$. Calculer $u_{20}$ et $S = u_0 + \\dots + u_{20}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Suite arithmétique :")}`,
          "• $u_{n+1} - u_n = r$ (constante). • **Terme général :** $u_n = u_0 + nr$ (ou $u_n = u_p + (n-p)r$).\n" +
            "• **Somme :** $u_p + \\dots + u_n = (n - p + 1) \\times \\frac{u_p + u_n}{2}$.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Étudier les suites géométriques (terme général et somme) et traiter un exercice complet de type Régional avec suite auxiliaire.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Suites géométriques :")}`,
          evalEnseignant: "- Proposer un problème complet du Régional avec $v_n = u_n - a$.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une population de $20\\,000$ habitants augmente de $3\\%$ par an. On note $P_n$ la population après $n$ années ($P_0 = 20000$). Exprimer $P_{n+1}$ en fonction de $P_n$, puis $P_n$ en fonction de $n$.`,
          `${red("Application :")} Soit $(v_n)$ géométrique telle que $v_0 = 3$ et $q = 2$. Calculer $v_5$ et $v_0 + v_1 + \\dots + v_5$.`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Suite géométrique :")}`,
          "• $v_{n+1} = q \\cdot v_n$. • **Terme général :** $v_n = v_0 \\cdot q^n$ (ou $v_n = v_p \\cdot q^{n-p}$).\n" +
            "• **Somme ($q \\neq 1$) :** $v_p + \\dots + v_n = v_p \\times \\frac{1 - q^{n-p+1}}{1 - q}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices d'annales du Régional 1BAC Lettres sur les suites arithmétiques et géométriques."),
    ],
  },

  // 1LSH-S2-05
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dénombrement",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Utiliser un arbre de choix pour dénombrer des situations simples.\n- Calculer $n!$, $A_n^p$ et $C_n^p$ et les appliquer aux tirages successifs (avec/sans remise) et aux tirages simultanés.",
    programContents:
      "- Principe général du dénombrement et arbres de choix.\n- Tirages successifs avec remise ($n^p$) et sans remise ($A_n^p$), permutations ($n!$).\n- Tirages simultanés et combinaisons ($C_n^p$).",
    pedagogicalGuidelines: "Privilégier les situations concrètes (tirages de boules/jetons, codes). La formule du binôme de Newton est hors programme.",
    prerequisites: "- Calcul numérique (1BAC LSH).",
    extensions: "- Notions de probabilités.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Présenter l'arbre de choix puis distinguer clairement les trois modèles de tirage ($n^p$, $A_n^p$, $C_n^p$).",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Principe du dénombrement, $n^p$, $A_n^p$, $n!$ et $C_n^p$ :")}`,
          evalEnseignant: "- Proposer des exercices de tirage d'urnes (boules rouges et vertes).",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une urne contient $4$ boules blanches et $3$ boules noires. On tire $2$ boules : 1) simultanément ; 2) successivement sans remise ; 3) successivement avec remise. Calculer le nombre de tirages possibles dans chaque cas.`,
          `${red("Application :")} Combien de tirages simultanés de $3$ boules parmi les $7$ contiennent : a) $2$ blanches et $1$ noire ; b) $3$ boules de même couleur ?`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Formules usuelles de dénombrement ($p \\le n$) :")}`,
          "• **Avec ordre et avec remise :** $n^p$.\n" +
            "• **Avec ordre et sans remise :** $A_n^p = n(n-1)\\dots(n-p+1) = \\frac{n!}{(n-p)!}$ (et $A_n^n = n!$, avec $0!=1$).\n" +
            "• **Simultané (sans ordre, sans remise) :** $C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices types du Régional sur les urnes, codes et comités."),
    ],
  },

  // 1LSH-S2-06
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Limites des fonctions",
    duration: "6h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer les limites en $\\pm\\infty$ et en un réel $x_0$ des fonctions polynômes (degré $\\le 3$) et des fonctions homographiques $\\frac{ax+b}{cx+d}$.\n- Déterminer les asymptotes horizontales et verticales d'une courbe.",
    programContents:
      "- Limite d'un polynôme en un point et en $\\pm\\infty$.\n- Limite d'une fonction homographique en $\\pm\\infty$ et au point interdit $x_0 = -\\frac{d}{c}$ (à droite et à gauche).\n- Asymptotes horizontales et verticales.",
    pedagogicalGuidelines: "Se limiter aux polynômes de degré $\\le 3$ et fonctions homographiques. Les fonctions irrationnelles, trigonométriques et asymptotes obliques sont hors programme.",
    prerequisites: "- Généralités sur les fonctions (TC Lettres).",
    extensions: "- Dérivabilité et étude de fonctions (1BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Établir la règle du terme dominant en $\\pm\\infty$ et les limites infinies $\\frac{k}{0^\\pm}$ aux bornes interdites, avec interprétation asymptotique.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Limites de polynômes et fonctions homographiques :")}\n${red("2) Asymptotes horizontales et verticales :")}`,
          evalEnseignant: "- Proposer des calculs de limites aux bornes de $D_f$ et l'identification des asymptotes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{2x + 1}{x - 3}$. Calculer les limites de $f$ en $-\\infty$, $+\\infty$, $3^+$ et $3^-$.`,
          `${red("Application :")} Calculer $\\lim_{x\\to -\\infty} (-x^3 + 4x + 1)$, $\\lim_{x\\to +\\infty} \\frac{4x - 5}{2x + 1}$ et $\\lim_{x\\to (-1/2)^+} \\frac{4x - 5}{2x + 1}$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Limites usuelles :")}`,
          "• En $\\pm\\infty$, un polynôme $ax^3+bx^2+cx+d$ a même limite que $ax^3$.\n" +
            "• Pour $f(x) = \\frac{ax+b}{cx+d}$ : $\\lim_{x\\to \\pm\\infty} f(x) = \\frac{a}{c}$ (asymptote horizontale $y = \\frac{a}{c}$), et en $x_0 = -\\frac{d}{c}$, les limites à droite et à gauche valent $\\pm\\infty$ selon le signe du dénominateur (asymptote verticale $x = x_0$).",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer des exercices préparatoires à l'étude de fonctions du Régional."),
    ],
  },

  // 1LSH-S2-07
  {
    gradeLevel: LEVEL,
    stream: STREAM,
    semester: 2,
    lessonTitle: "Dérivabilité et étude de fonctions",
    duration: "10h",
    textbook: TEXTBOOK,
    capacities:
      "- Calculer la dérivée d'un polynôme de degré $\\le 3$ et d'une fonction homographique $\\frac{ax+b}{cx+d}$.\n- Déterminer l'équation de la tangente en un point $x_0$.\n- Étudier le signe de $f'(x)$, dresser le tableau de variations, déterminer les extrema et tracer la courbe représentative.",
    programContents:
      "- Nombre dérivé en $a$ et équation de la tangente.\n- Fonctions dérivées des polynômes et fonctions homographiques.\n- Signe de $f'$, tableau de variations et extrema.\n- Représentation graphique.",
    pedagogicalGuidelines: "Conforme au Cadre de Référence de l'Examen Régional 1BAC Lettres. Les fonctions $\\ln$, $\\exp$ et trigonométriques sont hors programme.",
    prerequisites: "- Limites des fonctions (1BAC LSH S2).",
    extensions: "- Culture mathématique générale.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Calculer $f'(x)$ pour les polynômes et quotients $\\frac{u}{v}$, déterminer les tangentes et relier signe de $f'$ et sens de variation.",
          tracesEnseignant: `- Présenter le cours :\n${red("1) Dérivées et équation de la tangente :")}\n${red("2) Signe de $f'(x)$ et tableau de variations :")}`,
          evalEnseignant: "- Proposer des calculs de dérivées, tangentes et tableaux de variations.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 - 3x + 2$. Calculer $f'(x)$, étudier son signe sur $\\mathbb{R}$, dresser le tableau de variations et écrire l'équation de la tangente en $x_0 = 0$.`,
          `${red("Application :")} Calculer $g'(x)$ pour $g(x) = \\frac{2x - 1}{x + 1}$ ($x \\neq -1$) et en déduire la monotonie de $g$.`,
        ].join("<br><br>"),
        cours: [
          `${red("1) Dérivées et tangente :")}`,
          "• $(x^n)' = nx^{n-1}$ ; $(ax+b)' = a$ ; $(c)' = 0$ ; $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$.\n" +
            "• Tangente en $a$ : $y = f'(a)(x - a) + f(a)$.",
          `${red("2) Signe de $f'$ et variations :")}`,
          "Si $f'(x) > 0$ sur $I$, $f$ est strictement croissante ; si $f'(x) < 0$ sur $I$, $f$ est strictement décroissante.",
        ].join("<br><br>"),
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          tissageEnseignant: "- Conduire l'étude complète d'un polynôme de degré 3 puis d'une hyperbole homographique jusqu'au tracé final.",
          tracesEnseignant: `- Présenter la suite du cours :\n${red("3) Tracé de la courbe représentative :")}`,
          evalEnseignant: "- Faire tracer une cubique et une homographique avec asymptotes.",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Tracer la courbe de $f(x) = x^3 - 3x + 2$ sur $[-2{,}5; 2{,}5]$ en plaçant les tangentes horizontales aux extrema.` +
            ggbBlock({
              type: "plot",
              caption: "Courbe de f(x) = x^3 - 3x + 2 et ses extrema en (-1;4) et (1;0)",
              xMin: -3,
              xMax: 3,
              yMin: -3,
              yMax: 6,
              grid: true,
              functions: [{ expr: "x^3 - 3*x + 2", label: "Cf", color: "#2563eb" }],
              points: [
                { x: -1, y: 4, label: "Max(-1;4)", color: "#dc2626" },
                { x: 1, y: 0, label: "Min(1;0)", color: "#16a34a" },
              ],
            }),
          `${red("Application :")} Étudier et tracer $h(x) = \\frac{2x - 1}{x - 2}$ (domaine, limites, asymptotes $x=2$ et $y=2$, tableau de variations, points d'intersection avec les axes).`,
        ].join("<br><br>"),
        cours: [
          `${red("3) Étapes de l'étude complète (Examen Régional) :")}`,
          "1) Domaine $D_f$ ; 2) Limites aux bornes (et asymptotes pour les homographiques) ; 3) Calcul et signe de $f'(x)$, tableau de variations ; 4) Intersections avec les axes et tangente ; 5) Construction de $(C_f)$.",
        ].join("<br><br>"),
      },
      makeExercicesSession("- Proposer deux sujets complets d'annales du Régional 1BAC Lettres (une cubique et une homographique)."),
    ],
  },
];
