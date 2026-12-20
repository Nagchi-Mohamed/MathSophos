import type { Metadata } from "next";
import { getSuperieurCatalogData } from "@/actions/superieur";
import { SuperieurHub } from "@/components/superieur/superieur-hub";
import { getSiteUrl } from "@/lib/site-url";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Supérieur — Cours, Exercices, Encyclopédie & Formulaires (CPGE, Licence)",
  description:
    "La bibliothèque de mathématiques supérieures de Nagchi Math Academy : MPSI, MP, MIP, SMA. Cours rigoureux, près de 300 exercices corrigés, mode Juste un exo, générateur de feuilles TD LaTeX/PDF, dictionnaire bilingue FR/EN, formulaires et contre-exemples célèbres.",
  keywords: [
    "mathématiques supérieures",
    "CPGE MPSI MP Maroc",
    "Licence SMA MIP",
    "cours et exercices corrigés supérieur",
    "encyclopédie mathématiques FR EN",
    "formulaires mathématiques",
    "contre-exemples mathématiques",
    "alternative bibmath",
    "Nagchi Math Academy Supérieur",
  ],
  alternates: {
    canonical: `${getSiteUrl()}/superieur`,
  },
};

export default async function SuperieurPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; stream?: string; discipline?: string }>;
}) {
  const [data, params] = await Promise.all([
    getSuperieurCatalogData(),
    searchParams,
  ]);

  return (
    <SuperieurHub
      initialData={data}
      initialTab={params.tab || "parcours"}
      initialStream={params.stream || "all"}
      initialDiscipline={params.discipline || "all"}
    />
  );
}
