import { EducationalLevel, Stream } from "@/lib/enums";

export interface OfficialLessonOP {
  code: string;
  titleFr: string;
  aliases?: string[];
  level: EducationalLevel;
  streams: Stream[]; // Streams this lesson applies to (e.g. [Stream.NONE] for Collège)
  semester: 1 | 2;
  order: number;
  category: string;
  officialHours: string;
  textbookRef: string;
  prerequisites: string[];
  capacities: string[];
  programContents: string[];
  pedagogicalGuidelines: string[];
  forbiddenOutOfScope: string[];
}

export interface OfficialExamBlueprint {
  code: string;
  title: string;
  subtitle: string;
  type: "CONTROL" | "EXAM";
  examType?: "LOCAL" | "REGIONAL" | "NATIONAL";
  controlNumber?: number;
  cycle: "COLLEGE" | "LYCEE";
  level: EducationalLevel;
  stream: Stream;
  semester: 1 | 2;
  duration: string;
  lessonTitlesCovered: string[];
  lessonWeights?: Array<{ titleFr: string; percentage: number; points: number }>;
  cadreReferenceWeights: string;
  structureNotes: string;
}

export interface StreamDirective {
  level: EducationalLevel;
  stream: Stream;
  label: string;
  officialDoc: string;
  pedagogicalApproach: string;
  strictBoundaries: string[];
}

export const STREAM_DIRECTIVES: StreamDirective[] = [
  {
    level: EducationalLevel.COLLEGE_1AC,
    stream: Stream.NONE,
    label: "1ère Année Collège (1APIC)",
    officialDoc: "Orientations Pédagogiques et Programmes de Mathématiques — Cycle Collégial (Août 2009)",
    pedagogicalApproach:
      "Approche par compétences et situations-problèmes concrètes issues du vécu de l'élève marocain. Consolidation du calcul numérique (décimaux, fractions, relatifs) et passage progressif à la géométrie déductive et au calcul littéral.",
    strictBoundaries: [
      "Pas d'identités remarquables formelles (réservées à la 2AC/3AC).",
      "Pas de racines carrées (réservées à la 3AC).",
      "Pas d'équations à deux inconnues ni d'inéquations.",
      "Pas de théorème de Thalès ni de théorème de Pythagore.",
      "Puissances limitées aux exposants entiers naturels positifs."
    ]
  },
  {
    level: EducationalLevel.COLLEGE_2AC,
    stream: Stream.NONE,
    label: "2ème Année Collège (2APIC)",
    officialDoc: "Orientations Pédagogiques et Programmes de Mathématiques — Cycle Collégial (Août 2009)",
    pedagogicalApproach:
      "Extension aux nombres rationnels Q, maîtrise des puissances à exposant entier relatif, initiation structurée à la démonstration géométrique (droite des milieux, triangle rectangle et cercle, vecteurs et translation).",
    strictBoundaries: [
      "Pas de nombres irrationnels ni de manipulation formelle des racines carrées (en dehors de la définition simple avec Pythagore).",
      "Pas de fonctions linéaires ou affines (réservées à la 3AC).",
      "Pas de systèmes d'équations à deux inconnues.",
      "Trigonométrie limitée au cosinus d'un angle aigu uniquement (sinus et tangente sont en 3AC)."
    ]
  },
  {
    level: EducationalLevel.COLLEGE_3AC,
    stream: Stream.NONE,
    label: "3ème Année Collège (3APIC)",
    officialDoc: "Orientations Pédagogiques Collège (Août 2009) & Cadre de Référence Examen Régional 3AC",
    pedagogicalApproach:
      "Maîtrise du calcul algébrique dans R (racines carrées, identités remarquables, ordre), géométrie plane (Thalès, Pythagore, trigonométrie complète, angles inscrits, vecteurs et repère), fonctions linéaires/affines et préparation directe aux examens Local (S1) et Régional (S2).",
    strictBoundaries: [
      "Pas de polynômes de degré >= 3 ni de discriminant Delta (réservés au Tronc Commun).",
      "Pas de limites, dérivées ni quantificateurs formels (∀, ∃).",
      "Trigonométrie uniquement sur les angles aigus dans un triangle rectangle (pas de cercle trigonométrique ni de radians).",
      "Pas de produit scalaire ni de barycentre."
    ]
  },
  {
    level: EducationalLevel.LYCEE_TC,
    stream: Stream.TC_SCIENCES,
    label: "Tronc Commun Sciences (TCS)",
    officialDoc: "Orientations Pédagogiques Lycée (Novembre 2007) — Tronc Commun Scientifique et Technologique",
    pedagogicalApproach:
      "Transition rigoureuse du collège vers le lycée scientifique. Structuration des ensembles de nombres, résolution algébrique et graphique, calcul vectoriel, trigonométrie sur le cercle, étude qualitative des fonctions usuelles.",
    strictBoundaries: [
      "PAS de chapitre formel 'Notions de logique' (introduit en 1ère Bac uniquement).",
      "PAS de limites ni de dérivation (introduites en 1ère Bac uniquement).",
      "PAS de suites numériques ni de barycentre (introduits en 1ère Bac).",
      "PAS de nombres complexes ni de calcul intégral (2ème Bac)."
    ]
  },
  {
    level: EducationalLevel.LYCEE_TC,
    stream: Stream.TC_TECHNOLOGIE,
    label: "Tronc Commun Technologique (TCT)",
    officialDoc: "Orientations Pédagogiques Lycée (Novembre 2007) — Tronc Commun Scientifique et Technologique",
    pedagogicalApproach:
      "Même référentiel officiel que le Tronc Commun Sciences avec contextualisation technologique, géométrique et physique.",
    strictBoundaries: [
      "PAS de logique formelle (1ère Bac).",
      "PAS de limites ni de dérivées (1ère Bac).",
      "PAS de suites numériques ni de barycentre (1ère Bac)."
    ]
  },
  {
    level: EducationalLevel.LYCEE_TC,
    stream: Stream.TC_LETTRES,
    label: "Tronc Commun Lettres et Sciences Humaines (TCLSH)",
    officialDoc: "Orientations Pédagogiques Lycée (Novembre 2007) — Tronc Commun Lettres",
    pedagogicalApproach:
      "Mathématiques citoyennes et appliquées : calcul numérique, proportions, équations/inéquations du 1er et 2nd degré, statistiques descriptives, lecture de courbes de fonctions simples.",
    strictBoundaries: [
      "PAS d'arithmétique avancée (PPCM, PGCD, nombres premiers), PAS de polynômes de degré >= 3.",
      "PAS de trigonométrie, PAS de transformations du plan, PAS de produit scalaire, PAS de géométrie dans l'espace.",
      "PAS de limites, PAS de dérivées, PAS de suites."
    ]
  },
  {
    level: EducationalLevel.LYCEE_1BAC,
    stream: Stream.SC_MATH_A,
    label: "1ère Bac Sciences Mathématiques A",
    officialDoc: "Orientations Pédagogiques Lycée (Novembre 2007) — 1ère Année Bac Sciences Mathématiques",
    pedagogicalApproach:
      "Rigueur logique et démonstrative maximale : quantificateurs, ensembles et applications, raisonnement par récurrence, géométrie analytique et vectorielle complète (plan et espace avec produit vectoriel), arithmétique dans Z et dénombrement.",
    strictBoundaries: [
      "PAS de fonctions logarithmes (ln) ni exponentielles (exp) — réservées à la 2ème Bac.",
      "PAS de calcul intégral ni d'équations différentielles — réservés à la 2ème Bac.",
      "PAS de nombres complexes — réservés à la 2ème Bac.",
      "PAS de théorème de Rolle ou TAF (2ème Bac SM)."
    ]
  },
  {
    level: EducationalLevel.LYCEE_1BAC,
    stream: Stream.SC_MATH_B,
    label: "1ère Bac Sciences Mathématiques B",
    officialDoc: "Orientations Pédagogiques Lycée (Novembre 2007) — 1ère Année Bac Sciences Mathématiques",
    pedagogicalApproach:
      "Programme officiel identique en mathématiques à la 1ère Bac Sciences Mathématiques A : logique, ensembles/applications, analyse (limites, dérivation, suites), géométrie plane et spatiale (produit vectoriel), arithmétique dans Z, dénombrement.",
    strictBoundaries: [
      "PAS de logarithmes, exponentielles, intégrales, complexes, ni Rolle/TAF (2ème Bac)."
    ]
  },
  {
    level: EducationalLevel.LYCEE_1BAC,
    stream: Stream.SC_EXPERIMENTAL,
    label: "1ère Bac Sciences Expérimentales (PC/SVT)",
    officialDoc: "Orientations Pédagogiques Lycée (Novembre 2007) — 1ère Bac Sciences Expérimentales",
    pedagogicalApproach:
      "Consolidation des outils d'analyse (logique, fonctions, suites, limites, dérivation, étude graphique) et de géométrie (barycentre, produit scalaire, rotation, géométrie analytique de l'espace) au service des sciences physiques et biologiques.",
    strictBoundaries: [
      "PAS d'ensembles/applications formels (injection/surjection/bijection — réservés aux SM).",
      "PAS d'arithmétique dans Z ni de congruences (réservées aux SM).",
      "PAS de produit vectoriel en 1BAC Sc. Exp (vu en 2BAC PC/SVT uniquement).",
      "PAS de logarithmes, exponentielles, primitives, intégrales, ni nombres complexes (2BAC)."
    ]
  },
  {
    level: EducationalLevel.LYCEE_1BAC,
    stream: Stream.SC_ECONOMIE,
    label: "1ère Bac Sciences Économiques et Gestion",
    officialDoc: "Orientations Pédagogiques Lycée — 1ère Bac Sciences Économiques et Gestion",
    pedagogicalApproach:
      "Mathématiques appliquées à la gestion et à l'économie : logique, équations/systèmes (programmation linéaire), suites financières, limites, dérivation pour l'optimisation (coût marginal, bénéfice maximal), matrices et dénombrement.",
    strictBoundaries: [
      "PAS de géométrie dans l'espace, barycentre, rotation, trigonométrie ni produit scalaire.",
      "PAS d'arithmétique dans Z ni de structures algébriques.",
      "PAS de logarithmes/exponentielles/intégrales (2BAC)."
    ]
  },
  {
    level: EducationalLevel.LYCEE_1BAC,
    stream: Stream.LETTRES_HUMAINES,
    label: "1ère Bac Lettres et Sciences Humaines (Examen Régional)",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen Régional 1BAC Lettres",
    pedagogicalApproach:
      "Programme ciblé pour l'Examen Régional : logique de base, calcul numérique et pourcentages, équations/inéquations/systèmes, suites arithmétiques et géométriques, dénombrement simple, limites et dérivation de polynômes (deg <= 3) et fonctions homographiques.",
    strictBoundaries: [
      "PAS de géométrie (ni plane ni espace), PAS de trigonométrie, PAS de fonctions irrationnelles ou composées complexes.",
      "PAS de logarithmes, exponentielles, intégrales, matrices ni nombres complexes."
    ]
  },
  {
    level: EducationalLevel.LYCEE_2BAC,
    stream: Stream.SC_MATH_A,
    label: "2ème Bac Sciences Mathématiques A",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen National 2BAC Sciences Mathématiques",
    pedagogicalApproach:
      "Excellence et rigueur théorique : analyse approfondie (TVI, bijection, Rolle, TAF, IAF, intégration par parties/changement de variable, sommes de Riemann, suites adjacentes), nombres complexes complets (racines n-ièmes, similitudes), arithmétique (Bézout, Gauss, Fermat), structures algébriques, espaces vectoriels et probabilités.",
    strictBoundaries: [
      "PAS de développements limités (DL) ni de règle de L'Hôpital (réservés au Supérieur/CPGE).",
      "PAS d'intégrales généralisées (impropres) ni de séries numériques."
    ]
  },
  {
    level: EducationalLevel.LYCEE_2BAC,
    stream: Stream.SC_MATH_B,
    label: "2ème Bac Sciences Mathématiques B",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen National 2BAC Sciences Mathématiques B",
    pedagogicalApproach:
      "Même socle mathématique que 2BAC SM A (Analyse complète, Complexes, Arithmétique, Structures algébriques, Espaces vectoriels, Probabilités) adapté aux orientations Sciences Mathématiques B.",
    strictBoundaries: [
      "PAS de développements limités (DL) ni de règle de L'Hôpital.",
      "PAS d'intégrales généralisées ni de séries numériques."
    ]
  },
  {
    level: EducationalLevel.LYCEE_2BAC,
    stream: Stream.SC_PHYSIQUE,
    label: "2ème Bac Sciences Physiques (PC)",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen National 2BAC Sciences Expérimentales (PC/SVT)",
    pedagogicalApproach:
      "Programme national unifié PC/SVT : étude complète des fonctions (continuité, TVI, fonction réciproque, dérivation, ln, exp), suites récurrentes, primitives et calcul intégral, équations différentielles, nombres complexes (applications géométriques directes), géométrie dans l'espace (produit scalaire et vectoriel) et probabilités.",
    strictBoundaries: [
      "STRICTEMENT INTERDIT en PC/SVT : Racines n-ièmes d'un nombre complexe (et racines de l'unité) !",
      "STRICTEMENT INTERDIT en PC/SVT : Similitudes complexes (uniquement translation, homothétie, rotation).",
      "STRICTEMENT INTERDIT en PC/SVT : Théorème de Rolle, TAF, IAF (réservés aux SM).",
      "STRICTEMENT INTERDIT en PC/SVT : Arithmétique (Bézout, Gauss, congruences), Structures algébriques, Espaces vectoriels, Développements limités, Règle de L'Hôpital."
    ]
  },
  {
    level: EducationalLevel.LYCEE_2BAC,
    stream: Stream.SC_VIE_TERRE,
    label: "2ème Bac Sciences de la Vie et de la Terre (SVT)",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen National 2BAC Sciences Expérimentales (PC/SVT)",
    pedagogicalApproach:
      "Même programme officiel que 2BAC Sciences Physiques (PC), centré sur les méthodes opérationnelles de l'Examen National Sciences Expérimentales.",
    strictBoundaries: [
      "STRICTEMENT INTERDIT en SVT : Racines n-ièmes d'un nombre complexe, similitudes complexes.",
      "STRICTEMENT INTERDIT en SVT : Théorème de Rolle, TAF, IAF.",
      "STRICTEMENT INTERDIT en SVT : Arithmétique, Structures algébriques, Espaces vectoriels, DL, Règle de L'Hôpital."
    ]
  },
  {
    level: EducationalLevel.LYCEE_2BAC,
    stream: Stream.SC_ECONOMIE,
    label: "2ème Bac Sciences Économiques et Gestion",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen National 2BAC Sciences Économiques",
    pedagogicalApproach:
      "Analyse orientée économie (continuité, dérivation, ln, exp, suites numériques, calcul intégral simple), probabilités (conditionnelles, loi binomiale) et statistique à deux variables (moindres carrés).",
    strictBoundaries: [
      "PAS de nombres complexes, PAS de géométrie dans l'espace, PAS d'équations différentielles.",
      "PAS de théorème de Rolle/TAF, arithmétique ni structures algébriques."
    ]
  },
  {
    level: EducationalLevel.LYCEE_2BAC,
    stream: Stream.LETTRES_HUMAINES,
    label: "2ème Bac Lettres et Sciences Humaines",
    officialDoc: "Orientations Pédagogiques & Cadre de Référence Examen National 2BAC Lettres",
    pedagogicalApproach:
      "Consolidation des suites numériques, étude simple des fonctions polynômes/rationnelles, fonctions logarithme népérien et exponentielle (propriétés de base et équations simples) et probabilités élémentaires.",
    strictBoundaries: [
      "PAS de nombres complexes, PAS de géométrie dans l'espace, PAS d'équations différentielles, PAS d'intégration par parties.",
      "PAS de fonctions trigonométriques ni irrationnelles complexes."
    ]
  }
];

function makeLesson(
  code: string,
  titleFr: string,
  level: EducationalLevel,
  streams: Stream[],
  semester: 1 | 2,
  order: number,
  category: string,
  officialHours: string,
  textbookRef: string,
  prerequisites: string[],
  capacities: string[],
  programContents: string[],
  pedagogicalGuidelines: string[],
  forbiddenOutOfScope: string[],
  aliases: string[] = []
): OfficialLessonOP {
  return {
    code,
    titleFr,
    aliases,
    level,
    streams,
    semester,
    order,
    category,
    officialHours,
    textbookRef,
    prerequisites,
    capacities,
    programContents,
    pedagogicalGuidelines,
    forbiddenOutOfScope
  };
}

export const OFFICIAL_CURRICULUM_OP: OfficialLessonOP[] = [
  // =========================================================================
  // 1ère ANNÉE COLLÈGE (1AC) — OP Août 2009
  // =========================================================================
  makeLesson(
    "1AC-S1-01",
    "Opérations sur les nombres entiers et décimaux",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    1,
    "Algèbre",
    "10h",
    "Al Moufid / Univers Maths 1AC",
    ["Quatre opérations sur les entiers et décimaux positifs"],
    [
      "Calculer une suite d'opérations avec ou sans parenthèses en respectant les priorités opératoires.",
      "Utiliser la distributivité de la multiplication par rapport à l'addition et à la soustraction : $k(a+b)=ka+kb$ et $k(a-b)=ka-kb$.",
      "Écrire une expression correspondant à une succession d'opérations."
    ],
    [
      "Enchaînement d'opérations sans parenthèses (priorité à × et ÷).",
      "Enchaînement d'opérations avec parenthèses.",
      "Distributivité de la multiplication par rapport à l'addition et à la soustraction."
    ],
    [
      "Introduire via des situations concrètes de la vie quotidienne (factures, périmètres, aires).",
      "Ne pas introduire les nombres négatifs dans cette leçon."
    ],
    ["Pas de nombres négatifs ni d'exposants."]
  ),
  makeLesson(
    "1AC-S1-02",
    "Nombres décimaux relatifs",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    2,
    "Algèbre",
    "6h",
    "Al Moufid / Univers Maths 1AC",
    ["Droite graduée, nombres décimaux positifs"],
    [
      "Connaître les nombres décimaux relatifs positifs et négatifs.",
      "Graduer une droite et repérer un point par son abscisse.",
      "Comparer deux nombres décimaux relatifs et déterminer l'opposé d'un nombre."
    ],
    [
      "Notion de nombre relatif (température, altitude, solde).",
      "Droite graduée et abscisse d'un point.",
      "Distance à zéro, nombres opposés, comparaison."
    ],
    [
      "Partir de situations concrètes (thermomètre à Ifrane, ascenseur, niveau de la mer).",
      "Ne pas utiliser la notation ensembliste formelle $\\mathbb{Z}$ ou $\\mathbb{D}$ de manière abstraite."
    ],
    ["Pas de racines carrées ni de valeur absolue formelle $|x|$."]
  ),
  makeLesson(
    "1AC-S1-03",
    "Opérations sur les relatifs (+ et -)",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    3,
    "Algèbre",
    "6h",
    "Al Moufid / Univers Maths 1AC",
    ["Nombres décimaux relatifs, comparaison, opposé"],
    [
      "Additionner deux nombres décimaux relatifs (même signe et signes contraires).",
      "Soustraire un nombre relatif en ajoutant son opposé.",
      "Calculer une somme algébrique et supprimer les parenthèses précédées de + ou -."
    ],
    [
      "Somme de deux nombres relatifs.",
      "Différence de deux nombres relatifs : $a - b = a + (-b)$.",
      "Somme algébrique et suppression des parenthèses."
    ],
    ["Utiliser les déplacements sur une droite graduée dans l'activité d'approche."],
    ["Pas de calcul littéral complexe avec carrés."],
    ["Opérations sur les nombres relatifs (Addition et Soustraction)"]
  ),
  makeLesson(
    "1AC-S1-04",
    "Opérations sur les relatifs (x et /)",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    4,
    "Algèbre",
    "5h",
    "Al Moufid / Univers Maths 1AC",
    ["Addition et soustraction des nombres relatifs"],
    [
      "Appliquer la règle des signes pour multiplier et diviser deux nombres relatifs.",
      "Déterminer le signe d'un produit de plusieurs facteurs relatifs.",
      "Effectuer un enchaînement d'opérations avec des nombres relatifs."
    ],
    [
      "Produit de deux nombres relatifs et règle des signes.",
      "Produit de plusieurs facteurs.",
      "Quotient de deux nombres relatifs et priorités opératoires."
    ],
    ["Justifier la règle des signes de manière intuitive (régularité numérique ou modèle de vitesse/temps)."],
    ["Pas de puissances négatives."],
    ["Opérations sur les nombres relatifs (Produit et Quotient)"]
  ),
  makeLesson(
    "1AC-S1-05",
    "Nombres fractionnaires",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    5,
    "Algèbre",
    "12h",
    "Al Moufid / Univers Maths 1AC",
    ["Division euclidienne, critères de divisibilité"],
    [
      "Exprimer un quotient sous forme fractionnaire et simplifier une fraction.",
      "Réduire deux fractions au même dénominateur et les comparer.",
      "Additionner, soustraire, multiplier et diviser des nombres en écriture fractionnaire."
    ],
    [
      "Écriture fractionnaire d'un quotient et fractions égales.",
      "Simplification et comparaison de fractions.",
      "Opérations (+, -, ×, ÷) sur les fractions positives."
    ],
    ["S'appuyer sur des partages géométriques (bandes, disques) avant la formalisation."],
    ["Fractions de dénominateurs ou numérateurs négatifs (réservé aux rationnels en 2AC)."]
  ),
  makeLesson(
    "1AC-S1-06",
    "Puissances",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    6,
    "Algèbre",
    "5h",
    "Al Moufid / Univers Maths 1AC",
    ["Multiplication des nombres décimaux relatifs"],
    [
      "Connaître et calculer la puissance d'exposant entier positif d'un nombre relatif.",
      "Connaître le signe d'une puissance selon la parité de l'exposant.",
      "Appliquer les propriétés : $a^n \\times a^m = a^{n+m}$, $(a^n)^m = a^{nm}$, $(ab)^n = a^n b^n$, et les puissances de $10$."
    ],
    [
      "Définition de $a^n$ ($n \\ge 2$), conventions $a^1 = a$ et $a^0 = 1$ ($a \\neq 0$).",
      "Signe d'une puissance.",
      "Propriétés opératoires et puissances de $10$."
    ],
    ["Insister sur la distinction entre $-a^n$ et $(-a)^n$."],
    ["Exposants négatifs $a^{-n}$ réservés à la 2AC et 3AC."]
  ),
  makeLesson(
    "1AC-S1-07",
    "Les angles",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    1,
    7,
    "Géométrie",
    "8h",
    "Al Moufid / Univers Maths 1AC",
    ["Mesure d'un angle au rapporteur, angles aigus/obtus"],
    [
      "Reconnaître deux angles adjacents, complémentaires, supplémentaires, opposés par le sommet.",
      "Utiliser la somme des mesures des angles d'un triangle ($180^\\circ$).",
      "Connaître les angles particuliers d'un triangle isocèle et équilatéral."
    ],
    [
      "Vocabulaire des angles (adjacents, complémentaires, supplémentaires, opposés par le sommet).",
      "Somme des angles d'un triangle.",
      "Angles d'un triangle particulier."
    ],
    ["Faire manipuler le rapporteur et vérifier expérimentalement la somme des angles avant de la démontrer par découpage ou parallélisme."],
    ["Angles alternes-internes approfondis ou angles inscrits (3AC)."]
  ),
  makeLesson(
    "1AC-S2-08",
    "Calcul littéral",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    8,
    "Algèbre",
    "8h",
    "Al Moufid / Univers Maths 1AC",
    ["Distributivité, opérations sur les relatifs"],
    [
      "Simplifier et réduire une expression littérale.",
      "Développer un produit du type $k(a+b)$ ou $(a+b)(c+d)$.",
      "Factoriser une expression simple par mise en évidence d'un facteur commun."
    ],
    [
      "Expression littérale et convention d'écriture.",
      "Développement simple et double.",
      "Factorisation par facteur commun."
    ],
    ["Introduire les identités géométriquement si besoin, mais sans exiger la mémorisation des identités remarquables."],
    ["Identités remarquables formelles $(a\\pm b)^2$ (2AC/3AC)."]
  ),
  makeLesson(
    "1AC-S2-09",
    "Équations et Problèmes",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    9,
    "Algèbre",
    "7h",
    "Al Moufid / Univers Maths 1AC",
    ["Calcul littéral, opérations sur les relatifs"],
    [
      "Reconnaître une équation du 1er degré à une inconnue.",
      "Résoudre une équation du type $x + a = b$ ou $ax = b$ ou $ax + b = c$.",
      "Mettre en équation et résoudre un problème simple."
    ],
    [
      "Notion d'égalité et d'équation.",
      "Résolution des équations du 1er degré à une inconnue.",
      "Méthode de mise en équation d'un problème."
    ],
    ["Utiliser l'analogie de la balance à l'équilibre pour justifier les opérations sur les membres."],
    ["Équations produit nul, inéquations, systèmes."]
  ),
  makeLesson(
    "1AC-S2-10",
    "La proportionnalité",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    10,
    "Algèbre",
    "6h",
    "Al Moufid / Univers Maths 1AC",
    ["Fractions, repérage"],
    [
      "Reconnaître un tableau de proportionnalité et calculer le coefficient de proportionnalité.",
      "Calculer une quatrième proportionnelle.",
      "Appliquer la proportionnalité aux pourcentages, à l'échelle et à la vitesse moyenne."
    ],
    [
      "Tableau et coefficient de proportionnalité.",
      "Représentation graphique (points alignés avec l'origine).",
      "Pourcentages, échelles, mouvement uniforme."
    ],
    ["Relier aux situations concrètes (cartes routières du Maroc, remises commerciales)."],
    ["Fonctions linéaires formelles $f(x)=ax$ (3AC)."]
  ),
  makeLesson(
    "1AC-S2-11",
    "Les triangles",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    11,
    "Géométrie",
    "15h",
    "Al Moufid / Univers Maths 1AC",
    ["Angles, compas, règle graduée"],
    [
      "Utiliser l'inégalité triangulaire pour vérifier l'constructibilité d'un triangle.",
      "Construire la médiatrice d'un segment, le cercle circonscrit, les hauteurs et les bissectrices d'un triangle."
    ],
    [
      "Inégalité triangulaire.",
      "Médiatrice d'un segment et propriété caractéristique d'équidistance.",
      "Cercle circonscrit à un triangle, hauteurs, bissectrices."
    ],
    ["Privilégier les constructions à la règle et au compas."],
    ["Médianes et centre de gravité (2AC), Thalès/Pythagore."]
  ),
  makeLesson(
    "1AC-S2-12",
    "La symétrie centrale",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    12,
    "Géométrie",
    "10h",
    "Al Moufid / Univers Maths 1AC",
    ["Milieu d'un segment, construction géométrique"],
    [
      "Construire le symétrique d'un point, d'un segment, d'une droite, d'une demi-droite, d'un angle et d'un cercle par symétrie centrale.",
      "Utiliser les propriétés de conservation (alignement, longueurs, mesures d'angles, parallélisme) dans des démonstrations simples."
    ],
    [
      "Symétrique d'un point par rapport à un centre $O$.",
      "Conservation des distances, de l'alignement, des angles et des aires.",
      "Symétrique d'une droite (droites parallèles) et centre de symétrie d'une figure."
    ],
    ["Insister sur le fait que le symétrique d'une droite est une droite parallèle."],
    ["Vecteurs, translation, homothétie."]
  ),
  makeLesson(
    "1AC-S2-13",
    "Les quadrilatères usuels",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    13,
    "Géométrie",
    "14h",
    "Al Moufid / Univers Maths 1AC",
    ["Symétrie centrale, droites parallèles et perpendiculaires"],
    [
      "Connaître et utiliser les propriétés du parallélogramme (diagonales, côtés opposés, angles).",
      "Reconnaître et démontrer qu'un quadrilatère est un parallélogramme, rectangle, losange ou carré."
    ],
    [
      "Le parallélogramme : définition et propriétés directes et réciproques.",
      "Le rectangle, le losange et le carré : définitions et caractérisations par les diagonales et les angles."
    ],
    ["Relier les propriétés du parallélogramme à la symétrie centrale par rapport à l'intersection des diagonales."],
    ["Calcul vectoriel."]
  ),
  makeLesson(
    "1AC-S2-14",
    "Repère dans le plan",
    EducationalLevel.COLLEGE_1AC,
    [Stream.NONE],
    2,
    14,
    "Géométrie",
    "5h",
    "Al Moufid / Univers Maths 1AC",
    ["Droite graduée, nombres décimaux relatifs"],
    [
      "Lire les coordonnées (abscisse, ordonnée) d'un point dans un repère orthogonal.",
      "Placer un point de coordonnées données dans le plan muni d'un repère."
    ],
    [
      "Repère orthogonal du plan (origine, axe des abscisses, axe des ordonnées).",
      "Lecture et placement de points."
    ],
    ["Relier à la géographie (latitude/longitude) ou à des graphiques statistiques."],
    ["Formules de distance entre deux points ou coordonnées du milieu (3AC)."]
  ),

  // =========================================================================
  // 2ème ANNÉE COLLÈGE (2AC) — OP Août 2009
  // =========================================================================
  makeLesson(
    "2AC-S1-01",
    "Les nombres rationnels (Présentation)",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    1,
    1,
    "Algèbre",
    "8h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Fractions et nombres relatifs (1AC)"],
    [
      "Connaître la définition d'un nombre rationnel $\\frac{a}{b}$ ($a\\in\\mathbb{Z}, b\\in\\mathbb{Z}^*$).",
      "Simplifier un nombre rationnel et déterminer son signe.",
      "Comparer et réduire au même dénominateur deux nombres rationnels."
    ],
    [
      "Introduction des nombres rationnels.",
      "Signe d'un quotient et égalité de deux nombres rationnels ($\\frac{a}{b}=\\frac{c}{d} \\iff ad=bc$).",
      "Réduction au même dénominateur."
    ],
    ["Montrer que tout nombre entier ou décimal relatif est un nombre rationnel."],
    ["Nombres irrationnels (3AC)."]
  ),
  makeLesson(
    "2AC-S1-02",
    "Les nombres rationnels (Somme/Différence)",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    1,
    2,
    "Algèbre",
    "8h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Présentation des rationnels, opérations sur les relatifs"],
    [
      "Additionner et soustraire deux nombres rationnels de dénominateurs égaux ou différents.",
      "Utiliser l'opposé d'un nombre rationnel et calculer des sommes algébriques."
    ],
    [
      "Addition et soustraction de nombres rationnels.",
      "Propriétés de l'addition (commutativité, associativité, opposé)."
    ],
    ["Privilégier la recherche du plus petit multiple commun des dénominateurs pour simplifier les calculs."],
    ["Puissances négatives complexes."]
  ),
  makeLesson(
    "2AC-S1-03",
    "Les nombres rationnels (Produit/Quotient)",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    1,
    3,
    "Algèbre",
    "8h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Somme et différence des rationnels"],
    [
      "Multiplier des nombres rationnels et simplifier avant d'effectuer les produits.",
      "Déterminer l'inverse d'un nombre rationnel non nul et diviser deux nombres rationnels.",
      "Calculer des expressions mêlant les quatre opérations en respectant les priorités."
    ],
    [
      "Produit de nombres rationnels.",
      "Inverse d'un nombre rationnel non nul.",
      "Quotient de deux nombres rationnels."
    ],
    ["Insister sur la différence entre opposé ($-a$) et inverse ($\\frac{1}{a}$)."],
    ["Équations du 2nd degré."]
  ),
  makeLesson(
    "2AC-S1-04",
    "Les puissances",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    1,
    4,
    "Algèbre",
    "8h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Puissances d'exposant positif (1AC), nombres rationnels"],
    [
      "Calculer la puissance d'exposant entier relatif ($n \\in \\mathbb{Z}$) d'un nombre rationnel.",
      "Appliquer toutes les règles de calcul sur les puissances.",
      "Écrire un nombre décimal en écriture scientifique $a \\times 10^p$ ($1 \\le a < 10$)."
    ],
    [
      "Puissance d'un nombre rationnel à exposant entier positif puis négatif : $a^{-n} = \\frac{1}{a^n}$.",
      "Propriétés des puissances.",
      "Puissances de $10$ et écriture scientifique."
    ],
    ["Lier l'écriture scientifique aux grandeurs physiques (distances astronomiques, taille des atomes)."],
    ["Puissances à exposants rationnels ou réels."]
  ),
  makeLesson(
    "2AC-S1-05",
    "Droites remarquables dans un triangle",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    1,
    5,
    "Géométrie",
    "8h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Médiatrices, hauteurs, bissectrices (1AC)"],
    [
      "Connaître et démontrer que les médiatrices sont concourantes (centre du cercle circonscrit).",
      "Connaître les bissectrices et le cercle inscrit.",
      "Connaître les médianes, le centre de gravité $G$ ($AG = \\frac{2}{3} AA'$), et l'orthocentre."
    ],
    [
      "Médiatrices et cercle circonscrit.",
      "Bissectrices et cercle inscrit.",
      "Hauteurs et orthocentre.",
      "Médianes et centre de gravité."
    ],
    ["Utiliser la droite des milieux ou la symétrie pour justifier les propriétés quand c'est accessible."],
    ["Barycentre pondéré (1BAC)."]
  ),
  makeLesson(
    "2AC-S1-06",
    "Théorème de la droite des milieux",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    1,
    6,
    "Géométrie",
    "8h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Parallélogramme, symétrie centrale"],
    [
      "Appliquer les deux théorèmes de la droite des milieux dans un triangle (parallélisme et moitié du troisième côté).",
      "Appliquer le théorème sur la droite passant par le milieu d'un côté parallèlement à un autre.",
      "Calculer des longueurs et démontrer un parallélisme ou qu'un point est milieu d'un segment."
    ],
    [
      "Droite passant par les milieux de deux côtés d'un triangle.",
      "Longueur du segment joignant les milieux.",
      "Réciproque partielle (milieu + parallèle $\\implies$ milieu) et petite initiation à Thalès dans le triangle."
    ],
    ["Démontrer la propriété de la droite des milieux à l'aide de la symétrie centrale et du parallélogramme."],
    ["Configuration papillon de Thalès (3AC)."]
  ),
  makeLesson(
    "2AC-S2-07",
    "Calcul littéral",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    7,
    "Algèbre",
    "6h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Calcul littéral (1AC), rationnels"],
    [
      "Réduire, développer et factoriser des expressions littérales à coefficients rationnels.",
      "Connaître et utiliser les trois identités remarquables : $(a+b)^2$, $(a-b)^2$, $(a+b)(a-b)$."
    ],
    [
      "Développement et réduction d'expressions littérales.",
      "Identités remarquables (développement et factorisation simple).",
      "Factorisation par facteur commun."
    ],
    ["Illustrer $(a+b)^2$ par des découpages d'aires de carrés."],
    ["Identités de degré 3 ($a^3 \\pm b^3$) réservées au TC."]
  ),
  makeLesson(
    "2AC-S2-08",
    "Ordre et opérations",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    8,
    "Algèbre",
    "6h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Comparaison des rationnels"],
    [
      "Comparer deux nombres rationnels en étudiant le signe de leur différence $a - b$.",
      "Utiliser les propriétés reliant l'ordre à l'addition et à la multiplication par un nombre positif ou négatif.",
      "Encadrer une somme ou une différence de deux nombres."
    ],
    [
      "Comparaison et signe de $a - b$.",
      "Ordre et addition/soustraction.",
      "Ordre et multiplication (changement de sens si $k < 0$).",
      "Encadrement."
    ],
    ["Insister sur le renversement de l'inégalité lors de la multiplication par un nombre négatif."],
    ["Encadrement d'un quotient et valeur absolue (3AC / TC)."]
  ),
  makeLesson(
    "2AC-S2-09",
    "Les équations",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    9,
    "Algèbre",
    "6h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Calcul littéral, nombres rationnels, équations (1AC)"],
    [
      "Résoudre des équations du 1er degré à une inconnue à coefficients rationnels.",
      "Résoudre des équations se ramenant au 1er degré (produit nul $(ax+b)(cx+d)=0$).",
      "Résoudre des problèmes variés par mise en équation."
    ],
    [
      "Équations du type $ax + b = cx + d$.",
      "Équations produit nul.",
      "Résolution de problèmes."
    ],
    ["Vérifier systématiquement la solution trouvée dans l'énoncé initial."],
    ["Inéquations complexes ou systèmes à deux inconnues (3AC)."]
  ),
  makeLesson(
    "2AC-S2-10",
    "Triangle rectangle et cercle circonscrit",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    10,
    "Géométrie",
    "10h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Médiatrices, cercle, droite des milieux"],
    [
      "Utiliser la propriété de l'hypoténuse comme diamètre du cercle circonscrit (et médiane relative à l'hypoténuse = moitié de l'hypoténuse).",
      "Appliquer le théorème direct de Pythagore pour calculer une longueur.",
      "Calculer et utiliser le cosinus d'un angle aigu dans un triangle rectangle."
    ],
    [
      "Triangle rectangle et cercle circonscrit (direct et réciproque).",
      "Théorème direct de Pythagore.",
      "Cosinus d'un angle aigu."
    ],
    ["Introduire $\\cos(\\widehat{A}) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}}$ en constatant l'invariance du rapport dans des triangles rectangles semblables."],
    ["Sinus et tangente (3AC), réciproque formelle de Pythagore approfondie en 3AC."]
  ),
  makeLesson(
    "2AC-S2-11",
    "Vecteurs et translation",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    11,
    "Géométrie",
    "7h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Parallélogramme, symétrie centrale"],
    [
      "Déterminer les caractéristiques d'un vecteur (direction, sens, norme/longueur).",
      "Reconnaître deux vecteurs égaux et relier $\\overrightarrow{AB} = \\overrightarrow{DC}$ au parallélogramme $ABCD$.",
      "Construire l'image d'un point par une translation et utiliser la relation de Chasles."
    ],
    [
      "Éléments caractéristiques d'un vecteur et égalité vectorielle.",
      "Somme de deux vecteurs et relation de Chasles.",
      "Translation : image d'un point, d'un segment, d'une droite."
    ],
    ["Relier fortement égalité vectorielle, parallélogramme et milieu d'un segment."],
    ["Produit d'un vecteur par un réel $k\\vec{u}$ (3AC/TC), coordonnées d'un vecteur (3AC)."]
  ),
  makeLesson(
    "2AC-S2-12",
    "Pyramide et cône de révolution",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    12,
    "Géométrie",
    "10h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Prisme et cylindre (1AC), théorème de Pythagore"],
    [
      "Représenter en perspective cavalière et réaliser le patron d'une pyramide et d'un cône de révolution.",
      "Calculer l'aire latérale, l'aire totale et le volume $V = \\frac{1}{3} \\mathcal{B} \\times h$."
    ],
    [
      "Pyramide régulière : faces latérales, hauteur, apothème, patron, aire et volume.",
      "Cône de révolution : génératrice, hauteur, patron, aire latérale et volume."
    ],
    ["Utiliser Pythagore dans les triangles rectangles formés par la hauteur, le rayon et la génératrice."],
    ["Sections planes et agrandissement-réduction (3AC)."]
  ),
  makeLesson(
    "2AC-S2-13",
    "Statistique",
    EducationalLevel.COLLEGE_2AC,
    [Stream.NONE],
    2,
    13,
    "Statistiques",
    "6h",
    "Al Moufid / Étincelle Maths 2AC",
    ["Proportionnalité, pourcentages"],
    [
      "Organiser des données en tableau (effectifs, effectifs cumulés, fréquences, fréquences cumulées).",
      "Calculer la moyenne arithmétique d'une série statistique et la représenter graphiquement (diagramme en bâtons, circulaire)."
    ],
    [
      "Vocabulaire statistique (population, caractère, effectif, fréquence).",
      "Effectifs et fréquences cumulés.",
      "Moyenne pondérée et représentations graphiques."
    ],
    ["Travailler sur des données réelles (notes de classe, météo, démographie marocaine)."],
    ["Médiane, quartiles, variance et écart-type (3AC/TC)."]
  ),

  // =========================================================================
  // 3ème ANNÉE COLLÈGE (3AC) — OP Août 2009 + Cadre de Référence
  // =========================================================================
  makeLesson(
    "3AC-S1-01",
    "Les identités remarquables",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    1,
    "Algèbre",
    "7h",
    "Al Moufid en Mathématiques 3AC",
    ["Calcul littéral et identités remarquables (2AC)"],
    [
      "Développer et réduire des expressions algébriques complexes.",
      "Factoriser des expressions en combinant facteur commun et identités remarquables : $(a+b)^2$, $(a-b)^2$, $a^2-b^2$.",
      "Utiliser les identités remarquables avec des racines carrées ou pour le calcul rapide."
    ],
    [
      "Rappels sur la distributivité simple et double.",
      "Les trois identités remarquables (développement et factorisation).",
      "Factorisations combinées à deux étapes."
    ],
    ["Proposer une activité de découverte géométrique ou numérique, puis entraîner la reconnaissance de $a^2-b^2$ avec des expressions composées."],
    ["Identités de degré 3 ($a^3 \\pm b^3$) réservées au Tronc Commun."],
    ["Développement, factorisation et identités remarquables", "Développement, factorisation et identités remarquable"]
  ),
  makeLesson(
    "3AC-S1-02",
    "Les puissances",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    2,
    "Algèbre",
    "5h",
    "Al Moufid en Mathématiques 3AC",
    ["Puissances d'exposant entier relatif (2AC)"],
    [
      "Maîtriser les propriétés des puissances d'un nombre réel non nul à exposant entier relatif.",
      "Simplifier des quotients de puissances et maîtriser l'écriture scientifique."
    ],
    [
      "Puissance d'un nombre réel à exposant entier relatif.",
      "Opérations sur les puissances.",
      "Puissances de $10$ et écriture scientifique."
    ],
    ["Combiner les puissances avec les racines carrées et les fractions."],
    ["Puissances rationnelles $a^{p/q}$."]
  ),
  makeLesson(
    "3AC-S1-03",
    "Les racines carrées",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    3,
    "Algèbre",
    "10h",
    "Al Moufid en Mathématiques 3AC",
    ["Puissances, théorème de Pythagore"],
    [
      "Connaître la définition de $\\sqrt{a}$ pour $a \\ge 0$ et utiliser $\\sqrt{a^2} = a$ ($a \\ge 0$).",
      "Appliquer $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ et $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$ ($a\\ge 0, b>0$).",
      "Rendre rationnel le dénominateur d'un quotient (expression conjuguée $\\sqrt{a} \\pm \\sqrt{b}$).",
      "Résoudre l'équation $x^2 = a$."
    ],
    [
      "Définition et existence de $\\sqrt{a}$.",
      "Opérations sur les racines carrées et simplification de $a\\sqrt{b}$.",
      "Suppression du radical au dénominateur (expression conjuguée).",
      "Équation $x^2 = a$."
    ],
    ["Mettre en garde dès l'activité introductive contre l'erreur fréquente $\\sqrt{a+b} = \\sqrt{a}+\\sqrt{b}$."],
    ["Racines $n$-ièmes $\\sqrt[n]{a}$ (2BAC), valeur absolue formelle $\\sqrt{x^2}=|x|$ (TC)."]
  ),
  makeLesson(
    "3AC-S1-04",
    "Ordre et opérations",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    4,
    "Algèbre",
    "12h",
    "Al Moufid en Mathématiques 3AC",
    ["Ordre et opérations (2AC), racines carrées"],
    [
      "Comparer deux nombres réels (signe de $a-b$, comparaison des carrés $a^2$ et $b^2$ pour $a,b \\ge 0$).",
      "Encadrer une somme, une différence, un produit et un quotient (via l'inverse).",
      "Maîtriser les règles de l'ordre avec l'addition, la multiplication et l'inversion."
    ],
    [
      "Comparaison de deux nombres réels (y compris avec radicaux).",
      "Ordre et opérations (+, -, ×, inverse, quotient).",
      "Encadrement d'expressions algébriques."
    ],
    ["Insister sur le passage par l'opposé pour encadrer $x - y = x + (-y)$ et par l'inverse pour $\\frac{x}{y} = x \\times \\frac{1}{y}$ avec des nombres positifs."],
    ["Intervalles et valeur absolue formelle (Tronc Commun)."]
  ),
  makeLesson(
    "3AC-S1-05",
    "Théorème de Thalès",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    5,
    "Géométrie",
    "12h",
    "Al Moufid en Mathématiques 3AC",
    ["Droite des milieux (2AC), proportionnalité"],
    [
      "Appliquer le théorème direct de Thalès dans les deux configurations (triangle et papillon) pour calculer des longueurs.",
      "Appliquer la réciproque du théorème de Thalès (en vérifiant l'ordre d'alignement des points) pour démontrer le parallélisme de deux droites."
    ],
    [
      "Théorème direct de Thalès (deux configurations).",
      "Réciproque du théorème de Thalès et condition d'ordre des points."
    ],
    ["Exiger systématiquement la rédaction de la condition d'alignement dans le même ordre pour la réciproque."],
    ["Thalès vectoriel."]
  ),
  makeLesson(
    "3AC-S1-06",
    "Théorème de Pythagore",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    6,
    "Géométrie",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Triangle rectangle (2AC), racines carrées"],
    [
      "Appliquer le théorème direct de Pythagore pour calculer un côté d'un triangle rectangle.",
      "Appliquer la réciproque (et la contraposée) pour montrer qu'un triangle est rectangle ou non."
    ],
    [
      "Théorème direct de Pythagore.",
      "Réciproque du théorème de Pythagore.",
      "Applications dans le plan et l'espace (diagonale d'un pavé, hauteur d'une pyramide)."
    ],
    ["Combiner avec les racines carrées pour exprimer les longueurs exactes."],
    ["Relations métriques avancées ou produit scalaire."]
  ),
  makeLesson(
    "3AC-S1-07",
    "Trigonométrie",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    7,
    "Trigonométrie",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Cosinus (2AC), théorème de Pythagore"],
    [
      "Calculer le cosinus, le sinus et la tangente d'un angle aigu dans un triangle rectangle.",
      "Utiliser les relations $\\cos^2\\alpha + \\sin^2\\alpha = 1$, $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ et les angles complémentaires ($\\sin(90^\\circ-\\alpha)=\\cos\\alpha$).",
      "Utiliser les valeurs remarquables ($30^\\circ, 45^\\circ, 60^\\circ$)."
    ],
    [
      "Rapports trigonométriques d'un angle aigu (cos, sin, tan).",
      "Relations trigonométriques fondamentales.",
      "Angles complémentaires et valeurs remarquables."
    ],
    ["Travailler exclusivement en degrés et sur des angles aigus ($0^\\circ < \\alpha < 90^\\circ$)."],
    ["Cercle trigonométrique, radians et angles orientés (Tronc Commun)."]
  ),
  makeLesson(
    "3AC-S1-08",
    "Angles au centre et inscrits",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    8,
    "Géométrie",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Angles, triangle isocèle, cercle"],
    [
      "Identifier un angle inscrit et un angle au centre interceptant le même arc.",
      "Appliquer les théorèmes : angle au centre = 2 × angle inscrit, et deux angles inscrits interceptant le même arc sont isométriques."
    ],
    [
      "Angle inscrit et angle au centre dans un cercle.",
      "Relations entre les mesures d'angles interceptant le même arc.",
      "Cas particulier du triangle rectangle inscrit dans un demi-cercle."
    ],
    ["Démontrer la propriété sur les cas simples (un côté passant par le centre)."],
    ["Angles orientés modulo $2\\pi$."],
    ["Angle inscrit et angle au centre", "Angles au centre et angles inscrits"]
  ),
  makeLesson(
    "3AC-S1-09",
    "Triangles isométriques",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    9,
    "Géométrie",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Triangles, droites remarquables, Thalès"],
    [
      "Reconnaître les triangles isométriques.",
      "Utiliser les cas d'isométrie des triangles pour résoudre des problèmes."
    ],
    [
      "Triangles isométriques.",
      "Cas d'isométrie (CCC, CAC, ACA)."
    ],
    ["Insister sur l'ordre des sommets homologues."],
    ["Similitudes directes complexes (2BAC SM)."],
    ["Triangles isométriques et semblables"]
  ),
  makeLesson(
    "3AC-S1-10",
    "Triangles semblables",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    1,
    10,
    "Géométrie",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Triangles isométriques, théorème de Thalès"],
    [
      "Reconnaître les triangles semblables.",
      "Utiliser les cas de similitude et le rapport de similitude pour résoudre des problèmes."
    ],
    [
      "Triangles semblables.",
      "Cas de similitude."
    ],
    ["Insister sur l'ordre des sommets homologues lors de l'écriture des rapports égaux."],
    ["Similitudes directes complexes (2BAC SM)."]
  ),
  makeLesson(
    "3AC-S2-10",
    "Équations et inéquations",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    10,
    "Algèbre",
    "10h",
    "Al Moufid en Mathématiques 3AC",
    ["Équations (2AC), ordre et opérations"],
    [
      "Résoudre une équation du 1er degré et une équation se ramenant au produit nul.",
      "Résoudre une inéquation du 1er degré à une inconnue et représenter l'ensemble des solutions sur une droite graduée.",
      "Modéliser et résoudre un problème par une équation ou une inéquation."
    ],
    [
      "Équations du 1er degré et équations produit nul.",
      "Inéquations du 1er degré et représentation graphique des solutions.",
      "Résolution de problèmes."
    ],
    ["Insister sur le sens du crochet sur la droite graduée selon que l'inégalité est stricte ou large."],
    ["Inéquations du 2nd degré avec discriminant $\\Delta$ (Tronc Commun)."]
  ),
  makeLesson(
    "3AC-S2-11",
    "Systèmes d'équations",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    11,
    "Algèbre",
    "10h",
    "Al Moufid en Mathématiques 3AC",
    ["Équations du 1er degré, équation d'une droite"],
    [
      "Résoudre un système de deux équations du 1er degré à deux inconnues par substitution et par combinaison linéaire.",
      "Interpréter graphiquement la solution d'un système comme intersection de deux droites.",
      "Mettre en système un problème de la vie courante."
    ],
    [
      "Système de deux équations du 1er degré à deux inconnues.",
      "Méthodes algébriques : substitution et combinaison linéaire.",
      "Résolution graphique et problèmes."
    ],
    ["Relier l'unicité de la solution aux coefficients directeurs différents des deux droites."],
    ["Méthode des déterminants / matrices (TC / 1BAC)."]
  ),
  makeLesson(
    "3AC-S2-12",
    "Vecteurs et translation",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    12,
    "Géométrie",
    "10h",
    "Al Moufid en Mathématiques 3AC",
    ["Vecteurs et translation (2AC)"],
    [
      "Utiliser la somme de deux vecteurs, la relation de Chasles et la multiplication d'un vecteur par un réel $k$.",
      "Construire l'image d'une figure par une translation et utiliser ses propriétés de conservation."
    ],
    [
      "Rappels sur les vecteurs et relation de Chasles.",
      "Produit d'un vecteur par un nombre réel (colinéarité intuitive).",
      "Propriétés de la translation."
    ],
    ["Utiliser les vecteurs pour démontrer l'alignement ou le parallélisme."],
    ["Déterminant de deux vecteurs (Tronc Commun)."]
  ),
  makeLesson(
    "3AC-S2-13",
    "Repère dans le plan",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    13,
    "Géométrie",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Repère (1AC), vecteurs, Pythagore"],
    [
      "Calculer les coordonnées d'un vecteur $\\overrightarrow{AB}(x_B-x_A; y_B-y_A)$.",
      "Calculer les coordonnées du milieu d'un segment.",
      "Calculer la distance entre deux points dans un repère orthonormé."
    ],
    [
      "Coordonnées d'un point et d'un vecteur.",
      "Égalité de deux vecteurs par leurs coordonnées.",
      "Coordonnées du milieu et distance $AB = \\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$."
    ],
    ["Justifier la formule de distance à l'aide du théorème de Pythagore."],
    ["Produit scalaire analytique (TC / 1BAC)."]
  ),
  makeLesson(
    "3AC-S2-14",
    "Équation d'une droite",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    14,
    "Géométrie",
    "8h",
    "Al Moufid en Mathématiques 3AC",
    ["Repère dans le plan, fonctions affines"],
    [
      "Déterminer l'équation réduite $y = mx + p$ d'une droite passant par deux points.",
      "Représenter une droite à partir de son équation réduite.",
      "Utiliser les conditions de parallélisme ($m = m'$) et de perpendicularité ($m \\times m' = -1$)."
    ],
    [
      "Équation réduite $y = mx + p$ (coefficient directeur et ordonnée à l'origine).",
      "Représentation graphique d'une droite.",
      "Parallélisme et perpendicularité de deux droites."
    ],
    ["Traiter également les cas des droites parallèles aux axes ($x=a$ et $y=b$)."],
    ["Équation cartésienne $ax+by+c=0$ et vecteur directeur (Tronc Commun)."]
  ),
  makeLesson(
    "3AC-S2-15",
    "Fonctions linéaires et affines",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    15,
    "Analyse",
    "14h",
    "Al Moufid en Mathématiques 3AC",
    ["Proportionnalité, équation d'une droite"],
    [
      "Déterminer l'image et l'antécédent d'un nombre par une fonction linéaire $f(x)=ax$ ou affine $g(x)=ax+b$.",
      "Déterminer l'expression d'une fonction affine à partir de deux points ($a = \\frac{g(x_1)-g(x_2)}{x_1-x_2}$).",
      "Représenter graphiquement une fonction linéaire et une fonction affine."
    ],
    [
      "Fonction linéaire et lien avec la proportionnalité.",
      "Fonction affine et taux de variation constant.",
      "Représentations graphiques et lectures graphiques."
    ],
    ["Lier explicitement $g(x)=ax+b$ à l'équation réduite $y=ax+b$."],
    ["Fonctions paraboliques/hyperboliques, limites et dérivées."]
  ),
  makeLesson(
    "3AC-S2-16",
    "Géométrie dans l'espace",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    16,
    "Géométrie",
    "8h",
    "Al Moufid en Mathématiques 3AC",
    ["Pythagore, pyramide et cône (2AC)"],
    [
      "Reconnaître l'orthogonalité d'une droite et d'un plan dans des solides usuels.",
      "Calculer des longueurs, aires et volumes dans l'espace en utilisant Pythagore et Thalès.",
      "Appliquer l'effet d'un agrandissement ou d'une réduction de rapport $k$ sur les longueurs ($k$), les aires ($k^2$) et les volumes ($k^3$)."
    ],
    [
      "Position relative et orthogonalité droite-plan dans l'espace.",
      "Calcul de volumes (pavé, prisme, cylindre, pyramide, cône).",
      "Agrandissement et réduction."
    ],
    ["Insister sur le facteur $k^2$ pour les aires et $k^3$ pour les volumes lors des sections de pyramides/cônes."],
    ["Produit scalaire et produit vectoriel dans l'espace."]
  ),
  makeLesson(
    "3AC-S2-17",
    "Statistique",
    EducationalLevel.COLLEGE_3AC,
    [Stream.NONE],
    2,
    17,
    "Statistiques",
    "6h",
    "Al Moufid en Mathématiques 3AC",
    ["Statistique (2AC)"],
    [
      "Calculer la moyenne, la médiane et le mode d'une série statistique (valeurs discrètes et regroupées en classes).",
      "Interpréter la dispersion et utiliser les effectifs/fréquences cumulés croissants."
    ],
    [
      "Rappels sur effectifs cumulés et fréquences cumulées.",
      "Paramètres de position : moyenne arithmétique, mode, médiane.",
      "Introduction intuitive à la dispersion."
    ],
    ["Expliquer la détermination de la médiane sur des effectifs pairs et impairs, ainsi que la classe médiane."],
    ["Variance et écart-type (Tronc Commun)."]
  ),

  // =========================================================================
  // TRONC COMMUN SCIENCES & TECHNOLOGIE (LYCEE_TC: TC_SCIENCES, TC_TECHNOLOGIE)
  // =========================================================================
  makeLesson(
    "TC-S1-01",
    "Arithmétique dans N",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    1,
    "Arithmétique",
    "10h",
    "An-Najah en Mathématiques TCS",
    ["Diviseurs et multiples (Collège)"],
    [
      "Utiliser la parité d'un entier ($2k$ ou $2k+1$) pour démontrer des propriétés numériques.",
      "Décomposer un entier en produit de facteurs premiers et déterminer le PGCD et le PPCM.",
      "Tester si un entier naturel est premier."
    ],
    [
      "Nombres pairs et nombres impairs.",
      "Divisibilité dans $\\mathbb{N}$, multiples et diviseurs.",
      "Nombres premiers et décomposition en facteurs premiers.",
      "PGCD et PPCM : définition et calcul."
    ],
    ["Commencer par des situations-problèmes sur la parité ($n(n+1)$ pair) avant de formaliser."],
    ["Congruences modulo $n$, Bézout, Gauss (1BAC/2BAC SM)."],
    ["Arithmétique dans ℕ (PPCM, PGCD)"]
  ),
  makeLesson(
    "TC-S1-02",
    "Calcul vectoriel dans le plan",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    2,
    "Géométrie",
    "8h",
    "An-Najah en Mathématiques TCS",
    ["Vecteurs et translation (3AC)"],
    [
      "Maîtriser les opérations sur les vecteurs et la multiplication par un réel.",
      "Caractériser l'alignement de trois points et le parallélisme de deux droites par la colinéarité.",
      "Caractériser le milieu d'un segment vectoriellement."
    ],
    [
      "Égalité, somme, relation de Chasles et opposé.",
      "Multiplication d'un vecteur par un réel et propriétés.",
      "Colinéarité de deux vecteurs et applications (alignement, parallélisme).",
      "Milieu d'un segment."
    ],
    ["Utiliser systématiquement la relation de Chasles dans les démonstrations vectorielles."],
    ["Barycentre (1BAC)."]
  ),
  makeLesson(
    "TC-S1-03",
    "La projection dans le plan",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    3,
    "Géométrie",
    "6h",
    "An-Najah en Mathématiques TCS",
    ["Théorème de Thalès, calcul vectoriel"],
    [
      "Construire le projeté d'un point sur une droite parallèlement à une autre droite.",
      "Utiliser la conservation du coefficient de colinéarité (Thalès vectoriel) et le théorème de Thalès."
    ],
    [
      "Projection sur une droite parallèlement à une autre ; projection orthogonale.",
      "Conservation du milieu et du coefficient de colinéarité : $\\overrightarrow{A'B'} = k\\overrightarrow{A'C'}$.",
      "Théorème de Thalès direct et réciproque."
    ],
    ["Montrer le lien entre la projection et le repérage dans le plan."],
    ["Projections orthogonales dans l'espace (1BAC/2BAC)."]
  ),
  makeLesson(
    "TC-S1-04",
    "Les ensembles de nombres",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    4,
    "Algèbre",
    "8h",
    "An-Najah en Mathématiques TCS",
    ["Rationnels, racines carrées, identités remarquables (3AC)"],
    [
      "Reconnaître les ensembles $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$.",
      "Maîtriser les calculs algébriques, puissances, écriture scientifique et identités remarquables (y compris degré 3 : $(a\\pm b)^3$, $a^3\\pm b^3$).",
      "Manipuler les racines carrées et les proportions."
    ],
    [
      "Ensembles $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ et inclusions.",
      "Opérations et règles de calcul dans $\\mathbb{R}$.",
      "Identités remarquables d'ordre 2 et 3.",
      "Puissances de $10$ et écriture scientifique."
    ],
    ["Présenter des contre-exemples simples montrant qu'un nombre est irrationnel (ex: $\\sqrt{2}$)."],
    ["Nombres complexes $\\mathbb{C}$ (2BAC)."],
    ["Les ensembles de nombres ℕ, ℤ, ℚ, 𝔻 et ℝ"]
  ),
  makeLesson(
    "TC-S1-05",
    "L'ordre dans R",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    5,
    "Analyse",
    "12h",
    "An-Najah en Mathématiques TCS",
    ["Ordre et opérations (3AC), ensembles de nombres"],
    [
      "Comparer deux nombres réels et utiliser les opérations sur les inégalités.",
      "Maîtriser les intervalles de $\\mathbb{R}$ (union et intersection).",
      "Définir et manipuler la valeur absolue $|x|$ et résoudre $|x-a| \\le r$.",
      "Déterminer des valeurs approchées et des encadrements."
    ],
    [
      "Ordre et opérations dans $\\mathbb{R}$.",
      "Intervalles bornés et non bornés, intersection et réunion.",
      "Valeur absolue : définition, propriétés et distance sur la droite réelle.",
      "Approximations décimales et encadrements."
    ],
    ["Relier $|x - a| \\le r$ à la distance sur la droite numérique et aux intervalles $[a-r; a+r]$."],
    ["Logique formelle avec quantificateurs (1BAC)."],
    ["L'ordre dans ℝ et intervalles"]
  ),
  makeLesson(
    "TC-S1-06",
    "Les polynômes",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    6,
    "Algèbre",
    "8h",
    "An-Najah en Mathématiques TCS",
    ["Calcul littéral, ensembles de nombres"],
    [
      "Reconnaître un polynôme, son degré et ses coefficients ; effectuer des opérations (+, −, ×).",
      "Vérifier qu'un réel $\\alpha$ est racine d'un polynôme $P(x)$ et effectuer la division euclidienne par $(x - \\alpha)$."
    ],
    [
      "Définition d'un polynôme, égalité de deux polynômes, degré.",
      "Opérations sur les polynômes.",
      "Racine d'un polynôme et factorisation par $(x - \\alpha)$ via division euclidienne ou méthode de Horner / identification."
    ],
    ["Insister sur la méthode d'identification des coefficients et la division euclidienne par $x - \\alpha$."],
    ["Polynômes à coefficients complexes (2BAC)."],
    ["Les polynômes (factorisation, racines)"]
  ),
  makeLesson(
    "TC-S1-07",
    "Équations, inéquations et systèmes",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    1,
    7,
    "Algèbre",
    "14h",
    "An-Najah en Mathématiques TCS",
    ["Les polynômes, ordre dans R"],
    [
      "Résoudre une équation du 1er ou 2nd degré à une inconnue (forme canonique et discriminant $\\Delta$).",
      "Étudier le signe d'un binôme $ax+b$ et d'un trinôme $ax^2+bx+c$ pour résoudre des inéquations.",
      "Résoudre un système de deux équations du 1er degré par la méthode du déterminant (Cramer) et graphiquement."
    ],
    [
      "Équations et inéquations du 1er degré, tableau de signe.",
      "Équation du 2nd degré $ax^2+bx+c=0$ (discriminant, somme et produit des racines).",
      "Signe du trinôme et inéquations du 2nd degré.",
      "Systèmes linéaires à 2 inconnues : déterminant et régionnement du plan."
    ],
    ["Démontrer la formule du discriminant à partir de la forme canonique."],
    ["Systèmes 3×3 par pivots complexes (1BAC Eco) ou nombres complexes si $\\Delta < 0$."]
  ),
  makeLesson(
    "TC-S2-08",
    "La droite dans le plan",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    8,
    "Géométrie",
    "10h",
    "An-Najah en Mathématiques TCS",
    ["Calcul vectoriel, équation réduite (3AC)"],
    [
      "Déterminer l'équation cartésienne $ax + by + c = 0$ d'une droite et son vecteur directeur.",
      "Déterminer une représentation paramétrique d'une droite.",
      "Étudier la position relative de deux droites via le déterminant des vecteurs directeurs."
    ],
    [
      "Repère du plan et déterminant de deux vecteurs $\\det(\\vec{u},\\vec{v})$.",
      "Équation cartésienne d'une droite.",
      "Représentation paramétrique d'une droite.",
      "Positions relatives (parallèles, sécantes, confondues)."
    ],
    ["Faire le pont entre l'équation réduite $y=mx+p$ vue au collège et l'équation cartésienne $ax+by+c=0$."],
    ["Vecteur normal et équation d'un cercle (1BAC)."]
  ),
  makeLesson(
    "TC-S2-09",
    "Trigonométrie 1 (Calculs)",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    9,
    "Trigonométrie",
    "10h",
    "An-Najah en Mathématiques TCS",
    ["Trigonométrie (3AC), angles"],
    [
      "Convertir entre degrés, radians et grades et placer l'abscisse curviligne principale sur le cercle trigonométrique.",
      "Calculer $\\cos x$, $\\sin x$ et $\\tan x$ pour les angles remarquables et utiliser les formules des angles associés."
    ],
    [
      "Cercle trigonométrique orienté, radian et abscisses curvilignes.",
      "Angles orientés de deux demi-droites ou de deux vecteurs.",
      "Cosinus, sinus, tangente et relations fondamentales ($\\cos^2 x + \\sin^2 x = 1$, angles associés)."
    ],
    ["Insister sur la recherche de l'abscisse curviligne principale dans $]-\\pi; \\pi]$."],
    ["Formules d'addition $\\cos(a+b)$ et duplication (1BAC)."],
    ["Trigonométrie 1 (Cercle trigonométrique)"]
  ),
  makeLesson(
    "TC-S2-10",
    "Trigonométrie 2 (Équations)",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    10,
    "Trigonométrie",
    "8h",
    "An-Najah en Mathématiques TCS",
    ["Trigonométrie 1"],
    [
      "Résoudre dans $\\mathbb{R}$ et sur un intervalle donné les équations $\\cos x = a$, $\\sin x = a$, $\\tan x = a$.",
      "Résoudre graphiquement sur le cercle trigonométrique des inéquations trigonométriques simples."
    ],
    [
      "Résolution de $\\cos x = \\cos \\alpha$, $\\sin x = \\sin \\alpha$, $\\tan x = \\tan \\alpha$.",
      "Résolution d'inéquations trigonométriques sur $[0;2\\pi]$ ou $[-\\pi;\\pi]$ à l'aide du cercle."
    ],
    ["Toujours accompagner la résolution d'une représentation sur le cercle trigonométrique."],
    ["Équations linéaires $a\\cos x + b\\sin x = c$ (1BAC)."],
    ["Trigonométrie 2 (Équations trigonométriques)"]
  ),
  makeLesson(
    "TC-S2-11",
    "Généralités sur les fonctions",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    11,
    "Analyse",
    "14h",
    "An-Najah en Mathématiques TCS",
    ["Ordre dans R, équations du 2nd degré"],
    [
      "Déterminer le domaine de définition $D_f$ d'une fonction numérique.",
      "Étudier la parité (fonction paire/impaire) et les symétries de la courbe.",
      "Étudier les variations d'une fonction à l'aide du taux de variation $T = \\frac{f(x_1)-f(x_2)}{x_1-x_2}$ et dresser le tableau de variations.",
      "Représenter les fonctions usuelles ($ax^2+bx+c$, $\\frac{ax+b}{cx+d}$, $\\sqrt{x+a}$, $\\sin x, \\cos x$)."
    ],
    [
      "Domaine de définition et égalité de deux fonctions.",
      "Parité et interprétation géométrique.",
      "Monotonie, taux de variation et extrema.",
      "Fonctions de référence : polynôme du 2nd degré (parabole), homographique (hyperbole), racine carrée, sin et cos."
    ],
    ["Aucune dérivée ni limite ne doit être utilisée ! Utiliser exclusivement le taux de variation pour la monotonie."],
    ["Limites, continuité et dérivation (1BAC/2BAC)."]
  ),
  makeLesson(
    "TC-S2-12",
    "Transformations du plan",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    12,
    "Géométrie",
    "10h",
    "An-Najah en Mathématiques TCS",
    ["Symétries, translation, calcul vectoriel"],
    [
      "Connaître et utiliser les propriétés de la symétrie axiale, centrale, de la translation et de l'homothétie.",
      "Utiliser la conservation du coefficient de colinéarité et du rapport des longueurs ($k$ pour homothétie)."
    ],
    [
      "Symétries axiale et centrale, translation (propriété caractéristique $\\overrightarrow{M'N'}=\\overrightarrow{MN}$).",
      "Homothétie de centre $\\Omega$ et de rapport $k$ ($\\overrightarrow{\\Omega M'}=k\\overrightarrow{\\Omega M}$).",
      "Images de figures usuelles (droite, segment, cercle)."
    ],
    ["Insister sur la propriété caractéristique de l'homothétie : $\\overrightarrow{M'N'} = k\\overrightarrow{MN}$."],
    ["Rotation approfondie (1BAC), similitudes complexes (2BAC SM)."]
  ),
  makeLesson(
    "TC-S2-13",
    "Le produit scalaire (plan)",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    13,
    "Géométrie",
    "10h",
    "An-Najah en Mathématiques TCS",
    ["Calcul vectoriel, trigonométrie, Pythagore"],
    [
      "Calculer le produit scalaire $\\vec{u}\\cdot\\vec{v}$ par projection orthogonale et par la formule trigonométrique.",
      "Caractériser l'orthogonalité de deux vecteurs.",
      "Appliquer le théorème d'Al-Kashi et le théorème de la médiane dans un triangle."
    ],
    [
      "Définition géométrique du produit scalaire et symétrie/bilinéarité.",
      "Orthogonalité.",
      "Relations métriques dans un triangle : Al-Kashi, théorème de la médiane, aire d'un triangle ($\\frac{1}{2}bc\\sin\\hat{A}$)."
    ],
    ["Rester sur l'approche géométrique et métrique (l'étude analytique complète avec cercle vient en 1BAC)."],
    ["Produit vectoriel, sphère, cercle analytique complet (1BAC)."],
    ["Le produit scalaire"]
  ),
  makeLesson(
    "TC-S2-14",
    "Géométrie dans l'espace",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    14,
    "Géométrie",
    "14h",
    "An-Najah en Mathématiques TCS",
    ["Géométrie dans l'espace (3AC)"],
    [
      "Déterminer les positions relatives de droites et de plans dans l'espace.",
      "Démontrer le parallélisme et l'orthogonalité (droite-plan, plan-plan) à l'aide des théorèmes fondamentaux."
    ],
    [
      "Axiomes d'incidence et détermination d'un plan.",
      "Positions relatives (droite-droite, droite-plan, plan-plan).",
      "Parallélisme dans l'espace (théorème du toit).",
      "Orthogonalité dans l'espace."
    ],
    ["Privilégier les figures dans des solides familiers (cube, tétraèdre) et la justification axiomatique."],
    ["Vecteurs de l'espace et équations cartésiennes de plans/sphères (1BAC)."],
    ["Géométrie dans l'espace (droites et plans)"]
  ),
  makeLesson(
    "TC-S2-15",
    "Statistiques",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_SCIENCES, Stream.TC_TECHNOLOGIE],
    2,
    15,
    "Statistiques",
    "8h",
    "An-Najah en Mathématiques TCS",
    ["Statistique (3AC)"],
    [
      "Calculer les paramètres de position (mode, moyenne, médiane, quartiles).",
      "Calculer les paramètres de dispersion (étendue, écart moyen, variance $V$, écart-type $\\sigma$)."
    ],
    [
      "Rappels sur effectifs/fréquences cumulés et graphiques.",
      "Paramètres de position : moyenne, médiane, mode.",
      "Paramètres de dispersion : écart moyen, variance et écart-type."
    ],
    ["Utiliser la formule de Koenig-Huygens $V = \\overline{x^2} - \\bar{x}^2$ et l'usage de la calculatrice."],
    ["Probabilités et corrélation à deux variables (1BAC/2BAC)."],
    ["Statistiques (Paramètres)"]
  ),

  // =========================================================================
  // TRONC COMMUN LETTRES & SCIENCES HUMAINES (TC_LETTRES)
  // =========================================================================
  makeLesson(
    "TCL-S1-01",
    "Calcul numérique dans R",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_LETTRES],
    1,
    1,
    "Algèbre",
    "10h",
    "Manuel officiel Tronc Commun Lettres",
    ["Calcul numérique (3AC)"],
    [
      "Maîtriser les opérations sur les fractions, puissances, racines carrées et proportions.",
      "Résoudre des problèmes de pourcentages, taux d'augmentation/diminution et échelles."
    ],
    [
      "Opérations dans $\\mathbb{R}$ et règles de calcul.",
      "Proportionnalité et pourcentages appliqués à la vie courante.",
      "Ordre et encadrements simples, intervalles."
    ],
    ["Contextes issus de la vie sociale, démographique et économique."],
    ["Arithmétique formelle, polynômes de degré >= 3."]
  ),
  makeLesson(
    "TCL-S1-02",
    "L'ordre dans R",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_LETTRES],
    1,
    2,
    "Algèbre",
    "8h",
    "Manuel officiel Tronc Commun Lettres",
    ["Ordre et opérations (3AC)"],
    [
      "Comparer deux nombres réels et utiliser les intervalles de $\\mathbb{R}$.",
      "Encadrer des sommes et produits simples et utiliser la valeur absolue."
    ],
    [
      "Ordre et opérations.",
      "Intervalles de $\\mathbb{R}$, réunion et intersection.",
      "Valeur absolue simple."
    ],
    ["Privilégier la lecture sur la droite graduée."],
    ["Démonstrations abstraites."]
  ),
  makeLesson(
    "TCL-S1-03",
    "Équations, inéquations et systèmes",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_LETTRES],
    1,
    3,
    "Algèbre",
    "12h",
    "Manuel officiel Tronc Commun Lettres",
    ["Calcul numérique, équations (3AC)"],
    [
      "Résoudre les équations et inéquations du 1er degré et du 2nd degré (via $\\Delta$).",
      "Résoudre des systèmes de deux équations du 1er degré et des problèmes concrets."
    ],
    [
      "Équations et inéquations du 1er degré.",
      "Équation du 2nd degré $ax^2+bx+c=0$ et signe du trinôme.",
      "Systèmes de 2 équations à 2 inconnues."
    ],
    ["Insister sur le tableau de signe du trinôme et la résolution de problèmes."],
    ["Paramètres complexes dans les équations."]
  ),
  makeLesson(
    "TCL-S2-04",
    "Statistiques",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_LETTRES],
    2,
    4,
    "Statistiques",
    "10h",
    "Manuel officiel Tronc Commun Lettres",
    ["Statistique (3AC)"],
    [
      "Organiser des données statistiques et tracer histogrammes et polygones des effectifs.",
      "Calculer moyenne, médiane, mode, variance et écart-type."
    ],
    [
      "Séries statistiques discrètes et continues (en classes).",
      "Représentations graphiques.",
      "Paramètres de position et de dispersion."
    ],
    ["S'appuyer sur des données géographiques, socio-économiques et scolaires."],
    ["Statistique à deux variables (2BAC Éco)."]
  ),
  makeLesson(
    "TCL-S2-05",
    "Généralités sur les fonctions numériques",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_LETTRES],
    2,
    5,
    "Analyse",
    "12h",
    "Manuel officiel Tronc Commun Lettres",
    ["Fonctions linéaires et affines (3AC)"],
    [
      "Déterminer l'ensemble de définition et lire graphiquement images, antécédents et variations.",
      "Étudier la parité et représenter les fonctions $x \\mapsto ax^2$ et $x \\mapsto \\frac{a}{x}$."
    ],
    [
      "Notion de fonction et domaine de définition.",
      "Représentation graphique, parité, sens de variation.",
      "Fonctions usuelles : affine, carrée, inverse."
    ],
    ["Insister sur la lecture et l'interprétation graphique."],
    ["Limites et dérivées (1BAC)."]
  ),
  makeLesson(
    "TCL-S2-06",
    "La droite dans le plan",
    EducationalLevel.LYCEE_TC,
    [Stream.TC_LETTRES],
    2,
    6,
    "Géométrie",
    "8h",
    "Manuel officiel Tronc Commun Lettres",
    ["Repère dans le plan (3AC)"],
    [
      "Déterminer l'équation d'une droite dans un repère et vérifier l'alignement de points.",
      "Interpréter graphiquement les solutions d'un système."
    ],
    [
      "Repère du plan et coordonnées.",
      "Équation d'une droite et parallélisme.",
      "Régionnement du plan."
    ],
    ["Rester concret et graphique."],
    ["Produit scalaire, projection, transformations avancées."]
  ),

  // =========================================================================
  // 1ère BAC SCIENCES MATHÉMATIQUES (SC_MATH_A & SC_MATH_B)
  // =========================================================================
  makeLesson(
    "1SM-S1-01",
    "Notions de logique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    1,
    "Logique",
    "14h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Ensembles de nombres, ordre dans R (TC)"],
    [
      "Maîtriser les propositions, fonctions propositionnelles et quantificateurs ($\\forall, \\exists$) et leur négation.",
      "Maîtriser les connecteurs logiques (négation, conjonction, disjonction, implication, équivalence) et les lois logiques.",
      "Utiliser les modes de raisonnement : contre-exemple, contraposition, disjonction des cas, absurde, récurrence."
    ],
    [
      "Propositions, quantificateurs universel et existentiel.",
      "Opérations logiques et tables de vérité.",
      "Lois de Morgan et équivalences fondamentales.",
      "Raisonnements mathématiques (y compris par récurrence)."
    ],
    ["Réinvestir systématiquement ces modes de raisonnement dans tous les chapitres suivants."],
    ["Logique formelle du premier ordre universitaire."]
  ),
  makeLesson(
    "1SM-S1-02",
    "Ensembles et applications",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    2,
    "Algèbre",
    "16h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Notions de logique"],
    [
      "Maîtriser l'écriture en compréhension/extension, inclusion, égalité, intersection, réunion, différence, différence symétrique et produit cartésien.",
      "Déterminer l'image directe et l'image réciproque d'une partie par une application.",
      "Étudier l'injectivité, la surjectivité et la bijectivité d'une application et déterminer sa bijection réciproque."
    ],
    [
      "Ensembles : parties de $E$, opérations ($\\cap, \\cup, \\bar{A}, \\Delta, \\times$), lois de Morgan.",
      "Applications : définition, image directe/réciproque.",
      "Injection, surjection, bijection, composée $g \\circ f$ et réciproque $f^{-1}$."
    ],
    ["Démontrer les propriétés fondamentales (ex: bijection composée)."],
    ["Cardinal infini / théorème de Cantor-Bernstein."]
  ),
  makeLesson(
    "1SM-S1-03",
    "Généralités sur les fonctions",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    3,
    "Analyse",
    "14h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Généralités sur les fonctions (TC), logique, applications"],
    [
      "Étudier les fonctions majorées, minorées, bornées et comparer deux fonctions.",
      "Déterminer la composée de deux fonctions et étudier sa monotonie.",
      "Étudier les fonctions périodiques et les fonctions $x \\mapsto \\sqrt{ax+b}$, $x \\mapsto E(x)$ (partie entière)."
    ],
    [
      "Fonctions majorées, minorées, bornées ; extrema.",
      "Périodicité et symétries (axe $x=a$, centre $\\Omega(a,b)$).",
      "Composée de deux fonctions et monotonie.",
      "Fonction partie entière $E(x)$."
    ],
    ["Utiliser $f(2a-x)=f(x)$ et $f(2a-x)+f(x)=2b$ pour les axes et centres de symétrie."],
    ["Limites et dérivées (vues en S2)."]
  ),
  makeLesson(
    "1SM-S1-04",
    "Les suites numériques",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    4,
    "Analyse",
    "14h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Logique (récurrence), généralités sur les fonctions"],
    [
      "Démontrer par récurrence qu'une suite est majorée, minorée ou bornée.",
      "Étudier la monotonie d'une suite.",
      "Reconnaître et exploiter les suites arithmétiques et géométriques (terme général, somme des termes)."
    ],
    [
      "Génération d'une suite (explicite, récurrente).",
      "Suites majorées, minorées, bornées et monotonie.",
      "Suites arithmétiques et géométriques."
    ],
    ["La limite d'une suite n'est étudiée qu'en 2ème Bac (ne pas utiliser $\\lim u_n$ en 1BAC !)."],
    ["Convergence, limite d'une suite, suites adjacentes (2ème Bac)."]
  ),
  makeLesson(
    "1SM-S1-05",
    "Le barycentre dans le plan",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    5,
    "Géométrie",
    "10h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Calcul vectoriel (TC)"],
    [
      "Déterminer le barycentre de 2, 3 ou 4 points pondérés (existence $\\sum \\alpha_i \\neq 0$).",
      "Utiliser la propriété caractéristique, l'associativité et les coordonnées du barycentre.",
      "Utiliser le barycentre pour démontrer l'alignement, le concours de droites et déterminer des ensembles de points."
    ],
    [
      "Barycentre de deux, puis de trois ou quatre points pondérés.",
      "Homogénéité, propriété de réduction $\\sum \\alpha_i \\overrightarrow{MA_i} = (\\sum \\alpha_i)\\overrightarrow{MG}$.",
      "Associativité du barycentre et coordonnées analytiques."
    ],
    ["Traiter les ensembles de points du type $\\|\\alpha\\overrightarrow{MA}+\\beta\\overrightarrow{MB}\\| = k$."],
    ["Barycentre dans l'espace (introduit en géométrie analytique espace)."]
  ),
  makeLesson(
    "1SM-S1-06",
    "Produit scalaire dans le plan",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    6,
    "Géométrie",
    "14h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Produit scalaire (TC), droite dans le plan"],
    [
      "Utiliser l'expression analytique du produit scalaire et le vecteur normal à une droite.",
      "Calculer la distance d'un point à une droite.",
      "Déterminer l'équation cartésienne et paramétrique d'un cercle, la tangente à un cercle et étudier l'intersection droite-cercle."
    ],
    [
      "Expression analytique du produit scalaire et norme.",
      "Vecteur normal à une droite et distance point-droite.",
      "Étude analytique du cercle (équation, intersection avec une droite, tangente)."
    ],
    ["Inclure les inéquations décrivant l'intérieur et l'extérieur d'un disque."],
    ["Coniques (hors programme)."],
    ["Étude analytique du produit scalaire"]
  ),
  makeLesson(
    "1SM-S2-07",
    "Calcul trigonométrique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    7,
    "Trigonométrie",
    "14h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Trigonométrie 1 et 2 (TC)"],
    [
      "Maîtriser les formules d'addition, de duplication et de linéarisation.",
      "Transformer $a\\cos x + b\\sin x$ en $r\\cos(x-\\varphi)$ et résoudre les équations et inéquations trigonométriques."
    ],
    [
      "Formules d'addition $\\cos(a\\pm b), \\sin(a\\pm b), \\tan(a\\pm b)$.",
      "Formules de duplication et de linéarisation ($\\cos 2a, \\sin 2a, \\cos^2 a, \\sin^2 a$).",
      "Transformation de sommes en produits et vice versa.",
      "Équation $a\\cos x + b\\sin x = c$."
    ],
    ["Démontrer $\\cos(a-b)$ à l'aide du produit scalaire sur le cercle trigonométrique."],
    ["Formules d'Euler complexes (2BAC)."]
  ),
  makeLesson(
    "1SM-S2-08",
    "La rotation dans le plan",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    8,
    "Géométrie",
    "12h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Transformations du plan, trigonométrie"],
    [
      "Construire l'image d'un point par une rotation de centre $\\Omega$ et d'angle $\\theta$.",
      "Utiliser les propriétés de conservation (distance, angle orienté, milieu, alignement) et la réciproque."
    ],
    [
      "Définition d'une rotation $R(\\Omega, \\theta)$.",
      "Propriétés de conservation (isométrie) et angle de vecteurs $(\\overrightarrow{MN}; \\overrightarrow{M'N'}) \\equiv \\theta [2\\pi]$.",
      "Images d'une droite, d'un segment, d'un cercle."
    ],
    ["Aucune écriture complexe $z' - \\omega = e^{i\\theta}(z - \\omega)$ en 1BAC (réservée à la 2BAC)."],
    ["Écriture complexe de la rotation (2BAC)."]
  ),
  makeLesson(
    "1SM-S2-09",
    "Limites d'une fonction",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    9,
    "Analyse",
    "18h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Généralités sur les fonctions, ordre dans R"],
    [
      "Connaître la définition formelle ($\\varepsilon, \\alpha$) et opérationnelle des limites finies et infinies.",
      "Calculer les limites de fonctions polynômes, rationnelles, irrationnelles et trigonométriques ($\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$).",
      "Utiliser les théorèmes de comparaison et d'encadrement."
    ],
    [
      "Approche intuitive et définition de la limite en un point et à l'infini.",
      "Limites usuelles et opérations sur les limites (formes indéterminées).",
      "Limites des fonctions trigonométriques et théorèmes d'ordre."
    ],
    ["Ne pas utiliser les fonctions $\\ln$ ou $\\exp$ ni la règle de L'Hôpital."],
    ["Continuité, TVI, $\\ln$, $\\exp$ (2BAC), règle de L'Hôpital."]
  ),
  makeLesson(
    "1SM-S2-10",
    "Dérivabilité",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    10,
    "Analyse",
    "16h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Limites d'une fonction"],
    [
      "Calculer le nombre dérivé en un point (dérivabilité à droite/à gauche) et déterminer l'équation de la tangente.",
      "Calculer la fonction dérivée des fonctions usuelles et des composées.",
      "Relier le signe de $f'$ aux variations de $f$ et aux extrema."
    ],
    [
      "Nombre dérivé, interprétation géométrique (tangente, demi-tangentes).",
      "Dérivabilité sur un intervalle et opérations sur les dérivées.",
      "Dérivée et sens de variation, extrema locaux."
    ],
    ["Démontrer la dérivée de $x^n$, $\\sqrt{x}$, $\\sin x$ et $\\cos x$."],
    ["Rolle, TAF, IAF, dérivée de $f^{-1}$ (2BAC SM)."]
  ),
  makeLesson(
    "1SM-S2-11",
    "Étude des fonctions",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    11,
    "Analyse",
    "16h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Limites, dérivabilité"],
    [
      "Déterminer les asymptotes (verticales, horizontales, obliques) et les branches paraboliques.",
      "Étudier la concavité, la convexité et les points d'inflexion via $f''$.",
      "Tracer avec précision la courbe représentative $\\mathcal{C}_f$."
    ],
    [
      "Branches infinies (asymptotes et directions asymptotiques).",
      "Dérivée seconde, concavité et points d'inflexion.",
      "Plan complet d'étude d'une fonction et représentation graphique."
    ],
    ["Inclure des études de fonctions rationnelles, irrationnelles et trigonométriques."],
    ["Fonctions $\\ln$ et $\\exp$ (2BAC)."]
  ),
  makeLesson(
    "1SM-S2-12",
    "Dénombrement",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    12,
    "Probabilités",
    "10h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Ensembles et applications"],
    [
      "Utiliser le principe fondamental du dénombrement et le cardinal d'un ensemble fini.",
      "Calculer et utiliser les arrangements $A_n^p$, permutations $n!$ et combinaisons $C_n^p$.",
      "Appliquer la formule du binôme de Newton et le triangle de Pascal."
    ],
    [
      "Cardinal d'un ensemble fini, cardinal de $A\\cup B$ et $A\\times B$.",
      "Tirages successifs avec/sans remise et tirages simultanés.",
      "$A_n^p$, $n!$, $C_n^p$ et propriétés ; formule du binôme."
    ],
    ["Relier $A_n^p$ aux applications injectives et $C_n^p$ aux parties à $p$ éléments."],
    ["Calcul des probabilités et variables aléatoires (2BAC)."]
  ),
  makeLesson(
    "1SM-S2-13",
    "Arithmétique dans Z",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    13,
    "Arithmétique",
    "12h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Arithmétique dans N (TC), logique"],
    [
      "Maîtriser la divisibilité dans $\\mathbb{Z}$ et la division euclidienne.",
      "Utiliser l'algorithme d'Euclide pour déterminer le PGCD et le PPCM.",
      "Maîtriser la congruence modulo $n$ ($a \\equiv b [n]$) et résoudre des équations de congruence simples."
    ],
    [
      "Divisibilité dans $\\mathbb{Z}$ et division euclidienne.",
      "Nombres premiers, PGCD, PPCM, algorithme d'Euclide.",
      "Congruence modulo $n$ et compatibilité avec $+$ et $\\times$ ; ensemble $\\mathbb{Z}/n\\mathbb{Z}$."
    ],
    ["Les théorèmes de Bézout et de Gauss complets sont approfondis en 2ème Bac SM."],
    ["Théorème de Fermat et structure de corps de $\\mathbb{Z}/p\\mathbb{Z}$ (2BAC SM)."]
  ),
  makeLesson(
    "1SM-S2-14",
    "Vecteurs de l'espace",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    14,
    "Géométrie",
    "8h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Géométrie dans l'espace (TC), calcul vectoriel"],
    [
      "Étendre la notion de vecteur, la relation de Chasles et la colinéarité à l'espace.",
      "Caractériser la coplanarité de trois vecteurs et de quatre points."
    ],
    [
      "Vecteurs de l'espace et colinéarité.",
      "Vecteurs coplanaires : $\\vec{w} = x\\vec{u} + y\\vec{v}$.",
      "Caractérisation vectorielle d'une droite et d'un plan."
    ],
    ["Utiliser pour démontrer l'alignement et la coplanarité sans coordonnées."],
    ["Espaces vectoriels abstraits (2BAC SM)."]
  ),
  makeLesson(
    "1SM-S2-15",
    "Géométrie analytique de l'espace",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    15,
    "Géométrie",
    "12h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Vecteurs de l'espace"],
    [
      "Déterminer une représentation paramétrique d'une droite et d'un plan.",
      "Déterminer l'équation cartésienne d'un plan (via le déterminant de 3 vecteurs).",
      "Étudier les positions relatives (droite-droite, droite-plan, plan-plan) analytiquement."
    ],
    [
      "Repère de l'espace et déterminant de 3 vecteurs.",
      "Représentations paramétriques d'une droite et d'un plan.",
      "Équation cartésienne d'un plan et positions relatives."
    ],
    ["Inclure le calcul de déterminant $3\\times 3$ par Sarrus ou développement."],
    ["Produit scalaire et sphère vus dans les chapitres suivants."]
  ),
  makeLesson(
    "1SM-S2-16",
    "Produit scalaire dans l'espace",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    16,
    "Géométrie",
    "10h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Géométrie analytique de l'espace, produit scalaire plan"],
    [
      "Calculer le produit scalaire analytique dans l'espace et caractériser l'orthogonalité.",
      "Déterminer le vecteur normal à un plan et calculer la distance d'un point à un plan.",
      "Déterminer l'équation d'une sphère et étudier l'intersection sphère-plan et sphère-droite."
    ],
    [
      "Expression analytique du produit scalaire et norme.",
      "Vecteur normal à un plan et distance point-plan.",
      "Étude analytique de la sphère et positions relatives avec un plan ou une droite."
    ],
    ["Insister sur le critère $d(\\Omega, (P)) < R$ pour l'intersection d'une sphère et d'un plan."],
    []
  ),
  makeLesson(
    "1SM-S2-17",
    "Produit vectoriel",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    17,
    "Géométrie",
    "8h",
    "Al Moufid en Mathématiques 1BAC SM",
    ["Produit scalaire dans l'espace"],
    [
      "Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ dans un repère orthonormé direct.",
      "Calculer l'aire d'un triangle ou d'un parallélogramme et la distance d'un point à une droite."
    ],
    [
      "Orientation de l'espace et produit vectoriel.",
      "Expression analytique de $\\vec{u} \\wedge \\vec{v}$ et propriétés.",
      "Applications : aire d'un triangle, colinéarité, distance point-droite, vecteur normal à un plan."
    ],
    ["Préciser la convention du repère orthonormé direct."],
    []
  ),

  // =========================================================================
  // 1ère BAC SCIENCES EXPÉRIMENTALES (SC_EXPERIMENTAL)
  // =========================================================================
  makeLesson(
    "1EXP-S1-01",
    "Notions de logique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    1,
    1,
    "Logique",
    "10h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Calcul algébrique (TC)"],
    [
      "Utiliser les quantificateurs ($\\forall, \\exists$) et les connecteurs logiques.",
      "Pratiquer les raisonnements par contre-exemple, contraposition, absurde, disjonction des cas et récurrence."
    ],
    [
      "Propositions et quantificateurs.",
      "Connecteurs logiques et négation.",
      "Modes de raisonnement (dont la récurrence)."
    ],
    ["Rester pragmatique sans théorie formelle excessive."],
    ["Ensembles et applications abstraits (1BAC SM)."]
  ),
  makeLesson(
    "1EXP-S1-02",
    "Généralités sur les fonctions",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    1,
    2,
    "Analyse",
    "10h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Généralités sur les fonctions (TC)"],
    [
      "Étudier les extrema, fonctions bornées et la monotonie d'une composée.",
      "Représenter les fonctions $x \\mapsto \\sqrt{x+a}$ et $x \\mapsto ax^3$."
    ],
    [
      "Fonctions majorées, minorées, bornées.",
      "Composée de deux fonctions et monotonie.",
      "Fonctions périodiques et comparaison de fonctions."
    ],
    ["Pas de fonction partie entière $E(x)$ ni d'exercices trop abstraits."],
    ["Partie entière $E(x)$ (SM), limites/dérivées (S2)."]
  ),
  makeLesson(
    "1EXP-S1-03",
    "Les suites numériques",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    1,
    3,
    "Analyse",
    "12h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Logique (récurrence), fonctions"],
    [
      "Étudier la monotonie et le caractère borné d'une suite (par récurrence).",
      "Maîtriser les suites arithmétiques et géométriques (terme général et somme)."
    ],
    [
      "Définition d'une suite et modes de génération.",
      "Suites majorées, minorées, bornées et monotonie.",
      "Suites arithmétiques et suites géométriques."
    ],
    ["Ne pas introduire la limite d'une suite (vue en 2BAC)."],
    ["Limites de suites (2BAC)."]
  ),
  makeLesson(
    "1EXP-S1-04",
    "Le barycentre dans le plan",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    1,
    4,
    "Géométrie",
    "8h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Calcul vectoriel (TC)"],
    [
      "Déterminer le barycentre de 2 ou 3 points pondérés.",
      "Utiliser la réduction vectorielle, l'associativité et les coordonnées du barycentre."
    ],
    [
      "Barycentre de 2 et 3 points pondérés.",
      "Propriété caractéristique et associativité.",
      "Coordonnées analytiques du barycentre."
    ],
    ["Applications géométriques simples (alignement, concours, lieux géométriques simples)."],
    ["Barycentre de $n$ points dans l'espace."]
  ),
  makeLesson(
    "1EXP-S1-05",
    "Le produit scalaire dans le plan",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    1,
    5,
    "Géométrie",
    "10h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Produit scalaire (TC), droite dans le plan"],
    [
      "Utiliser le produit scalaire analytique, le vecteur normal et la distance point-droite.",
      "Déterminer l'équation d'un cercle et étudier la tangente et les positions relatives."
    ],
    [
      "Expression analytique du produit scalaire et orthogonalité.",
      "Vecteur normal et distance d'un point à une droite.",
      "Cercle dans le plan (équation cartésienne, tangente, intersection)."
    ],
    ["Mettre l'accent sur les applications analytiques."],
    ["Coniques."],
    ["Étude analytique du produit scalaire"]
  ),
  makeLesson(
    "1EXP-S1-06",
    "Calcul trigonométrique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    1,
    6,
    "Trigonométrie",
    "10h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Trigonométrie (TC)"],
    [
      "Appliquer les formules d'addition et de duplication.",
      "Résoudre les équations du type $a\\cos x + b\\sin x = c$ et inéquations trigonométriques simples."
    ],
    [
      "Formules d'addition et de duplication.",
      "Transformation de $a\\cos x + b\\sin x$.",
      "Équations et inéquations trigonométriques."
    ],
    ["Admettre les formules de transformation complexes si besoin, privilégier l'application."],
    ["Formules d'Euler complexes (2BAC)."]
  ),
  makeLesson(
    "1EXP-S2-07",
    "La rotation dans le plan",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    2,
    7,
    "Géométrie",
    "8h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Transformations du plan (TC)"],
    [
      "Construire l'image d'un point ou d'une figure par une rotation.",
      "Utiliser les propriétés de conservation de la rotation."
    ],
    [
      "Définition de la rotation $R(\\Omega, \\theta)$.",
      "Propriétés de conservation (longueurs, angles, milieux).",
      "Images de droites et cercles."
    ],
    ["Aucune notation complexe."],
    ["Écriture complexe (2BAC)."]
  ),
  makeLesson(
    "1EXP-S2-08",
    "Limites d'une fonction",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    2,
    8,
    "Analyse",
    "12h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Généralités sur les fonctions"],
    [
      "Calculer les limites finies et infinies des fonctions polynômes, rationnelles, irrationnelles et trigonométriques.",
      "Lever les formes indéterminées usuelles et utiliser les théorèmes de comparaison."
    ],
    [
      "Limites usuelles en un point et à l'infini.",
      "Opérations sur les limites et formes indéterminées.",
      "Limites des fonctions trigonométriques ($\\lim_{x\\to 0}\\frac{\\sin x}{x}=1$)."
    ],
    ["Ne pas exiger la définition formelle avec $(\\varepsilon, \\alpha)$ en Sciences Expérimentales."],
    ["Définition $(\\varepsilon, \\alpha)$ formelle (SM), $\\ln$, $\\exp$, règle de L'Hôpital."]
  ),
  makeLesson(
    "1EXP-S2-09",
    "Dérivation",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    2,
    9,
    "Analyse",
    "14h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Limites d'une fonction"],
    [
      "Calculer le nombre dérivé, déterminer l'équation de la tangente.",
      "Calculer la dérivée des fonctions usuelles, sommes, produits, quotients, $f(ax+b)$ et $\\sqrt{u}$.",
      "Étudier le sens de variation et les extrema à l'aide du signe de $f'$."
    ],
    [
      "Nombre dérivé, tangente à une courbe.",
      "Dérivabilité à droite/gauche et dérivées usuelles.",
      "Opérations sur les dérivées et signe de $f'$."
    ],
    ["Approche cinématique/géométrique via le taux de variation."],
    ["Dérivée de fonction réciproque, Rolle, TAF (2BAC)."],
    ["Dérivabilité"]
  ),
  makeLesson(
    "1EXP-S2-10",
    "Représentation graphique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    2,
    10,
    "Analyse",
    "12h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Limites, dérivation"],
    [
      "Déterminer les branches infinies (asymptotes et branches paraboliques) d'une courbe.",
      "Étudier la concavité, les points d'inflexion et tracer le graphe complet d'une fonction."
    ],
    [
      "Asymptotes verticales, horizontales, obliques et branches paraboliques.",
      "Concavité et points d'inflexion.",
      "Plan d'étude complet d'une fonction."
    ],
    ["S'entraîner sur des fonctions polynômes (deg 3), rationnelles et irrationnelles."],
    ["Fonctions $\\ln$ et $\\exp$ (2BAC)."],
    ["Étude et représentation graphique des fonctions"]
  ),
  makeLesson(
    "1EXP-S2-11",
    "Vecteurs de l'espace",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    2,
    11,
    "Géométrie",
    "6h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Géométrie dans l'espace (TC)"],
    [
      "Reconnaître et démontrer la colinéarité et la coplanarité de vecteurs dans l'espace."
    ],
    [
      "Calcul vectoriel dans l'espace.",
      "Colinéarité et coplanarité de vecteurs."
    ],
    ["Rester concis et géométrique."],
    ["Produit vectoriel (vu en 2BAC PC/SVT)."]
  ),
  makeLesson(
    "1EXP-S2-12",
    "Géométrie analytique de l'espace",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_EXPERIMENTAL],
    2,
    12,
    "Géométrie",
    "10h",
    "Al Moufid en Mathématiques 1BAC Sc. Exp",
    ["Vecteurs de l'espace"],
    [
      "Déterminer une représentation paramétrique d'une droite et d'un plan.",
      "Étudier le parallélisme et les positions relatives dans un repère de l'espace."
    ],
    [
      "Repère de l'espace et coordonnées.",
      "Représentation paramétrique d'une droite et d'un plan.",
      "Équation cartésienne d'un plan et positions relatives."
    ],
    ["Le produit scalaire dans l'espace et la sphère relèvent de la 2ème Bac PC/SVT."],
    ["Produit scalaire/vectoriel espace, sphère (2BAC PC/SVT)."]
  ),

  // =========================================================================
  // 1ère BAC SCIENCES ÉCONOMIQUES & GESTION (SC_ECONOMIE)
  // =========================================================================
  makeLesson(
    "1ECO-S1-01",
    "Notions de logique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    1,
    1,
    "Logique",
    "8h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Ordre et équations (TC)"],
    [
      "Manipuler les propositions, quantificateurs et principaux connecteurs.",
      "Utiliser les raisonnements directs, par contre-exemple et par récurrence."
    ],
    [
      "Propositions, quantificateurs.",
      "Connecteurs logiques.",
      "Raisonnements simples."
    ],
    ["Illustrés par des énoncés algébriques et économiques."],
    ["Ensembles abstraits (SM)."]
  ),
  makeLesson(
    "1ECO-S1-02",
    "Équations, inéquations et systèmes",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    1,
    2,
    "Algèbre",
    "12h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Équations du 2nd degré (TC)"],
    [
      "Résoudre équations/inéquations du 2nd degré et systèmes linéaires.",
      "Résoudre un problème de programmation linéaire à 2 variables (optimisation d'un coût ou profit)."
    ],
    [
      "Rappels 1er/2nd degré.",
      "Systèmes linéaires à 2 ou 3 inconnues.",
      "Programmation linéaire (régionnement et optimisation)."
    ],
    ["Mettre l'accent sur les problèmes de gestion (contraintes de production, profit maximal)."],
    ["Trigonométrie, géométrie dans l'espace."]
  ),
  makeLesson(
    "1ECO-S1-03",
    "Généralités sur les fonctions",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    1,
    3,
    "Analyse",
    "12h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Fonctions (TC)"],
    [
      "Étudier domaine, parité, monotonie, extrema et courbes usuelles.",
      "Modéliser des fonctions de coût, recette et bénéfice."
    ],
    [
      "Ensemble de définition, parité, monotonie.",
      "Fonctions bornées et extrema.",
      "Représentations graphiques."
    ],
    ["Contextualisation économique systématique."],
    ["Fonctions trigonométriques."]
  ),
  makeLesson(
    "1ECO-S1-04",
    "Suites numériques",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    1,
    4,
    "Analyse",
    "12h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Logique, pourcentages"],
    [
      "Étudier la monotonie d'une suite et les suites arithmétiques et géométriques.",
      "Appliquer aux intérêts simples, intérêts composés et annuités simples."
    ],
    [
      "Généralités sur les suites et monotonie.",
      "Suites arithmétiques et géométriques.",
      "Applications financières (capitalisation)."
    ],
    ["Insister sur les applications financières."],
    ["Limites de suites (2BAC)."]
  ),
  makeLesson(
    "1ECO-S1-05",
    "Calcul matriciel",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    1,
    5,
    "Algèbre",
    "10h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Systèmes linéaires"],
    [
      "Effectuer addition, multiplication par un scalaire et produit matriciel ($2\\times 2$, $3\\times 3$).",
      "Calculer le déterminant et résoudre un système par inversion matricielle."
    ],
    [
      "Matrices carrées d'ordre 2 et 3, opérations.",
      "Déterminant et matrice inverse.",
      "Résolution matricielle de systèmes."
    ],
    ["Relier aux tableaux d'entrées-sorties économiques."],
    ["Diagonalisation, valeurs propres (Université)."]
  ),
  makeLesson(
    "1ECO-S2-06",
    "Limites et continuité",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    2,
    6,
    "Analyse",
    "10h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Généralités sur les fonctions"],
    [
      "Calculer des limites de fonctions polynômes et rationnelles.",
      "Reconnaître la continuité en un point et sur un intervalle."
    ],
    [
      "Limites usuelles et opérations.",
      "Asymptotes horizontales et verticales.",
      "Notion de continuité."
    ],
    ["Approche opérationnelle orientée étude de fonctions."],
    ["Fonctions trigonométriques, $\\ln$, $\\exp$ (2BAC)."]
  ),
  makeLesson(
    "1ECO-S2-07",
    "Dérivabilité",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    2,
    7,
    "Analyse",
    "14h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Limites"],
    [
      "Calculer la dérivée de fonctions polynômes, rationnelles et irrationnelles simples.",
      "Étudier les variations et déterminer les coûts marginaux et optima économiques."
    ],
    [
      "Nombre dérivé, tangente et fonction dérivée.",
      "Dérivée et variations, extrema.",
      "Applications économiques (coût marginal, élasticité)."
    ],
    ["Relier $C'(q)$ au coût marginal."],
    ["Dérivées de $\\ln$ et $\\exp$ (2BAC)."]
  ),
  makeLesson(
    "1ECO-S2-08",
    "Dénombrement",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    2,
    8,
    "Probabilités",
    "8h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Ensembles"],
    [
      "Appliquer le principe multiplicatif, arrangements, permutations et combinaisons."
    ],
    [
      "Arbres de choix et principe fondamental.",
      "Arrangements, permutations, combinaisons ($A_n^p, n!, C_n^p$)."
    ],
    ["Prépare aux probabilités de 2BAC Éco."],
    ["Probabilités conditionnelles et loi binomiale (2BAC)."]
  ),
  makeLesson(
    "1ECO-S2-09",
    "Statistique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.SC_ECONOMIE],
    2,
    9,
    "Statistiques",
    "8h",
    "Manuel officiel 1BAC Sc. Économiques",
    ["Statistiques (TC)"],
    [
      "Calculer moyenne, médiane, quartiles, variance, écart-type et coefficient de variation."
    ],
    [
      "Indicateurs de tendance centrale et de dispersion.",
      "Interprétation économique."
    ],
    ["Travail sur séries économiques réelles."],
    ["Moindres carrés (2BAC Éco)."]
  ),

  // =========================================================================
  // 1ère BAC LETTRES & SCIENCES HUMAINES (LETTRES_HUMAINES) — Régional
  // =========================================================================
  makeLesson(
    "1LSH-S1-01",
    "Notions de logique",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    1,
    1,
    "Logique",
    "8h",
    "Manuel officiel 1BAC Lettres",
    ["Calcul numérique (TC)"],
    [
      "Identifier une proposition, sa négation, les connecteurs (et, ou, implication, équivalence) et les quantificateurs simples."
    ],
    [
      "Propositions et valeurs de vérité.",
      "Négation, conjonction, disjonction, implication.",
      "Quantificateurs $\\forall$ et $\\exists$."
    ],
    ["Rester très concret et accessible, sans technicité algébrique lourde."],
    ["Raisonnement par récurrence complexe."]
  ),
  makeLesson(
    "1LSH-S1-02",
    "Calcul numérique et pourcentages",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    1,
    2,
    "Algèbre",
    "8h",
    "Manuel officiel 1BAC Lettres",
    ["Calcul numérique (TC)"],
    [
      "Résoudre des problèmes de proportionnalité, d'échelles et de pourcentages successifs."
    ],
    [
      "Proportionalité directe et inverse.",
      "Pourcentages, variations relatives et coefficients multiplicateurs."
    ],
    ["Préparation directe aux exercices du Régional 1BAC Lettres."],
    []
  ),
  makeLesson(
    "1LSH-S1-03",
    "Équations, inéquations et systèmes",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    1,
    3,
    "Algèbre",
    "10h",
    "Manuel officiel 1BAC Lettres",
    ["Équations (TC)"],
    [
      "Résoudre des équations et inéquations du 1er et 2nd degré.",
      "Résoudre un système de 2 équations à 2 inconnues et mettre un problème en équation."
    ],
    [
      "Équations et inéquations du 1er et du 2nd degré.",
      "Signe du binôme et du trinôme.",
      "Systèmes linéaires à 2 inconnues."
    ],
    ["Applications directes et problèmes de mise en équation."],
    ["Équations paramétriques complexes."]
  ),
  makeLesson(
    "1LSH-S1-04",
    "Les suites numériques",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    1,
    4,
    "Analyse",
    "10h",
    "Manuel officiel 1BAC Lettres",
    ["Calcul numérique"],
    [
      "Reconnaître une suite arithmétique ou géométrique.",
      "Calculer le terme général et la somme des premiers termes."
    ],
    [
      "Suites numériques : généralités.",
      "Suites arithmétiques ($u_n = u_0 + nr$, somme).",
      "Suites géométriques ($u_n = u_0 q^n$, somme)."
    ],
    ["Insister sur les exercices types de l'Examen Régional."],
    ["Limites de suites (2BAC), raisonnement par récurrence."]
  ),
  makeLesson(
    "1LSH-S2-05",
    "Dénombrement",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    2,
    5,
    "Probabilités",
    "8h",
    "Manuel officiel 1BAC Lettres",
    ["Calcul numérique"],
    [
      "Utiliser un arbre de dénombrement, $n!$, $A_n^p$ et $C_n^p$ dans des situations concrètes de tirage."
    ],
    [
      "Principe général du dénombrement.",
      "Arrangements, permutations et combinaisons."
    ],
    ["Privilégier les tirages de boules/jetons et les codes simples."],
    ["Formule du binôme de Newton."]
  ),
  makeLesson(
    "1LSH-S2-06",
    "Limites des fonctions",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    2,
    6,
    "Analyse",
    "8h",
    "Manuel officiel 1BAC Lettres",
    ["Généralités sur les fonctions (TC)"],
    [
      "Calculer les limites de fonctions polynômes (en $\\pm\\infty$ et en $a$) et de fonctions homographiques."
    ],
    [
      "Limites des fonctions polynômes et rationnelles simples.",
      "Asymptotes horizontales et verticales."
    ],
    ["Limiter aux polynômes de degré $\\le 3$ et fonctions homographiques $\\frac{ax+b}{cx+d}$."],
    ["Fonctions irrationnelles complexes, trigonométriques, asymptotes obliques."]
  ),
  makeLesson(
    "1LSH-S2-07",
    "Dérivabilité et étude de fonctions",
    EducationalLevel.LYCEE_1BAC,
    [Stream.LETTRES_HUMAINES],
    2,
    7,
    "Analyse",
    "12h",
    "Manuel officiel 1BAC Lettres",
    ["Limites des fonctions"],
    [
      "Calculer la dérivée d'un polynôme et d'une fonction homographique.",
      "Déterminer l'équation de la tangente, dresser le tableau de variations et tracer la courbe."
    ],
    [
      "Nombre dérivé et tangente.",
      "Fonctions dérivées usuelles et opérations.",
      "Tableau de variations et représentation graphique (polynômes deg $\\le 3$ et homographiques)."
    ],
    ["Conforme au Cadre de Référence de l'Examen Régional 1BAC Lettres."],
    ["Fonctions $\\ln$, $\\exp$, trigonométriques."]
  ),

  // =========================================================================
  // 2ème BAC SCIENCES MATHÉMATIQUES (SC_MATH_A & SC_MATH_B)
  // =========================================================================
  makeLesson(
    "2SM-S1-01",
    "Limites et continuité",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    1,
    "Analyse",
    "18h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Limites et fonctions (1BAC SM)"],
    [
      "Étudier la continuité en un point et sur un intervalle (opérations, composée).",
      "Appliquer le Théorème des Valeurs Intermédiaires (TVI) et le théorème de la bijection.",
      "Étudier la fonction réciproque $f^{-1}$, la racine $n$-ième $\\sqrt[n]{x}$ et la fonction $\\arctan x$."
    ],
    [
      "Continuité en un point, à droite/gauche, sur un intervalle.",
      "Image d'un intervalle, TVI, méthode de dichotomie.",
      "Théorème de la bijection et fonction réciproque $f^{-1}$.",
      "Fonctions $\\sqrt[n]{x}$ et $\\arctan$."
    ],
    ["Démontrer les propriétés fondamentales exigées par les OP SM."],
    ["Développements limités, règle de L'Hôpital (hors programme)."],
    ["Limites et continuité (Théorèmes)"]
  ),
  makeLesson(
    "2SM-S1-02",
    "Dérivation et applications",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    2,
    "Analyse",
    "18h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Dérivabilité (1BAC SM), limites et continuité"],
    [
      "Calculer la dérivée d'une fonction composée et de la fonction réciproque $f^{-1}$ (dont $\\arctan'$).",
      "Appliquer le théorème de Rolle, le Théorème des Accroissements Finis (TAF) et l'Inégalité des Accroissements Finis (IAF)."
    ],
    [
      "Dérivabilité et dérivée d'une composée et de $f^{-1}$.",
      "Théorème de Rolle.",
      "Théorème des Accroissements Finis (TAF) et IAF.",
      "Étude complète de fonctions."
    ],
    ["Insister sur l'application de l'IAF aux suites récurrentes $u_{n+1}=f(u_n)$."],
    ["Développements limités (Supérieur)."],
    ["Dérivation et applications (T.A.F., Rolle)"]
  ),
  makeLesson(
    "2SM-S1-03",
    "Les suites numériques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    3,
    "Analyse",
    "16h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Suites (1BAC), continuité, IAF"],
    [
      "Étudier la convergence d'une suite (monotone bornée, critères de convergence, suites adjacentes).",
      "Étudier les suites récurrentes du type $u_{n+1} = f(u_n)$ (point fixe $f(l)=l$, IAF).",
      "Utiliser les suites extraites ($u_{2n}$ et $u_{2n+1}$)."
    ],
    [
      "Limite d'une suite et théorèmes de convergence.",
      "Suites monotones bornées et suites adjacentes.",
      "Suites récurrentes $u_{n+1} = f(u_n)$.",
      "Critères d'ordre et sous-suites."
    ],
    ["Relier la limite des suites récurrentes à la continuité de $f$."],
    ["Critère de Cauchy, théorème de Bolzano-Weierstrass formel."],
    ["Les suites numériques (récurrentes, adjacentes)"]
  ),
  makeLesson(
    "2SM-S1-04",
    "Fonctions logarithmes",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    4,
    "Analyse",
    "18h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Dérivation, continuité"],
    [
      "Définir $\\ln$ comme primitive de $\\frac{1}{x}$ sur $]0,+\\infty[$ s'annulant en $1$.",
      "Maîtriser les propriétés algébriques, dérivées ($\\frac{u'}{u}$), limites usuelles et croissances comparées.",
      "Étudier le logarithme de base $a$ ($\\log_a x = \\frac{\\ln x}{\\ln a}$)."
    ],
    [
      "Fonction logarithme népérien $\\ln$ : définition, propriétés, dérivée.",
      "Limites usuelles et branches infinies.",
      "Logarithme de base $a$ (et décimal $\\log$)."
    ],
    ["Inclure les études de fonctions composées avec $\\ln$ et valeur absolue $\\ln|u(x)|$."],
    ["Développements limités de $\\ln(1+x)$."]
  ),
  makeLesson(
    "2SM-S1-05",
    "Fonctions exponentielles",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    5,
    "Analyse",
    "18h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Fonctions logarithmes, fonction réciproque"],
    [
      "Définir $\\exp$ comme fonction réciproque de $\\ln$.",
      "Maîtriser les propriétés algébriques, limites usuelles, croissances comparées et dérivée $(e^u)' = u'e^u$.",
      "Étudier la fonction exponentielle de base $a$ ($a^x = e^{x\\ln a}$) et les fonctions puissances $x^\\alpha$."
    ],
    [
      "Fonction exponentielle népérienne $\\exp(x) = e^x$.",
      "Limites de référence et étude de fonctions.",
      "Exponentielle de base $a$ et fonctions puissances."
    ],
    ["Résoudre des équations, inéquations et étudier des familles de fonctions $f_n$."],
    ["Fonctions hyperboliques $\\cosh, \\sinh$ (hors programme officiel sauf comme exemples)."]
  ),
  makeLesson(
    "2SM-S1-06",
    "Nombres complexes (Partie 1)",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    1,
    6,
    "Algèbre",
    "16h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Trigonométrie, géométrie analytique"],
    [
      "Manipuler la forme algébrique, le conjugué et le module d'un nombre complexe.",
      "Interpréter géométriquement affixe d'un point, d'un vecteur, distance et alignement/orthogonalité.",
      "Déterminer la forme trigonométrique et exponentielle et utiliser les formules de Moivre et d'Euler."
    ],
    [
      "Ensemble $\\mathbb{C}$, forme algébrique, opérations.",
      "Conjugué et module.",
      "Argument, forme trigonométrique et notation exponentielle $re^{i\\theta}$.",
      "Formules de Moivre et d'Euler (linéarisation)."
    ],
    ["Mettre en évidence l'isomorphisme géométrique entre $\\mathbb{C}$ et le plan affine."],
    [],
    ["Les nombres complexes (Forme algébrique)"]
  ),
  makeLesson(
    "2SM-S2-07",
    "Nombres complexes (Partie 2)",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    7,
    "Algèbre",
    "12h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Nombres complexes (Partie 1), rotation"],
    [
      "Résoudre dans $\\mathbb{C}$ les équations du second degré à coefficients complexes (racines carrées d'un complexe).",
      "Déterminer les racines $n$-ièmes de l'unité $\\mathbb{U}_n$ et d'un nombre complexe non nul.",
      "Caractériser par les complexes : translation, homothétie, rotation et similitude directe."
    ],
    [
      "Équations du 2nd degré dans $\\mathbb{C}$.",
      "Racines $n$-ièmes d'un nombre complexe et de l'unité.",
      "Écritures complexes des transformations : translation, homothétie, rotation, similitudes directes ($z'=az+b$)."
    ],
    ["Chapitre spécifique SM : inclure les racines $n$-ièmes et les similitudes directes."],
    [],
    ["Les nombres complexes (Forme trigonométrique)"]
  ),
  makeLesson(
    "2SM-S2-08",
    "Fonctions primitives et calcul intégral",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    8,
    "Analyse",
    "22h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Dérivation, ln, exp"],
    [
      "Déterminer les primitives des fonctions usuelles et composées.",
      "Calculer des intégrales par lecture de primitive, intégration par parties et changement de variable.",
      "Appliquer l'intégrale aux encadrements, aux sommes de Riemann ($\\frac{b-a}{n}\\sum f(a+k\\frac{b-a}{n})$), au calcul d'aires, de volumes et aux fonctions définies par une intégrale $\\int_a^{u(x)} f(t)dt$."
    ],
    [
      "Primitives d'une fonction continue.",
      "Intégrale d'une fonction continue : propriétés (linéarité, Chasles, positivité, valeur moyenne).",
      "Intégration par parties et changement de variable.",
      "Sommes de Riemann, calcul d'aires et volumes, étude de $\\int_{u(x)}^{v(x)} f(t)dt$."
    ],
    ["Les sommes de Riemann et le changement de variable sont spécifiques aux Sciences Mathématiques."],
    ["Intégrales généralisées sur $[a,+\\infty[$ (hors programme)."],
    ["Fonctions primitives", "Calcul intégral", "Calcul intégral et aires"]
  ),
  makeLesson(
    "2SM-S2-09",
    "Équations différentielles",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    9,
    "Analyse",
    "6h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Primitives, exp, nombres complexes"],
    [
      "Résoudre les équations différentielles linéaires du 1er ordre $y' = ay + b$ (et $y' + ay = f(x)$ par variation ou solution particulière).",
      "Résoudre les équations différentielles linéaires du 2nd ordre à coefficients constants $y'' + ay' + by = 0$ (3 cas de l'équation caractéristique)."
    ],
    [
      "Équations différentielles du 1er ordre $y' = ay + b$.",
      "Équations différentielles du 2nd ordre $ay'' + by' + cy = 0$ (racines réelles distinctes, double, complexes conjuguées).",
      "Détermination de la solution unique vérifiant des conditions initiales."
    ],
    ["Relier aux applications physiques (oscillateurs, circuits RC/RLC)."],
    ["Équations différentielles non linéaires ou d'ordre $\\ge 3$."]
  ),
  makeLesson(
    "2SM-S2-10",
    "Arithmétique",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    10,
    "Arithmétique",
    "16h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Arithmétique dans Z (1BAC SM)"],
    [
      "Appliquer l'identité de Bézout, le théorème de Bézout et le théorème de Gauss.",
      "Résoudre les équations diophantiennes $ax + by = c$.",
      "Appliquer le théorème fondamental de l'arithmétique et le petit théorème de Fermat ($a^{p-1} \\equiv 1 [p]$)."
    ],
    [
      "Théorème de Bézout, théorème de Gauss et équations diophantiennes.",
      "Nombres premiers, décomposition unique, infinité des nombres premiers.",
      "Petit théorème de Fermat et systèmes de congruences.",
      "Numération en base $b$."
    ],
    ["Inclure l'étude de l'inversibilité dans $\\mathbb{Z}/n\\mathbb{Z}$."],
    ["Théorème d'Euler général $\\varphi(n)$ uniquement en exercice guidé."],
    ["Arithmétique (Bezout, Gauss)"]
  ),
  makeLesson(
    "2SM-S2-11",
    "Structures algébriques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    11,
    "Algèbre",
    "22h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Logique, ensembles, arithmétique"],
    [
      "Étudier une loi de composition interne (associativité, commutativité, élément neutre, symétrique) et les morphismes.",
      "Reconnaître un groupe, un sous-groupe, un anneau (commutatif, unitaire, intègre) et un corps."
    ],
    [
      "Loi de composition interne et propriétés.",
      "Structure de groupe et sous-groupes.",
      "Homomorphismes (morphismes) de groupes.",
      "Structures d'anneau et de corps ; exemples $(\\mathbb{Z}/n\\mathbb{Z}, +, \\times)$ et $(M_2(\\mathbb{R}), +, \\times)$."
    ],
    ["Appuyer la théorie sur les matrices $2\\times 2$, les complexes et $\\mathbb{Z}/p\\mathbb{Z}$."],
    ["Théorie de Galois, groupes quotients formels."]
  ),
  makeLesson(
    "2SM-S2-12",
    "Espaces vectoriels",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    12,
    "Algèbre",
    "12h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Structures algébriques, vecteurs"],
    [
      "Vérifier qu'un ensemble est un $\\mathbb{R}$-espace vectoriel ou un sous-espace vectoriel.",
      "Étudier la liberté, le caractère générateur et former une base d'un espace vectoriel de dimension finie."
    ],
    [
      "Définition d'un $\\mathbb{K}$-espace vectoriel ($\\mathbb{K}=\\mathbb{R}$ ou $\\mathbb{C}$).",
      "Sous-espaces vectoriels.",
      "Familles libres, génératrices, bases et dimension."
    ],
    ["Travailler notamment sur $\\mathbb{R}^2$, $\\mathbb{R}^3$, $M_2(\\mathbb{R})$ et les espaces de polynômes/fonctions."],
    ["Diagonalisation, réduction d'endomorphismes (CPGE/Université)."]
  ),
  makeLesson(
    "2SM-S2-13",
    "Probabilités",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_MATH_A, Stream.SC_MATH_B],
    2,
    13,
    "Probabilités",
    "12h",
    "Al Moufid en Mathématiques 2BAC SM",
    ["Dénombrement (1BAC SM)"],
    [
      "Calculer des probabilités dans un espace fini, probabilités conditionnelles et formule des probabilités totales.",
      "Étudier l'indépendance d'événements et d'épreuves répétées.",
      "Déterminer la loi d'une variable aléatoire (espérance, variance, écart-type) et la loi binomiale."
    ],
    [
      "Expérience aléatoire, probabilité sur un univers fini.",
      "Probabilité conditionnelle et indépendance.",
      "Variables aléatoires réelles : loi de probabilité, $E(X), V(X), \\sigma(X)$.",
      "Schéma de Bernoulli et loi binomiale."
    ],
    ["Distinguer clairement les épreuves indépendantes des tirages successifs sans remise."],
    ["Lois continues (normale, exponentielle) hors programme lycée Maroc."],
    ["Dénombrement et Probabilités"]
  ),

  // =========================================================================
  // 2ème BAC SCIENCES EXPÉRIMENTALES : PC & SVT (SC_PHYSIQUE, SC_VIE_TERRE)
  // =========================================================================
  makeLesson(
    "2EXP-S1-01",
    "Limites et continuité",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    1,
    1,
    "Analyse",
    "14h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Limites et dérivation (1BAC)"],
    [
      "Étudier la continuité en un point et sur un intervalle.",
      "Appliquer le Théorème des Valeurs Intermédiaires (TVI) pour prouver l'existence et l'unicité d'une solution de $f(x) = 0$.",
      "Déterminer l'existence et l'expression de la fonction réciproque $f^{-1}$ d'une fonction continue strictement monotone, et manipuler $\\sqrt[n]{x}$."
    ],
    [
      "Continuité en un point, à droite/gauche, sur un intervalle.",
      "Image d'un intervalle par une fonction continue et TVI.",
      "Fonction réciproque $f^{-1}$ et symétrie par rapport à $y = x$.",
      "Fonction racine $n$-ième $\\sqrt[n]{x}$ et puissances rationnelles."
    ],
    ["En PC/SVT, ne pas exiger la définition $(\\varepsilon, \\alpha)$ ni la fonction $\\arctan$ (sauf exercice guidé)."],
    ["Définition $(\\varepsilon, \\alpha)$, $\\arctan$ approfondi, développements limités, règle de L'Hôpital."],
    ["LIMITES, CONTINUITÉ ET DÉRIVATION (RAPPEL)"]
  ),
  makeLesson(
    "2EXP-S1-02",
    "Dérivation et étude de fonctions",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    1,
    2,
    "Analyse",
    "16h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Limites et continuité, dérivation (1BAC)"],
    [
      "Calculer la dérivée d'une fonction composée $(g\\circ f)'$ et de la fonction réciproque $(f^{-1})'$.",
      "Étudier les branches infinies, la concavité, les points d'inflexion et les éléments de symétrie.",
      "Utiliser le signe de $f'(x)$ et le TVI dans l'étude de fonctions."
    ],
    [
      "Rappels sur la dérivabilité, tangentes et demi-tangentes.",
      "Dérivée d'une fonction composée et de $f^{-1}$.",
      "Concavité, points d'inflexion et plan complet d'étude de fonction."
    ],
    ["STRICTEMENT PAS de théorème de Rolle, ni TAF, ni IAF en PC/SVT !"],
    ["Théorème de Rolle, TAF, IAF, Développements limités, Règle de L'Hôpital."],
    ["Dérivation et applications"]
  ),
  makeLesson(
    "2EXP-S1-03",
    "Les suites numériques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    1,
    3,
    "Analyse",
    "12h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Suites (1BAC), continuité et dérivation"],
    [
      "Étudier la monotonie, le caractère borné et la convergence d'une suite.",
      "Calculer la limite d'une suite à l'aide des suites de référence ($q^n, n^\\alpha$) et des critères de convergence.",
      "Étudier une suite récurrente $u_{n+1} = f(u_n)$ via une suite auxiliaire (arithmétique/géométrique) et via $f(l)=l$."
    ],
    [
      "Limites des suites usuelles et théorèmes de convergence (monotone bornée, gendarme).",
      "Suites de la forme $u_{n+1} = f(u_n)$ avec $f$ continue.",
      "Suites auxiliaires $v_n$ géométriques ou arithmétiques."
    ],
    ["En PC/SVT, privilégier l'utilisation des suites auxiliaires et des inégalités par récurrence (jamais IAF)."],
    ["Suites adjacentes, IAF, théorème de Bolzano-Weierstrass."]
  ),
  makeLesson(
    "2EXP-S1-04",
    "Fonctions logarithmes",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    1,
    4,
    "Analyse",
    "14h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Continuité et dérivation"],
    [
      "Maîtriser les propriétés algébriques, équations/inéquations et dérivée de $\\ln$.",
      "Connaître et appliquer les limites usuelles de $\\ln$ ($\\lim_{x\\to 0^+} x\\ln x = 0$, $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x} = 0$, etc.).",
      "Utiliser le logarithme décimal $\\log$ (applications en chimie pH / physique dB)."
    ],
    [
      "Définition et propriétés algébriques de $\\ln$.",
      "Limites usuelles et dérivée de $\\ln(u(x))$.",
      "Étude de fonctions comportant $\\ln$ et logarithme décimal $\\log$."
    ],
    ["Utiliser la méthode marocaine de l'Examen National : fonction auxiliaire $g$ puis $f$."],
    ["Développements limités."]
  ),
  makeLesson(
    "2EXP-S1-05",
    "Fonctions exponentielles",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    1,
    5,
    "Analyse",
    "14h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Fonctions logarithmes"],
    [
      "Maîtriser la fonction $\\exp(x) = e^x$, ses propriétés algébriques et équations/inéquations.",
      "Appliquer les limites usuelles ($\\lim_{x\\to +\\infty}\\frac{e^x}{x^n} = +\\infty$, $\\lim_{x\\to -\\infty} x^n e^x = 0$) et $(e^u)' = u'e^u$.",
      "Connaître $a^x = e^{x\\ln a}$."
    ],
    [
      "Fonction exponentielle népérienne : propriétés, dérivée, limites usuelles.",
      "Étude complète de fonctions exponentielles.",
      "Exponentielle de base $a$."
    ],
    ["Préparation directe au Problème d'Analyse de l'Examen National PC/SVT."],
    ["Fonctions hyperboliques formelles."]
  ),
  makeLesson(
    "2EXP-S1-06",
    "Fonctions primitives",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    1,
    6,
    "Analyse",
    "5h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Dérivation, ln, exp"],
    [
      "Déterminer les fonctions primitives d'une fonction continue sur un intervalle.",
      "Reconnaître les formes usuelles ($u'u^n$, $\\frac{u'}{u}$, $u'e^u$, $\\frac{u'}{\\sqrt{u}}$) et trouver la primitive vérifiant $F(x_0) = y_0$."
    ],
    [
      "Définition et existence des primitives d'une fonction continue.",
      "Tableau des primitives usuelles et opérations."
    ],
    ["Insister sur la vérification par dérivation inverse."],
    ["Changement de variable général (réservé aux SM)."]
  ),
  makeLesson(
    "2EXP-S2-07",
    "Nombres complexes (Partie 1)",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    7,
    "Algèbre",
    "12h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Trigonométrie, géométrie analytique"],
    [
      "Calculer dans $\\mathbb{C}$ (forme algébrique, conjugué, module).",
      "Interpréter géométriquement affixe d'un point/vecteur, distance $AB=|z_B-z_A|$, milieu, alignement et orthogonalité."
    ],
    [
      "Forme algébrique, égalité, opérations et conjugué.",
      "Représentation géométrique : affixe, distance, milieu, barycentre simple.",
      "Équations du 2nd degré à coefficients réels ($\\Delta < 0$)."
    ],
    ["En PC/SVT, les équations du 2nd degré sont à coefficients RÉELS uniquement."],
    ["Équations du 2nd degré à coefficients complexes, racines n-ièmes de l'unité/d'un complexe, similitudes complexes !"]
  ),
  makeLesson(
    "2EXP-S2-08",
    "Nombres complexes (Partie 2)",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    8,
    "Algèbre",
    "10h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Nombres complexes (Partie 1), trigonométrie"],
    [
      "Passer de la forme algébrique à la forme trigonométrique et exponentielle $re^{i\\theta}$.",
      "Appliquer les formules de Moivre et d'Euler (linéarisation simple).",
      "Utiliser l'écriture complexe de la translation ($z'=z+b$), l'homothétie ($z'-\\omega=k(z-\\omega)$) et la rotation ($z'-\\omega=e^{i\\theta}(z-\\omega)$) pour étudier la nature d'un triangle/quadrilatère."
    ],
    [
      "Argument, forme trigonométrique et forme exponentielle.",
      "Formules d'Euler et de Moivre.",
      "Interprétation des angles $\\arg\\left(\\frac{z_C-z_A}{z_B-z_A}\\right)$.",
      "Écritures complexes : translation, homothétie, rotation."
    ],
    ["ATTENTION : En PC/SVT, les racines n-ièmes et les similitudes directes sont STRICTEMENT HORS PROGRAMME !"],
    ["Racines $n$-ièmes d'un nombre complexe, racines de l'unité, similitudes directes générales (réservés aux Sciences Mathématiques)."]
  ),
  makeLesson(
    "2EXP-S2-09",
    "Calcul intégral",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    9,
    "Analyse",
    "12h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Fonctions primitives"],
    [
      "Calculer une intégrale définie $\\int_a^b f(x)dx = [F(x)]_a^b$ et utiliser la linéarité, la relation de Chasles et la positivité.",
      "Appliquer la formule d'intégration par parties.",
      "Calculer l'aire d'un domaine plan et le volume d'un solide de révolution."
    ],
    [
      "Définition de l'intégrale et propriétés.",
      "Intégration par parties.",
      "Calcul d'aires planes (en unités d'aire) et volumes de révolution."
    ],
    ["Ne pas inclure de changement de variable ni de sommes de Riemann (réservés aux SM)."],
    ["Sommes de Riemann, changement de variable, intégrales généralisées."]
  ),
  makeLesson(
    "2EXP-S2-10",
    "Équations différentielles",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    10,
    "Analyse",
    "5h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Primitives, exp, complexes"],
    [
      "Résoudre l'équation différentielle $y' = ay + b$ et déterminer la solution vérifiant $y(x_0) = y_0$.",
      "Résoudre l'équation différentielle $y'' + ay' + by = 0$ avec conditions initiales."
    ],
    [
      "Équation différentielle linéaire du 1er ordre $y' = ay + b$.",
      "Équation différentielle linéaire du 2nd ordre $y'' + ay' + by = 0$."
    ],
    ["Relier aux lois physiques (décharge d'un condensateur, décroissance radioactive, oscillateur harmonique)."],
    ["Équations différentielles avec second membre complexe."]
  ),
  makeLesson(
    "2EXP-S2-11",
    "Géométrie dans l'espace (Produit scalaire)",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    11,
    "Géométrie",
    "8h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Géométrie analytique de l'espace (1BAC)"],
    [
      "Calculer le produit scalaire analytique dans l'espace et caractériser un plan par un point et un vecteur normal.",
      "Calculer la distance d'un point à un plan.",
      "Déterminer l'équation d'une sphère et étudier l'intersection sphère-plan (cercle de section) et sphère-droite."
    ],
    [
      "Produit scalaire analytique dans l'espace.",
      "Équation cartésienne d'un plan et distance point-plan.",
      "Sphère et positions relatives avec plans et droites."
    ],
    ["Prépare directement à l'exercice de géométrie dans l'espace de l'Examen National PC/SVT."],
    ["Espaces vectoriels abstraits."]
  ),
  makeLesson(
    "2EXP-S2-12",
    "Géométrie dans l'espace (Produit vectoriel)",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    12,
    "Géométrie",
    "8h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Produit scalaire dans l'espace"],
    [
      "Calculer le produit vectoriel $\\vec{u} \\wedge \\vec{v}$ analytiquement.",
      "Calculer l'aire d'un triangle ($\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$) et la distance d'un point à une droite.",
      "Déterminer un vecteur normal à un plan $(ABC)$."
    ],
    [
      "Définition et expression analytique du produit vectoriel.",
      "Colinéarité et vecteur normal à un plan.",
      "Aire d'un triangle et distance d'un point à une droite."
    ],
    ["Ne pas exiger le produit mixte formel (utiliser simplement $\\vec{u}\\cdot(\\vec{v}\\wedge\\vec{w})$ si guidé)."],
    ["Produit mixte formel approfondi."]
  ),
  makeLesson(
    "2EXP-S2-13",
    "Dénombrement",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    13,
    "Probabilités",
    "8h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Ensembles"],
    [
      "Dénombrer à l'aide des arrangements $A_n^p$, permutations $n!$ et combinaisons $C_n^p$ selon le type de tirage."
    ],
    [
      "Tirages simultanés ($C_n^p$), successifs sans remise ($A_n^p$) et avec remise ($n^p$)."
    ],
    ["Le dénombrement n'étant pas au programme de 1BAC Sc. Exp, il est introduit juste avant les probabilités en 2BAC PC/SVT."],
    []
  ),
  makeLesson(
    "2EXP-S2-14",
    "Probabilités",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_PHYSIQUE, Stream.SC_VIE_TERRE],
    2,
    14,
    "Probabilités",
    "14h",
    "Al Moufid / Dimathème 2BAC PC-SVT",
    ["Dénombrement"],
    [
      "Calculer la probabilité d'événements en situation d'équiprobabilité.",
      "Calculer une probabilité conditionnelle $P_A(B)$ et utiliser l'indépendance de deux événements.",
      "Déterminer la loi d'une variable aléatoire ($E(X), V(X), \\sigma(X)$) et appliquer la loi binomiale."
    ],
    [
      "Équiprobabilité et opérations sur les probabilités.",
      "Probabilité conditionnelle et formule des probabilités totales.",
      "Indépendance, épreuves répétées et loi binomiale.",
      "Variables aléatoires discrètes : espérance, variance, écart-type."
    ],
    ["Conformité totale au Cadre de Référence de l'Examen National PC/SVT."],
    ["Lois continues (normale, exponentielle)."]
  ),

  // =========================================================================
  // 2ème BAC SCIENCES ÉCONOMIQUES & GESTION (SC_ECONOMIE)
  // =========================================================================
  makeLesson(
    "2ECO-S1-01",
    "Limites et continuité",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    1,
    1,
    "Analyse",
    "12h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Limites et continuité (1BAC Éco)"],
    [
      "Étudier la continuité et appliquer le TVI et la fonction réciproque.",
      "Manipuler les fonctions puissances rationnelles."
    ],
    [
      "Continuité sur un intervalle et TVI.",
      "Fonction réciproque d'une fonction continue strictement monotone."
    ],
    ["Applications économiques (point mort, équilibre offre-demande)."],
    ["Trigonométrie avancée, $\\arctan$."]
  ),
  makeLesson(
    "2ECO-S1-02",
    "Dérivation et applications",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    1,
    2,
    "Analyse",
    "14h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Dérivation (1BAC Éco), continuité"],
    [
      "Calculer dérivées composées et dérivées de $f^{-1}$.",
      "Étudier la convexité, les points d'inflexion et optimiser des fonctions économiques."
    ],
    [
      "Dérivation et opérations.",
      "Concavité, points d'inflexion et asymptotes.",
      "Élasticité, coût moyen, coût marginal."
    ],
    ["Toujours lier les résultats d'analyse à l'interprétation économique."],
    ["Rolle, TAF, IAF."]
  ),
  makeLesson(
    "2ECO-S1-03",
    "Les suites numériques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    1,
    3,
    "Analyse",
    "12h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Suites (1BAC Éco), continuité"],
    [
      "Étudier la convergence d'une suite et les suites récurrentes $u_{n+1}=au_n+b$ ou $u_{n+1}=f(u_n)$.",
      "Modéliser l'évolution d'un capital ou d'une population."
    ],
    [
      "Convergence des suites monotones bornées.",
      "Suites arithmético-géométriques et suites auxiliaires.",
      "Suites $u_{n+1}=f(u_n)$."
    ],
    ["Exercices typés Examen National Sciences Économiques."],
    ["Suites adjacentes abstraites."]
  ),
  makeLesson(
    "2ECO-S1-04",
    "Fonctions logarithmes",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    1,
    4,
    "Analyse",
    "12h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Dérivation"],
    [
      "Maîtriser $\\ln$, ses propriétés, limites, dérivées et études de fonctions économiques."
    ],
    [
      "Fonction logarithme népérien $\\ln$.",
      "Limites de référence et dérivée.",
      "Étude de fonctions et problèmes économiques."
    ],
    ["Inclure le calcul du taux de croissance logarithmique."],
    []
  ),
  makeLesson(
    "2ECO-S1-05",
    "Fonctions exponentielles",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    1,
    5,
    "Analyse",
    "12h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Fonctions logarithmes"],
    [
      "Maîtriser $\\exp$, ses propriétés, limites, dérivées et modélisation de croissance/décroissance."
    ],
    [
      "Fonction exponentielle $\\exp(x)$.",
      "Limites usuelles et dérivée.",
      "Modèles exponentiels en économie."
    ],
    ["Inclure des fonctions mixtes avec $\\ln$ et $\\exp$."],
    []
  ),
  makeLesson(
    "2ECO-S2-06",
    "Calcul intégral",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    2,
    6,
    "Analyse",
    "10h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Dérivation, ln, exp"],
    [
      "Calculer des primitives et des intégrales définies (linéarité, intégration par parties).",
      "Calculer des aires, valeurs moyennes et surplus du consommateur/producteur."
    ],
    [
      "Primitives usuelles.",
      "Intégrale définie et intégration par parties.",
      "Aires et valeur moyenne."
    ],
    ["Éviter les techniques d'intégration purement abstraites."],
    ["Changement de variable complexe, sommes de Riemann."]
  ),
  makeLesson(
    "2ECO-S2-07",
    "Probabilités",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    2,
    7,
    "Probabilités",
    "14h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Dénombrement (1BAC Éco)"],
    [
      "Calculer probabilités conditionnelles, probabilités totales et tester l'indépendance.",
      "Étudier une variable aléatoire discrète et appliquer la loi binomiale."
    ],
    [
      "Probabilité conditionnelle et arbres pondérés.",
      "Indépendance d'événements.",
      "Variable aléatoire ($E(X), V(X), \\sigma(X)$) et loi binomiale."
    ],
    ["Contextes d'entreprise, contrôle qualité, sondages."],
    ["Lois continues."]
  ),
  makeLesson(
    "2ECO-S2-08",
    "Statistiques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.SC_ECONOMIE],
    2,
    8,
    "Statistiques",
    "8h",
    "Manuel officiel 2BAC Sc. Économiques",
    ["Statistique (1BAC Éco)"],
    [
      "Représenter un nuage de points à deux variables et déterminer le point moyen $G(\\bar{x}, \\bar{y})$.",
      "Calculer la covariance, le coefficient de corrélation linéaire $r$ et la droite de régression (moindres carrés)."
    ],
    [
      "Série statistique à deux variables et nuage de points.",
      "Covariance et coefficient de corrélation linéaire.",
      "Ajustement affine par la méthode des moindres carrés et prévisions."
    ],
    ["Applications économiques de prévision de ventes / PIB."],
    []
  ),

  // =========================================================================
  // 2ème BAC LETTRES & SCIENCES HUMAINES (LETTRES_HUMAINES)
  // =========================================================================
  makeLesson(
    "2LSH-S1-01",
    "Les suites numériques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.LETTRES_HUMAINES],
    1,
    1,
    "Analyse",
    "10h",
    "Manuel officiel 2BAC Lettres",
    ["Suites arithmétiques et géométriques (1BAC Lettres)"],
    [
      "Calculer la limite d'une suite arithmétique, géométrique ($q^n$) ou rationnelle simple."
    ],
    [
      "Rappels sur les suites arithmétiques et géométriques.",
      "Limites des suites usuelles."
    ],
    ["Rester simple et progressif."],
    ["Suites adjacentes, IAF."]
  ),
  makeLesson(
    "2LSH-S1-02",
    "Les fonctions numériques",
    EducationalLevel.LYCEE_2BAC,
    [Stream.LETTRES_HUMAINES],
    1,
    2,
    "Analyse",
    "12h",
    "Manuel officiel 2BAC Lettres",
    ["Limites et dérivation (1BAC Lettres)"],
    [
      "Étudier les limites, la continuité intuitive, la dérivée et tracer le graphe de fonctions polynômes ou homographiques."
    ],
    [
      "Limites et asymptotes.",
      "Dérivation et tableau de variations.",
      "Représentation graphique."
    ],
    ["Conforme au programme allégé 2BAC Lettres."],
    ["Fonctions trigonométriques, Rolle, TAF."]
  ),
  makeLesson(
    "2LSH-S2-03",
    "Fonctions logarithmes",
    EducationalLevel.LYCEE_2BAC,
    [Stream.LETTRES_HUMAINES],
    2,
    3,
    "Analyse",
    "10h",
    "Manuel officiel 2BAC Lettres",
    ["Fonctions numériques"],
    [
      "Connaître la fonction $\\ln$, ses propriétés algébriques, sa dérivée et résoudre des équations simples avec $\\ln$."
    ],
    [
      "Fonction logarithme népérien $\\ln$.",
      "Propriétés algébriques et équations.",
      "Dérivée et variations de fonctions simples avec $\\ln$."
    ],
    ["Limiter aux études simples."],
    ["Croissances comparées complexes, intégration par parties."]
  ),
  makeLesson(
    "2LSH-S2-04",
    "Fonctions exponentielles",
    EducationalLevel.LYCEE_2BAC,
    [Stream.LETTRES_HUMAINES],
    2,
    4,
    "Analyse",
    "10h",
    "Manuel officiel 2BAC Lettres",
    ["Fonctions logarithmes"],
    [
      "Connaître la fonction $\\exp$, ses propriétés algébriques, sa dérivée et résoudre des équations simples."
    ],
    [
      "Fonction exponentielle $e^x$.",
      "Propriétés algébriques et équations.",
      "Dérivée et variations."
    ],
    ["Exercices types Bac Lettres."],
    ["Équations différentielles."]
  ),
  makeLesson(
    "2LSH-S2-05",
    "Probabilités",
    EducationalLevel.LYCEE_2BAC,
    [Stream.LETTRES_HUMAINES],
    2,
    5,
    "Probabilités",
    "12h",
    "Manuel officiel 2BAC Lettres",
    ["Dénombrement (1BAC Lettres)"],
    [
      "Calculer des probabilités dans des situations d'équiprobabilité à l'aide du dénombrement et des arbres."
    ],
    [
      "Vocabulaire des événements et équiprobabilité.",
      "Calcul de probabilités d'événements simples, contraires, réunions."
    ],
    ["Problèmes concrets de tirages."],
    ["Lois continues, probabilités conditionnelles complexes."]
  )
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function getOfficialLessonsForTrack(level: string, stream?: string | null): OfficialLessonOP[] {
  const effectiveStream = (!stream || stream === "NONE") ? Stream.NONE : (stream as Stream);
  return OFFICIAL_CURRICULUM_OP.filter(
    (l) => l.level === level && l.streams.includes(effectiveStream)
  ).sort((a, b) => (a.semester - b.semester) || (a.order - b.order));
}

export function getStreamDirective(level: string, stream?: string | null): StreamDirective | undefined {
  const effectiveStream = (!stream || stream === "NONE") ? Stream.NONE : (stream as Stream);
  return STREAM_DIRECTIVES.find(
    (d) => d.level === level && d.stream === effectiveStream
  );
}

export function getOfficialLessonSpec(
  level: string,
  stream: string | null | undefined,
  lessonTitle: string
): OfficialLessonOP | undefined {
  const trackLessons = getOfficialLessonsForTrack(level, stream);
  const target = normalizeText(lessonTitle);

  // 1. Exact or alias match
  for (const lesson of trackLessons) {
    if (normalizeText(lesson.titleFr) === target) return lesson;
    if (lesson.aliases?.some((a) => normalizeText(a) === target)) return lesson;
  }

  // 2. Partial keyword overlap match
  const targetTokens = new Set(target.split(" ").filter((t) => t.length > 2));
  let bestMatch: OfficialLessonOP | undefined;
  let bestScore = 0;

  for (const lesson of trackLessons) {
    const candidateStr = [lesson.titleFr, ...(lesson.aliases || [])].join(" ");
    const candidateTokens = new Set(normalizeText(candidateStr).split(" ").filter((t) => t.length > 2));
    let overlap = 0;
    for (const token of targetTokens) {
      if (candidateTokens.has(token)) overlap++;
    }
    const score = overlap / Math.max(1, Math.min(targetTokens.size, candidateTokens.size));
    if (score > bestScore && score >= 0.45) {
      bestScore = score;
      bestMatch = lesson;
    }
  }

  return bestMatch;
}

export function buildMinisterialPromptContext(
  level: string,
  stream: string | null | undefined,
  lessonTitle: string
): string {
  const directive = getStreamDirective(level, stream);
  const spec = getOfficialLessonSpec(level, stream, lessonTitle);

  const lines: string[] = [
    "=== RÉFÉRENTIEL MINISTÉRIEL OFFICIEL (MENPS MAROC — ORIENTATIONS PÉDAGOGIQUES) ==="
  ];

  if (directive) {
    lines.push(`• Niveau & Filière : ${directive.label}`);
    lines.push(`• Document Officiel : ${directive.officialDoc}`);
    lines.push(`• Approche Pédagogique : ${directive.pedagogicalApproach}`);
    lines.push(`• LIMITES STRICTES DU PROGRAMME (HORS-PROGRAMME INTERDIT) :`);
    directive.strictBoundaries.forEach((b) => lines.push(`  - ⛔ ${b}`));
  }

  if (spec) {
    lines.push(`\n• Leçon Officielle : ${spec.titleFr} (${spec.code}) — Semestre ${spec.semester} — Volume horaire : ${spec.officialHours}`);
    lines.push(`• Manuel de référence : ${spec.textbookRef}`);
    lines.push(`• Prérequis : ${spec.prerequisites.join(" ; ")}`);
    lines.push(`• Capacités attendues (القدرات المنتظرة) :`);
    spec.capacities.forEach((c) => lines.push(`  - ✅ ${c}`));
    lines.push(`• Contenus obligatoires du programme :`);
    spec.programContents.forEach((p) => lines.push(`  - 📌 ${p}`));
    lines.push(`• Recommandations & Orientations Pédagogiques :`);
    spec.pedagogicalGuidelines.forEach((g) => lines.push(`  - 📘 ${g}`));
    if (spec.forbiddenOutOfScope.length > 0) {
      lines.push(`• Éléments STRICTEMENT INTERDITS dans cette leçon (hors-programme) :`);
      spec.forbiddenOutOfScope.forEach((f) => lines.push(`  - 🚫 ${f}`));
    }
  } else {
    lines.push(`\n• Sujet demandé : "${lessonTitle}" — Veille à respecter rigoureusement le niveau ${level} ${stream || ""} sans introduire de notions des niveaux supérieurs.`);
  }

  lines.push("=========================================================================");
  return lines.join("\n");
}

/**
 * Generates official Moroccan Exam & Contrôle Continu blueprints for every level & stream.
 */
export function getOfficialExamBlueprints(): OfficialExamBlueprint[] {
  const blueprints: OfficialExamBlueprint[] = [];

  const parseHours = (h?: string): number => {
    const m = String(h || "").match(/(\d+(?:[.,]\d+)?)/);
    return m ? Math.max(2, Number(m[1].replace(",", "."))) : 6;
  };

  const computeLessonWeights = (chunk: OfficialLessonOP[]) => {
    if (chunk.length === 0) return [];
    const totalH = chunk.reduce((acc, l) => acc + parseHours(l.officialHours), 0) || chunk.length * 6;
    let remainingPct = 100;
    let remainingPts = 20;
    return chunk.map((l, idx) => {
      const isLast = idx === chunk.length - 1;
      const pct = isLast
        ? Math.max(10, remainingPct)
        : Math.max(10, Math.round((parseHours(l.officialHours) / totalH) * 100));
      remainingPct -= pct;
      const pts = isLast
        ? Math.max(2, Number(remainingPts.toFixed(1)))
        : Math.max(2, Math.round(((pct / 100) * 20) * 2) / 2);
      remainingPts -= pts;
      return { titleFr: l.titleFr, percentage: pct, points: pts };
    });
  };

  for (const directive of STREAM_DIRECTIVES) {
    // Strictly respect chronological official lesson order per semester
    const lessons = getOfficialLessonsForTrack(directive.level, directive.stream)
      .slice()
      .sort((a, b) => a.semester - b.semester || a.order - b.order);
    const s1 = lessons.filter((l) => l.semester === 1).sort((a, b) => a.order - b.order);
    const s2 = lessons.filter((l) => l.semester === 2).sort((a, b) => a.order - b.order);

    const isCollege = directive.level.startsWith("COLLEGE_");
    const isLettres =
      directive.stream === Stream.TC_LETTRES || directive.stream === Stream.LETTRES_HUMAINES;
    const cycle: "COLLEGE" | "LYCEE" = isCollege ? "COLLEGE" : "LYCEE";
    const controlDuration = isCollege ? "1h" : isLettres ? "1h30" : "2h";
    // Note Ministérielle 142-05 / 142-13 : 3 DS/semestre (Collège + Lycée Sciences/Tech/Éco), 2 DS/semestre (Lettres)
    const controlsPerSemester = isCollege ? 3 : isLettres ? 2 : 3;

    const chunkLessons = (list: OfficialLessonOP[], desiredCount: number): OfficialLessonOP[][] => {
      if (list.length === 0) return [];
      const count = Math.min(desiredCount, list.length);
      const chunks: OfficialLessonOP[][] = [];
      let cursor = 0;
      for (let i = 0; i < count; i++) {
        const remainingItems = list.length - cursor;
        const remainingBuckets = count - i;
        const take = Math.ceil(remainingItems / remainingBuckets);
        chunks.push(list.slice(cursor, cursor + take));
        cursor += take;
      }
      return chunks;
    };

    const s1Chunks = chunkLessons(s1, controlsPerSemester);
    s1Chunks.forEach((chunk, idx) => {
      const weights = computeLessonWeights(chunk);
      const weightText = weights
        .map((w) => `${w.titleFr} (${w.percentage}% ≈ ${w.points} pts)`)
        .join(" ; ");
      blueprints.push({
        code: `${directive.level}-${directive.stream}-S1-DS${idx + 1}`,
        title: `Contrôle Continu N°${idx + 1} — Semestre 1`,
        subtitle: `${directive.label}`,
        type: "CONTROL",
        controlNumber: idx + 1,
        cycle,
        level: directive.level,
        stream: directive.stream,
        semester: 1,
        duration: controlDuration,
        lessonTitlesCovered: chunk.map((l) => l.titleFr),
        lessonWeights: weights,
        cadreReferenceWeights: `Répartition officielle par leçon : ${weightText}. Compétences OP : Application directe (30%), Raisonnement & démonstration (45%), Résolution de problèmes (25%).`,
        structureNotes: "3 à 4 exercices progressifs ordonnés notés sur 20 points avec sous-questions numérotées et barème détaillé conforme aux OP."
      });
    });

    const s2Chunks = chunkLessons(s2, controlsPerSemester);
    s2Chunks.forEach((chunk, idx) => {
      const weights = computeLessonWeights(chunk);
      const weightText = weights
        .map((w) => `${w.titleFr} (${w.percentage}% ≈ ${w.points} pts)`)
        .join(" ; ");
      blueprints.push({
        code: `${directive.level}-${directive.stream}-S2-DS${idx + 1}`,
        title: `Contrôle Continu N°${idx + 1} — Semestre 2`,
        subtitle: `${directive.label}`,
        type: "CONTROL",
        controlNumber: idx + 1,
        cycle,
        level: directive.level,
        stream: directive.stream,
        semester: 2,
        duration: controlDuration,
        lessonTitlesCovered: chunk.map((l) => l.titleFr),
        lessonWeights: weights,
        cadreReferenceWeights: `Répartition officielle par leçon : ${weightText}. Compétences OP : Application directe (30%), Raisonnement & démonstration (45%), Résolution de problèmes (25%).`,
        structureNotes: "3 à 4 exercices progressifs ordonnés notés sur 20 points avec sous-questions numérotées et barème détaillé conforme aux OP."
      });
    });

    // Official Exams (3AC Local & Régional, 1BAC Lettres Régional, 2BAC National Blanc)
    if (directive.level === EducationalLevel.COLLEGE_3AC) {
      blueprints.push({
        code: "3AC-LOCAL-S1",
        title: "Examen Normalisé Local — Semestre 1",
        subtitle: "3ème Année Collège (3APIC)",
        type: "EXAM",
        examType: "LOCAL",
        cycle: "COLLEGE",
        level: EducationalLevel.COLLEGE_3AC,
        stream: Stream.NONE,
        semester: 1,
        duration: "2h",
        lessonTitlesCovered: s1.map((l) => l.titleFr),
        cadreReferenceWeights: "Calcul numérique & Identités/Racines/Ordre (50%), Géométrie Thalès/Pythagore/Trigonométrie/Angles (50%).",
        structureNotes: "4 à 5 exercices conformes au Cadre de Référence de l'Examen Local 3AC (20 points)."
      });
      blueprints.push({
        code: "3AC-REGIONAL-S2",
        title: "Examen Normalisé Régional — Semestre 2",
        subtitle: "3ème Année Collège (3APIC)",
        type: "EXAM",
        examType: "REGIONAL",
        cycle: "COLLEGE",
        level: EducationalLevel.COLLEGE_3AC,
        stream: Stream.NONE,
        semester: 2,
        duration: "2h",
        lessonTitlesCovered: s2.map((l) => l.titleFr),
        cadreReferenceWeights: "Équations, Inéquations & Systèmes (25%), Fonctions linéaires/affines (20%), Repère & Équation d'une droite + Vecteurs/Translation (30%), Géométrie dans l'espace & Statistique (25%).",
        structureNotes: "6 exercices officiels conformes au Cadre de Référence de l'Examen Régional 3AC (20 points)."
      });
    }

    if (directive.level === EducationalLevel.LYCEE_1BAC && directive.stream === Stream.LETTRES_HUMAINES) {
      blueprints.push({
        code: "1BAC-LSH-REGIONAL",
        title: "Examen Régional Unifié — Modèle Officiel",
        subtitle: "1ère Bac Lettres et Sciences Humaines",
        type: "EXAM",
        examType: "REGIONAL",
        cycle: "LYCEE",
        level: EducationalLevel.LYCEE_1BAC,
        stream: Stream.LETTRES_HUMAINES,
        semester: 2,
        duration: "1h30",
        lessonTitlesCovered: lessons.map((l) => l.titleFr),
        cadreReferenceWeights: "Calcul numérique/Équations/Systèmes (30%), Suites numériques & Dénombrement (35%), Limites, Dérivation & Fonctions (35%).",
        structureNotes: "3 à 4 exercices progressifs conformes au Cadre de Référence du Régional 1BAC Lettres (20 points)."
      });
    }

    if (directive.level === EducationalLevel.LYCEE_2BAC) {
      const isSM = directive.stream === Stream.SC_MATH_A || directive.stream === Stream.SC_MATH_B;
      const isExp = directive.stream === Stream.SC_PHYSIQUE || directive.stream === Stream.SC_VIE_TERRE;
      const isEco = directive.stream === Stream.SC_ECONOMIE;

      blueprints.push({
        code: `2BAC-${directive.stream}-NATIONAL`,
        title: "Examen National Blanc — Session Normale",
        subtitle: directive.label,
        type: "EXAM",
        examType: "NATIONAL",
        cycle: "LYCEE",
        level: directive.level,
        stream: directive.stream,
        semester: 2,
        duration: isSM ? "4h" : isExp ? "3h" : isEco ? "3h" : "2h",
        lessonTitlesCovered: lessons.map((l) => l.titleFr),
        cadreReferenceWeights: isSM
          ? "Arithmétique & Structures algébriques (30%), Nombres complexes (15%), Probabilités (15%), Problème d'Analyse : Fonctions, Suites, Intégrales, Équations différentielles (40%)."
          : isExp
            ? "Suites numériques (12.5%), Géométrie dans l'espace (15%), Nombres complexes (15%), Calcul des probabilités (15%), Problème d'Analyse : Continuité, Dérivation, ln/exp, Intégrale (42.5%)."
            : isEco
              ? "Suites numériques (20%), Probabilités & Statistiques à 2 variables (25%), Problème d'Analyse économique avec ln/exp/intégrales (55%)."
              : "Suites numériques (30%), Fonctions ln/exp et étude de fonction (50%), Probabilités (20%).",
        structureNotes:
          "Structure officielle CNEEA Maroc (20 points) : Exercices indépendants par domaine + Grand Problème de synthèse (Partie I : fonction auxiliaire, Partie II : étude principale, Partie III : intégrale ou suite liée)."
      });
    }
  }

  return blueprints;
}
