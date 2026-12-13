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
const STREAM = "LETTRES_HUMAINES";
const TEXTBOOK = "Manuel officiel 1BAC Lettres";

export const FICHES_1BAC_LSH: FicheSeedRecord[] = [
  // =========================================================================
  // 1LSH-S1-01 : Notions de logique (6h)
  // =========================================================================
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
      "- Propositions et fonctions propositionnelles.\n- Quantificateurs simples ($\\forall, \\exists$) et négation.\n- Connecteurs logiques de base : négation, conjonction ($\\land$), disjonction ($\\lor$), implication ($\\implies$) et équivalence ($\\iff$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC Lettres et Sciences Humaines, rester strictement accessible : privilégier la compréhension linguistique et mathématique des connecteurs et de la négation sur des phrases simples et des calculs élémentaires, sans tables de vérité théoriques ni raisonnements abstraits complexes (pas d'absurde ni de récurrence difficile).",
    prerequisites: "- Calcul numérique et comparaisons (TC Lettres).",
    extensions: "- Équations/systèmes et raisonnement rigoureux dans les autres chapitres de 1BAC et 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Parmi les phrases suivantes, lesquelles peut-on qualifier de vraies ou de fausses : « $5 > 3$ », « Bonjour ! », « $x + 1 = 4$ » ?",
          tissageEnseignant:
            "- Distinguer proposition et fonction propositionnelle\n- Introduire les deux quantificateurs $\\forall$ (« pour tout ») et $\\exists$ (« il existe au moins un ») et leur négation",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Propositions et quantificateurs :")}`,
          evalEnseignant: "- Faire donner la valeur de vérité et la négation de phrases quantifiées simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Déterminer si chaque proposition est vraie ou fausse, puis écrire sa négation :\n` +
            "1) « Pour tout réel $x$, $x^2 \\ge 0$ » ;\n" +
            "2) « Il existe un entier naturel $n$ tel que $n + 5 = 2$ » ;\n" +
            "3) « Tous les nombres premiers sont impairs ».",
        ].join("<br><br>"),
        cours: [
          `${red("I. Propositions et quantificateurs :")}`,
          `${green("1) Définitions :")} Une **proposition** est un énoncé qui est soit vrai ($V$), soit faux ($F$). Une **fonction propositionnelle** contient une variable $x$ et devient une proposition lorsqu'on quantifie $x$ :\n` +
            "• **$\\forall x \\in E,\\; P(x)$** (« pour tout $x$ dans $E$... ») ; sa négation est **$\\exists x \\in E,\\; \\overline{P(x)}$**.\n" +
            "• **$\\exists x \\in E,\\; P(x)$** (« il existe au moins un $x$ dans $E$... ») ; sa négation est **$\\forall x \\in E,\\; \\overline{P(x)}$**.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle différence de sens entre « $x > 0$ et $y > 0$ » et « $x > 0$ ou $y > 0$ » ?",
          tissageEnseignant:
            "- Présenter les connecteurs « et », « ou », « $\\implies$ » et « $\\iff$ » sur des exemples concrets\n- Donner les règles simples de négation et de résolution d'équations par équivalences",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Connecteurs logiques de base :")}`,
          evalEnseignant: "- Vérifier que les élèves savent utiliser $\\implies$ et $\\iff$ dans la résolution d'équations simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Compléter avec le symbole convenable ($\\implies$, $\\Longleftarrow$ ou $\\iff$) :\n` +
            "• $x = 3 \\quad \\dots \\quad x^2 = 9$ ; $\\qquad$ • $2x - 6 = 0 \\quad \\dots \\quad x = 3$.\n" +
            "2) Donner la négation de : « $x > 2$ et $x < 5$ », puis de « $x = 0$ ou $x = 1$ ».",
        ].join("<br><br>"),
        cours: [
          `${red("II. Connecteurs logiques :")}`,
          `${green("Les 5 opérations de base :")}\n` +
            "• **Négation ($\overline{P}$) :** vraie si $P$ est fausse.\n" +
            "• **Conjonction ($P \\text{ et } Q$) :** vraie seulement si $P$ et $Q$ sont toutes deux vraies. Sa négation est ($\\overline{P} \\text{ ou } \\overline{Q}$).\n" +
            "• **Disjonction ($P \\text{ ou } Q$) :** vraie dès que l'une au moins est vraie. Sa négation est ($\\overline{P} \\text{ et } \\overline{Q}$).\n" +
            "• **Implication ($P \\implies Q$) :** « si $P$ alors $Q$ ». **Équivalence ($P \\iff Q$) :** $P \\implies Q$ et $Q \\implies P$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Donner la valeur de vérité de : $(3+2=5) \\text{ et } (4<1)$ ; $(3+2=5) \\text{ ou } (4<1)$ ; $(-2)^2 = 4$.`,
          `${blue("Exercice 2 :")} Nier : « $(\\forall x \\in \\mathbb{R}),\\; x + 1 > 0$ » et « $x \\ge 1 \\text{ ou } x \\le -2$ ».`,
          `${blue("Exercice 3 :")} Montrer par un contre-exemple que « $\\forall x \\in \\mathbb{R},\\; x^2 \\ge x$ » est fausse.`,,
          `${red("Points de vigilance :")} ` + "- Rester concret et éviter la logique formelle ou le raisonnement par récurrence.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S1-02 : Calcul numérique et pourcentages (6h)
  // =========================================================================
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
      "- Proportionnalité directe et proportionnalité inverse ; règle de trois et partage proportionnel.\n- Échelles des cartes et plans.\n- Pourcentages : fraction d'une quantité, augmentation/diminution de $t\\%$ (coefficient multiplicateur $1 \\pm \\frac{t}{100}$), évolutions successives et évolution réciproque.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, ancrer ce chapitre dans des situations de la vie quotidienne, de l'histoire-géographie (échelles, démographie) et de la gestion (remises, TVA, évolutions).",
    prerequisites: "- Calcul numérique dans $\\mathbb{R}$ (TC Lettres).",
    extensions: "- Suites numériques (intérêts/évolutions répétées) et statistiques.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Un plan est à l'échelle $1/200\\,000$. Que représente $3\\text{ cm}$ sur le plan ?",
          tissageEnseignant:
            "- Consolider proportionnalité directe ($\frac{y}{x}=k$) et inverse ($x\\cdot y = k$)\n- Traiter le partage proportionnel et les calculs d'échelles",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Proportionnalité et échelles :")}`,
          evalEnseignant: "- Faire résoudre un partage proportionnel et un calcul de distance réelle",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Sur une carte à l'échelle $\\frac{1}{500\\,000}$, deux villes sont distantes de $14\\text{ cm}$. Quelle est la distance réelle en km ?\n` +
            "2) Un héritage de $120\\,000\\text{ DH}$ est partagé proportionnellement aux âges de trois enfants : $10$, $14$ et $16$ ans. Calculer la part de chacun.\n" +
            "3) $6$ ouvriers réalisent un travail en $10$ jours. Combien de jours mettront $15$ ouvriers au même rythme ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Proportionnalité directe, inverse et échelles :")}`,
          `${green("1) Proportionnalité :")}\n` +
            "• Deux grandeurs $x$ et $y$ sont **directement proportionnelles** si $\\frac{y}{x} = k$ ($y = kx$).\n" +
            "• Elles sont **inversement proportionnelles** si le produit $x \\times y = k$ reste constant.\n" +
            "• **Partage proportionnel :** partager $S$ proportionnellement à $a, b, c$ donne $\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c} = \\frac{S}{a+b+c}$.",
          `${green("2) Échelle :")} $E = \\frac{\\text{dimension sur le plan}}{\\text{dimension réelle}}$ (dans la même unité).`,
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Un article à $200\\text{ DH}$ baisse de $20\\%$ puis augmente de $20\\%$. Retrouve-t-on $200\\text{ DH}$ ?",
          tissageEnseignant:
            "- Introduire le coefficient multiplicateur $CM = 1 + \\frac{t}{100}$ (ou $1 - \\frac{t}{100}$)\n- Calculer le taux global d'évolutions successives ($CM_{\\text{global}} = CM_1 \\times CM_2$) et le taux réciproque",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Pourcentages et évolutions successives :")}`,
          evalEnseignant: "- Faire calculer des prix avant/après remise et un taux d'évolution global",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Un produit passe de $400\\text{ DH}$ à $460\\text{ DH}$. Calculer le taux d'augmentation.\n` +
            "2) Un loyer augmente de $10\\%$ la 1ère année puis diminue de $10\\%$ la 2ème année. Calculer le taux d'évolution global.\n" +
            "3) Après une remise de $25\\%$, un livre coûte $90\\text{ DH}$. Quel était son prix initial ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Pourcentages et coefficients multiplicateurs :")}`,
          `${green("1) Taux d'évolution et coefficient multiplicateur :")}\n` +
            "• Calculer $t\\%$ d'une quantité $A$ : $A \\times \\frac{t}{100}$.\n" +
            "• Augmenter (resp. diminuer) $V_0$ de $t\\%$ revient à multiplier par **$CM = 1 + \\frac{t}{100}$** (resp. **$1 - \\frac{t}{100}$**).\n" +
            "• Taux d'évolution entre $V_0$ et $V_1$ : $t = \\frac{V_1 - V_0}{V_0} \\times 100$.",
          `${green("2) Évolutions successives :")} Pour deux évolutions successives de coefficients $CM_1$ et $CM_2$, le coefficient global est **$CM = CM_1 \\times CM_2$** (on multiplie les coefficients, on n'additionne jamais les pourcentages !).`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} La population d'une ville est passée de $150\\,000$ habitants à $168\\,000$ habitants. Calculer le pourcentage d'augmentation.`,
          `${blue("Exercice 2 :")} Un magasin accorde une baisse de $15\\%$ puis une remise supplémentaire de $10\\%$. Quel est le pourcentage global de réduction ?`,
          `${blue("Exercice 3 :")} Sur une carte, $4{,}5\\text{ cm}$ représentent $18\\text{ km}$. Quelle est l'échelle de cette carte ?`,,
          `${red("Points de vigilance :")} ` + "- Insister sur le piège classique : deux baisses/hausses successives ne s'additionnent pas.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S1-03 : Équations, inéquations et systèmes (8h)
  // =========================================================================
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
      "- Équations et inéquations du 1er degré à une inconnue ; tableau de signes de $ax + b$.\n- Équations du 2nd degré $ax^2 + bx + c = 0$ (discriminant $\\Delta$), factorisation et signe du trinôme.\n- Systèmes de 2 équations à 2 inconnues (substitution, combinaison linéaire, déterminant) et mise en équation de problèmes.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, consolider les techniques du 1er et 2nd degré et des systèmes $2\\times 2$ en les appliquant à des problèmes concrets (tarifs, âges, billetterie, géométrie simple). Pas de systèmes $3\\times 3$ ni de paramètres complexes.",
    prerequisites: "- Équations et systèmes du 1er degré (TC Lettres).",
    extensions: "- Étude du signe de $f'(x)$ en S2 et mathématiques du BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Factoriser $x^2 - 9$ et $x^2 - 5x + 6$",
          tissageEnseignant:
            "- Rappeler la résolution des équations et inéquations du 1er degré et le signe de $(ax+b)(cx+d)$\n- Introduire le discriminant $\\Delta = b^2 - 4ac$ pour résoudre $ax^2+bx+c=0$ et établir le tableau de signes du trinôme",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Équations et inéquations du 1er et du 2nd degré :")}`,
          evalEnseignant: "- Faire résoudre des équations et inéquations du 2nd degré avec tableau de signes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre dans $\\mathbb{R}$ : $2x^2 - 5x + 2 = 0$, $x^2 + 4x + 4 = 0$ et $x^2 + x + 3 = 0$.\n` +
            "2) Dresser le tableau de signes de $P(x) = -x^2 + 3x + 4$ et résoudre $-x^2 + 3x + 4 \\ge 0$.",
          `${red("Application :")} Résoudre $\\frac{x^2 - 4}{x - 1} \\le 0$.`,
        ].join("<br><br>"),
        cours: [
          `${red("I. Second degré : discriminant $\\Delta$ et signe du trinôme :")}`,
          `${green("1) Résolution de $ax^2 + bx + c = 0$ ($a \\neq 0$) :")} On calcule **$\\Delta = b^2 - 4ac$** :\n` +
            "• Si $\\Delta < 0$ : aucune solution réelle ($S = \\emptyset$) ; le trinôme est toujours du **signe de $a$**.\n" +
            "• Si $\\Delta = 0$ : une solution double $x_0 = -\\frac{b}{2a}$ ; $ax^2+bx+c = a(x-x_0)^2$, du signe de $a$ (nul en $x_0$).\n" +
            "• Si $\\Delta > 0$ : deux racines distinctes $x_1 = \\frac{-b-\\sqrt{\\Delta}}{2a}$ et $x_2 = \\frac{-b+\\sqrt{\\Delta}}{2a}$ ; le trinôme est du **signe de $a$ à l'extérieur** des racines et du signe de $-a$ entre $x_1$ et $x_2$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment résoudre rapidement $\\begin{cases} x + y = 10 \\\\ x - y = 2 \\end{cases}$ ?",
          tissageEnseignant:
            "- Enseigner la résolution d'un système $2\\times 2$ par substitution, combinaison linéaire et méthode de Cramer ($D = ab' - a'b$)\n- Résoudre des problèmes de mise en équation en 4 étapes",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Systèmes de 2 équations et mise en équation :")}`,
          evalEnseignant: "- Faire résoudre un problème de billetterie ou d'aire par système ou trinôme",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Résoudre par la méthode du déterminant (et vérifier par substitution) :\n` +
            "$\\begin{cases} 3x + 2y = 19 \\\\ 5x - y = 14 \\end{cases}$.\n" +
            "2) Un théâtre vend $300$ billets (tarif adulte $60\\text{ DH}$, tarif étudiant $40\\text{ DH}$) pour une recette totale de $15\\,600\\text{ DH}$. Trouver le nombre de billets de chaque catégorie.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Systèmes linéaires $2\\times 2$ :")}`,
          `${green("Méthode de Cramer (déterminant) :")} Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$ :\n` +
            "• On calcule $D = ab' - a'b$. Si $D \\neq 0$, le système admet un couple solution unique :\n" +
            "$$x = \\frac{cb' - c'b}{D} \\qquad \\text{et} \\qquad y = \\frac{ac' - a'c}{D}$$",
          `${green("Problème par mise en équation :")} 1) Choix des inconnues ; 2) Mise en équation/système ; 3) Résolution ; 4) Vérification et phrase-réponse.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Résoudre dans $\\mathbb{R}$ : $3x^2 - 7x + 2 = 0$ et $2x^2 + 3x - 5 < 0$.`,
          `${blue("Exercice 2 :")} Résoudre $\\begin{cases} 2x + 3y = 13 \\\\ 4x - 5y = -7 \\end{cases}$.`,
          `${blue("Exercice 3 :")} Un rectangle a un périmètre de $34\\text{ cm}$ et une aire de $60\\text{ cm}^2$. Déterminer ses dimensions en posant une équation du 2nd degré.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien tester les valeurs interdites si l'inéquation contient un quotient.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S1-04 : Les suites numériques (8h)
  // =========================================================================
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
      "- Notion de suite numérique, calcul des premiers termes ($u_0, u_1, u_2$).\n- Suites arithmétiques : définition, raison $r$, terme général $u_n = u_0 + nr$ (ou $u_p + (n-p)r$) et somme.\n- Suites géométriques : définition, raison $q$, terme général $v_n = v_0\\, q^n$ et somme ; applications concrètes (démographie, intérêts).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, pas de raisonnement par récurrence formel ni de limites de suites (vues en 2BAC LSH). Se concentrer sur le calcul des termes, l'identification de la nature d'une suite, le terme général et la somme.",
    prerequisites: "- Calcul numérique et pourcentages (1BAC LSH).",
    extensions: "- Limites de suites en 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Compléter la suite logique : $3 ; 7 ; 11 ; 15 ; \\dots$ et $2 ; 6 ; 18 ; 54 ; \\dots$",
          tissageEnseignant:
            "- Introduire la notation indicielle $u_n$ et le calcul des premiers termes (formule explicite et récurrence simple)\n- Définir une suite arithmétique, son terme général et la formule de somme",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Généralités et suites arithmétiques :")}`,
          evalEnseignant: "- Faire identifier une suite arithmétique et calculer $u_{20}$ ainsi que $S = u_0 + \\dots + u_{20}$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Pour $u_n = 3n - 4$, calculer $u_0, u_1, u_2$ et montrer que $(u_n)$ est arithmétique.\n` +
            "2) Un abonnement sportif coûte $150\\text{ DH}$ le 1er mois puis augmente de $20\\text{ DH}$ chaque mois. Calculer la dépense du 12e mois et le total payé sur 1 an.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Notion de suite et suites arithmétiques :")}`,
          `${green("1) Suite numérique :")} C'est une liste ordonnée de nombres $u_0, u_1, u_2, \\dots, u_n, \\dots$ ($u_n$ est le terme d'indice $n$).`,
          `${green("2) Suite arithmétique :")}\n` +
            "• $(u_n)$ est arithmétique de raison $r$ si pour tout $n$, **$u_{n+1} - u_n = r$** (on ajoute toujours $r$).\n" +
            "• **Terme général :** $u_n = u_0 + nr$ (plus généralement $u_n = u_p + (n-p)r$).\n" +
            "• **Somme :** $u_p + u_{p+1} + \\dots + u_n = (n - p + 1) \\times \\frac{u_p + u_n}{2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle opération répète-t-on lorsqu'une population augmente de $4\\%$ par an ?",
          tissageEnseignant:
            "- Définir une suite géométrique ($v_{n+1} = q\\, v_n$)\n- Établir $v_n = v_0\\, q^n$ et la somme $v_0\\frac{1-q^{n+1}}{1-q}$ ; traiter une application aux pourcentages successifs",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Suites géométriques :")}`,
          evalEnseignant: "- Faire résoudre un exercice sur la croissance d'une population ou d'un capital",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Soit $(v_n)$ géométrique avec $v_0 = 5$ et $q = 2$. Calculer $v_1, v_2, v_6$ et $S = v_0 + v_1 + \\dots + v_6$.\n` +
            "2) La population d'un village est de $4000$ habitants en 2025 ($P_0$) et croît de $5\\%$ par an. Donner $P_n$ en fonction de $n$ et estimer $P_4$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Suites géométriques :")}`,
          `${green("Définition et formules :")}\n` +
            "• $(v_n)$ est **géométrique** de raison $q$ si pour tout $n$, **$v_{n+1} = q\\, v_n$** (on multiplie toujours par $q$).\n" +
            "• **Terme général :** $v_n = v_0\\, q^n$ (plus généralement $v_n = v_p\\, q^{n-p}$).\n" +
            "• **Somme :** si $q \\neq 1$, $v_p + v_{p+1} + \\dots + v_n = v_p \\times \\frac{1 - q^{n-p+1}}{1 - q}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $u_0, u_1, u_2, u_3$ pour $u_n = 2n^2 + 1$ et pour $v_0 = 3,\\; v_{n+1} = 2v_n - 1$.`,
          `${blue("Exercice 2 :")} $(u_n)$ est arithmétique avec $u_2 = 10$ et $u_5 = 22$. Trouver $r$, $u_0$, $u_{15}$ et $u_0 + \\dots + u_{15}$.`,
          `${blue("Exercice 3 :")} $(w_n)$ est géométrique avec $w_0 = 100$ et $q = 0{,}8$. Calculer $w_3$ et $w_0 + w_1 + w_2 + w_3 + w_4$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à éviter la récurrence formelle et les limites de suites.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S2-01 : Dénombrement (6h)
  // =========================================================================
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
      "- Arbres de choix et principe multiplicatif.\n- Factorielle $n!$, arrangements $A_n^p$ et combinaisons $C_n^p$.\n- Modélisation concrète des trois types de tirages (successif avec remise, successif sans remise, simultané).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, privilégier les exemples concrets (codes, tirages de boules ou de cartes, constitution d'une délégation) et guider les élèves dans l'identification du modèle adapté ($n^p$, $A_n^p$ ou $C_n^p$).",
    prerequisites: "- Calcul numérique (1BAC LSH).",
    extensions: "- Calcul des probabilités en 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Combien de menus (Entrée + Plat + Dessert) avec 2 entrées, 3 plats et 2 desserts ?",
          tissageEnseignant:
            "- Représenter des situations par un arbre de choix et utiliser le principe multiplicatif\n- Introduire $n!$, $n^p$ (tirage successif avec remise) et $A_n^p$ (tirage successif sans remise)",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Arbre de choix, factorielle et arrangements :")}`,
          evalEnseignant: "- Faire calculer $4!$, $A_6^2$, $A_5^3$ et dénombrer des codes simples",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Une boîte contient $4$ jetons numérotés $1, 2, 3, 4$.\n` +
            "1) On tire $2$ jetons successivement **avec remise** : dresser l'arbre et compter les couples possibles.\n" +
            "2) On tire $2$ jetons successivement **sans remise** : combien de nombres à $2$ chiffres distincts obtient-on ?",
        ].join("<br><br>"),
        cours: [
          `${red("I. Arbre de choix et tirages ordonnés :")}`,
          `${green("1) Principe multiplicatif :")} Lorsqu'une expérience comporte des choix successifs, on multiplie les nombres de possibilités de chaque étape.\n` +
            "• **Factorielle :** $n! = n \\times (n-1) \\times \\dots \\times 2 \\times 1$ (avec $0! = 1$).",
          `${green("2) Tirages ordonnés de $p$ éléments parmi $n$ :")}\n` +
            "• **Successif avec remise :** **$n^p$** possibilités.\n" +
            "• **Successif sans remise :** **$A_n^p = n(n-1)\\cdots(n-p+1) = \\frac{n!}{(n-p)!}$** possibilités.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Si on tire $3$ boules d'un seul coup dans un sac, l'ordre compte-t-il ?",
          tissageEnseignant:
            "- Définir les combinaisons $C_n^p = \\frac{A_n^p}{p!}$ et les propriétés ($C_n^0=1, C_n^1=n, C_n^p = C_n^{n-p}$)\n- Apprendre à distinguer $n^p$, $A_n^p$ et $C_n^p$ sur des énoncés d'urnes",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Combinaisons $C_n^p$ et tirages simultanés :")}`,
          evalEnseignant: "- Faire calculer des tirages simultanés avec conditions simples (« tous de même couleur », « exactement 1 rouge »)",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Un sac contient $5$ billes bleues et $3$ billes rouges. On tire simultanément $2$ billes.\n` +
            "1) Calculer $C_8^2$, le nombre total de tirages.\n" +
            "2) Combien de tirages donnent : a) $2$ billes bleues ? b) $1$ bleue et $1$ rouge ? c) $2$ billes de la même couleur ?",
        ].join("<br><br>"),
        cours: [
          `${red("II. Combinaisons et tirages simultanés :")}`,
          `${green("Définition :")} Un **tirage simultané** de $p$ objets parmi $n$ est une **combinaison** (sans ordre ni répétition) :\n` +
            "$$C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$$\n" +
            "• **Cas usuels :** $C_n^0 = C_n^n = 1$ ; $C_n^1 = n$ ; $C_n^p = C_n^{n-p}$.",
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer $5!$, $A_7^2$, $C_7^2$ et $C_9^3$.`,
          `${blue("Exercice 2 :")} Un club littéraire compte $7$ garçons et $5$ filles. Combien d'équipes de $3$ élèves peut-on former ? Combien contenant $2$ filles et $1$ garçon ?`,
          `${blue("Exercice 3 :")} Une urne contient $4$ boules blanches et $4$ noires. Calculer le nombre de tirages successifs sans remise de $2$ boules de même couleur.`,,
          `${red("Points de vigilance :")} ` + "- Toujours demander aux élèves d'écrire la question clé avant la formule : « Y a-t-il ordre ? Y a-t-il remise ? »",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S2-02 : Limites des fonctions (6h)
  // =========================================================================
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
      "- Limites en $\\pm\\infty$ et en $x_0$ des fonctions polynômes de degré $\\le 3$.\n- Limites en $\\pm\\infty$ et à droite/gauche du pôle $-\\frac{d}{c}$ des fonctions homographiques $x \\mapsto \\frac{ax+b}{cx+d}$.\n- Interprétation géométrique : asymptotes horizontale ($y = \\frac{a}{c}$) et verticale ($x = -\\frac{d}{c}$).",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, se limiter strictement aux fonctions polynômes de degré $\\le 3$ et aux fonctions homographiques (aucune fonction irrationnelle ni trigonométrique ni quotient de degré $\\ge 2$).",
    prerequisites: "- Généralités sur les fonctions (TC Lettres).",
    extensions: "- Dérivabilité et étude de fonctions (1BAC LSH S2).",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Que vaut $\\frac{1}{1000}$, $\\frac{1}{1\\,000\\,000}$ puis $\\frac{1}{0{,}001}$ ?",
          tissageEnseignant:
            "- Présenter les limites usuelles de $x, x^2, x^3$ et $\\frac{1}{x}$ en $\\pm\\infty$ et en $0^\\pm$\n- Énoncer la règle du terme de plus haut degré pour les polynômes de degré $\\le 3$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Limites des fonctions polynômes (degré $\\le 3$) :")}`,
          evalEnseignant: "- Faire calculer les limites en $x_0$ et en $\\pm\\infty$ de plusieurs polynômes",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Calculer les limites suivantes :\n` +
            "1) $\\lim_{x\\to 2} (x^3 - 3x + 1)$ ; $\\qquad$ 2) $\\lim_{x\\to +\\infty} (2x^3 - 5x^2 + 4)$ ;\n" +
            "3) $\\lim_{x\\to -\\infty} (-x^3 + 7x - 2)$ ; $\\qquad$ 4) $\\lim_{x\\to -\\infty} (3x^2 - 10x + 1)$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Limites des fonctions polynômes :")}`,
          `${green("1) En un réel $x_0$ :")} Pour tout polynôme $P$, $\\lim_{x\\to x_0} P(x) = P(x_0)$.\n` +
            `${green("2) En $+\\infty$ et $-\\infty$ :")} Un polynôme a la **même limite** en $\\pm\\infty$ que son monôme de **plus haut degré** :\n` +
            "• $\\lim_{x\\to +\\infty} x^3 = +\\infty$ ; $\\lim_{x\\to -\\infty} x^3 = -\\infty$ ; $\\lim_{x\\to \\pm\\infty} x^2 = +\\infty$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "2 h 30",
        planification: makePlanif({
          warmup: "- Quelle est la valeur interdite de $f(x) = \\frac{2x + 1}{x - 3}$ ?",
          tissageEnseignant:
            "- Calculer les limites en $\\pm\\infty$ d'une fonction homographique ($\\lim = \\frac{a}{c}$)\n- Étudier la limite à droite et à gauche en $x_0 = -\\frac{d}{c}$ via le signe du dénominateur\n- Interpréter graphiquement par les deux asymptotes",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Limites des fonctions homographiques et asymptotes :")}`,
          evalEnseignant: "- Faire calculer toutes les limites aux bornes et tracer les asymptotes d'une hyperbole",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = \\frac{2x + 3}{x - 1}$ définie sur $\\mathbb{R} \\setminus \\{1\\}$.\n` +
            "1) Calculer $\\lim_{x\\to +\\infty} f(x)$ et $\\lim_{x\\to -\\infty} f(x)$.\n" +
            "2) Étudier le signe de $x - 1$, puis calculer $\\lim_{x\\to 1^+} f(x)$ et $\\lim_{x\\to 1^-} f(x)$.\n" +
            "3) Donner les équations des deux asymptotes à $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Fonctions homographiques $f(x) = \\frac{ax+b}{cx+d}$ ($c\\neq 0$) :")}`,
          `${green("1) En $\\pm\\infty$ :")} $\\lim_{x\\to \\pm\\infty} \\frac{ax+b}{cx+d} = \\frac{a}{c}$. La droite **$y = \\frac{a}{c}$** est **asymptote horizontale** à $\\mathcal{C}_f$.\n` +
            `${green("2) En $x_0 = -\\frac{d}{c}$ :")} Si $ax_0 + b \\neq 0$, les limites à droite et à gauche en $x_0$ valent $\\pm\\infty$ selon le signe du numérateur et celui de $cx+d$. La droite **$x = -\\frac{d}{c}$** est **asymptote verticale**.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer les limites en $+\\infty$ et $-\\infty$ de $P(x) = -2x^3 + 4x - 7$ et $Q(x) = x^2 - 9x$.`,
          `${blue("Exercice 2 :")} Étudier toutes les limites aux bornes du domaine de $f(x) = \\frac{-x + 4}{x + 2}$ et préciser ses asymptotes.`,
          `${blue("Exercice 3 :")} Même question pour $g(x) = \\frac{6x - 1}{2x - 4}$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien limiter le champ d'étude aux polynômes de degré $\\le 3$ et aux fonctions homographiques.",
        ].join("<br><br>")
      ),
    ],
  },

  // =========================================================================
  // 1LSH-S2-03 : Dérivabilité et étude de fonctions (10h)
  // =========================================================================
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
      "- Nombre dérivé en $x_0$ et équation de la tangente $y = f'(x_0)(x - x_0) + f(x_0)$.\n- Dérivée des fonctions polynômes ($\\deg \\le 3$) et homographiques $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad-bc}{(cx+d)^2}$.\n- Signe de $f'(x)$, tableau de variations, extrema et tracé complet de la courbe.",
    pedagogicalGuidelines:
      "Selon les Orientations Pédagogiques de 1BAC LSH, l'étude complète porte uniquement sur les polynômes de degré $\\le 3$ et les fonctions homographiques (aucune racine carrée, pas de trigonométrie ni de fonction rationnelle de degré $\\ge 2$). Mettre l'accent sur le passage tableau de variations $\\to$ tracé.",
    prerequisites: "- Limites des fonctions (1BAC LSH S2) et trinôme du 2nd degré.",
    extensions: "- Étude de fonctions $x\\mapsto \\ln x$ et $x\\mapsto e^x$ en 2BAC LSH.",
    didacticTools: TOOLS_LYCEE,
    content: [
      {
        id: "session-1",
        kind: "seance",
        title: "la séance 1",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Quelle est la pente d'une tangente horizontale ?",
          tissageEnseignant:
            "- Introduire le nombre dérivé $f'(x_0)$ et l'équation de la tangente\n- Donner les formules de dérivation des polynômes de degré $\\le 3$ et de la fonction homographique $\\frac{u}{v}$",
          tracesEnseignant: `- Présenter le cours :\n${red("I. Nombre dérivé, tangente et fonctions dérivées :")}`,
          evalEnseignant: "- Faire calculer des dérivées et écrire l'équation d'une tangente en $x_0$",
        }),
        tissageEvaluation: [
          `${red("Activité :")} 1) Pour $f(x) = x^2 - 4x + 5$, calculer $f'(3)$ par la limite du taux d'accroissement puis vérifier avec $(x^2)'=2x$. Écrire l'équation de la tangente au point d'abscisse $3$.\n` +
            "2) Calculer $g'(x)$ pour $g(x) = x^3 - 3x^2 + 2$ et $h'(x)$ pour $h(x) = \\frac{2x + 1}{x - 1}$.",
        ].join("<br><br>"),
        cours: [
          `${red("I. Dérivation et équation de la tangente :")}`,
          `${green("1) Nombre dérivé et tangente :")} $f'(x_0) = \\lim_{x\\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}$. La tangente à $\\mathcal{C}_f$ au point $(x_0; f(x_0))$ a pour équation : **$y = f'(x_0)(x - x_0) + f(x_0)$**.\n` +
            `${green("2) Formules usuelles :")}\n` +
            "• $(k)' = 0$ ; $(x)' = 1$ ; $(x^2)' = 2x$ ; $(x^3)' = 3x^2$ ; $(ax^3 + bx^2 + cx + d)' = 3ax^2 + 2bx + c$.\n" +
            "• $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$ ; en particulier $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad - bc}{(cx+d)^2}$.",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-2",
        kind: "seance",
        title: "la séance 2",
        duration: "3 h",
        planification: makePlanif({
          warmup: "- Comment déterminer le signe d'un trinôme $3x^2 - 6x - 9$ ?",
          tissageEnseignant:
            "- Relier le signe de $f'(x)$ aux variations de $f$ sur chaque intervalle\n- Identifier les extrema locaux et étudier un polynôme de degré 3 de A à Z",
          tracesEnseignant: `- Présenter le cours :\n${red("II. Variations et étude d'un polynôme de degré 3 :")}`,
          evalEnseignant: "- Faire dresser le tableau de variations et tracer la courbe d'un polynôme de degré 3",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Soit $f(x) = x^3 - 3x + 2$ sur $\\mathbb{R}$.\n` +
            ggbBlock({
              type: "plot",
              caption: "Courbe représentative de f(x) = x^3 - 3x + 2 (extrema en -1 et 1)",
              xMin: -3,
              xMax: 3,
              yMin: -3,
              yMax: 6,
              grid: true,
              functions: [{ expr: "x^3 - 3*x + 2", label: "Cf", color: "#2563eb" }],
            }) +
            "1) Calculer $\\lim_{\\pm\\infty} f(x)$, puis $f'(x) = 3(x^2 - 1)$.\n" +
            "2) Dresser le tableau de variations, préciser les extrema et tracer $\\mathcal{C}_f$.",
        ].join("<br><br>"),
        cours: [
          `${red("II. Variations et extrema :")}`,
          `${green("Théorème :")} Sur un intervalle $I$ :\n` +
            "• Si $f'(x) \\ge 0$ sur $I$, alors $f$ est **croissante** sur $I$.\n" +
            "• Si $f'(x) \\le 0$ sur $I$, alors $f$ est **décroissante** sur $I$.\n" +
            "• Si $f'$ s'annule et **change de signe** en $x_0$, alors $f(x_0)$ est un **extremum local** (tangente horizontale).",
        ].join("<br><br>"),
        notes: "",
      },
      {
        id: "session-3",
        kind: "seance",
        title: "la séance 3",
        duration: "2 h",
        planification: makePlanif({
          warmup: "- Quel est le signe de $(cx+d)^2$ sur $\\mathbb{R}\\setminus\\{-\\frac{d}{c}\\}$ ?",
          tissageEnseignant:
            "- Conduire l'étude complète d'une fonction homographique $f(x) = \\frac{ax+b}{cx+d}$ (limites, asymptotes, signe de $f'(x)$, points d'intersection avec les axes, tracé)",
          tracesEnseignant: `- Présenter le cours :\n${red("III. Étude complète d'une fonction homographique :")}`,
          evalEnseignant: "- Faire tracer l'hyperbole avec ses deux asymptotes et quelques points",
        }),
        tissageEvaluation: [
          `${red("Activité :")} Étudier et représenter graphiquement $h(x) = \\frac{2x - 1}{x + 1}$ sur $\\mathbb{R} \\setminus \\{-1\\}$ :\n` +
            "1) Limites aux quatre bornes et asymptotes.\n" +
            "2) Calcul de $h'(x) = \\frac{3}{(x+1)^2}$, variations et intersection avec les axes.",
        ].join("<br><br>"),
        cours: [
          `${red("III. Étude d'une fonction homographique :")}`,
          `${green("Plan d'étude :")} 1) Domaine $\\mathbb{R}\\setminus\\{-\\frac{d}{c}\\}$ ; 2) Les 4 limites aux bornes et asymptotes $x=-\\frac{d}{c}$ et $y=\\frac{a}{c}$ ; 3) Signe constant de $ad-bc$ pour $h'(x) = \\frac{ad-bc}{(cx+d)^2}$ ; 4) Tableau de variations ; 5) Points clés et tracé de l'hyperbole.`,
        ].join("<br><br>"),
        notes: "",
      },
      makeExercicesSession(
        [
          `${blue("Exercice 1 :")} Calculer la dérivée et l'équation de la tangente en $x_0 = 1$ pour $f(x) = 2x^3 - 3x^2 + 4$.`,
          `${blue("Exercice 2 :")} Étudier les variations et tracer la courbe de $g(x) = -x^3 + 3x^2$.`,
          `${blue("Exercice 3 :")} Étudier complètement et tracer la courbe de $h(x) = \\frac{x + 3}{x - 2}$.`,,
          `${red("Points de vigilance :")} ` + "- Veiller à bien tracer la double barre en $-\\frac{d}{c}$ dans le tableau de variations d'une fonction homographique.",
        ].join("<br><br>")
      ),
    ],
  },
];
