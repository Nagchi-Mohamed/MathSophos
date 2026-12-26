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
import { EDUCATION_SYSTEM, Cycle, SEMESTERS } from "@/lib/education-system";
import { EducationalLevel, Stream } from "@/lib/enums";
import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";

const EXAM_TYPES = [
  { value: "EXAM", label: "Examens" },
  { value: "CONTROL", label: "Contrôles & Devoirs Maison" },
];

const EXAM_SUBTYPES = [
  { value: "NATIONAL", label: "National" },
  { value: "REGIONAL", label: "Régional" },
  { value: "LOCAL", label: "Local" },
];

const CONTROL_SUBTYPES = [
  { value: "HOMEWORK", label: "Devoir à la maison" },
];

const SORT_OPTIONS = [
  { value: "progression", label: "Ordre pédagogique (DM11, DS11, DM12, DS12...)" },
  { value: "newest", label: "Plus récents" },
  { value: "oldest", label: "Plus anciens" },
  { value: "title", label: "Alphabétique" },
];

export function ExamSearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [cycle, setCycle] = useState<Cycle | "all">(
    (searchParams.get("cycle") as Cycle) || "all"
  );
  const [level, setLevel] = useState<string>(searchParams.get("level") || "all");
  const [stream, setStream] = useState<string>(searchParams.get("stream") || "all");
  const [semester, setSemester] = useState<string>(
    searchParams.get("semester") || "all"
  );
  const [type, setType] = useState<string>(searchParams.get("type") || "all");
  const [examType, setExamType] = useState<string>(
    searchParams.get("examType") || "all"
  );
  const [sortBy, setSortBy] = useState<string>(
    searchParams.get("sortBy") || "progression"
  );
  const [showFilters, setShowFilters] = useState(false);

  // Update state when URL changes
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setCycle((searchParams.get("cycle") as Cycle) || "all");
    setLevel(searchParams.get("level") || "all");
    setStream(searchParams.get("stream") || "all");
    setSemester(searchParams.get("semester") || "all");
    setType(searchParams.get("type") || "all");
    setExamType(searchParams.get("examType") || "all");
    setSortBy(searchParams.get("sortBy") || "progression");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    applyFilters();
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (cycle && cycle !== "all") params.set("cycle", cycle);
    if (level && level !== "all") params.set("level", level);
    if (stream && stream !== "all") params.set("stream", stream);
    if (semester && semester !== "all") params.set("semester", semester);
    if (type && type !== "all") params.set("type", type);
    if (examType && examType !== "all") params.set("examType", examType);
    if (sortBy && sortBy !== "progression") params.set("sortBy", sortBy);

    router.push(`/exams-controls?${params.toString()}`);
  };

  const clearFilters = () => {
    setSearch("");
    setCycle("all");
    setLevel("all");
    setStream("all");
    setSemester("all");
    setType("all");
    setExamType("all");
    setSortBy("progression");
    router.push("/exams-controls");
  };

  // Get available levels based on cycle
  const availableLevels =
    cycle !== "all" && cycle !== "SUPERIEUR"
      ? EDUCATION_SYSTEM[cycle].levels
      : [];

  // Get available streams based on level (only for Lycee)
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
    type !== "all",
    examType !== "all",
    sortBy !== "progression",
  ].filter(Boolean).length;

  return (
    <div className="w-full bg-background border-b mb-6 md:mb-8 md:sticky md:top-16 z-10 shadow-sm">
      <div className="container py-3 sm:py-4">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un examen, un contrôle..."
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
                  <Badge variant="secondary" className="ml-1 px-1 h-5 min-w-5 flex items-center justify-center">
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
                <label className="text-sm font-medium">Type</label>
                <Select
                  value={type}
                  onValueChange={(v) => {
                    setType(v);
                    setExamType("all");
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Tous les types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les types</SelectItem>
                    {EXAM_TYPES.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {type === "EXAM" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Sous-type</label>
                  <Select value={examType} onValueChange={setExamType}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Tous" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      {EXAM_SUBTYPES.map((et) => (
                        <SelectItem key={et.value} value={et.value}>
                          {et.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {type === "CONTROL" && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">Catégorie</label>
                  <Select value={examType} onValueChange={setExamType}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Tous (DS & DM)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous (DS &amp; DM)</SelectItem>
                      {CONTROL_SUBTYPES.map((ct) => (
                        <SelectItem key={ct.value} value={ct.value}>
                          {ct.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Cycle</label>
                <Select
                  value={cycle}
                  onValueChange={(val) => {
                    setCycle(val as Cycle | "all");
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

              {cycle !== "all" && cycle !== "SUPERIEUR" && (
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

              {cycle !== "all" && (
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
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">Trier par</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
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
