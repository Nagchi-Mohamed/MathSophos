"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EDUCATION_SYSTEM, SEMESTERS } from "@/lib/education-system";
import { useState, useEffect, Suspense } from "react";
import { Badge } from "@/components/ui/badge";

type FicheCycle = "COLLEGE" | "LYCEE";

interface FicheSearchFiltersProps {
  basePath?: string;
}

function FicheSearchFiltersInner({ basePath = "/fiches" }: FicheSearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCycle = searchParams.get("cycle");
  const initialCycle: FicheCycle | "all" =
    rawCycle === "COLLEGE" || rawCycle === "LYCEE" ? rawCycle : "all";

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [cycle, setCycle] = useState<FicheCycle | "all">(initialCycle);
  const [level, setLevel] = useState<string>(searchParams.get("level") || "all");
  const [stream, setStream] = useState<string>(searchParams.get("stream") || "all");
  const [semester, setSemester] = useState<string>(
    searchParams.get("semester") || "all"
  );
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const nextCycle = searchParams.get("cycle");
    setSearch(searchParams.get("search") || "");
    setCycle(
      nextCycle === "COLLEGE" || nextCycle === "LYCEE" ? nextCycle : "all"
    );
    setLevel(searchParams.get("level") || "all");
    setStream(searchParams.get("stream") || "all");
    setSemester(searchParams.get("semester") || "all");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    applyFilters();
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (cycle !== "all") params.set("cycle", cycle);
    if (level !== "all") params.set("level", level);
    if (stream !== "all") params.set("stream", stream);
    if (semester !== "all") params.set("semester", semester);

    const qs = params.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  };

  const clearFilters = () => {
    setSearch("");
    setCycle("all");
    setLevel("all");
    setStream("all");
    setSemester("all");
    router.push(basePath);
  };

  const availableLevels =
    cycle !== "all" ? EDUCATION_SYSTEM[cycle].levels : [];

  const availableStreams =
    cycle === "LYCEE" && level !== "all"
      ? EDUCATION_SYSTEM.LYCEE.levels.find((l) => l.value === level)?.streams ||
        []
      : [];

  const activeFiltersCount = [
    cycle !== "all",
    level !== "all",
    stream !== "all",
    semester !== "all",
  ].filter(Boolean).length;

  return (
    <div className="w-full bg-white dark:bg-gray-900 border-b dark:border-gray-800 mb-6 md:mb-8 md:sticky md:top-16 z-10 shadow-sm">
      <div className="container py-3 sm:py-4">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher une fiche, un chapitre..."
                className="pl-10"
              />
            </div>
            <div className="grid grid-cols-2 sm:flex gap-2 shrink-0">
              <Button
                type="button"
                variant={showFilters ? "secondary" : "outline"}
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <Filter className="w-4 h-4" />
                Filtres
                {activeFiltersCount > 0 && (
                  <Badge
                    variant="secondary"
                    className="ml-1 px-1 h-5 min-w-5 flex items-center justify-center"
                  >
                    {activeFiltersCount}
                  </Badge>
                )}
              </Button>
              <Button type="submit">Rechercher</Button>
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg border animate-in slide-in-from-top-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Cycle</label>
                <Select
                  value={cycle}
                  onValueChange={(val) => {
                    setCycle(val as FicheCycle | "all");
                    setLevel("all");
                    setStream("all");
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Tous les cycles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les cycles</SelectItem>
                    <SelectItem value="COLLEGE">Collège</SelectItem>
                    <SelectItem value="LYCEE">Lycée</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {cycle !== "all" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Niveau</label>
                  <Select
                    value={level}
                    onValueChange={(val) => {
                      setLevel(val);
                      setStream("all");
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Tous les niveaux" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les niveaux</SelectItem>
                      {availableLevels.map((lvl) => (
                        <SelectItem key={lvl.value} value={lvl.value}>
                          {lvl.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {cycle === "LYCEE" && level !== "all" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Filière</label>
                  <Select value={stream} onValueChange={setStream}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Toutes les filières" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les filières</SelectItem>
                      {availableStreams.map((st) => (
                        <SelectItem key={st.value} value={st.value}>
                          {st.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Semestre</label>
                <Select value={semester} onValueChange={setSemester}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Tous les semestres" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les semestres</SelectItem>
                    {SEMESTERS.map((sem) => (
                      <SelectItem key={sem.value} value={sem.value.toString()}>
                        {sem.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="col-span-full flex justify-end">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={clearFilters}
                  className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                >
                  <X className="w-4 h-4 mr-2" />
                  Réinitialiser les filtres
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export function FicheSearchFilters(props: FicheSearchFiltersProps) {
  return (
    <Suspense fallback={<div className="h-[73px] border-b bg-white dark:bg-gray-900 mb-8" />}>
      <FicheSearchFiltersInner {...props} />
    </Suspense>
  );
}
