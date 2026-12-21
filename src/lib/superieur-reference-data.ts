import type { SuperieurDisciplineId } from "./superieur-catalog";

export interface DictionaryEntry {
  id: string;
  termFr: string;
  termEn: string;
  discipline: SuperieurDisciplineId;
  level: "MPSI / L1" | "MP / L2" | "L3 / Master";
  definition: string; // Markdown + LaTeX
  intuition: string;
  example: string;
  counterExample?: string;
}

export interface FormulaItem {
  label: string;
  latex: string;
  note?: string;
}

export interface FormulaSheet {
  id: string;
  title: string;
  discipline: SuperieurDisciplineId;
  subtitle: string;
  items: FormulaItem[];
}

export interface CounterExample {
  id: string;
  title: string;
  discipline: SuperieurDisciplineId;
  falseBelief: string;
  exampleLatex: string;
  explanation: string;
  missingHypothesis: string;
}

export interface MathematicianBio {
  name: string;
  years: string;
  era: string;
  origin: string;
  domains: string[];
  contribution: string;
  keyFormula: string;
}

export interface MethodGuide {
  id: string;
  title: string;
  discipline: SuperieurDisciplineId;
  goal: string;
  steps: string[];
  pitfall: string;
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 1. ENCYCLOPÉDIE & LEXIQUE FR ↔ EN (42 entrées de référence)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const SUPERIEUR_DICTIONARY: DictionaryEntry[] = [
  {
    id: "borne-sup",
    termFr: "Borne supérieure",
    termEn: "Supremum / Least upper bound",
    discipline: "analyse",
    level: "MPSI / L1",
    definition: "Pour une partie non vide $A \\subset \\mathbb{R}$ majorée, $\\sup A$ est le plus petit des majorants de $A$ : $\\forall a \\in A,\\ a \\le M$ et $\\forall \\varepsilon > 0,\\ \\exists a \\in A,\\ M - \\varepsilon < a \\le M$.",
    intuition: "C'est le plafond exact collé à l'ensemble, même s'il n'appartient pas à $A$.",
    example: "$\\sup\\,[0, 1[ = 1$ (bien que $1 \\notin [0,1[$).",
    counterExample: "Dans $\\mathbb{Q}$, l'ensemble $\\{r \\in \\mathbb{Q} : r^2 < 2\\}$ est majoré mais n'admet pas de borne supérieure dans $\\mathbb{Q}$.",
  },
  {
    id: "suite-cauchy",
    termFr: "Suite de Cauchy",
    termEn: "Cauchy sequence",
    discipline: "analyse",
    level: "MPSI / L1",
    definition: "Une suite $(u_n)$ d'un espace métrique $(E, d)$ est de Cauchy si $\\forall \\varepsilon > 0,\\ \\exists N \\in \\mathbb{N},\\ \\forall p, q \\ge N,\\ d(u_p, u_q) \\le \\varepsilon$.",
    intuition: "Les termes se resserrent arbitrairement les uns vers les autres, sans avoir besoin de connaître la limite.",
    example: "Toute suite géométrique $(q^n)$ avec $|q| < 1$ est de Cauchy dans $\\mathbb{R}$.",
    counterExample: "$u_n = \\sum_{k=1}^n \\frac{1}{k}$ vérifie $|u_{n+1} - u_n| \\to 0$ mais n'est pas de Cauchy.",
  },
  {
    id: "completude",
    termFr: "Espace complet (Banach)",
    termEn: "Complete metric space (Banach space)",
    discipline: "topologie",
    level: "MP / L2",
    definition: "Un espace métrique $(E, d)$ est complet si toute suite de Cauchy de $E$ converge dans $E$. Un espace vectoriel normé complet est un **espace de Banach**.",
    intuition: "Il ne possède aucun « trou » : tout processus d'approximation cohérent aboutit dans l'espace.",
    example: "$\\mathbb{R}^n$, $\\mathbb{C}^n$, $\\mathcal{C}([a,b], \\mathbb{R})$ muni de $\\|\\cdot\\|_\\infty$, et $\\ell^2(\\mathbb{N})$ sont complets.",
    counterExample: "$(\\mathbb{Q}, |\\cdot|)$ et $(\\mathcal{C}([0,1]), \\|\\cdot\\|_1)$ ne sont pas complets.",
  },
  {
    id: "compacite",
    termFr: "Compacité (Borel-Lebesgue / Bolzano-Weierstrass)",
    termEn: "Compactness",
    discipline: "topologie",
    level: "MP / L2",
    definition: "Un espace métrique $K$ est compact si de tout recouvrement ouvert on peut extraire un sous-recouvrement fini, équivalent à : de toute suite de $K$ on peut extraire une sous-suite convergeant dans $K$.",
    intuition: "La meilleure généralisation de la finitude en analyse : toute fonction continue y est bornée et atteint ses bornes.",
    example: "Dans $\\mathbb{R}^n$ (Théorème de Riesz), les compacts sont exactement les fermés bornés.",
    counterExample: "La boule unité fermée de $\\ell^2(\\mathbb{N})$ est fermée et bornée mais **non compacte** (dimension infinie).",
  },
  {
    id: "connexite-arcs",
    termFr: "Connexité par arcs",
    termEn: "Path-connectedness",
    discipline: "topologie",
    level: "MP / L2",
    definition: "$A \\subset E$ est connexe par arcs si pour tous $x, y \\in A$, il existe un chemin continu $\\gamma : [0,1] \\to A$ tel que $\\gamma(0)=x$ et $\\gamma(1)=y$.",
    intuition: "On peut relier deux points quelconques sans « lever le crayon » ni sortir de $A$.",
    example: "Tout convexe et tout étoilé sont connexes par arcs ; $\\mathbb{R}^n \\setminus \\{0\\}$ l'est pour $n \\ge 2$.",
    counterExample: "$GL_n(\\mathbb{R})$ n'est pas connexe par arcs (signe du déterminant).",
  },
  {
    id: "continuite-uniforme",
    termFr: "Continuité uniforme",
    termEn: "Uniform continuity",
    discipline: "analyse",
    level: "MPSI / L1",
    definition: "$f : I \\to \\mathbb{R}$ est uniformément continue si $\\forall \\varepsilon > 0,\\ \\exists \\eta > 0,\\ \\forall x, y \\in I,\\ |x-y| \\le \\eta \\implies |f(x)-f(y)| \\le \\varepsilon$.",
    intuition: "Le module $\\eta$ ne dépend pas du point $x$ où l'on se place (contrairement à la continuité simple).",
    example: "Théorème de Heine : toute fonction continue sur un segment $[a,b]$ est uniformément continue.",
    counterExample: "$x \\mapsto x^2$ est continue sur $\\mathbb{R}$ mais non uniformément continue sur $\\mathbb{R}$.",
  },
  {
    id: "lipschitz",
    termFr: "Application lipschitzienne",
    termEn: "Lipschitz continuous map",
    discipline: "analyse",
    level: "MPSI / L1",
    definition: "$f : (E, d_E) \\to (F, d_F)$ est $k$-lipschitzienne si $\\forall x, y \\in E,\\ d_F(f(x), f(y)) \\le k\\,d_E(x, y)$. Si $k < 1$, elle est **contractante**.",
    intuition: "Les pentes/écarts sont uniformément contrôlés ; clé du théorème du point fixe de Banach et de Cauchy-Lipschitz.",
    example: "$\\sin$ et $\\cos$ sont $1$-lipschitziennes sur $\\mathbb{R}$.",
    counterExample: "$\\sqrt{x}$ est uniformément continue sur $[0,1]$ mais non lipschitzienne.",
  },
  {
    id: "conv-uniforme",
    termFr: "Convergence uniforme",
    termEn: "Uniform convergence",
    discipline: "analyse",
    level: "MP / L2",
    definition: "$(f_n)$ converge uniformément vers $f$ sur $I$ si $\\|f_n - f\\|_{\\infty, I} = \\sup_{x \\in I} |f_n(x) - f(x)| \\xrightarrow[n\\to\\infty]{} 0$.",
    intuition: "Le graphe de $f_n$ finit par entrer tout entier dans un tube de rayon $\\varepsilon$ autour de $f$ ; préserve continuité et intégrale sur un segment.",
    example: "$\\sum_{n=0}^\\infty \\frac{x^n}{n!}$ converge normalement (donc uniformément) sur tout compact $[-R, R]$.",
    counterExample: "$f_n(x) = x^n$ converge simplement sur $[0,1]$ vers $\\mathbf{1}_{\\{1\\}}$ (discontinue), donc pas uniformément.",
  },
  {
    id: "conv-normale",
    termFr: "Convergence normale",
    termEn: "Normal convergence (Weierstrass M-test)",
    discipline: "analyse",
    level: "MP / L2",
    definition: "Une série de fonctions $\\sum f_n$ converge normalement sur $I$ si la série numérique $\\sum \\|f_n\\|_{\\infty, I}$ converge.",
    intuition: "La convergence la plus forte et la plus facile à tester ; elle entraîne la convergence uniforme et absolue.",
    example: "$\\sum_{n=1}^\\infty \\frac{\\sin(nx)}{n^2}$ converge normalement sur $\\mathbb{R}$.",
  },
  {
    id: "rayon-conv",
    termFr: "Rayon de convergence",
    termEn: "Radius of convergence",
    discipline: "analyse",
    level: "MP / L2",
    definition: "Pour une série entière $\\sum a_n z^n$, $R = \\sup\\{r \\ge 0 : (a_n r^n) \\text{ est bornée}\\} \\in [0, +\\infty]$. Elle converge absolument pour $|z| < R$ et diverge grossièrement pour $|z| > R$.",
    intuition: "Le disque ouvert maximal où la série entière définit une fonction holomorphe ($C^\\infty$ sur $]-R, R[$).",
    example: "Règle d'Alembert : si $|a_{n+1}/a_n| \\to \\ell$, alors $R = 1/\\ell$.",
  },
  {
    id: "tcd",
    termFr: "Théorème de convergence dominée",
    termEn: "Dominated convergence theorem (DCT)",
    discipline: "complexe-mesure",
    level: "MP / L2",
    definition: "Si $f_n \\to f$ simplement (ou p.p.), $f_n$ mesurables continues par morceaux et $|f_n| \\le \\varphi$ avec $\\varphi \\in L^1$ positive intégrable, alors $\\int f_n \\to \\int f$.",
    intuition: "L'arme ultime pour échanger limite et intégrale sur un intervalle quelconque.",
    example: "$\\lim_{n\\to\\infty} \\int_0^n (1 - x/n)^n e^{x/2}\\,dx = \\int_0^{+\\infty} e^{-x/2}\\,dx = 2$.",
    counterExample: "La bosse glissante $f_n = \\mathbf{1}_{[n, n+1]}$ tend vers $0$ simplement mais $\\int f_n = 1$ (aucune domination intégrable).",
  },
  {
    id: "differentielle",
    termFr: "Différentielle (Fréchet)",
    termEn: "Fréchet derivative / Differential",
    discipline: "calcul-diff",
    level: "MP / L2",
    definition: "$f : U \\to F$ est différentiable en $a$ s'il existe $L \\in \\mathcal{L}_c(E, F)$ telle que $f(a+h) = f(a) + L(h) + o(\\|h\\|)$. On note $L = df_a$.",
    intuition: "Meilleure approximation affine locale de $f$ au voisinage de $a$.",
    example: "Pour $f(X) = X^2$ sur $\\mathcal{M}_n(\\mathbb{R})$, $df_A(H) = AH + HA$.",
    counterExample: "L'existence de toutes les dérivées partielles (même directionnelles) n'implique pas la différentiabilité.",
  },
  {
    id: "schwarz",
    termFr: "Théorème de Schwarz",
    termEn: "Schwarz's / Clairaut's theorem",
    discipline: "calcul-diff",
    level: "MP / L2",
    definition: "Si $f : U \\subset \\mathbb{R}^n \\to \\mathbb{R}$ est de classe $\\mathcal{C}^2$ sur $U$, alors pour tous $i, j$, $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j} = \\frac{\\partial^2 f}{\\partial x_j \\partial x_i}$.",
    intuition: "La matrice hessienne d'une fonction $\\mathcal{C}^2$ est toujours symétrique.",
    example: "Fondamental pour classer les points critiques via les valeurs propres de la hessienne.",
  },
  {
    id: "theoreme-rang",
    termFr: "Théorème du rang",
    termEn: "Rank-nullity theorem",
    discipline: "algebre",
    level: "MPSI / L1",
    definition: "Pour toute application linéaire $f : E \\to F$ avec $\\dim E < \\infty$, $\\dim E = \\dim(\\ker f) + \\operatorname{rg}(f)$.",
    intuition: "La dimension perdue dans le noyau est exactement celle qui manque à l'image.",
    example: "Conséquence immédiate : pour $\\dim E = \\dim F < \\infty$, injective $\\iff$ surjective $\\iff$ bijective.",
  },
  {
    id: "diagonalisation",
    termFr: "Diagonalisabilité",
    termEn: "Diagonalizability",
    discipline: "algebre",
    level: "MP / L2",
    definition: "$u \\in \\mathcal{L}(E)$ (dim finie) est diagonalisable s'il existe une base de vecteurs propres, équivalent à : $\\chi_u$ est scindé et $\\forall \\lambda \\in \\operatorname{Sp}(u),\\ \\dim E_\\lambda = m_\\lambda$, ou encore $\\exists P$ scindé à racines simples tel que $P(u) = 0$.",
    intuition: "L'action de $u$ se décompose en simples dilatations indépendantes sur chaque axe propre.",
    example: "Un projecteur ($p^2 = p$) et une symétrie ($s^2 = \\mathrm{id}$, $\\operatorname{car}\\mathbb{K} \\neq 2$) sont toujours diagonalisables.",
    counterExample: "$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ a son polynôme caractéristique scindé mais n'est pas diagonalisable.",
  },
  {
    id: "poly-minimal",
    termFr: "Polynôme minimal",
    termEn: "Minimal polynomial",
    discipline: "algebre",
    level: "MP / L2",
    definition: "Le générateur unitaire $\\mu_u$ de l'idéal annulateur $\\{P \\in \\mathbb{K}[X] : P(u) = 0\\}$. Il divise tout polynôme annulateur (dont $\\chi_u$) et possède exactement les mêmes racines que $\\chi_u$.",
    intuition: "L'équation algébrique la plus courte satisfaite par l'endomorphisme.",
    example: "$u$ est diagonalisable $\\iff \\mu_u$ est scindé à racines simples sur $\\mathbb{K}$.",
  },
  {
    id: "cayley-hamilton",
    termFr: "Théorème de Cayley-Hamilton",
    termEn: "Cayley-Hamilton theorem",
    discipline: "algebre",
    level: "MP / L2",
    definition: "Pour tout endomorphisme $u$ en dimension finie, son polynôme caractéristique $\\chi_u$ est annulateur : $\\chi_u(u) = 0$.",
    intuition: "Permet d'exprimer $A^{-1}$ et toute puissance $A^k$ comme polynôme en $A$ de degré $< n$.",
    example: "Pour $A \\in \\mathcal{M}_2(\\mathbb{K})$, $A^2 - \\operatorname{tr}(A)A + \\det(A)I_2 = 0$.",
  },
  {
    id: "spectral",
    termFr: "Théorème spectral (réel)",
    termEn: "Spectral theorem",
    discipline: "algebre",
    level: "MP / L2",
    definition: "Tout endomorphisme autoadjoint (matrice symétrique réelle $S \\in \\mathcal{S}_n(\\mathbb{R})$) est diagonalisable dans une **base orthonormée** : $S = P D P^\\top$ avec $P \\in O_n(\\mathbb{R})$.",
    intuition: "Les axes principaux d'une quadrique ou d'un tenseur d'inertie sont toujours orthogonaux.",
    example: "En optimisation, une matrice symétrique est définie positive $\\iff$ toutes ses valeurs propres sont $> 0$.",
  },
  {
    id: "gram-schmidt",
    termFr: "Procédé de Gram-Schmidt",
    termEn: "Gram-Schmidt orthonormalization",
    discipline: "algebre",
    level: "MPSI / L1",
    definition: "Algorithme transformant toute famille libre $(e_1, \\dots, e_n)$ en une famille orthonormée $(u_1, \\dots, u_n)$ engendrant le même drapeau : $v_k = e_k - \\sum_{j<k} \\langle e_k, u_j\\rangle u_j$, puis $u_k = v_k / \\|v_k\\|$.",
    intuition: "On retranche à chaque vecteur ses projections sur les axes déjà construits.",
    example: "Induit la décomposition $A = QR$ (matrice orthogonale × triangulaire supérieure).",
  },
  {
    id: "groupe-quotient",
    termFr: "Sous-groupe distingué & Groupe quotient",
    termEn: "Normal subgroup & Quotient group",
    discipline: "algebre",
    level: "L3 / Master",
    definition: "$H \\triangleleft G$ si $\\forall g \\in G,\\ gHg^{-1} = H$. Alors l'ensemble des classes $G/H$ est un groupe pour $(xH)(yH) = (xy)H$, et $\\ker \\varphi \\triangleleft G$ avec $G/\\ker \\varphi \\cong \\operatorname{Im} \\varphi$.",
    intuition: "Factoriser un groupe en « écrasant » un sous-groupe symétrique à l'élément neutre.",
    example: "$\\mathbb{Z}/n\\mathbb{Z}$ et $\\mathbb{R}/2\\pi\\mathbb{Z} \\cong \\mathbb{U}$.",
  },
  {
    id: "lagrange",
    termFr: "Théorème de Lagrange",
    termEn: "Lagrange's theorem",
    discipline: "algebre",
    level: "L3 / Master",
    definition: "Si $G$ est un groupe fini et $H$ un sous-groupe de $G$, alors $|H|$ divise $|G|$ et $[G:H] = |G|/|H|$.",
    intuition: "Toutes les classes à gauche forment une partition de $G$ de même cardinal.",
    example: "Entraîne le petit théorème de Fermat et le théorème d'Euler : $a^{\\varphi(n)} \\equiv 1 [n]$.",
    counterExample: "La réciproque est fausse : $A_4$ (ordre 12) n'a aucun sous-groupe d'ordre 6.",
  },
  {
    id: "bezout",
    termFr: "Théorème de Bézout & Gauss",
    termEn: "Bézout's identity & Euclid's lemma",
    discipline: "algebre",
    level: "MPSI / L1",
    definition: "Deux entiers $a, b$ (ou polynômes de $\\mathbb{K}[X]$) sont premiers entre eux $\\iff \\exists u, v,\\ au + bv = 1$. Si $a \\mid bc$ et $a \\wedge b = 1$, alors $a \\mid c$.",
    intuition: "Structure euclidienne fondamentale commune à $\\mathbb{Z}$ et $\\mathbb{K}[X]$.",
    example: "Clé de l'algorithme d'Euclide étendu et de l'inversion modulaire (RSA).",
  },
  {
    id: "holomorphe",
    termFr: "Fonction holomorphe",
    termEn: "Holomorphic function",
    discipline: "complexe-mesure",
    level: "L3 / Master",
    definition: "$f : U \\subset \\mathbb{C} \\to \\mathbb{C}$ est holomorphe si elle est $\\mathbb{C}$-dérivable en tout point de l'ouvert $U$ (équations de Cauchy-Riemann : $\\partial u/\\partial x = \\partial v/\\partial y$, $\\partial u/\\partial y = -\\partial v/\\partial x$).",
    intuition: "Beaucoup plus rigide que dans $\\mathbb{R}$ : une seule dérivée complexe entraîne l'analyticité ($\\mathcal{C}^\\infty$ et développable en série entière) !",
    example: "$z \\mapsto e^z$, $\\sin z$, $1/z$ sur $\\mathbb{C}^*$.",
    counterExample: "$z \\mapsto \\bar{z}$ est $\\mathbb{R}$-linéaire $C^\\infty$ mais n'est holomorphe en aucun point.",
  },
  {
    id: "residus",
    termFr: "Théorème des résidus",
    termEn: "Residue theorem",
    discipline: "complexe-mesure",
    level: "L3 / Master",
    definition: "Si $f$ est holomorphe sur $U$ privé de singularités isolées $a_1, \\dots, a_k$ à l'intérieur d'un lacet positivement orienté $\\gamma$, alors $\\oint_\\gamma f(z)\\,dz = 2i\\pi \\sum_{j=1}^k \\operatorname{Res}(f, a_j)$.",
    intuition: "L'intégrale de contour ne dépend que des coefficients $c_{-1}$ des développements de Laurent autour des pôles.",
    example: "Calcul immédiat de $\\int_{-\\infty}^{+\\infty} \\frac{dx}{1+x^2} = \\pi$ ou $\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}$.",
  },
  {
    id: "tribu-mesure",
    termFr: "Tribu & Espace mesuré",
    termEn: "$\\sigma$-algebra & Measure space",
    discipline: "complexe-mesure",
    level: "L3 / Master",
    definition: "Une tribu $\\mathcal{F}$ sur $\\Omega$ contient $\\Omega$, est stable par complémentaire et réunion dénombrable. Une mesure $\\mu : \\mathcal{F} \\to [0, +\\infty]$ est $\\sigma$-additive avec $\\mu(\\emptyset)=0$.",
    intuition: "Cadre unifié qui englobe simultanément l'intégrale de Lebesgue et les probabilités de Kolmogorov.",
    example: "La tribu borélienne $\\mathcal{B}(\\mathbb{R})$ munie de la mesure de Lebesgue $\\lambda$.",
  },
  {
    id: "esperance-generatrice",
    termFr: "Fonction génératrice",
    termEn: "Probability generating function (PGF)",
    discipline: "probabilites",
    level: "MP / L2",
    definition: "Pour $X$ à valeurs dans $\\mathbb{N}$, $G_X(t) = \\mathbb{E}[t^X] = \\sum_{n=0}^\\infty \\mathbb{P}(X=n)t^n$ (rayon $R \\ge 1$). On a $G_X'(1) = \\mathbb{E}[X]$ et $G_{X+Y} = G_X G_Y$ si $X \\perp Y$.",
    intuition: "Encode toute une loi discrète dans une série entière ; transforme les convolutions en produits simples.",
    example: "Pour $X \\sim \\mathcal{P}(\\lambda)$, $G_X(t) = e^{\\lambda(t-1)}$ (stabilité immédiate par somme).",
  },
  {
    id: "borel-cantelli",
    termFr: "Lemme de Borel-Cantelli",
    termEn: "Borel-Cantelli lemma",
    discipline: "probabilites",
    level: "MP / L2",
    definition: "Si $\\sum \\mathbb{P}(A_n) < \\infty$, alors $\\mathbb{P}(\\limsup A_n) = 0$. Réciproquement, si les $A_n$ sont mutuellement indépendants et $\\sum \\mathbb{P}(A_n) = +\\infty$, alors $\\mathbb{P}(\\limsup A_n) = 1$.",
    intuition: "Fondement de la loi du tout-ou-rien et de la convergence presque sûre.",
    example: "Une suite d'événements indépendants de probabilité $1/n$ se réalise une infinité de fois presque sûrement.",
  },
  {
    id: "banach-point-fixe",
    termFr: "Théorème du point fixe de Banach",
    termEn: "Banach fixed-point theorem",
    discipline: "numerique",
    level: "MPSI / L1",
    definition: "Soit $(E, d)$ un espace métrique complet non vide et $f : E \\to E$ $k$-contractante ($k < 1$). Alors $f$ admet un unique point fixe $\\ell$, limite de toute suite $u_{n+1}=f(u_n)$, avec $d(u_n, \\ell) \\le \\frac{k^n}{1-k} d(u_1, u_0)$.",
    intuition: "Chaque itération réduit l'incertitude d'un facteur constant ; prouve existence, unicité et convergence géométrique.",
    example: "Fondement de Cauchy-Lipschitz pour les EDO et de l'algorithme PageRank.",
  },
  {
    id: "hilbert",
    termFr: "Espace de Hilbert",
    termEn: "Hilbert space",
    discipline: "complexe-mesure",
    level: "L3 / Master",
    definition: "Un espace préhilbertien (réel ou complexe) complet pour la norme issue de son produit scalaire $\\|x\\| = \\sqrt{\\langle x, x\\rangle}$.",
    intuition: "La géométrie euclidienne (Pythagore, projections orthogonales, bases) transposée en dimension infinie.",
    example: "$L^2([a,b])$ et $\\ell^2(\\mathbb{N})$ (base des séries de Fourier et de la mécanique quantique).",
  },
  {
    id: "riesz-representation",
    termFr: "Théorème de représentation de Riesz",
    termEn: "Riesz representation theorem",
    discipline: "complexe-mesure",
    level: "L3 / Master",
    definition: "Dans un espace de Hilbert $H$, toute forme linéaire continue $\\varphi \\in H'$ s'écrit de manière unique $\\varphi(x) = \\langle a, x \\rangle$ pour un $a \\in H$, avec $\\|\\varphi\\|_{op} = \\|a\\|$.",
    intuition: "Identifie canoniquement un espace de Hilbert à son dual topologique.",
    example: "Clé de l'existence/unicité faible des EDP elliptiques (Lax-Milgram).",
  },
  {
    id: "rolle-taf",
    termFr: "Théorème de Rolle & Accroissements Finis",
    termEn: "Rolle's & Mean value theorem (MVT)",
    discipline: "analyse",
    level: "MPSI / L1",
    definition: "Si $f$ est continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a)=f(b)$, alors $\\exists c \\in ]a,b[,\\ f'(c)=0$. Plus généralement, $f(b)-f(a) = f'(c)(b-a)$.",
    intuition: "Une vitesse instantanée atteint forcément la vitesse moyenne sur un trajet régulier.",
    example: "Utilisé pour prouver l'IAF : $|f(b)-f(a)| \\le M |b-a|$.",
    counterExample: "Faux pour les fonctions à valeurs vectorielles/complexes (ex: $t \\mapsto e^{it}$ sur $[0, 2\\pi]$).",
  },
  {
    id: "somme-riemann",
    termFr: "Sommes de Riemann",
    termEn: "Riemann sums",
    discipline: "analyse",
    level: "MPSI / L1",
    definition: "Pour $f$ continue par morceaux sur $[a,b]$, $\\frac{b-a}{n} \\sum_{k=0}^{n-1} f\\!\\left(a + k\\frac{b-a}{n}\\right) \\xrightarrow[n\\to\\infty]{} \\int_a^b f(t)\\,dt$.",
    intuition: "Approximation de l'aire sous une courbe par des rectangles de largeur constante.",
    example: "$\\sum_{k=1}^n \\frac{1}{n+k} = \\frac{1}{n} \\sum_{k=1}^n \\frac{1}{1+k/n} \\to \\int_0^1 \\frac{dx}{1+x} = \\ln 2$.",
  },
  {
    id: "parseval",
    termFr: "Égalité de Parseval & Bessel",
    termEn: "Parseval's identity",
    discipline: "algebre",
    level: "MP / L2",
    definition: "Dans un espace euclidien muni d'une base orthonormée $(e_1,\\dots,e_n)$, $\\|x\\|^2 = \\sum_{k=1}^n \\langle x, e_k\\rangle^2$. En dimension infinie (Fourier) : $\\frac{1}{T}\\int_0^T |f(t)|^2 dt = \\sum_{n\\in\\mathbb{Z}} |c_n(f)|^2$.",
    intuition: "Conservation de l'énergie géométrique ou spectrale.",
    example: "Permet d'évaluer $\\sum_{n=1}^\\infty \\frac{1}{n^4} = \\frac{\\pi^4}{90}$.",
  },
  {
    id: "theoreme-chinois",
    termFr: "Théorème chinois des restes",
    termEn: "Chinese Remainder Theorem (CRT)",
    discipline: "algebre",
    level: "MPSI / L1",
    definition: "Si $n_1, \\dots, n_k$ sont deux à deux premiers entre eux et $N = \\prod n_i$, alors $\\mathbb{Z}/N\\mathbb{Z} \\cong \\prod_{i=1}^k \\mathbb{Z}/n_i\\mathbb{Z}$.",
    intuition: "Un système de congruences de modules copremiers a toujours une solution unique modulo le produit.",
    example: "Utilisé en cryptographie RSA rapide et en calcul formel polynomial.",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 * 2. FORMULAIRES DE RÉFÉRENCE (avec LaTeX copiable en 1 clic)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const SUPERIEUR_FORMULAS: FormulaSheet[] = [
  {
    id: "dl-usuels",
    title: "Développements limités usuels en 0",
    discipline: "analyse",
    subtitle: "Indispensables en MPSI, MP, MIP & concours CNC/CCINP/Mines",
    items: [
      { label: "Exponentielle", latex: "e^x = \\sum_{k=0}^{n} \\frac{x^k}{k!} + o(x^n)" },
      { label: "Cosinus", latex: "\\cos x = \\sum_{k=0}^{n} (-1)^k \\frac{x^{2k}}{(2k)!} + o(x^{2n+1})" },
      { label: "Sinus", latex: "\\sin x = \\sum_{k=0}^{n} (-1)^k \\frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2})" },
      { label: "Logarithme", latex: "\\ln(1+x) = \\sum_{k=1}^{n} (-1)^{k-1} \\frac{x^k}{k} + o(x^n)" },
      { label: "Binôme généralisé", latex: "(1+x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha-1)}{2!}x^2 + \\cdots + \\frac{\\alpha(\\alpha-1)\\cdots(\\alpha-n+1)}{n!}x^n + o(x^n)" },
      { label: "Série géométrique", latex: "\\frac{1}{1-x} = \\sum_{k=0}^{n} x^k + o(x^n)" },
      { label: "Arctangente", latex: "\\arctan x = \\sum_{k=0}^{n} (-1)^k \\frac{x^{2k+1}}{2k+1} + o(x^{2n+2})" },
      { label: "Tangente (ordre 5)", latex: "\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15} + o(x^5)" },
      { label: "Hyperboliques", latex: "\\operatorname{ch} x = \\sum_{k=0}^{n} \\frac{x^{2k}}{(2k)!} + o(x^{2n+1}),\\quad \\operatorname{sh} x = \\sum_{k=0}^{n} \\frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2})" },
    ],
  },
  {
    id: "series-ref",
    title: "Séries numériques & critères de convergence",
    discipline: "analyse",
    subtitle: "Référence rapide pour le choix de critère",
    items: [
      { label: "Riemann", latex: "\\sum_{n \\ge 1} \\frac{1}{n^\\alpha} \\text{ converge} \\iff \\alpha > 1" },
      { label: "Bertrand", latex: "\\sum_{n \\ge 2} \\frac{1}{n^\\alpha (\\ln n)^\\beta} \\text{ converge} \\iff (\\alpha > 1) \\text{ ou } (\\alpha = 1 \\text{ et } \\beta > 1)" },
      { label: "D'Alembert", latex: "\\lim \\left|\\frac{u_{n+1}}{u_n}\\right| = \\ell : \\quad \\ell < 1 \\Rightarrow \\text{CVA},\\quad \\ell > 1 \\Rightarrow \\text{DV}" },
      { label: "Cauchy", latex: "\\lim |u_n|^{1/n} = \\ell : \\quad \\ell < 1 \\Rightarrow \\text{CVA},\\quad \\ell > 1 \\Rightarrow \\text{DV}" },
      { label: "Leibniz (CSSA)", latex: "u_n = (-1)^n a_n,\\ a_n \\ge 0 \\searrow 0 \\implies \\sum u_n \\text{ CV et } |R_n| \\le a_{n+1}" },
      { label: "Somme de Bâle", latex: "\\sum_{n=1}^{+\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6},\\qquad \\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n} = \\ln 2" },
    ],
  },
  {
    id: "integrales-ref",
    title: "Intégrales usuelles, Taylor & Wallis",
    discipline: "analyse",
    subtitle: "Formules exactes à maîtriser en khôlle et à l'écrit",
    items: [
      { label: "Taylor reste intégral", latex: "f(b) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(b-a)^k + \\int_a^b \\frac{(b-t)^n}{n!} f^{(n+1)}(t)\\,dt" },
      { label: "Intégrale de Gauss", latex: "\\int_{-\\infty}^{+\\infty} e^{-t^2}\\,dt = \\sqrt{\\pi}" },
      { label: "Fonction Gamma", latex: "\\Gamma(x) = \\int_0^{+\\infty} t^{x-1}e^{-t}\\,dt,\\quad \\Gamma(n+1)=n!,\\quad \\Gamma\\!\\left(\\tfrac{1}{2}\\right)=\\sqrt{\\pi}" },
      { label: "Intégrale de Dirichlet", latex: "\\int_0^{+\\infty} \\frac{\\sin t}{t}\\,dt = \\frac{\\pi}{2} \\quad (\\text{semi-convergente})" },
      { label: "Stirling", latex: "n! \\underset{n\\to+\\infty}{\\sim} \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n" },
      { label: "Wallis", latex: "W_n = \\int_0^{\\pi/2} \\sin^n t\\,dt \\underset{n\\to+\\infty}{\\sim} \\sqrt{\\frac{\\pi}{2n}}" },
    ],
  },
  {
    id: "algebre-lin",
    title: "Algèbre linéaire, Déterminants & Réduction",
    discipline: "algebre",
    subtitle: "Invariants, critères de diagonalisation & Vandermonde",
    items: [
      { label: "Théorème du rang", latex: "\\dim E = \\dim(\\ker u) + \\operatorname{rg}(u)" },
      { label: "Grassmann", latex: "\\dim(F+G) = \\dim F + \\dim G - \\dim(F \\cap G)" },
      { label: "Vandermonde", latex: "\\det(x_i^{j-1})_{1\\le i,j\\le n} = \\prod_{1\\le i < j \\le n}(x_j - x_i)" },
      { label: "Trace & Déterminant", latex: "\\operatorname{tr}(A) = \\sum_{i=1}^n \\lambda_i,\\qquad \\det(A) = \\prod_{i=1}^n \\lambda_i \\quad (\\text{avec multiplicités})" },
      { label: "Cayley-Hamilton", latex: "\\chi_u(u) = 0 \\quad \\text{et} \\quad \\mu_u \\mid \\chi_u" },
      { label: "Critère de diagonalisation", latex: "u \\text{ diag.} \\iff \\mu_u \\text{ scindé à racines simples} \\iff \\sum_{\\lambda \\in \\operatorname{Sp}(u)} \\dim E_\\lambda = n" },
      { label: "Inégalité de Cauchy-Schwarz", latex: "|\\langle x, y \\rangle| \\le \\|x\\|\\,\\|y\\| \\quad (\\text{égalité} \\iff x, y \\text{ liés})" },
      { label: "Identité du parallélogramme", latex: "\\|x+y\\|^2 + \\|x-y\\|^2 = 2(\\|x\\|^2 + \\|y\\|^2)" },
    ],
  },
  {
    id: "proba-lois",
    title: "Lois de probabilités usuelles",
    discipline: "probabilites",
    subtitle: "Loi, espérance, variance & fonction génératrice",
    items: [
      { label: "Bernoulli $\\mathcal{B}(p)$", latex: "\\mathbb{P}(X=1)=p,\\quad \\mathbb{E}[X]=p,\\quad \\operatorname{V}(X)=p(1-p)" },
      { label: "Binomiale $\\mathcal{B}(n,p)$", latex: "\\mathbb{P}(X=k)=\\binom{n}{k}p^k(1-p)^{n-k},\\quad \\mathbb{E}=np,\\quad \\operatorname{V}=np(1-p)" },
      { label: "Géométrique $\\mathcal{G}(p)$", latex: "\\mathbb{P}(X=k)=p(1-p)^{k-1},\\quad \\mathbb{E}=\\frac{1}{p},\\quad \\operatorname{V}=\\frac{1-p}{p^2}" },
      { label: "Poisson $\\mathcal{P}(\\lambda)$", latex: "\\mathbb{P}(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!},\\quad \\mathbb{E}=\\operatorname{V}=\\lambda,\\quad G_X(t)=e^{\\lambda(t-1)}" },
      { label: "Exponentielle $\\mathcal{E}(\\lambda)$", latex: "f(t)=\\lambda e^{-\\lambda t}\\mathbf{1}_{\\mathbb{R}_+},\\quad \\mathbb{E}=\\frac{1}{\\lambda},\\quad \\operatorname{V}=\\frac{1}{\\lambda^2}" },
      { label: "Normale $\\mathcal{N}(\\mu,\\sigma^2)$", latex: "f(t)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(t-\\mu)^2}{2\\sigma^2}},\\quad \\mathbb{E}=\\mu,\\quad \\operatorname{V}=\\sigma^2" },
      { label: "Bienaymé-Tchebychev", latex: "\\mathbb{P}(|X - \\mathbb{E}[X]| \\ge \\varepsilon) \\le \\frac{\\operatorname{V}(X)}{\\varepsilon^2}" },
    ],
  },
  {
    id: "topologie-diff",
    title: "Topologie, Calcul Différentiel & Analyse Complexe",
    discipline: "topologie",
    subtitle: "Théorèmes clés de MP / L2 / L3",
    items: [
      { label: "Équivalence des normes (dim finie)", latex: "\\forall N_1, N_2,\\ \\exists \\alpha, \\beta > 0,\\ \\alpha N_1 \\le N_2 \\le \\beta N_1" },
      { label: "Formule de Taylor-Young (ordre 2)", latex: "f(a+h) = f(a) + \\langle \\nabla f(a), h\\rangle + \\frac{1}{2}\\langle H_f(a)h, h\\rangle + o(\\|h\\|^2)" },
      { label: "Règle de la chaîne", latex: "d(g \\circ f)_a = dg_{f(a)} \\circ df_a,\\qquad J_{g\\circ f}(a) = J_g(f(a))\\,J_f(a)" },
      { label: "Formule intégrale de Cauchy", latex: "f^{(n)}(a) = \\frac{n!}{2i\\pi} \\oint_\\gamma \\frac{f(z)}{(z-a)^{n+1}}\\,dz" },
      { label: "Résidu en un pôle simple", latex: "\\operatorname{Res}(f, a) = \\lim_{z\\to a} (z-a)f(z) = \\frac{P(a)}{Q'(a)}" },
      { label: "Inégalité de Hölder", latex: "\\int |fg|\\,d\\mu \\le \\|f\\|_p\\,\\|g\\|_q,\\qquad \\frac{1}{p}+\\frac{1}{q}=1" },
    ],
  },
  {
    id: "edo-fourier",
    title: "Équations différentielles & Séries de Fourier",
    discipline: "analyse",
    subtitle: "Cauchy-Lipschitz, systèmes linéaires, Dirichlet & Parseval",
    items: [
      { label: "EDO linéaire ordre 1", latex: "y' + a(t)y = b(t) \\implies y(t) = e^{-A(t)}\\!\\left(C + \\int_{t_0}^t b(s)e^{A(s)}\\,ds\\right)" },
      { label: "EDO linéaire ordre 2 (coeff. const.)", latex: "ar^2 + br + c = 0 :\\quad y_h(t) = (\\lambda + \\mu t)e^{r_0 t} \\text{ si } \\Delta = 0" },
      { label: "Système différentiel linéaire", latex: "X' = AX + B(t) \\implies X(t) = e^{tA}X_0 + \\int_{t_0}^t e^{(t-s)A}B(s)\\,ds" },
      { label: "Coefficients de Fourier", latex: "c_n(f) = \\frac{1}{T}\\int_0^T f(t)e^{-in\\omega t}\\,dt,\\qquad \\omega = \\frac{2\\pi}{T}" },
      { label: "Théorème de Dirichlet", latex: "\\sum_{n=-N}^{N} c_n(f)e^{in\\omega t} \\xrightarrow[N\\to\\infty]{} \\frac{f(t^+)+f(t^-)}{2}" },
      { label: "Égalité de Parseval", latex: "\\frac{1}{T}\\int_0^T |f(t)|^2\\,dt = \\sum_{n=-\\infty}^{+\\infty} |c_n(f)|^2" },
    ],
  },
  {
    id: "geometrie-coniques",
    title: "Géométrie affine, euclidienne & Coniques",
    discipline: "algebre",
    subtitle: "Isométries, distances, courbes paramétrées & coniques",
    items: [
      { label: "Distance point–hyperplan", latex: "d(M, H) = \\frac{|\\langle a, x_M\\rangle + b|}{\\|a\\|}" },
      { label: "Projection orthogonale", latex: "p_F(x) = \\sum_{k=1}^r \\langle x, e_k\\rangle e_k,\\qquad d(x, F) = \\|x - p_F(x)\\|" },
      { label: "Isométrie en dimension 2", latex: "R(\\theta) = \\begin{pmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix},\\quad \\det = 1" },
      { label: "Ellipse réduite", latex: "\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\qquad c = \\sqrt{a^2 - b^2},\\quad e = \\frac{c}{a} < 1" },
      { label: "Hyperbole réduite", latex: "\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1,\\qquad c = \\sqrt{a^2 + b^2},\\quad e = \\frac{c}{a} > 1" },
      { label: "Courbure d'une courbe plane", latex: "\\kappa(t) = \\frac{\\det(\\gamma'(t), \\gamma''(t))}{\\|\\gamma'(t)\\|^3}" },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 * 3. CONTRE-EXEMPLES CÉLÈBRES (Ce qui distingue un chercheur d'un étudiant!)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const SUPERIEUR_COUNTER_EXAMPLES: CounterExample[] = [
  {
    id: "ce-cont-non-diff",
    title: "Continue partout, dérivable nulle part",
    discipline: "analyse",
    falseBelief: "Toute fonction continue est au moins dérivable presque partout.",
    exampleLatex: "W(x) = \\sum_{n=0}^{\\infty} a^n \\cos(b^n \\pi x), \\quad 0 < a < 1,\\ ab > 1 + \\frac{3\\pi}{2}",
    explanation: "La série converge normalement (donc $W$ est continue sur $\\mathbb{R}$), mais les oscillations à fréquences géométriques font diverger le taux d'accroissement en **tout point**.",
    missingHypothesis: "Il faut une hypothèse de régularité plus forte (ex: monotone ou à variation bornée pour le théorème de Lebesgue).",
  },
  {
    id: "ce-diff-non-c1",
    title: "Dérivable partout mais non $\\mathcal{C}^1$",
    discipline: "analyse",
    falseBelief: "Si $f'$ existe sur $\\mathbb{R}$, alors $f'$ est continue.",
    exampleLatex: "f(x) = x^2 \\sin\\!\\left(\\frac{1}{x}\\right) \\ (x \\neq 0), \\quad f(0) = 0",
    explanation: "$f$ est dérivable en $0$ ($f'(0)=0$), mais pour $x \\neq 0$, $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$ n'a pas de limite en $0$.",
    missingHypothesis: "La dérivabilité n'entraîne pas la continuité de la dérivée (même si $f'$ vérifie la propriété des valeurs intermédiaires — Darboux).",
  },
  {
    id: "ce-cvu-necessaire",
    title: "Limite simple continue sans convergence uniforme",
    discipline: "analyse",
    falseBelief: "Si $f_n$ est continue et converge simplement vers une fonction $f$ continue, la convergence est uniforme.",
    exampleLatex: "f_n(x) = n x e^{-n x^2} \\text{ sur } [0, 1]",
    explanation: "$f_n(x) \\to 0$ simplement partout sur $[0,1]$, mais $\\sup f_n = f_n(1/\\sqrt{2n}) = \\sqrt{n/(2e)} \\to +\\infty$.",
    missingHypothesis: "Théorème de Dini : il faut en plus la **monotonie** de $(f_n)$ sur un **compact**.",
  },
  {
    id: "ce-non-diag",
    title: "Polynôme caractéristique scindé mais non diagonalisable",
    discipline: "algebre",
    falseBelief: "Toute matrice complexe est diagonalisable car $\\mathbb{C}$ est algébriquement clos.",
    exampleLatex: "A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{C})",
    explanation: "$\\chi_A(X) = (X-1)^2$ est scindé, mais $\\ker(A-I_2) = \\operatorname{Vect}(e_1)$ est de dimension $1 < 2$.",
    missingHypothesis: "Il faut que chaque multiplicité géométrique égale la multiplicité algébrique (ou que $\\mu_A$ soit à racines simples).",
  },
  {
    id: "ce-dir-non-diff",
    title: "Toutes dérivées directionnelles existantes, mais non continue !",
    discipline: "calcul-diff",
    falseBelief: "Si toutes les dérivées partielles (et même directionnelles) existent en $0$, alors $f$ est continue en $0$.",
    exampleLatex: "f(x, y) = \\frac{x^2 y}{x^4 + y^2} \\ ((x,y) \\neq (0,0)), \\quad f(0,0) = 0",
    explanation: "Sur toute droite $y = mx$, $f(x, mx) = \\frac{mx}{x^2+m^2} \\to 0$ (toutes dérivées directionnelles nulles), mais sur la parabole $y = x^2$, $f(x, x^2) = \\frac{1}{2} \\not\\to 0$.",
    missingHypothesis: "Il faut la continuité des dérivées partielles (condition suffisante $\\mathcal{C}^1$).",
  },
  {
    id: "ce-ferme-borne-inf",
    title: "Fermé borné non compact en dimension infinie",
    discipline: "topologie",
    falseBelief: "Compact $\\iff$ fermé et borné dans tout espace vectoriel normé.",
    exampleLatex: "\\overline{B}(0,1) \\text{ dans } \\ell^2(\\mathbb{N}),\\quad e_n = (0,\\dots,0,1,0,\\dots)",
    explanation: "La suite orthonormée $(e_n)$ est dans la boule unité fermée mais $\\|e_p - e_q\\|_2 = \\sqrt{2}$ pour $p \\neq q$ : aucune sous-suite de Cauchy !",
    missingHypothesis: "Théorème de Riesz : cette équivalence caractérise exactement la **dimension finie**.",
  },
  {
    id: "ce-serie-terme-nul",
    title: "Terme général tendant vers 0 mais série divergente",
    discipline: "analyse",
    falseBelief: "Si $u_n \\to 0$, la série $\\sum u_n$ finit par converger.",
    exampleLatex: "H_n = \\sum_{k=1}^{n} \\frac{1}{k} \\sim \\ln n \\xrightarrow[n\\to\\infty]{} +\\infty",
    explanation: "$H_{2n} - H_n = \\sum_{k=n+1}^{2n} \\frac{1}{k} \\ge \\frac{n}{2n} = \\frac{1}{2}$, donc la suite des sommes partielles n'est pas de Cauchy.",
    missingHypothesis: "Condition nécessaire seulement ; pas suffisante.",
  },
  {
    id: "ce-cov-indep",
    title: "Covariance nulle mais variables dépendantes",
    discipline: "probabilites",
    falseBelief: "$\\operatorname{Cov}(X, Y) = 0 \\implies X$ et $Y$ sont indépendantes.",
    exampleLatex: "X \\sim \\mathcal{U}(\\{-1, 0, 1\\}),\\quad Y = X^2",
    explanation: "$\\mathbb{E}[XY] = \\mathbb{E}[X^3] = 0 = \\mathbb{E}[X]\\mathbb{E}[Y]$, pourtant $Y$ est entièrement déterminée par $X$.",
    missingHypothesis: "Vrai dans le cas particulier d'un vecteur **gaussien** conjointement.",
  },
  {
    id: "ce-fubini-fail",
    title: "Échec de Fubini sans intégrabilité absolue",
    discipline: "complexe-mesure",
    falseBelief: "On peut toujours intervertir l'ordre de deux intégrales itérées.",
    exampleLatex: "f(x, y) = \\frac{x^2 - y^2}{(x^2 + y^2)^2} \\text{ sur } [0,1]^2",
    explanation: "$\\int_0^1 \\left(\\int_0^1 f(x,y)\\,dy\\right)dx = \\frac{\\pi}{4}$, mais $\\int_0^1 \\left(\\int_0^1 f(x,y)\\,dx\\right)dy = -\\frac{\\pi}{4}$ !",
    missingHypothesis: "Il faut $f \\in L^1([0,1]^2)$ (ou $f \\ge 0$ pour Tonelli).",
  },
  {
    id: "ce-lagrange-conv",
    title: "La réciproque du théorème de Lagrange est fausse",
    discipline: "algebre",
    falseBelief: "Si $d$ divise l'ordre d'un groupe fini $G$, alors $G$ possède un sous-groupe d'ordre $d$.",
    exampleLatex: "G = A_4 \\text{ (groupe alterné, } |A_4| = 12),\\quad d = 6",
    explanation: "Un sous-groupe d'indice $2$ serait distingué et contiendrait tous les carrés ; or $A_4$ contient huit $3$-cycles qui sont tous des carrés ($c = (c^2)^2$), impossible !",
    missingHypothesis: "Vrai pour les groupes abéliens finis et lorsque $d = p^k$ est une puissance de nombre premier (Sylow).",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 * 4. HISTOIRE & GRANDES FIGURES DES MATHÉMATIQUES
 * ═══════════════════════════════════════════════════════════════════════════ */
export const SUPERIEUR_BIOGRAPHIES: MathematicianBio[] = [
  {
    name: "Al-Khwarizmi",
    years: "780–850",
    era: "Âge d'or islamique",
    origin: "Perse / Bagdad",
    domains: ["Algèbre", "Algorithmique"],
    contribution: "Fondateur de l'algèbre systématique (Al-Jabr) et père du mot « algorithme ».",
    keyFormula: "x^2 + bx = c \\implies x = \\sqrt{\\left(\\frac{b}{2}\\right)^2 + c} - \\frac{b}{2}",
  },
  {
    name: "Leonhard Euler",
    years: "1707–1783",
    era: "XVIIIe siècle",
    origin: "Suisse",
    domains: ["Analyse", "Théorie des nombres", "Graphes"],
    contribution: "Auteur le plus prolifique de l'histoire ; a unifié exponentielle, trigonométrie, séries et analyse complexe.",
    keyFormula: "e^{i\\pi} + 1 = 0",
  },
  {
    name: "Carl Friedrich Gauss",
    years: "1777–1855",
    era: "XIXe siècle",
    origin: "Allemagne",
    domains: ["Arithmétique", "Algèbre", "Géométrie", "Probabilités"],
    contribution: "« Prince des mathématiciens » : congruences, théorème fondamental de l'algèbre, courbure intrinsèque, loi normale.",
    keyFormula: "\\int_{-\\infty}^{+\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}",
  },
  {
    name: "Augustin-Louis Cauchy",
    years: "1789–1857",
    era: "XIXe siècle",
    origin: "France",
    domains: ["Analyse", "Analyse complexe"],
    contribution: "A fondé la rigueur moderne de l'analyse ($\\varepsilon$-$\\delta$, suites de Cauchy) et la théorie des résidus.",
    keyFormula: "\\oint_\\gamma f(z)\\,dz = 2i\\pi \\sum \\operatorname{Res}(f, a_k)",
  },
  {
    name: "Évariste Galois",
    years: "1811–1832",
    era: "XIXe siècle",
    origin: "France",
    domains: ["Algèbre", "Théorie des groupes"],
    contribution: "A inventé les groupes et la théorie de Galois, prouvant l'impossibilité de résoudre par radicaux l'équation générale de degré $\\ge 5$.",
    keyFormula: "\\operatorname{Gal}(L/K) \\leftrightarrow \\text{corps intermédiaires}",
  },
  {
    name: "Bernhard Riemann",
    years: "1826–1866",
    era: "XIXe siècle",
    origin: "Allemagne",
    domains: ["Analyse", "Géométrie", "Théorie des nombres"],
    contribution: "Intégrale de Riemann, géométrie riemannienne (base de la relativité générale) et fonction zêta.",
    keyFormula: "\\zeta(s) = \\sum_{n=1}^{+\\infty} \\frac{1}{n^s}",
  },
  {
    name: "Henri Lebesgue",
    years: "1875–1941",
    era: "XXe siècle",
    origin: "France",
    domains: ["Théorie de la mesure", "Intégration"],
    contribution: "A révolutionné l'intégration en découpant par l'axe des valeurs plutôt que l'axe des abscisses.",
    keyFormula: "\\lim \\int f_n\\,d\\mu = \\int \\lim f_n\\,d\\mu \\quad (\\text{TCD})",
  },
  {
    name: "Emmy Noether",
    years: "1882–1935",
    era: "XXe siècle",
    origin: "Allemagne",
    domains: ["Algèbre abstraite", "Physique mathématique"],
    contribution: "Mère de l'algèbre moderne (anneaux, idéaux, modules) et du théorème liant symétries et lois de conservation.",
    keyFormula: "\\text{Symétrie continue} \\iff \\text{Grandeur conservée}",
  },
  {
    name: "Stefan Banach",
    years: "1892–1945",
    era: "XXe siècle",
    origin: "Pologne",
    domains: ["Analyse fonctionnelle", "Topologie"],
    contribution: "Fondateur de l'analyse fonctionnelle moderne : espaces de Banach, point fixe, théorème de Hahn-Banach.",
    keyFormula: "d(u_n, \\ell) \\le \\frac{k^n}{1-k}\\,d(u_1, u_0)",
  },
  {
    name: "Alexandre Grothendieck",
    years: "1928–2014",
    era: "XXe siècle",
    origin: "France / Allemagne",
    domains: ["Géométrie algébrique", "Topos"],
    contribution: "Médaille Fields 1966 ; a refondé la géométrie algébrique (schémas, cohomologie étale).",
    keyFormula: "\\operatorname{Spec}(A)",
  },
  {
    name: "Maryam Mirzakhani",
    years: "1977–2017",
    era: "XXIe siècle",
    origin: "Iran",
    domains: ["Dynamique", "Surfaces de Riemann"],
    contribution: "Première femme lauréate de la médaille Fields (2014), pour ses travaux sur la géométrie des espaces de modules.",
    keyFormula: "\\sum \\frac{1}{1+e^{(L_i+L_j-L_k)/2}} = \\dots",
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 * 5. FICHES MÉTHODE (Réflexes de Preuve, Colles & Concours)
 * ═══════════════════════════════════════════════════════════════════════════ */
export const SUPERIEUR_METHODS: MethodGuide[] = [
  {
    id: "m-series",
    title: "Choisir le bon critère pour une série numérique",
    discipline: "analyse",
    goal: "Déterminer rapidement la nature de $\\sum u_n$ sans hésiter.",
    steps: [
      "Vérifier d'abord la **condition nécessaire** : si $u_n \\not\\to 0$, la série diverge grossièrement.",
      "Déterminer le **signe** de $u_n$ : si constant (APCR), utiliser un **équivalent** vers Riemann/géométrique ou une comparaison $O/o$.",
      "Présence de factorielles ou de puissances $n$-ièmes : appliquer **d'Alembert** ($|u_{n+1}/u_n|$) ou **Cauchy** ($|u_n|^{1/n}$).",
      "Signe alterné $(-1)^n a_n$ : tenter la convergence absolue, sinon le **Critère Spécial des Séries Alternées (Leibniz)**.",
      "Cas fin (ex: $\\frac{(-1)^n}{\\sqrt{n}} + \\frac{1}{n}$) : faire un **développement asymptotique** terme à terme, jamais d'équivalent sur une série à signe non constant !",
    ],
    pitfall: "Appliquer le théorème des équivalents à une série dont le terme général change de signe.",
  },
  {
    id: "m-diag",
    title: "Étudier la diagonalisabilité d'une matrice $A \\in \\mathcal{M}_n(\\mathbb{K})$",
    discipline: "algebre",
    goal: "Conclure vite et rédiger impeccablement à l'écrit et en colle.",
    steps: [
      "Tester les **raccourcis immédiats** : $A$ symétrique réelle (oui, en BON), $n$ valeurs propres distinctes (oui), polynôme annulateur scindé à racines simples (oui).",
      "Calculer $\\chi_A(X) = \\det(XI_n - A)$ en privilégiant les opérations élémentaires pour factoriser d'emblée.",
      "Vérifier si $\\chi_A$ est **scindé** sur $\\mathbb{K}$ (sinon non diagonalisable sur $\\mathbb{K}$).",
      "Pour chaque valeur propre multiple $\\lambda$ d'ordre $m_\\lambda$, calculer $\\dim \\ker(A - \\lambda I_n) = n - \\operatorname{rg}(A - \\lambda I_n)$.",
      "Conclure : diagonalisable $\\iff \\dim E_\\lambda = m_\\lambda$ pour toute valeur propre $\\lambda$.",
    ],
    pitfall: "Oublier de préciser le corps $\\mathbb{K}$ ($\\mathbb{R}$ vs $\\mathbb{C}$) : une rotation non triviale est diagonalisable sur $\\mathbb{C}$ mais pas sur $\\mathbb{R}$.",
  },
  {
    id: "m-cvu",
    title: "Prouver ou réfuter la convergence uniforme de $(f_n)$",
    discipline: "analyse",
    goal: "Maîtriser le réflexe central de l'analyse en MP / L2.",
    steps: [
      "Déterminer d'abord la limite simple $f$ sur $I$.",
      "Si $f_n$ est continue et $f$ est discontinue : la convergence n'est **pas uniforme** (contraposée immédiate).",
      "Étudier les variations de $g_n = |f_n - f|$ pour calculer (ou majorer) $\\|f_n - f\\|_\\infty = \\sup_{x \\in I} |f_n(x) - f(x)|$.",
      "Pour conclure négativement, exhiber une suite $(x_n)$ dans $I$ telle que $|f_n(x_n) - f(x_n)| \\not\\to 0$ (ex: $x_n = 1/n$).",
      "Pour les séries $\\sum f_n$, tester en priorité la **convergence normale** ($\\sum \\|f_n\\|_\\infty < \\infty$).",
    ],
    pitfall: "Confondre convergence uniforme sur **tout** $I$ et convergence uniforme sur **tout compact** de $I$.",
  },
  {
    id: "m-tcd",
    title: "Passer à la limite sous l'intégrale (TCD)",
    discipline: "complexe-mesure",
    goal: "Justifier proprement $\\lim \\int_I f_n = \\int_I f$ sans point perdu.",
    steps: [
      "Énoncer explicitement la **continuité par morceaux** (ou mesurabilité) de chaque $f_n$ sur $I$.",
      "Démontrer la **convergence simple** (ou presque partout) de $(f_n)$ vers $f$ sur $I$, et vérifier la continuité par morceaux de $f$.",
      "Exhiber une fonction de **domination** $\\varphi \\ge 0$ indépendante de $n$ telle que $\\forall n,\\ |f_n| \\le \\varphi$ sur $I$.",
      "Prouver que $\\varphi$ est **intégrable** sur $I$ ($\\int_I \\varphi < \\infty$, en vérifiant les bornes critiques !).",
      "Conclure que $f$ est intégrable et que $\\lim_{n\\to\\infty} \\int_I f_n = \\int_I f$.",
    ],
    pitfall: "Oublier de vérifier que la fonction dominante $\\varphi$ ne dépend **pas** de $n$, ou négliger un problème d'intégrabilité en $0$.",
  },
  {
    id: "m-topo",
    title: "Montrer qu'une partie est ouverte, fermée ou compacte",
    discipline: "topologie",
    goal: "Éviter les calculs pénibles en $\\varepsilon$-boules grâce aux images réciproques.",
    steps: [
      "Écrire la partie sous la forme $f^{-1}(U)$ (ouvert) ou $f^{-1}(F)$ (fermé) avec $f$ **continue** (ex: $\\det$, $\\operatorname{tr}$, $\\|\\cdot\\|$).",
      "Pour $GL_n(\\mathbb{R}) = \\det^{-1}(\\mathbb{R}^*)$ : ouvert immédiat ; $O_n(\\mathbb{R}) = \\varphi^{-1}(\\{I_n\\})$ : fermé immédiat.",
      "Pour la compacité en **dimension finie** : montrer simplement **fermé + borné** (ex: $O_n(\\mathbb{R})$ est compact car $\\|M\\|_F = \\sqrt{n}$).",
      "En **dimension infinie**, revenir aux suites (Bolzano-Weierstrass) ou montrer l'image continue d'un compact.",
    ],
    pitfall: "Invoquer « fermé + borné $\\implies$ compact » dans un espace de fonctions sans justifier la dimension finie.",
  },
  {
    id: "m-colle",
    title: "Réussir une colle et une preuve de concours",
    discipline: "algebre",
    goal: "Structurer sa pensée comme un examinateur de Polytechnique / CNC / ENS.",
    steps: [
      "Quantifier **chaque** variable dès sa première apparition ($\\forall \\varepsilon > 0$, *soit* $x \\in E$).",
      "Identifier les **hypothèses clés** du théorème invoqué (continuité, compacité, dimension finie, indépendance) et les vérifier explicitement.",
      "Séparer clairement **analyse** (on suppose la solution existante et on trouve sa forme) et **synthèse** (on vérifie qu'elle convient).",
      "En colle, penser à voix haute et tester un **cas particulier** ($n=1,2$, $f=x^k$) dès qu'on bloque.",
    ],
    pitfall: "Mélanger conditions nécessaires et suffisantes ou utiliser un résultat sur $\\mathbb{R}$ pour un corps quelconque.",
  },
];
