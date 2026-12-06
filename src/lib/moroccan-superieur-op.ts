import { EducationalLevel, Stream } from "@prisma/client";

export interface SuperieurLessonSpec {
  streamSlug: string;
  streamName: string;
  moduleSlug: string;
  moduleName: string;
  moduleOrder: number;
  titleFr: string;
  semester: 1 | 2;
  order: number;
  category: "Analyse" | "Algèbre" | "Topologie" | "Géométrie" | "Probabilités";
  officialHours: string;
  textbookRef: string;
  capacities: string[];
  programContents: string[];
  pedagogicalGuidelines: string[];
  prerequisites: string[];
  recommendedFigures: string[];
}

export interface SuperieurModuleSpec {
  slug: string;
  name: string;
  description: string;
  order: number;
  lessons: Array<{
    titleFr: string;
    semester: 1 | 2;
    order: number;
    category: SuperieurLessonSpec["category"];
    officialHours: string;
    capacities: string[];
    programContents: string[];
    pedagogicalGuidelines: string[];
    prerequisites: string[];
    recommendedFigures: string[];
  }>;
}

export interface SuperieurStreamSpec {
  slug: string;
  name: string;
  description: string;
  textbookRef: string;
  modules: SuperieurModuleSpec[];
}

export const SUPERIEUR_CURRICULUM_CATALOG: SuperieurStreamSpec[] = [
  {
    slug: "cpge-mpsi",
    name: "CPGE — MPSI / Math Sup (1ère Année)",
    description:
      "Programme officiel CPGE Maroc & BibMath Sup : Analyse, Algèbre générale, Algèbre linéaire, Espaces euclidiens, Intégration et Probabilités.",
    textbookRef: "Programme Officiel CPGE Maroc MPSI & Référentiel BibMath Sup",
    modules: [
      {
        slug: "mpsi-analyse-1",
        name: "Analyse 1 : Fondements, Suites & Fonctions",
        description: "Nombres réels, suites numériques, limites, continuité, dérivabilité et développements limités.",
        order: 1,
        lessons: [
          {
            titleFr: "Raisonnement logique et propriétés de R",
            semester: 1,
            order: 1,
            category: "Analyse",
            officialHours: "10 heures",
            capacities: [
              "Maîtriser les quantificateurs, l'implication, l'équivalence et les raisonnements par récurrence, absurde et analyse-synthèse.",
              "Manipuler la valeur absolue, la partie entière et les inégalités classiques (triangulaire, Cauchy-Schwarz dans R^n).",
              "Appliquer la propriété de la borne supérieure dans R et la densité de Q et R\\Q.",
            ],
            programContents: [
              "Ensembles, applications (injective, surjective, bijective), relations d'équivalence et d'ordre.",
              "Axiome de la borne supérieure / inférieure dans R, caractérisation séquentielle.",
              "Intervalles de R, densité de Q dans R, partie entière.",
            ],
            pedagogicalGuidelines: [
              "Démontrer rigoureusement l'irrationalité de sqrt(2) et le théorème de densité de Q.",
              "Inclure des figures de droite réelle pour visualiser la borne supérieure et la propriété d'Archimède.",
            ],
            prerequisites: ["Calcul algébrique et fonctions du Baccalauréat"],
            recommendedFigures: ["numberline illustrant borne supérieure M = sup(A) et M - epsilon"],
          },
          {
            titleFr: "Suites numériques et suites récurrentes",
            semester: 1,
            order: 2,
            category: "Analyse",
            officialHours: "14 heures",
            capacities: [
              "Prouver la convergence d'une suite avec la définition (epsilon, N) et comparer via O, o, ~.",
              "Utiliser les théorèmes de convergence monotone, suites adjacentes et Bolzano-Weierstrass.",
              "Étudier complètement une suite récurrente u_{n+1} = f(u_n) et ses suites extraites (u_{2n}, u_{2n+1}).",
            ],
            programContents: [
              "Convergence, divergence, unicité de la limite, opérations algébriques.",
              "Suites extraites, théorème de Bolzano-Weierstrass, théorème de Cesàro.",
              "Suites adjacentes, suites récurrentes linéaires d'ordre 2 et suites u_{n+1} = f(u_n).",
            ],
            pedagogicalGuidelines: [
              "Rédiger la démonstration complète du théorème des suites adjacentes et des suites monotones bornées.",
              "Tracer une courbe y=f(x) et la première bissectrice y=x (escalier / escargot) via mathfigure.",
            ],
            prerequisites: ["Propriétés de R et borne supérieure"],
            recommendedFigures: ["plot de y=f(x) et y=x illustrant la convergence vers un point fixe"],
          },
          {
            titleFr: "Limites, continuité et théorèmes globaux",
            semester: 1,
            order: 3,
            category: "Analyse",
            officialHours: "14 heures",
            capacities: [
              "Utiliser la caractérisation séquentielle de la limite et de la continuité.",
              "Appliquer le Théorème des Valeurs Intermédiaires (TVI) et le théorème de la bijection monotone.",
              "Exploiter le théorème des bornes atteintes sur un segment [a,b] et le théorème de Heine (continuité uniforme).",
            ],
            programContents: [
              "Limites finies/infinies, limites à gauche/droite, comparaison locale.",
              "Continuité en un point, sur un intervalle, prolongement par continuité.",
              "Image d'un segment par une fonction continue, théorème de Heine.",
            ],
            pedagogicalGuidelines: [
              "Distinguer clairement continuité simple, continuité uniforme et caractère lipschitzien avec contre-exemples (sin(1/x), x^2 sur R).",
            ],
            prerequisites: ["Suites numériques et propriétés de R"],
            recommendedFigures: ["plot illustrant le TVI et les bornes atteintes sur [a, b]"],
          },
          {
            titleFr: "Dérivabilité, Rolle, TAF et formule de Taylor",
            semester: 1,
            order: 4,
            category: "Analyse",
            officialHours: "12 heures",
            capacities: [
              "Démontrer le théorème de Rolle et l'égalité des accroissements finis.",
              "Majorer un accroissement grâce à l'inégalité des accroissements finis (IAF) pour étudier des suites u_{n+1}=f(u_n).",
              "Appliquer la formule de Taylor-Young, Taylor avec reste intégral et l'inégalité de Taylor-Lagrange.",
            ],
            programContents: [
              "Dérivée, interprétation géométrique, opérations et dérivée d'une réciproque.",
              "Théorèmes de Rolle, TAF, IAF, théorème de la limite de la dérivée.",
              "Classe C^k, formule de Leibniz, convexité (inégalités de convexité et points d'inflexion).",
            ],
            pedagogicalGuidelines: [
              "Visualiser graphiquement le théorème de Rolle et la convexité (cordes au-dessus de la courbe).",
            ],
            prerequisites: ["Limites et continuité"],
            recommendedFigures: ["plot illustrant la tangente horizontale du théorème de Rolle ou une fonction convexe"],
          },
          {
            titleFr: "Développements limités et étude asymptotique",
            semester: 2,
            order: 5,
            category: "Analyse",
            officialHours: "12 heures",
            capacities: [
              "Manipuler les relations de comparaison (o, O, ~) pour les suites et les fonctions.",
              "Calculer un développement limité à tout ordre par sommes, produits, quotients, composition et intégration.",
              "Déterminer des équivalents fins, la position par rapport à la tangente et les branches infinies (asymptotes obliques).",
            ],
            programContents: [
              "DL_n(a) : unicité, troncature, parité, formule de Taylor-Young.",
              "DL usuels en 0 (exp, sin, cos, sh, ch, ln(1+x), (1+x)^alpha, arctan, tan).",
              "Développements asymptotiques et étude des extrema locaux.",
            ],
            pedagogicalGuidelines: [
              "Insister sur les précautions indispensables : jamais d'équivalent par addition, jamais d'exponentielle d'un équivalent.",
            ],
            prerequisites: ["Dérivabilité et formule de Taylor"],
            recommendedFigures: ["plot comparant sin(x) et ses polynômes de Taylor P_1(x), P_3(x), P_5(x)"],
          },
          {
            titleFr: "Fonctions usuelles, circulaires réciproques et hyperboliques",
            semester: 1,
            order: 6,
            category: "Analyse",
            officialHours: "8 heures",
            capacities: [
              "Connaître et démontrer les propriétés de arcsin, arccos, arctan (dérivées, identités remarquables).",
              "Maîtriser ch, sh, th et leurs fonctions réciproques Argch, Argsh, Argth.",
            ],
            programContents: [
              "Fonctions exponentielles a^x, logarithmes et puissances réelles.",
              "Fonctions circulaires réciproques : ensembles de définition, graphe et dérivation.",
              "Trigonométrie hyperbolique et formules d'addition.",
            ],
            pedagogicalGuidelines: [
              "Inclure des figures comparatives de arcsin/sin et ch/sh.",
            ],
            prerequisites: ["Théorème de la bijection monotone"],
            recommendedFigures: ["plot des courbes ch(x) et sh(x) ou arctan(x) avec ses asymptotes ±pi/2"],
          },
        ],
      },
      {
        slug: "mpsi-algebre-1",
        name: "Algèbre 1 : Arithmétique, Complexes & Polynômes",
        description: "Structures algébriques, nombres complexes, arithmétique dans Z, polynômes et fractions rationnelles.",
        order: 2,
        lessons: [
          {
            titleFr: "Structures algébriques : Groupes, Anneaux et Corps",
            semester: 1,
            order: 1,
            category: "Algèbre",
            officialHours: "10 heures",
            capacities: [
              "Reconnaître un groupe, un sous-groupe, un morphisme de groupes et son noyau.",
              "Maîtriser le groupe symétrique S_n (cycles, transpositions, signature).",
              "Manipuler les propriétés d'un anneau intègre et d'un corps commutatif.",
            ],
            programContents: [
              "Lois de composition interne, groupes, sous-groupes, sous-groupes de Z.",
              "Morphismes de groupes, image et noyau.",
              "Anneaux, idéaux de Z, diviseurs de zéro, anneaux Z/nZ, corps.",
            ],
            pedagogicalGuidelines: [
              "Donner la démonstration complète du théorème caractérisant les sous-groupes de (Z, +).",
            ],
            prerequisites: ["Applications et relations d'équivalence"],
            recommendedFigures: [],
          },
          {
            titleFr: "Nombres complexes et géométrie plane",
            semester: 1,
            order: 2,
            category: "Algèbre",
            officialHours: "10 heures",
            capacities: [
              "Résoudre toute équation algébrique z^n = a et caractériser les racines n-ièmes de l'unité U_n.",
              "Linéariser des expressions trigonométriques et interpréter géométriquement les similitudes z' = az + b.",
            ],
            programContents: [
              "Corps C, module, argument, exponentielle complexe, Moivre et Euler.",
              "Racines n-ièmes de l'unité et polygones réguliers.",
              "Transformations planes : translations, homothéties, rotations, similitudes.",
            ],
            pedagogicalGuidelines: [
              "Représenter les racines n-ièmes de l'unité sur le cercle trigonométrique avec mathfigure geometry.",
            ],
            prerequisites: ["Trigonométrie du Baccalauréat"],
            recommendedFigures: ["geometry du cercle unité avec les racines 5e ou 6e de l'unité"],
          },
          {
            titleFr: "Arithmétique dans Z : Bézout, Gauss et congruences",
            semester: 2,
            order: 3,
            category: "Algèbre",
            officialHours: "10 heures",
            capacities: [
              "Mettre en œuvre l'algorithme d'Euclide étendu pour trouver les coefficients de Bézout.",
              "Résoudre des équations diophantiennes ax + by = c et des systèmes de congruences (théorème chinois).",
              "Appliquer le petit théorème de Fermat et la décomposition en facteurs premiers.",
            ],
            programContents: [
              "Divisibilité, division euclidienne, PGCD, PPCM.",
              "Théorèmes de Bézout et de Gauss, nombres premiers entre eux.",
              "Congruences modulo n, anneau Z/nZ, indicateur d'Euler.",
            ],
            pedagogicalGuidelines: [
              "Rédiger avec rigueur le théorème de Gauss et ses conséquences sur l'unicité de la factorisation.",
            ],
            prerequisites: ["Sous-groupes de Z"],
            recommendedFigures: [],
          },
          {
            titleFr: "Polynômes et fractions rationnelles dans K[X]",
            semester: 2,
            order: 4,
            category: "Algèbre",
            officialHours: "14 heures",
            capacities: [
              "Effectuer la division euclidienne dans K[X] et caractériser les racines de multiplicité k via les dérivées.",
              "Appliquer le théorème de d'Alembert-Gauss et factoriser un polynôme dans C[X] et R[X].",
              "Décomposer en éléments simples une fraction rationnelle dans C(X) et R(X) (pôles simples et multiples).",
            ],
            programContents: [
              "Anneau K[X], degré, division euclidienne, PGCD de polynômes, Bézout.",
              "Interpolation de Lagrange, multiplicité des racines, relations coefficients-racines.",
              "Décomposition en éléments simples dans C(X) et R(X).",
            ],
            pedagogicalGuidelines: [
              "Présenter la méthode complète par division selon les puissances croissantes pour les pôles multiples.",
            ],
            prerequisites: ["Nombres complexes et structures d'anneau"],
            recommendedFigures: ["plot d'un polynôme de degré 3 illustrant racines simples et racines doubles"],
          },
        ],
      },
      {
        slug: "mpsi-algebre-lineaire",
        name: "Algèbre Linéaire, Matrices & Espaces Euclidiens",
        description: "Espaces vectoriels, applications linéaires, théorème du rang, matrices, déterminants et géométrie euclidienne.",
        order: 3,
        lessons: [
          {
            titleFr: "Espaces vectoriels et dimension finie",
            semester: 2,
            order: 1,
            category: "Algèbre",
            officialHours: "14 heures",
            capacities: [
              "Vérifier qu'une partie est un sous-espace vectoriel et déterminer sa somme ou somme directe.",
              "Démontrer la liberté, le caractère générateur et extraire une base en utilisant le théorème de la base incomplète.",
              "Appliquer la formule de Grassmann dim(F + G) = dim F + dim G - dim(F inter G).",
            ],
            programContents: [
              "Espaces vectoriels sur R ou C, combinaisons linéaires, sous-espaces vectoriels.",
              "Familles libres, génératrices, bases, dimension finie, théorème de la base incomplète.",
              "Sommes directes et sous-espaces supplémentaires.",
            ],
            pedagogicalGuidelines: [
              "Inclure la démonstration complète du théorème de la dimension et de la formule de Grassmann.",
            ],
            prerequisites: ["Systèmes linéaires et vecteurs du lycée"],
            recommendedFigures: ["geometry illustrant deux sous-espaces vectoriels supplémentaires dans R^2"],
          },
          {
            titleFr: "Applications linéaires et théorème du rang",
            semester: 2,
            order: 2,
            category: "Algèbre",
            officialHours: "14 heures",
            capacities: [
              "Déterminer Im(f) et Ker(f), caractériser l'injectivité et la surjectivité.",
              "Appliquer le théorème du rang en dimension finie pour prouver qu'une application linéaire est un isomorphisme.",
              "Manipuler les projecteurs (p^2 = p) et symétries vectorielles (s^2 = Id).",
            ],
            programContents: [
              "Morphismes d'espaces vectoriels, noyau, image, caractérisation par l'image d'une base.",
              "Théorème du rang et conséquences en dimension finie.",
              "Formes linéaires et hyperplans.",
            ],
            pedagogicalGuidelines: [
              "Illustrer géométriquement les projecteurs et symétries avec mathfigure geometry.",
            ],
            prerequisites: ["Espaces vectoriels et dimension finie"],
            recommendedFigures: ["geometry d'une projection vectorielle sur une droite parallèlement à une autre"],
          },
          {
            titleFr: "Calcul matriciel, changement de base et déterminants",
            semester: 2,
            order: 3,
            category: "Algèbre",
            officialHours: "16 heures",
            capacities: [
              "Traduire une application linéaire par sa matrice dans des bases et utiliser la formule de changement de base A' = P^{-1}AP.",
              "Inverser une matrice par pivot de Gauss ou comatrice, et calculer le rang par opérations élémentaires.",
              "Calculer un déterminant d'ordre n (développement selon ligne/colonne, Vandermonde, tridiagonaux) et caractériser GL_n(K).",
            ],
            programContents: [
              "Algèbre M_n(K), matrices inversibles, matrices de passage, matrices équivalentes et semblables.",
              "Formes multilinéaires alternées, déterminant d'une famille de vecteurs et d'un endomorphisme.",
              "Règle de Cramer, comatrice.",
            ],
            pedagogicalGuidelines: [
              "Démontrer la formule det(AB) = det(A)det(B) et développer plusieurs techniques de calcul de déterminants classiques BibMath.",
            ],
            prerequisites: ["Applications linéaires et théorème du rang"],
            recommendedFigures: [],
          },
          {
            titleFr: "Espaces préhilbertiens réels et espaces euclidiens",
            semester: 2,
            order: 4,
            category: "Géométrie",
            officialHours: "14 heures",
            capacities: [
              "Démontrer et exploiter l'inégalité de Cauchy-Schwarz et l'identité du parallélogramme.",
              "Construire une base orthonormée par le procédé d'orthonormalisation de Gram-Schmidt.",
              "Calculer la projection orthogonale p_F(x) et résoudre des problèmes de distance à un sous-espace (moindres carrés).",
            ],
            programContents: [
              "Produit scalaire, norme euclidienne, Cauchy-Schwarz, Minkowski.",
              "Orthogonalité, théorème de Pythagore, orthogonal d'un sous-espace, supplémentaire orthogonal.",
              "Projections et symétries orthogonales, optimisation de distance.",
            ],
            pedagogicalGuidelines: [
              "Visualiser géométriquement la projection orthogonale p_F(x) et le vecteur x - p_F(x) orthogonal à F.",
            ],
            prerequisites: ["Espaces vectoriels et théorème du rang"],
            recommendedFigures: ["geometry illustrant le projeté orthogonal et le théorème de Pythagore"],
          },
        ],
      },
      {
        slug: "mpsi-integration-probas",
        name: "Intégration, Équations Différentielles & Probabilités",
        description: "Intégrale de Riemann sur un segment, équations différentielles linéaires et probabilités finies.",
        order: 4,
        lessons: [
          {
            titleFr: "Intégration sur un segment et sommes de Riemann",
            semester: 2,
            order: 1,
            category: "Analyse",
            officialHours: "14 heures",
            capacities: [
              "Utiliser les sommes de Riemann pour calculer la limite de suites de sommes.",
              "Maîtriser l'intégration par parties (IPP) et le changement de variable (théorème fondamental).",
              "Appliquer l'inégalité de Taylor avec reste intégral et les inégalités de la moyenne.",
            ],
            programContents: [
              "Fonctions continues par morceaux, sommes de Darboux/Riemann.",
              "Théorème fondamental de l'analyse, primitives usuelles.",
              "IPP, changement de variable, inégalité de Cauchy-Schwarz intégrale.",
            ],
            pedagogicalGuidelines: [
              "Tracer les rectangles des sommes de Riemann sous la courbe via mathfigure plot.",
            ],
            prerequisites: ["Continuité et dérivation"],
            recommendedFigures: ["plot illustrant l'aire sous la courbe et les rectangles de Riemann"],
          },
          {
            titleFr: "Équations différentielles linéaires d'ordre 1 et 2",
            semester: 2,
            order: 2,
            category: "Analyse",
            officialHours: "10 heures",
            capacities: [
              "Résoudre y' + a(t)y = b(t) par méthode de variation de la constante et problème de Cauchy.",
              "Résoudre ay'' + by' + cy = f(t) à coefficients constants (équation caractéristique + solution particulière).",
            ],
            programContents: [
              "Structure affine de l'ensemble des solutions, principe de superposition.",
              "Variation de la constante (ordre 1) et raccordement de solutions sur intervalles.",
              "Équations linéaires du second ordre à coefficients constants.",
            ],
            pedagogicalGuidelines: [
              "Traiter un exemple complet de raccordement en 0 avec étude de la dérivabilité au point singulier.",
            ],
            prerequisites: ["Intégration et nombres complexes"],
            recommendedFigures: ["plot de courbes intégrales pour différentes conditions initiales"],
          },
          {
            titleFr: "Dénombrement et probabilités sur un univers fini",
            semester: 2,
            order: 3,
            category: "Probabilités",
            officialHours: "14 heures",
            capacities: [
              "Appliquer les formules des probabilités composées, probabilités totales et de Bayes.",
              "Calculer la loi, l'espérance, la variance et la covariance de variables aléatoires discrètes finies.",
              "Reconnaître les lois usuelles (Bernoulli, Binomiale, Uniforme, Hypergéométrique) et appliquer Bienaymé-Tchebychev.",
            ],
            programContents: [
              "Espaces probabilisés finis, conditionnement et indépendance.",
              "Variables aléatoires réelles, couples (X,Y), lois marginales et conditionnelles.",
              "Espérance, variance, inégalités de Markov et Bienaymé-Tchebychev.",
            ],
            pedagogicalGuidelines: [
              "Inclure des arbres pondérés SVG (mathfigure tree) dans les exemples et exercices corrigés.",
            ],
            prerequisites: ["Dénombrement et suites"],
            recommendedFigures: ["tree illustrant un problème de formule de Bayes"],
          },
        ],
      },
    ],
  },
  {
    slug: "cpge-mp",
    name: "CPGE — MP / Math Spé (2ème Année)",
    description:
      "Programme complet MP/MP* & Concours CNC / Grandes Écoles : Réduction, Topologie des EVN, Séries, Intégrales généralisées, Calcul différentiel et Probabilités.",
    textbookRef: "Programme Officiel CPGE Maroc MP & Annales CNC / BibMath Spé",
    modules: [
      {
        slug: "mp-reduction-euclidiens",
        name: "Algèbre Avancée : Réduction & Espaces Euclidiens",
        description: "Diagonalisation, trigonalisation, polynôme minimal, Cayley-Hamilton et théorème spectral.",
        order: 1,
        lessons: [
          {
            titleFr: "Réduction des endomorphismes et matrices (Diagonalisation & Trigonalisation)",
            semester: 1,
            order: 1,
            category: "Algèbre",
            officialHours: "18 heures",
            capacities: [
              "Calculer le polynôme caractéristique, les sous-espaces propres et déterminer si un endomorphisme est diagonalisable.",
              "Exploiter les polynômes annulateurs, le lemme des noyaux et le polynôme minimal.",
              "Appliquer le théorème de Cayley-Hamilton et calculer A^n ou exp(A) par réduction.",
            ],
            programContents: [
              "Éléments propres, polynôme caractéristique, multiplicité algébrique et géométrique.",
              "Diagonalisabilité (critères, polynôme annulateur scindé à racines simples), trigonalisation.",
              "Endomorphismes nilpotents, décomposition de Dunford (en complément).",
            ],
            pedagogicalGuidelines: [
              "Démontrer rigoureusement le lemme des noyaux et la caractérisation de la diagonalisabilité par les polynômes annulateurs.",
            ],
            prerequisites: ["Algèbre linéaire et déterminants de MPSI"],
            recommendedFigures: [],
          },
          {
            titleFr: "Endomorphismes des espaces euclidiens et Théorème spectral",
            semester: 1,
            order: 2,
            category: "Algèbre",
            officialHours: "14 heures",
            capacities: [
              "Caractériser l'adjoint u* et les matrices orthogonales O_n(R), SO_n(R).",
              "Réduire une matrice symétrique réelle en base orthonormée (théorème spectral).",
              "Classer les isométries vectorielles en dimensions 2 et 3.",
            ],
            programContents: [
              "Adjoint d'un endomorphisme, endomorphismes orthogonaux et symétriques.",
              "Théorème spectral (démonstration complète), quotient de Rayleigh et positivité.",
              "Réduction orthogonale des isométries en dimension 2 et 3.",
            ],
            pedagogicalGuidelines: [
              "Inclure des figures d'orientation et de rotation/réflexion en dimension 2/3.",
            ],
            prerequisites: ["Espaces euclidiens et réduction"],
            recommendedFigures: ["geometry d'une symétrie orthogonale par rapport à une droite vectorielle"],
          },
        ],
      },
      {
        slug: "mp-topologie-evn",
        name: "Topologie des Espaces Vectoriels Normés",
        description: "Normes, ouverts, fermés, compacité, continuité, complétude et connexité.",
        order: 2,
        lessons: [
          {
            titleFr: "Topologie des espaces vectoriels normés : Ouverts, Fermés et Compacts",
            semester: 1,
            order: 1,
            category: "Topologie",
            officialHours: "16 heures",
            capacities: [
              "Comparer des normes et exploiter l'équivalence de toutes les normes en dimension finie.",
              "Caractériser ouverts, fermés, intérieur et adhérence à l'aide de boules et de suites convergentes.",
              "Utiliser la compacité (Bolzano-Weierstrass) en dimension finie et les parties compactes de K^n.",
            ],
            programContents: [
              "Normes, boules ouvertes/fermées, normes équivalentes.",
              "Topologie métrique, adhérence, intérieur, frontière, densité.",
              "Parties compactes (Bolzano-Weierstrass), théorème de Riesz (évocation en dimension infinie).",
            ],
            pedagogicalGuidelines: [
              "Illustrer les boules unités de N_1, N_2 et N_infty dans R^2 avec mathfigure geometry.",
            ],
            prerequisites: ["Espaces vectoriels et suites réelles"],
            recommendedFigures: ["geometry comparant les boules unités ||x||_1 <= 1, ||x||_2 <= 1, ||x||_inf <= 1 dans R^2"],
          },
          {
            titleFr: "Continuité, applications linéaires continues et connexité par arcs",
            semester: 1,
            order: 2,
            category: "Topologie",
            officialHours: "12 heures",
            capacities: [
              "Démontrer la continuité d'une application linéaire ou multilinéaire via ||u(x)|| <= C ||x||.",
              "Utiliser le théorème de Heine et le théorème des bornes atteintes sur un compact.",
              "Exploiter la connexité par arcs et la généralisation du TVI.",
            ],
            programContents: [
              "Continuité globale (image réciproque d'un ouvert/fermé), norme subordonnée.",
              "Image d'un compact par une fonction continue.",
              "Connexité par arcs, convexes, applications continues sur un connexe par arcs.",
            ],
            pedagogicalGuidelines: [
              "Donner la démonstration complète de la caractérisation de la continuité d'une application linéaire.",
            ],
            prerequisites: ["Ouverts, fermés et compacts"],
            recommendedFigures: [],
          },
        ],
      },
      {
        slug: "mp-analyse-avancee",
        name: "Analyse Avancée : Séries, Intégrales & Calcul Différentiel",
        description: "Séries numériques, suites et séries de fonctions, séries entières, intégrales à paramètre et calcul différentiel.",
        order: 3,
        lessons: [
          {
            titleFr: "Séries numériques et critères de convergence",
            semester: 1,
            order: 1,
            category: "Analyse",
            officialHours: "14 heures",
            capacities: [
              "Étudier la convergence des séries à termes positifs (Riemann, d'Alembert, Cauchy, comparaison série-intégrale).",
              "Appliquer le critère spécial des séries alternées et la transformation d'Abel.",
              "Calculer la somme de séries classiques et déterminer des équivalents de sommes partielles ou de restes.",
            ],
            programContents: [
              "Convergence absolue, semi-convergence, produit de Cauchy de deux séries absolument convergentes.",
              "Comparaison série-intégrale, formule de Stirling.",
              "Séries dans un espace normé de dimension finie.",
            ],
            pedagogicalGuidelines: [
              "Visualiser la comparaison série-intégrale par escalier et courbe décroissante 1/t.",
            ],
            prerequisites: ["Suites et intégrales de MPSI"],
            recommendedFigures: ["plot de f(x) = 1/x avec rectangles illustrant la comparaison série-intégrale"],
          },
          {
            titleFr: "Suites et séries de fonctions",
            semester: 1,
            order: 2,
            category: "Analyse",
            officialHours: "16 heures",
            capacities: [
              "Distinguer convergence simple, convergence uniforme et convergence normale.",
              "Appliquer les théorèmes de régularité de la limite (continuité, double limite, dérivation terme à terme, intégration sur un segment).",
            ],
            programContents: [
              "Modes de convergence sur une partie A.",
              "Théorèmes d'interversion limite/somme avec continuité, dérivée et intégrale.",
              "Théorème d'approximation de Weierstrass (énoncé).",
            ],
            pedagogicalGuidelines: [
              "Fournir les contre-exemples canoniques BibMath (x^n sur [0,1], nx e^{-nx^2}).",
            ],
            prerequisites: ["Séries numériques et topologie"],
            recommendedFigures: ["plot des fonctions f_n(x) = x^n pour n=1, 2, 5, 15 sur [0,1]"],
          },
          {
            titleFr: "Séries entières et développement en série entière",
            semester: 2,
            order: 3,
            category: "Analyse",
            officialHours: "14 heures",
            capacities: [
              "Calculer le rayon de convergence R par le lemme d'Abel ou la règle de d'Alembert.",
              "Dériver et intégrer terme à terme sur ]-R, R[ et résoudre des équations différentielles par DSE.",
              "Appliquer le théorème radial d'Abel au bord du disque de convergence.",
            ],
            programContents: [
              "Disque ouvert de convergence, lemme d'Abel, somme de deux séries entières, produit de Cauchy.",
              "Régularité C^infty sur ]-R, R[, développements usuels en série entière.",
              "Série exponentielle complexe.",
            ],
            pedagogicalGuidelines: [
              "Résoudre une EDO complète (Bessel ou équation à coefficients polynomiaux) par DSE.",
            ],
            prerequisites: ["Séries de fonctions"],
            recommendedFigures: [],
          },
          {
            titleFr: "Intégrales généralisées et intégrales à paramètre (Convergence dominée)",
            semester: 2,
            order: 4,
            category: "Analyse",
            officialHours: "16 heures",
            capacities: [
              "Étudier la convergence et l'absolue convergence d'intégrales sur un intervalle quelconque (intégrales de Riemann, Dirichlet).",
              "Appliquer le théorème de convergence dominée de Lebesgue et l'intégration terme à terme.",
              "Dériver sous le signe intégral (théorème de Leibniz) avec hypothèse de domination.",
            ],
            programContents: [
              "Intégrales impropres sur [a, b[, critères de comparaison, IPP et changement de variable.",
              "Théorème de convergence dominée (TCD), interversion série-intégrale.",
              "Continuité et dérivation sous le signe somme (fonction Gamma d'Euler, intégrale de Gauss).",
            ],
            pedagogicalGuidelines: [
              "Traiter les calculs célèbres BibMath/CNC : intégrale de Gauss et transformée de Fourier de e^{-x^2/2}.",
            ],
            prerequisites: ["Intégration sur un segment et séries de fonctions"],
            recommendedFigures: ["plot de la cloche de Gauss e^{-x^2} avec l'aire totale sqrt(pi)"],
          },
          {
            titleFr: "Calcul différentiel : Différentiabilité, Schwarz et Extrema",
            semester: 2,
            order: 5,
            category: "Analyse",
            officialHours: "14 heures",
            capacities: [
              "Calculer la différentielle, le gradient et la matrice jacobienne d'une fonction de R^n dans R^p.",
              "Appliquer la règle de la chaîne et résoudre des EDP simples par changement de variables (coordonnées polaires).",
              "Rechercher les extrema locaux par étude de la matrice hessienne et du théorème de Schwarz.",
            ],
            programContents: [
              "Fonctions différentiables, dérivées partielles, classe C^1, règle de la chaîne.",
              "Théorème de Schwarz (classe C^2), formule de Taylor-Young à l'ordre 2, hessienne.",
              "Points critiques et extrema sur un ouvert.",
            ],
            pedagogicalGuidelines: [
              "Donner un exemple d'EDP d'ordre 2 résolue par changement de variables.",
            ],
            prerequisites: ["Topologie des EVN et dérivabilité"],
            recommendedFigures: [],
          },
        ],
      },
      {
        slug: "mp-probabilites",
        name: "Probabilités Discrètes & Concours CNC",
        description: "Espaces probabilisés généraux, séries génératrices et convergences en probabilité.",
        order: 4,
        lessons: [
          {
            titleFr: "Variables aléatoires discrètes dénombrables et fonctions génératrices",
            semester: 2,
            order: 1,
            category: "Probabilités",
            officialHours: "14 heures",
            capacities: [
              "Manipuler des tribus, espaces probabilisés sigma-additifs et suites d'événements (continuité monotone).",
              "Calculer l'espérance et la variance d'une variable discrète infinie (lois géométrique, de Poisson).",
              "Exploiter la fonction génératrice G_X(t) = E[t^X] pour les sommes de variables indépendantes et la loi faible des grands nombres.",
            ],
            programContents: [
              "Espaces probabilisés (Omega, A, P), continuité croissante/décroissante.",
              "Variables discrètes infinies, théorème de transfert, espérance et covariance.",
              "Fonctions génératrices, inégalités de Markov/Bienaymé-Tchebychev et LFGN.",
            ],
            pedagogicalGuidelines: [
              "Démontrer la loi faible des grands nombres et le théorème de transfert sur des séries convergentes.",
            ],
            prerequisites: ["Séries numériques et séries entières"],
            recommendedFigures: ["chart illustrant la distribution d'une loi de Poisson P(lambda=3)"],
          },
        ],
      },
    ],
  },
  {
    slug: "mip",
    name: "MIP",
    description:
      "Filière Universitaire Marocaine MIP / SMPC (FST & Facultés des Sciences) : Analyse, Algèbre, Topologie et Probabilités.",
    textbookRef: "Programme LMD Facultés des Sciences Maroc (S1–S4) & BibMath",
    modules: [
      {
        slug: "analyse",
        name: "Analyse",
        description: "Analyse réelle (S1–S4) jusqu'à l'analyse fonctionnelle.",
        order: 1,
        lessons: [
          {
            titleFr: "Analyse 1 : Nombres réels, suites et fonctions continues",
            semester: 1,
            order: 1,
            category: "Analyse",
            officialHours: "16 heures",
            capacities: [
              "Maîtriser la borne supérieure dans R et les suites réelles convergentes.",
              "Appliquer les théorèmes de Bolzano-Weierstrass, TVI et Heine.",
            ],
            programContents: ["Propriétés de R", "Suites convergentes", "Limites et continuité"],
            pedagogicalGuidelines: ["Approche progressive FST/MIP avec exercices types examens S1."],
            prerequisites: ["Programme 2BAC Sciences"],
            recommendedFigures: ["plot illustrant le TVI et une suite récurrente"],
          },
          {
            titleFr: "Analyse 2 : Dérivabilité, développements limités et intégration",
            semester: 2,
            order: 2,
            category: "Analyse",
            officialHours: "16 heures",
            capacities: [
              "Calculer des développements limités et résoudre des formes indéterminées.",
              "Maîtriser les primitives, l'IPP, le changement de variable et les fractions rationnelles.",
            ],
            programContents: ["Rolle et TAF", "Formule de Taylor et DL", "Intégrales de Riemann"],
            pedagogicalGuidelines: ["Insister sur les techniques de calcul intégral pour S2 MIP."],
            prerequisites: ["Analyse 1"],
            recommendedFigures: ["plot illustrant une aire intégrale entre deux courbes"],
          },
          {
            titleFr: "Analyse 3 : Séries numériques et fonctions de plusieurs variables",
            semester: 1,
            order: 3,
            category: "Analyse",
            officialHours: "16 heures",
            capacities: [
              "Déterminer la nature d'une série numérique et d'une intégrale généralisée.",
              "Calculer dérivées partielles, différentielle, gradients et extrema de f(x, y).",
            ],
            programContents: ["Séries numériques", "Intégrales généralisées", "Fonctions de plusieurs variables"],
            pedagogicalGuidelines: ["Traiter l'optimisation sans contrainte (hessienne 2x2) de manière claire."],
            prerequisites: ["Analyse 2"],
            recommendedFigures: [],
          },
          {
            titleFr: "Analyse fonctionnelle",
            semester: 2,
            order: 4,
            category: "Analyse",
            officialHours: "18 heures",
            capacities: [
              "Maîtriser les espaces vectoriels normés complets (Banach) et les espaces de Hilbert.",
              "Appliquer les théorèmes fondamentaux : Hahn-Banach, Banach-Steinhaus, application ouverte, projection sur un convexe fermé.",
              "Représenter les formes linéaires continues sur un espace de Hilbert (théorème de Riesz).",
            ],
            programContents: [
              "Espaces de Banach, opérateurs linéaires bornés, norme d'opérateur.",
              "Théorèmes fondamentaux d'analyse fonctionnelle (Baire, Banach-Steinhaus, graphe fermé).",
              "Espaces de Hilbert, orthogonalité, bases hilbertiennes, théorème de représentation de Riesz.",
            ],
            pedagogicalGuidelines: [
              "Inclure des preuves rigoureuses de niveau L3/Master et des exercices types L^2 et C([0,1]).",
            ],
            prerequisites: ["Topologie des EVN et intégration"],
            recommendedFigures: ["geometry illustrant la projection orthogonale sur un convexe fermé dans un espace de Hilbert"],
          },
        ],
      },
      {
        slug: "mip-algebre",
        name: "Algèbre",
        description: "Algèbre générale, polynômes, espaces vectoriels, matrices et réduction.",
        order: 2,
        lessons: [
          {
            titleFr: "Algèbre 1 : Logique, Arithmétique et Polynômes",
            semester: 1,
            order: 1,
            category: "Algèbre",
            officialHours: "16 heures",
            capacities: [
              "Maîtriser Bézout, Gauss, congruences et fractions rationnelles.",
            ],
            programContents: ["Ensembles et applications", "Arithmétique dans Z", "Polynômes dans K[X]"],
            pedagogicalGuidelines: ["Couvrir les méthodes d'examens S1 MIP."],
            prerequisites: ["Programme 2BAC Sciences"],
            recommendedFigures: [],
          },
          {
            titleFr: "Algèbre 2 : Espaces vectoriels, matrices et réduction",
            semester: 2,
            order: 2,
            category: "Algèbre",
            officialHours: "18 heures",
            capacities: [
              "Calculer rang, noyau, déterminant et diagonaliser/trigonaliser une matrice.",
            ],
            programContents: ["Espaces vectoriels", "Applications linéaires", "Diagonalisation et trigonalisation"],
            pedagogicalGuidelines: ["Fournir des méthodes complètes de réduction sur R et C."],
            prerequisites: ["Algèbre 1"],
            recommendedFigures: [],
          },
        ],
      },
      {
        slug: "mip-probas",
        name: "Probabilités & Statistique",
        description: "Calcul des probabilités et lois usuelles discrètes et continues.",
        order: 3,
        lessons: [
          {
            titleFr: "Probabilités discrètes et lois continues usuelles",
            semester: 2,
            order: 1,
            category: "Probabilités",
            officialHours: "14 heures",
            capacities: [
              "Calculer probabilités conditionnelles, espérance, variance et manipuler les densités (Exponentielle, Normale).",
            ],
            programContents: ["Probabilités conditionnelles et Bayes", "Lois discrètes et à densité", "Théorème Central Limite"],
            pedagogicalGuidelines: ["Inclure arbre de Bayes et histogramme/courbe normale via mathfigure."],
            prerequisites: ["Intégrales généralisées"],
            recommendedFigures: ["plot de la densité de la loi normale N(0,1)"],
          },
        ],
      },
    ],
  },
  {
    slug: "licence-sma",
    name: "Licence SMIA / SMA (Maths Fondamentales)",
    description:
      "Licence Sciences Mathématiques et Applications : Mesure & Intégration, Analyse Complexe, Topologie Générale et Théorie des Groupes.",
    textbookRef: "Cursus Licence SMA Maroc (S3–S6) & BibMath Licence",
    modules: [
      {
        slug: "sma-analyse-complexe-mesure",
        name: "Mesure, Intégration & Analyse Complexe",
        description: "Intégrale de Lebesgue, espaces L^p, fonctions holomorphes et théorème des résidus.",
        order: 1,
        lessons: [
          {
            titleFr: "Théorie de la mesure et intégration de Lebesgue",
            semester: 1,
            order: 1,
            category: "Analyse",
            officialHours: "18 heures",
            capacities: [
              "Manipuler tribus boréliennes, mesures positives, fonctions mesurables et fonctions étagées.",
              "Appliquer les théorèmes de convergence monotone (Beppo-Levi), Fatou et convergence dominée (TCD), ainsi que Fubini.",
            ],
            programContents: ["Tribus et mesures", "Intégrale de Lebesgue", "Théorèmes de convergence et Fubini-Tonelli"],
            pedagogicalGuidelines: ["Rigueur totale de niveau Licence L3 Maths."],
            prerequisites: ["Intégrales généralisées et topologie"],
            recommendedFigures: [],
          },
          {
            titleFr: "Analyse complexe : Fonctions holomorphes et théorème des résidus",
            semester: 2,
            order: 2,
            category: "Analyse",
            officialHours: "18 heures",
            capacities: [
              "Vérifier les conditions de Cauchy-Riemann et développer une fonction holomorphe en série entière.",
              "Calculer des intégrales réelles complexes grâce au théorème des résidus et aux lemmes de Jordan.",
            ],
            programContents: ["Cauchy-Riemann", "Formule intégrale de Cauchy", "Singularités et théorème des résidus"],
            pedagogicalGuidelines: ["Illustrer un lacet semi-circulaire dans le plan complexe via mathfigure geometry."],
            prerequisites: ["Séries entières et intégration"],
            recommendedFigures: ["geometry d'un contour semi-circulaire dans le plan complexe avec pôles isolés"],
          },
        ],
      },
      {
        slug: "sma-algebre-groupes",
        name: "Théorie des Groupes, Anneaux & Corps",
        description: "Actions de groupes, théorèmes de Sylow, anneaux principaux et extensions de corps.",
        order: 2,
        lessons: [
          {
            titleFr: "Théorie des groupes, théorème de Lagrange et actions de groupes",
            semester: 1,
            order: 1,
            category: "Algèbre",
            officialHours: "16 heures",
            capacities: [
              "Utiliser les groupes quotients G/H, les théorèmes d'isomorphisme et la formule des classes.",
              "Appliquer l'équation aux classes et les théorèmes de Sylow sur les groupes finis.",
            ],
            programContents: ["Sous-groupes distingués et quotients", "Actions de groupes", "Formule de Burnside et Sylow"],
            pedagogicalGuidelines: ["Inclure des exercices d'algèbre abstraite de type partiel L3 SMA."],
            prerequisites: ["Structures algébriques MPSI"],
            recommendedFigures: [],
          },
        ],
      },
    ],
  },
];

export interface SuperieurExamBlueprint {
  title: string;
  subtitle: string;
  streamSlug: string;
  moduleSlug: string;
  cycle: "SUPERIEUR";
  level: EducationalLevel;
  stream: Stream;
  semester: number;
  type: "EXAM" | "CONTROL";
  examType: string;
  duration: string;
  themes: string[];
}

export const SUPERIEUR_EXAM_BLUEPRINTS: SuperieurExamBlueprint[] = [
  {
    title: "Devoir Surveillé 1 — Analyse MPSI : Réels, Suites et Continuité",
    subtitle: "CPGE MPSI / Math Sup — Semestre 1",
    streamSlug: "cpge-mpsi",
    moduleSlug: "mpsi-analyse-1",
    cycle: "SUPERIEUR",
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    semester: 1,
    type: "CONTROL",
    examType: "Devoir Surveillé CPGE",
    duration: "3h00",
    themes: ["Borne supérieure", "Suites adjacentes et récurrentes", "TVI et théorème de Heine"],
  },
  {
    title: "Partiel S2 — Algèbre Linéaire & Espaces Euclidiens (MPSI)",
    subtitle: "CPGE MPSI / Math Sup — Semestre 2",
    streamSlug: "cpge-mpsi",
    moduleSlug: "mpsi-algebre-lineaire",
    cycle: "SUPERIEUR",
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    semester: 2,
    type: "EXAM",
    examType: "Examen Semestriel",
    duration: "3h00",
    themes: ["Théorème du rang", "Matrices semblables et déterminants", "Projection orthogonale et Gram-Schmidt"],
  },
  {
    title: "Annale Concours CNC — Épreuve d'Algèbre & Réduction (MP)",
    subtitle: "CPGE MP / Math Spé — Préparation Concours Nationaux",
    streamSlug: "cpge-mp",
    moduleSlug: "mp-reduction-euclidiens",
    cycle: "SUPERIEUR",
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    semester: 1,
    type: "EXAM",
    examType: "Concours CNC",
    duration: "4h00",
    themes: ["Réduction des endomorphismes", "Polynôme minimal et Cayley-Hamilton", "Théorème spectral euclidien"],
  },
  {
    title: "Annale Concours CNC — Épreuve d'Analyse & Topologie (MP)",
    subtitle: "CPGE MP / Math Spé — Préparation Concours Nationaux",
    streamSlug: "cpge-mp",
    moduleSlug: "mp-analyse-avancee",
    cycle: "SUPERIEUR",
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    semester: 2,
    type: "EXAM",
    examType: "Concours CNC",
    duration: "4h00",
    themes: ["Compacité et EVN", "Séries de fonctions et convergence uniforme", "Convergence dominée et intégrale à paramètre"],
  },
  {
    title: "Examen Semestriel MIP — Analyse & Algèbre Linéaire",
    subtitle: "Faculté des Sciences / FST (MIP) — Session Normale",
    streamSlug: "mip",
    moduleSlug: "analyse",
    cycle: "SUPERIEUR",
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    semester: 1,
    type: "EXAM",
    examType: "Examen Universitaire",
    duration: "2h30",
    themes: ["Développements limités", "Intégrales généralisées", "Analyse fonctionnelle (Banach/Hilbert)"],
  },
  {
    title: "Examen Licence SMA — Théorie de la Mesure & Analyse Complexe",
    subtitle: "Licence Sciences Mathématiques S5/S6 — Session Normale",
    streamSlug: "licence-sma",
    moduleSlug: "sma-analyse-complexe-mesure",
    cycle: "SUPERIEUR",
    level: EducationalLevel.UNIVERSITY,
    stream: Stream.NONE,
    semester: 2,
    type: "EXAM",
    examType: "Examen Licence SMA",
    duration: "3h00",
    themes: ["Intégrale de Lebesgue et TCD", "Fonctions holomorphes", "Calcul d'intégrales par théorème des résidus"],
  },
];

export function getSuperieurLessonSpec(titleFr: string): SuperieurLessonSpec | null {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const target = norm(titleFr);
  for (const st of SUPERIEUR_CURRICULUM_CATALOG) {
    for (const mod of st.modules) {
      for (const l of mod.lessons) {
        if (norm(l.titleFr) === target || norm(l.titleFr).includes(target) || target.includes(norm(l.titleFr))) {
          return {
            streamSlug: st.slug,
            streamName: st.name,
            moduleSlug: mod.slug,
            moduleName: mod.name,
            moduleOrder: mod.order,
            textbookRef: st.textbookRef,
            ...l,
          };
        }
      }
    }
  }
  return null;
}

export function buildSuperieurPromptContext(titleFr: string): string {
  const spec = getSuperieurLessonSpec(titleFr);
  const specBlock = spec
    ? `\n- Filière / Cycle : ${spec.streamName}\n- Module : ${spec.moduleName}\n- Référence : ${spec.textbookRef}\n- Capacités visées :\n${spec.capacities.map((c) => `  • ${c}`).join("\n")}\n- Programme officiel :\n${spec.programContents.map((p) => `  • ${p}`).join("\n")}\n- Directives :\n${spec.pedagogicalGuidelines.map((g) => `  • ${g}`).join("\n")}\n- Figures géométriques/graphes attendues : ${spec.recommendedFigures.join(", ") || "Schéma conceptuel ou courbe si pertinent"}`
    : `\n- Filière : Enseignement Supérieur (CPGE MPSI/MP / Licence Maths MIP/SMA)\n- Références : BibMath.net & Programme Officiel CPGE Maroc`;

  return `
====================================================================
UNIVERSITÉ / CPGE MAROC — RÉFÉRENTIEL SUPÉRIEUR (BIBMATH + ALLOSCHOOL)
====================================================================${specBlock}

EXIGENCES ACADÉMIQUES SUPÉRIEUR :
1. Rigueur absolue : quantificateurs complets (\\forall, \\exists), hypothèses exactes (intervalle ouvert/fermé, dimension finie, espace complet).
2. Démonstrations complètes des théorèmes majeurs et contre-exemples classiques commentés (comme sur BibMath).
3. Méthodes de résolution explicites et techniques de concours (CPGE / Partiels / CNC).
4. Zéro abréviation ou contenu superficiel : l'étudiant doit tout trouver de manière autonome et parfaite.`;
}
