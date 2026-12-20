export type SuperieurDisciplineId =
  | "analyse"
  | "algebre"
  | "topologie"
  | "calcul-diff"
  | "probabilites"
  | "complexe-mesure"
  | "numerique";

export interface SuperieurDiscipline {
  id: SuperieurDisciplineId;
  label: string;
  shortLabel: string;
  english: string;
  description: string;
  accent: string;
  badgeClass: string;
  level: "L1 / MPSI" | "L2 / MP" | "L3 / Recherche";
  prerequisites: SuperieurDisciplineId[];
}

export const SUPERIEUR_DISCIPLINES: SuperieurDiscipline[] = [
  {
    id: "algebre",
    label: "Algèbre Générale & Linéaire",
    shortLabel: "Algèbre",
    english: "Algebra & Linear Algebra",
    description: "Logique, arithmétique, complexes, polynômes, groupes, anneaux, espaces vectoriels, matrices, déterminants, réduction et espaces euclidiens.",
    accent: "from-amber-500 to-orange-600",
    badgeClass: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    level: "L1 / MPSI",
    prerequisites: [],
  },
  {
    id: "analyse",
    label: "Analyse Réelle & Séries",
    shortLabel: "Analyse",
    english: "Real Analysis & Series",
    description: "Construction de ℝ, suites, continuité, Rolle/TAF/Taylor, développements limités, intégration, séries numériques et séries de fonctions.",
    accent: "from-indigo-500 to-blue-600",
    badgeClass: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
    level: "L1 / MPSI",
    prerequisites: [],
  },
  {
    id: "probabilites",
    label: "Probabilités & Statistique",
    shortLabel: "Probabilités",
    english: "Probability & Statistics",
    description: "Dénombrement, espaces probabilisés finis et dénombrables, variables aléatoires, covariance, fonctions génératrices et lois continues.",
    accent: "from-emerald-500 to-teal-600",
    badgeClass: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    level: "L1 / MPSI",
    prerequisites: ["analyse"],
  },
  {
    id: "topologie",
    label: "Topologie & Espaces Normés",
    shortLabel: "Topologie",
    english: "Topology & Normed Spaces",
    description: "Normes, ouverts, fermés, compacité, complétude, continuité linéaire, connexité par arcs et théorèmes fondamentaux en dimension finie et infinie.",
    accent: "from-violet-500 to-purple-600",
    badgeClass: "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
    level: "L2 / MP",
    prerequisites: ["analyse", "algebre"],
  },
  {
    id: "calcul-diff",
    label: "Calcul Différentiel & EDO",
    shortLabel: "Calcul Diff. & EDO",
    english: "Differential Calculus & ODEs",
    description: "Équations différentielles linéaires, différentiabilité dans ℝⁿ, théorème de Schwarz, hessienne, extrema liés et fonctions de plusieurs variables.",
    accent: "from-rose-500 to-pink-600",
    badgeClass: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
    level: "L2 / MP",
    prerequisites: ["analyse", "algebre", "topologie"],
  },
  {
    id: "numerique",
    label: "Méthodes Numériques & Point Fixe",
    shortLabel: "Numérique",
    english: "Numerical Methods",
    description: "Approximation de racines (dichotomie, Newton-Raphson), itérations de point fixe, contractions et estimation d'erreur.",
    accent: "from-cyan-500 to-sky-600",
    badgeClass: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30",
    level: "L1 / MPSI",
    prerequisites: ["analyse"],
  },
  {
    id: "complexe-mesure",
    label: "Mesure, Lebesgue & Analyse Complexe",
    shortLabel: "Mesure & Complexe",
    english: "Measure Theory & Complex Analysis",
    description: "Tribus, intégrale de Lebesgue, convergence dominée, fonctions holomorphes, théorème des résidus et analyse fonctionnelle.",
    accent: "from-fuchsia-500 to-violet-700",
    badgeClass: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/30",
    level: "L3 / Recherche",
    prerequisites: ["topologie", "calcul-diff"],
  },
];

export function classifyDiscipline(
  title: string,
  moduleName?: string | null,
  category?: string | null,
): SuperieurDisciplineId {
  const hay = `${title} ${moduleName || ""} ${category || ""}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (/holomorphe|residu|lebesgue|mesure|fonctionnelle|banach|hilbert/.test(hay)) {
    return "complexe-mesure";
  }
  if (/topolog|ouverts|fermes|compact|connexit|normes|espaces vectoriels normes/.test(hay)) {
    return "topologie";
  }
  if (/newton|dichotomie|point fixe|contraction|approximation/.test(hay)) {
    return "numerique";
  }
  if (/probabilit|denombrement|variable.*aleatoire|covariance|generatrice|statistiq/.test(hay)) {
    return "probabilites";
  }
  if (/differentiel|schwarz|extrema|plusieurs variables|equation.*differentiel|edo/.test(hay)) {
    return "calcul-diff";
  }
  if (
    /algebre|groupe|anneau|corps|lagrange|polynome|fraction rationnelle|matrice|reduction|diagonalis|trigonalis|euclidien|prehilbert|orthogonal|gram-schmidt|determinant|arithmetiq|bezout|gauss|congruence|chinois|complexe|application.*lineaire|espace.*vectoriel|rang|systeme.*lineaire/.test(
      hay,
    )
  ) {
    return "algebre";
  }
  return "analyse";
}

export function getDisciplineMeta(id: SuperieurDisciplineId): SuperieurDiscipline {
  return (
    SUPERIEUR_DISCIPLINES.find((d) => d.id === id) || SUPERIEUR_DISCIPLINES[1]
  );
}

export function estimateReadingMinutes(charLength: number): number {
  return Math.max(5, Math.round(charLength / 380));
}

export function normalizeStreamShortLabel(slug: string, name: string): string {
  const s = slug.toLowerCase();
  if (s.includes("mpsi")) return "MPSI / Sup";
  if (s === "cpge-mp" || s.includes("-mp")) return "MP / Spé";
  if (s.includes("mip")) return "MIP (L1–L2)";
  if (s.includes("sma")) return "SMA (L3)";
  return name;
}

export function stripLessonTitleForDedup(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
