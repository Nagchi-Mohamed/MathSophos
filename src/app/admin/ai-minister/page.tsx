"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bot,
  BookOpen,
  CheckCircle2,
  Dumbbell,
  FileText,
  GraduationCap,
  Loader2,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Square,
  Wrench,
  Clock,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

interface TrackCoverage {
  level: string;
  stream: string;
  label: string;
  officialExpected: number;
  dbLessons: number;
  publishedCount: number;
  compliantCount: number;
  withSeriesCount: number;
  withFicheCount: number;
  expectedExams: number;
  actualExams: number;
}

interface CoverageReport {
  tracks: TrackCoverage[];
  totals: {
    officialLessonsExpected: number;
    dbLessons: number;
    publishedLessons: number;
    compliantLessons: number;
    totalSeries: number;
    lessonsWithSeries: number;
    expectedExams: number;
    totalExams: number;
    publicFiches: number;
    totalFiches: number;
  };
}

interface LogItem {
  id: string;
  kind: string;
  label: string;
  success: boolean;
  detail?: string;
  error?: string;
}

interface AuditConfigState {
  enabled: boolean;
  intervalDays: number;
  maxAiRebuildsPerRun: number;
  lastRunAt: string | null;
}

interface AuditRunItem {
  id: string;
  trigger: string;
  intervalDays: number;
  status: string;
  scannedCount: number;
  repairedLatexCount: number;
  regeneratedCount: number;
  createdAt: string;
  completedAt: string | null;
}

export default function AiMinisterPage() {
  const [report, setReport] = useState<CoverageReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  // Runner controls
  const [mode, setMode] = useState<string>("all");
  const [level, setLevel] = useState<string>("ALL");
  const [stream, setStream] = useState<string>("ALL");
  const [limit, setLimit] = useState<string>("25");
  const [force, setForce] = useState<boolean>(false);
  const [autoContinue, setAutoContinue] = useState<boolean>(true);

  // Execution state
  const [running, setRunning] = useState(false);
  const [currentLabel, setCurrentLabel] = useState<string>("");
  const [progress, setProgress] = useState({ index: 0, total: 0, pending: 0, succeeded: 0, failed: 0 });
  const [logs, setLogs] = useState<LogItem[]>([]);

  const eventSourceRef = useRef<EventSource | null>(null);
  const stopRequestedRef = useRef(false);

  // Periodic inspection & LaTeX auto-heal state
  const [auditConfig, setAuditConfig] = useState<AuditConfigState>({
    enabled: true,
    intervalDays: 7,
    maxAiRebuildsPerRun: 8,
    lastRunAt: null,
  });
  const [auditRuns, setAuditRuns] = useState<AuditRunItem[]>([]);
  const [auditing, setAuditing] = useState(false);

  const loadStatus = useCallback(async () => {
    try {
      const [statusRes, auditRes] = await Promise.all([
        fetch("/api/admin/minister/status"),
        fetch("/api/admin/minister/audit"),
      ]);
      const json = await statusRes.json();
      if (json.success) {
        setReport(json.data);
      } else {
        toast.error(json.error || "Erreur lors du chargement du statut");
      }
      const auditJson = await auditRes.json().catch(() => null);
      if (auditJson?.success && auditJson.data) {
        setAuditConfig(auditJson.data.config);
        setAuditRuns(auditJson.data.recentRuns || []);
      }
    } catch {
      toast.error("Erreur réseau");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSaveAuditConfig = async (patch: Partial<AuditConfigState>) => {
    try {
      const next = { ...auditConfig, ...patch };
      setAuditConfig(next);
      const res = await fetch("/api/admin/minister/audit", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const json = await res.json();
      if (json.success) {
        setAuditConfig(json.data);
        toast.success(
          `Inspection automatique réglée : ${json.data.enabled ? `tous les ${json.data.intervalDays} jours` : "désactivée"}`
        );
      } else {
        toast.error(json.error || "Impossible de sauvegarder la fréquence");
      }
    } catch {
      toast.error("Erreur réseau lors de la sauvegarde");
    }
  };

  const handleRunAuditNow = async (skipAiRebuild: boolean) => {
    setAuditing(true);
    try {
      const res = await fetch("/api/admin/minister/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skipAiRebuild }),
      });
      const json = await res.json();
      if (json.success) {
        const s = json.stats;
        toast.success(
          `Inspection terminée : ${json.run?.scannedCount || 0} documents analysés, ${json.run?.repairedLatexCount || 0} corrections LaTeX, ${json.run?.regeneratedCount || 0} régénérations IA.`
        );
        if (s?.flaggedItems?.length) {
          toast.info(`${s.flaggedItems.length} élément(s) signalé(s) pour révision.`);
        }
        await loadStatus();
      } else {
        toast.error(json.error || "Erreur lors de l'inspection");
      }
    } catch {
      toast.error("Erreur réseau pendant l'inspection");
    } finally {
      setAuditing(false);
    }
  };

  useEffect(() => {
    loadStatus();
    return () => {
      eventSourceRef.current?.close();
    };
  }, [loadStatus]);

  const handleSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/admin/minister/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publishExisting: true }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success(
          `Programme MENPS synchronisé : +${json.data.lessonsCreated} leçons créées, ${json.data.lessonsAligned} alignées, ${json.data.lessonsPublished} publiées, +${json.data.contextsCreated} contextes IA.`
        );
        await loadStatus();
      } else {
        toast.error(json.error || "Erreur de synchronisation");
      }
    } catch {
      toast.error("Erreur réseau lors de la synchronisation");
    } finally {
      setSyncing(false);
    }
  };

  const runBatch = useCallback(() => {
    if (stopRequestedRef.current) {
      setRunning(false);
      return;
    }

    const params = new URLSearchParams({
      mode,
      level,
      stream,
      limit,
      force: String(force),
    });

    const es = new EventSource(`/api/admin/minister/run?${params.toString()}`);
    eventSourceRef.current = es;

    es.addEventListener("status", (e: any) => {
      const d = JSON.parse(e.data);
      setCurrentLabel(d.message);
    });

    es.addEventListener("start", (e: any) => {
      const d = JSON.parse(e.data);
      setProgress((prev) => ({
        ...prev,
        index: 0,
        total: d.batchCount,
        pending: d.totalPending,
      }));
      if (d.batchCount === 0) {
        toast.success("Tout est déjà complet et conforme aux Orientations Pédagogiques !");
      }
    });

    es.addEventListener("processing", (e: any) => {
      const d = JSON.parse(e.data);
      setCurrentLabel(d.label);
      setProgress((prev) => ({ ...prev, index: d.index, total: d.total }));
    });

    es.addEventListener("progress", (e: any) => {
      const d = JSON.parse(e.data);
      setProgress((prev) => ({
        ...prev,
        index: d.index,
        total: d.total,
        succeeded: prev.succeeded + (d.success ? 1 : 0),
        failed: prev.failed + (d.success ? 0 : 1),
      }));
      setLogs((prev) => [
        {
          id: `${Date.now()}-${Math.random()}`,
          kind: d.kind,
          label: d.label,
          success: d.success,
          detail: d.detail,
          error: d.error,
        },
        ...prev.slice(0, 149),
      ]);
    });

    es.addEventListener("done", async (e: any) => {
      const d = JSON.parse(e.data);
      es.close();
      await loadStatus();

      const remaining = (d.totalPending || 0) - (d.processed || 0);
      if (autoContinue && !stopRequestedRef.current && remaining > 0 && d.processed > 0 && !force) {
        setCurrentLabel(`Passage automatique au lot suivant (${remaining} restants)...`);
        setTimeout(() => runBatch(), 1000);
      } else {
        setRunning(false);
        setCurrentLabel("");
        toast.success(`Autopilote terminé : ${d.succeeded} réussites, ${d.failed} erreurs.`);
      }
    });

    es.addEventListener("error", (e: any) => {
      try {
        const d = JSON.parse(e.data);
        toast.error(d.message || "Erreur pendant l'exécution");
      } catch {
        // SSE stream closed
      }
      es.close();
      setRunning(false);
    });
  }, [autoContinue, force, level, limit, loadStatus, mode, stream]);

  const handleStart = () => {
    stopRequestedRef.current = false;
    setRunning(true);
    setLogs([]);
    setProgress({ index: 0, total: 0, pending: 0, succeeded: 0, failed: 0 });
    runBatch();
  };

  const handleStop = () => {
    stopRequestedRef.current = true;
    eventSourceRef.current?.close();
    setRunning(false);
    setCurrentLabel("Arrêté par l'administrateur.");
    toast.info("Autopilote arrêté.");
  };

  const totals = report?.totals;
  const pct = (a: number, b: number) => (b > 0 ? Math.min(100, Math.round((a / b) * 100)) : 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-purple-600" />
            Ministre IA — Autopilote Pédagogique (MENPS Maroc)
          </h1>
          <p className="text-muted-foreground mt-1">
            Génération, audit et publication automatiques des Leçons, Séries d'Exercices, Examens/Contrôles et Fiches Pédagogiques selon les Orientations Pédagogiques officielles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={loadStatus} disabled={loading || running}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Actualiser
          </Button>
          <Button onClick={handleSync} disabled={syncing || running} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            {syncing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
            Synchroniser Programme MENPS
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      {totals && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Leçons Conformes OP</CardTitle>
              <BookOpen className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totals.compliantLessons} / {totals.officialLessonsExpected}
              </div>
              <Progress value={pct(totals.compliantLessons, totals.officialLessonsExpected)} className="mt-2 h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {totals.publishedLessons} publiées sur {totals.dbLessons} en base
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Séries d'Exercices</CardTitle>
              <Dumbbell className="h-4 w-4 text-emerald-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totals.lessonsWithSeries} / {totals.dbLessons}
              </div>
              <Progress value={pct(totals.lessonsWithSeries, totals.dbLessons)} className="mt-2 h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {totals.totalSeries} séries au total (leçons couvertes)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Examens & Contrôles</CardTitle>
              <GraduationCap className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totals.totalExams} / {totals.expectedExams}
              </div>
              <Progress value={pct(totals.totalExams, totals.expectedExams)} className="mt-2 h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                Contrôles DS + Locaux + Régionaux + Nationaux
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Fiches Pédagogiques</CardTitle>
              <FileText className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {totals.publicFiches} / {totals.dbLessons}
              </div>
              <Progress value={pct(totals.publicFiches, totals.dbLessons)} className="mt-2 h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                Fiches publiques prêtes pour les enseignants
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Control Panel */}
      <Card className="border-purple-200 dark:border-purple-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-purple-600" />
            Console de Commande Autonome
          </CardTitle>
          <CardDescription>
            L'IA inspecte chaque élément manquant ou non conforme aux Orientations Pédagogiques, génère le contenu officiel KaTeX, vérifie l'absence de hors-programme et publie automatiquement.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Mission IA</label>
              <Select value={mode} onValueChange={setMode} disabled={running}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tout (Leçons + Séries + Examens + Fiches)</SelectItem>
                  <SelectItem value="lessons">Leçons Conformes OP uniquement</SelectItem>
                  <SelectItem value="series">Séries d'Exercices uniquement</SelectItem>
                  <SelectItem value="exams">Examens & Contrôles uniquement</SelectItem>
                  <SelectItem value="fiches">Fiches Pédagogiques uniquement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Niveau</label>
              <Select value={level} onValueChange={setLevel} disabled={running}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Tous les niveaux (Collège, Lycée & Supérieur)</SelectItem>
                  <SelectItem value="COLLEGE_1AC">1ère Année Collège</SelectItem>
                  <SelectItem value="COLLEGE_2AC">2ème Année Collège</SelectItem>
                  <SelectItem value="COLLEGE_3AC">3ème Année Collège</SelectItem>
                  <SelectItem value="LYCEE_TC">Tronc Commun</SelectItem>
                  <SelectItem value="LYCEE_1BAC">1ère Année Bac</SelectItem>
                  <SelectItem value="LYCEE_2BAC">2ème Année Bac</SelectItem>
                  <SelectItem value="UNIVERSITY">Supérieur (CPGE / MIP / Licence SMA)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Filière</label>
              <Select value={stream} onValueChange={setStream} disabled={running}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Toutes les filières</SelectItem>
                  <SelectItem value="NONE">Collège (Tronc unique)</SelectItem>
                  <SelectItem value="TC_SCIENCES">TC Sciences</SelectItem>
                  <SelectItem value="TC_TECHNOLOGIE">TC Technologie</SelectItem>
                  <SelectItem value="TC_LETTRES">TC Lettres</SelectItem>
                  <SelectItem value="SC_MATH_A">Sciences Math A</SelectItem>
                  <SelectItem value="SC_MATH_B">Sciences Math B</SelectItem>
                  <SelectItem value="SC_EXPERIMENTAL">1BAC Sc. Expérimentales</SelectItem>
                  <SelectItem value="SC_PHYSIQUE">2BAC Sc. Physiques (PC)</SelectItem>
                  <SelectItem value="SC_VIE_TERRE">2BAC SVT</SelectItem>
                  <SelectItem value="SC_ECONOMIE">Sciences Économiques</SelectItem>
                  <SelectItem value="LETTRES_HUMAINES">Lettres & Sc. Humaines</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-muted-foreground">Taille de lot</label>
              <Select value={limit} onValueChange={setLimit} disabled={running}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 tâches / lot</SelectItem>
                  <SelectItem value="25">25 tâches / lot</SelectItem>
                  <SelectItem value="50">50 tâches / lot</SelectItem>
                  <SelectItem value="100">100 tâches / lot</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoContinue}
                  onChange={(e) => setAutoContinue(e.target.checked)}
                  disabled={running}
                />
                <span>Enchaîner automatiquement jusqu'à 100%</span>
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={force}
                  onChange={(e) => setForce(e.target.checked)}
                  disabled={running}
                />
                <span>Forcer la régénération (y compris éléments déjà conformes)</span>
              </label>
            </div>

            <div className="flex gap-2">
              {!running ? (
                <Button onClick={handleStart} className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Play className="h-4 w-4 mr-2" />
                  Lancer le Ministre IA
                </Button>
              ) : (
                <Button onClick={handleStop} variant="destructive">
                  <Square className="h-4 w-4 mr-2" />
                  Arrêter
                </Button>
              )}
            </div>
          </div>

          {(running || logs.length > 0) && (
            <div className="mt-4 p-4 rounded-xl border bg-muted/30 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium flex items-center gap-2">
                  {running && <Loader2 className="h-4 w-4 animate-spin text-purple-600" />}
                  {currentLabel || "Terminé"}
                </span>
                <span className="text-muted-foreground">
                  Lot : {progress.index}/{progress.total} • Total restant : {progress.pending} • ✅ {progress.succeeded} | ❌ {progress.failed}
                </span>
              </div>
              <Progress value={pct(progress.index, progress.total)} className="h-2" />
              <ScrollArea className="h-56 rounded-lg border bg-background p-3">
                <div className="space-y-2 text-xs">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start justify-between gap-2 border-b pb-1.5 last:border-b-0">
                      <div className="flex items-center gap-2">
                        {log.success ? (
                          <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-600 shrink-0" />
                        )}
                        <span className="font-medium">{log.label}</span>
                      </div>
                      <span className={log.success ? "text-muted-foreground" : "text-red-500"}>
                        {log.success ? log.detail : log.error}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Periodic Automatic AI Content Inspection & LaTeX Self-Healer */}
      <Card className="border-emerald-200 dark:border-emerald-900">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-emerald-600" />
                Inspection & Auto-Réparation Périodique (Cron Automatique)
              </CardTitle>
              <CardDescription>
                L&apos;IA relit automatiquement toutes les leçons, séries, exercices, examens et fiches pédagogiques pour corriger les erreurs LaTeX et améliorer les contenus non conformes toutes les 1 à 2 semaines.
              </CardDescription>
            </div>
            <Badge variant={auditConfig.enabled ? "default" : "secondary"}>
              {auditConfig.enabled ? `Actif — Tous les ${auditConfig.intervalDays} jours` : "Désactivé"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-4 items-end">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Fréquence Automatique</label>
              <Select
                value={String(auditConfig.intervalDays)}
                onValueChange={(v) => handleSaveAuditConfig({ intervalDays: Number(v) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Chaque semaine (7 jours)</SelectItem>
                  <SelectItem value="14">Toutes les 2 semaines (14 jours)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Activation Cron</label>
              <Button
                variant={auditConfig.enabled ? "outline" : "default"}
                className="w-full"
                onClick={() => handleSaveAuditConfig({ enabled: !auditConfig.enabled })}
              >
                {auditConfig.enabled ? "Mettre en pause" : "Activer l'autopilote hebdo"}
              </Button>
            </div>

            <Button
              variant="outline"
              onClick={() => handleRunAuditNow(true)}
              disabled={auditing || running}
            >
              {auditing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Wrench className="h-4 w-4 mr-2" />}
              Réparer LaTeX Maintenant
            </Button>

            <Button
              onClick={() => handleRunAuditNow(false)}
              disabled={auditing || running}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {auditing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Inspection IA + Réparation
            </Button>
          </div>

          <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-4">
            <span>
              Dernière inspection :{" "}
              <strong>
                {auditConfig.lastRunAt
                  ? new Date(auditConfig.lastRunAt).toLocaleString("fr-FR")
                  : "Jamais exécutée"}
              </strong>
            </span>
            <span>Endpoint Cron Vercel : <code>/api/cron/minister-audit</code> (chaque dimanche 03h00 UTC)</span>
          </div>

          {auditRuns.length > 0 && (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b bg-muted/40 text-left uppercase text-muted-foreground">
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Déclencheur</th>
                    <th className="py-2 px-3">Statut</th>
                    <th className="py-2 px-3 text-center">Contenus lus</th>
                    <th className="py-2 px-3 text-center">LaTeX réparés</th>
                    <th className="py-2 px-3 text-center">Régénérés IA</th>
                  </tr>
                </thead>
                <tbody>
                  {auditRuns.slice(0, 6).map((r) => (
                    <tr key={r.id} className="border-b last:border-b-0">
                      <td className="py-2 px-3">{new Date(r.createdAt).toLocaleString("fr-FR")}</td>
                      <td className="py-2 px-3 font-medium">{r.trigger}</td>
                      <td className="py-2 px-3">
                        <Badge variant={r.status === "COMPLETED" ? "default" : r.status === "FAILED" ? "destructive" : "secondary"}>
                          {r.status}
                        </Badge>
                      </td>
                      <td className="py-2 px-3 text-center">{r.scannedCount}</td>
                      <td className="py-2 px-3 text-center">{r.repairedLatexCount}</td>
                      <td className="py-2 px-3 text-center">{r.regeneratedCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Curriculum Coverage Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Couverture par Cycle, Niveau et Filière (Programme Officiel)</CardTitle>
          <CardDescription>
            État en temps réel de chaque filière par rapport au programme officiel du Ministère (MENPS).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase text-muted-foreground">
                  <th className="py-2.5 px-3">Filière / Niveau</th>
                  <th className="py-2.5 px-3 text-center">Leçons (Base / OP)</th>
                  <th className="py-2.5 px-3 text-center">Conformes OP</th>
                  <th className="py-2.5 px-3 text-center">Publiées</th>
                  <th className="py-2.5 px-3 text-center">Séries</th>
                  <th className="py-2.5 px-3 text-center">Examens/DS</th>
                  <th className="py-2.5 px-3 text-center">Fiches Péd.</th>
                </tr>
              </thead>
              <tbody>
                {report?.tracks.map((t) => (
                  <tr key={`${t.level}-${t.stream}`} className="border-b last:border-b-0 hover:bg-muted/30">
                    <td className="py-2.5 px-3 font-medium">{t.label}</td>
                    <td className="py-2.5 px-3 text-center">
                      <Badge variant={t.dbLessons >= t.officialExpected ? "default" : "destructive"}>
                        {t.dbLessons} / {t.officialExpected}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <Badge variant={t.compliantCount >= t.officialExpected ? "default" : "secondary"}>
                        {t.compliantCount} / {t.dbLessons}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3 text-center">{t.publishedCount} / {t.dbLessons}</td>
                    <td className="py-2.5 px-3 text-center">{t.withSeriesCount} / {t.dbLessons}</td>
                    <td className="py-2.5 px-3 text-center">{t.actualExams} / {t.expectedExams}</td>
                    <td className="py-2.5 px-3 text-center">{t.withFicheCount} / {t.dbLessons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
