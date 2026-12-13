"use client";

import { useState, useEffect } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { FicheContentStep, FicheSession } from "@/actions/fiches";

const extractJson = (input: string) => {
  const clean = input.trim();
  const match = clean.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (match) {
    return match[1];
  }
  const startArr = clean.indexOf("[");
  if (startArr !== -1) {
    const lastArr = clean.lastIndexOf("]");
    if (lastArr > startArr) {
      return clean.substring(startArr, lastArr + 1);
    }
  }
  return clean;
};

const sanitizeJsonString = (str: string) => {
  return str.replace(/\\([a-zA-Z])/g, (match, letter) => {
    const validEscapes = ["n", "t", "r", "b", "f", "u"];
    if (validEscapes.includes(letter)) {
      return match;
    }
    return "\\\\" + letter;
  });
};

interface FicheJsonEditorProps {
  steps: Array<FicheSession | FicheContentStep>;
  onStepsChange: (steps: any[]) => void;
  onValidityChange: (isValid: boolean) => void;
}

export function FicheJsonEditor({
  steps,
  onStepsChange,
  onValidityChange,
}: FicheJsonEditorProps) {
  const [jsonContent, setJsonContent] = useState(() =>
    JSON.stringify(steps, null, 2)
  );
  const [status, setStatus] = useState<"valid" | "error">("valid");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!jsonContent.trim()) {
      if (jsonContent === "") {
        onStepsChange([]);
        onValidityChange(true);
        setStatus("valid");
      }
      return;
    }

    try {
      const cleaned = extractJson(jsonContent);
      let parsed: any;
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        const fixed = sanitizeJsonString(cleaned);
        parsed = JSON.parse(fixed);
      }

      if (!Array.isArray(parsed)) {
        throw new Error(
          "Le contenu doit être un tableau de séances (JSON Array)"
        );
      }

      parsed.forEach((item, idx) => {
        const hasModern =
          item &&
          typeof item === "object" &&
          (item.title ||
            item.planification ||
            item.tissageEvaluation !== undefined ||
            item.cours !== undefined ||
            item.exercicesRows);
        const hasLegacy =
          item &&
          typeof item === "object" &&
          ((item.type && item.content) ||
            item.demarche !== undefined ||
            item.traceEcrite !== undefined);
        if (!hasModern && !hasLegacy) {
          throw new Error(
            `Élément ${idx + 1}: structure de séance invalide (title / cours / tissageEvaluation requis)`
          );
        }
      });

      setStatus("valid");
      setErrorMsg("");
      onValidityChange(true);

      const newSteps = parsed.map((s: any, idx: number) => ({
        ...s,
        id: s.id || `session-${idx + 1}`,
      }));

      onStepsChange(newSteps);
    } catch (e: any) {
      setStatus("error");
      setErrorMsg(e.message || "Erreur de syntaxe JSON");
      onValidityChange(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jsonContent]);

  return (
    <div className="space-y-4">
      <div className="relative h-[600px] border rounded-md overflow-hidden bg-background">
        <Textarea
          value={jsonContent}
          onChange={(e) => setJsonContent(e.target.value)}
          className="font-mono text-xs border-0 resize-none p-4 h-full w-full focus-visible:ring-0 rounded-none"
          placeholder='[{ "kind": "seance", "title": "la séance 1", "planification": [...], "tissageEvaluation": "...", "cours": "..." }]'
        />
        <div className="absolute top-4 right-4 pointer-events-none">
          {status === "valid" ? (
            <CheckCircle2 className="w-5 h-5 text-green-500 bg-background rounded-full" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-500 bg-background rounded-full" />
          )}
        </div>
      </div>

      {status === "error" && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Erreur JSON</AlertTitle>
          <AlertDescription>{errorMsg}</AlertDescription>
        </Alert>
      )}

      {status === "valid" && (
        <Alert className="border-green-500 bg-green-50 dark:bg-green-950/30">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-600">JSON valide</AlertTitle>
          <AlertDescription className="text-green-600 text-xs">
            Les modifications sont synchronisées. Vous pouvez enregistrer la
            fiche.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
