"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

import MarkdownRenderer from "@/components/markdown-renderer"
import {
  Camera,
  Upload,
  FileText,
  Loader2,
  Copy,
  CheckCircle2,
  AlertCircle,
  X,
  Download,
  FileDown,
  ClipboardPaste,
} from "lucide-react"
import { MathSophosIcon } from "@/components/ui/math-sophos-logo"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { solveMathProblem } from "@/actions/math-solver"
import { SolverContentRenderer } from "@/components/solver/solver-content-renderer"


import { toast } from "sonner"

interface MathAISolverProps {
  context?: {
    pageType: string;
    entityTitle?: string;
  }
}

const SUPPORTED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "application/pdf",
])

function inferMimeType(file: File): string {
  if (file.type && SUPPORTED_MIME_TYPES.has(file.type.toLowerCase())) {
    return file.type.toLowerCase()
  }
  const lower = file.name.toLowerCase()
  if (lower.endsWith(".pdf")) return "application/pdf"
  if (lower.endsWith(".png")) return "image/png"
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg"
  if (lower.endsWith(".webp")) return "image/webp"
  return file.type.toLowerCase()
}

function normalizeIncomingFile(file: File, source: "select" | "paste" | "drop"): File | null {
  const mimeType = inferMimeType(file)
  if (!SUPPORTED_MIME_TYPES.has(mimeType)) return null

  const extMap: Record<string, string> = {
    "application/pdf": "pdf",
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/webp": "webp",
  }

  let name = file.name
  if (!name || (source === "paste" && /^image\.(png|jpe?g|webp)$/i.test(name))) {
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19)
    name = mimeType === "application/pdf" ? `document-${stamp}.pdf` : `capture-${stamp}.${extMap[mimeType] || "png"}`
  }

  if (file.type.toLowerCase() === mimeType && file.name === name) {
    return file
  }
  return new File([file], name, { type: mimeType })
}

function extractFileFromClipboard(data: DataTransfer | null): File | null {
  if (!data) return null
  if (data.files && data.files.length > 0) {
    for (const file of Array.from(data.files)) {
      if (SUPPORTED_MIME_TYPES.has(inferMimeType(file))) return file
    }
    return data.files[0]
  }
  if (data.items) {
    for (const item of Array.from(data.items)) {
      if (item.kind === "file") {
        const file = item.getAsFile()
        if (file && SUPPORTED_MIME_TYPES.has(inferMimeType(file))) return file
      }
    }
  }
  return null
}

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }
  return `${(bytes / 1024).toFixed(1)} KB`
}

export function MathAISolver({ context }: MathAISolverProps = {}) {
  const [activeTab, setActiveTab] = useState("text")
  const [problemText, setProblemText] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const [solution, setSolution] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false)
  const [pdfTitle, setPdfTitle] = useState("Solution Mathématique")
  const [isDragging, setIsDragging] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const dragCounterRef = useRef(0)

  // Trigger MathJax typesetting when solution changes
  // useMathJax([solution])

  const handleFileSelect = useCallback((rawFile: File, source: "select" | "paste" | "drop" = "select") => {
    const file = normalizeIncomingFile(rawFile, source)
    if (!file) {
      setError("Format non supporté. Utilisez une image (JPG, PNG, WebP) ou un fichier PDF.")
      toast.error("Format non supporté (JPG, PNG, WebP ou PDF uniquement).")
      return
    }

    setSelectedFile(file)
    setError(null)
    setSolution(null)

    if (source === "paste" || source === "drop") {
      setActiveTab("upload")
      const label = file.type === "application/pdf" ? "PDF" : "Capture"
      toast.success(source === "paste" ? `${label} collé(e) avec succès` : `${label} ajouté(e) avec succès`)
    }

    // Create preview for images
    if (file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setFilePreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setFilePreview(null)
    }
  }, [])

  useEffect(() => {
    const handleWindowPaste = (event: ClipboardEvent) => {
      if (pdfDialogOpen) return
      const file = extractFileFromClipboard(event.clipboardData)
      if (!file) return

      const target = event.target as HTMLElement | null
      const isTextInput = target?.tagName === "TEXTAREA" || target?.tagName === "INPUT"
      const hasPlainText = Boolean(event.clipboardData?.getData("text/plain")?.trim())
      const hasDirectFiles = Boolean(event.clipboardData?.files && event.clipboardData.files.length > 0)
      // Preserve normal text pasting inside inputs (e.g. rich text copied from Word/Excel with an image preview)
      if (isTextInput && hasPlainText && !hasDirectFiles) return
      if (isTextInput && !SUPPORTED_MIME_TYPES.has(inferMimeType(file))) return

      // Intercept image/PDF pastes globally and load into Fichier tab
      event.preventDefault()
      handleFileSelect(file, "paste")
    }

    window.addEventListener("paste", handleWindowPaste)
    return () => window.removeEventListener("paste", handleWindowPaste)
  }, [handleFileSelect, pdfDialogOpen])

  const handleDragEnter = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current += 1
    setIsDragging(true)
  }

  const handleDragOver = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return
    e.preventDefault()
    e.stopPropagation()
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = "copy"
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.dataTransfer?.types?.includes("Files")) return
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current = Math.max(0, dragCounterRef.current - 1)
    if (dragCounterRef.current === 0) {
      setIsDragging(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounterRef.current = 0
    setIsDragging(false)

    const file = e.dataTransfer?.files?.[0]
    if (file) {
      handleFileSelect(file, "drop")
    }
  }

  const handlePasteFromClipboardButton = async () => {
    if (!navigator.clipboard?.read) {
      toast.info("Appuyez sur Ctrl+V (ou Cmd+V) pour coller une capture ou un PDF.")
      return
    }
    try {
      const items = await navigator.clipboard.read()
      for (const item of items) {
        const supportedType = item.types.find((t) => SUPPORTED_MIME_TYPES.has(t.toLowerCase()))
        if (supportedType) {
          const blob = await item.getType(supportedType)
          const ext = supportedType === "application/pdf" ? "pdf" : supportedType.split("/")[1] || "png"
          const file = new File([blob], supportedType === "application/pdf" ? `document.${ext}` : `capture.${ext}`, {
            type: supportedType,
          })
          handleFileSelect(file, "paste")
          return
        }
      }
      toast.info("Aucune image ou PDF détecté dans le presse-papiers. Utilisez Ctrl+V.")
    } catch {
      toast.info("Autorisez l'accès au presse-papiers ou appuyez sur Ctrl+V.")
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file, "select")
    }
    e.target.value = ""
  }

  const handleSolveText = async () => {
    if (!problemText.trim()) {
      setError("Veuillez entrer un problème mathématique.")
      return
    }

    setIsLoading(true)
    setError(null)
    setSolution(null)

    const result = await solveMathProblem({
      type: "text",
      content: problemText,
      context,
    })

    setIsLoading(false)

    if (result.error) {
      setError(result.error)
    } else {
      setSolution(result.solution || null)
    }
  }

  const handleSolveFile = async () => {
    if (!selectedFile) {
      setError("Veuillez sélectionner un fichier.")
      return
    }

    setIsLoading(true)
    setError(null)
    setSolution(null)

    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const base64 = e.target?.result as string
        const base64Data = base64.split(",")[1] // Remove data:image/...;base64, prefix

        let result
        if (selectedFile.type === "application/pdf") {
          result = await solveMathProblem({
            type: "pdf",
            content: base64Data,
          })
        } else {
          result = await solveMathProblem({
            type: "image",
            content: base64Data,
            mimeType: selectedFile.type,
          })
        }

        setIsLoading(false)

        if (result.error) {
          setError(result.error)
        } else {
          setSolution(result.solution || null)
        }
      }

      reader.onerror = () => {
        setIsLoading(false)
        setError("Erreur lors de la lecture du fichier.")
      }

      reader.readAsDataURL(selectedFile)
    } catch (err) {
      setIsLoading(false)
      setError("Une erreur s'est produite lors du traitement du fichier.")
    }
  }

  const handleCopyToClipboard = () => {
    if (solution) {
      navigator.clipboard.writeText(solution)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownload = async () => {
    if (!solution) return

    try {
      setIsDownloading(true)
      toast.info("Génération du PDF en cours...")

      const response = await fetch("/api/pdf/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: 'solver',
          content: solution,
          title: pdfTitle || "Solution Mathématique"
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Unknown error" }))
        throw new Error(errorData.details || errorData.error || "Erreur lors de la génération du PDF")
      }

      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = downloadUrl
      const sanitizedTitle = (pdfTitle || "solution-mathematique").replace(/[^a-z0-9]/gi, '_').toLowerCase()
      a.download = `${sanitizedTitle}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(downloadUrl)
      document.body.removeChild(a)

      toast.success("PDF téléchargé avec succès")
      setPdfDialogOpen(false)
    } catch (error) {
      console.error(error)
      toast.error("Impossible de générer le PDF")
    } finally {
      setIsDownloading(false)
    }
  }

  const handleClear = () => {
    setProblemText("")
    setSelectedFile(null)
    setFilePreview(null)
    setSolution(null)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
    if (cameraInputRef.current) cameraInputRef.current.value = ""
  }

  const exampleProblems = [
    "Résoudre l'équation : 2x + 5 = 13",
    "Calculer la dérivée de f(x) = x³ + 2x² - 5x + 1",
    "Calculer l'intégrale de ∫ (2x + 3) dx",
    "Résoudre le système : 2x + y = 5 et x - y = 1",
    "Trouver les valeurs propres de la matrice [[1, 2], [3, 4]]",
    "Trouver l'aire d'un cercle de rayon 7 cm",
  ]

  return (
    <Card
      className={`w-full max-w-4xl mx-auto shadow-xl border-2 transition-colors ${
        isDragging ? "border-primary ring-2 ring-primary/30" : ""
      }`}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <CardHeader className="p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border-b">
        <CardTitle className="flex items-center gap-2.5 sm:gap-3 text-lg sm:text-2xl leading-tight">
          <div className="shrink-0">
            <MathSophosIcon size={26} />
          </div>
          NAGCHI MATH ACADEMY AI
        </CardTitle>
        <p className="text-sm sm:text-base text-muted-foreground mt-1.5 sm:mt-2">
          Résolvez vos problèmes mathématiques instantanément avec l'intelligence artificielle
        </p>
      </CardHeader>

      <CardContent className="p-4 sm:p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4 sm:mb-6 h-11">
            <TabsTrigger value="text" className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
              <FileText className="h-4 w-4 shrink-0" />
              Texte
            </TabsTrigger>
            <TabsTrigger value="upload" className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
              <Upload className="h-4 w-4 shrink-0" />
              Fichier
            </TabsTrigger>
            <TabsTrigger value="camera" className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3">
              <Camera className="h-4 w-4 shrink-0" />
              Photo
            </TabsTrigger>
          </TabsList>

          {/* Text Input Tab */}
          <TabsContent value="text" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="problem-text">Entrez votre problème mathématique</Label>
              <Textarea
                id="problem-text"
                placeholder="Ex: Résoudre l'équation 3x + 7 = 16"
                value={problemText}
                onChange={(e) => setProblemText(e.target.value)}
                rows={6}
                className="resize-none font-mono"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Exemples rapides :</Label>
              <div className="flex flex-wrap gap-2">
                {exampleProblems.map((example, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setProblemText(example)}
                    className="text-xs"
                  >
                    {example}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleSolveText}
              disabled={isLoading || !problemText.trim()}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Résolution en cours...
                </>
              ) : (
                <>
                  <MathSophosIcon size={20} className="mr-2" />
                  Résoudre le problème
                </>
              )}
            </Button>
          </TabsContent>

          {/* File Upload Tab */}
          <TabsContent value="upload" className="space-y-4">
            <div className="space-y-2">
              <Label>Télécharger, glisser-déposer ou coller une image / un PDF</Label>
              <div
                className={`border-2 border-dashed rounded-lg p-5 sm:p-8 text-center transition-all ${
                  isDragging
                    ? "border-primary bg-primary/10 scale-[1.01]"
                    : "hover:border-primary/50"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,.pdf"
                  onChange={handleFileInputChange}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer block">
                  <Upload
                    className={`h-12 w-12 mx-auto mb-4 transition-colors ${
                      isDragging ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  <p className="text-sm font-medium mb-1">
                    {isDragging
                      ? "Déposez votre image ou PDF ici"
                      : "Cliquez, glissez-déposez un fichier ou appuyez sur Ctrl+V"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Formats supportés : JPG, PNG, WebP, PDF (captures d&apos;écran acceptées)
                  </p>
                </label>
                <div className="mt-4 flex justify-center">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handlePasteFromClipboardButton}
                    className="gap-2"
                  >
                    <ClipboardPaste className="h-4 w-4" />
                    Coller depuis le presse-papiers
                  </Button>
                </div>
              </div>
            </div>

            {selectedFile && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm font-medium truncate">{selectedFile.name}</span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      ({formatFileSize(selectedFile.size)})
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedFile(null)
                      setFilePreview(null)
                      if (fileInputRef.current) fileInputRef.current.value = ""
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {filePreview && (
                  <div className="relative rounded-lg overflow-hidden border">
                    <img
                      src={filePreview}
                      alt="Preview"
                      className="w-full max-h-64 object-contain bg-muted"
                    />
                  </div>
                )}
              </div>
            )}

            <Button
              onClick={handleSolveFile}
              disabled={isLoading || !selectedFile}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                <>
                  <MathSophosIcon size={20} className="mr-2" />
                  Analyser et résoudre
                </>
              )}
            </Button>
          </TabsContent>

          {/* Camera Tab */}
          <TabsContent value="camera" className="space-y-4">
            <div className="space-y-2">
              <Label>Prendre une photo du problème</Label>
              <div className="border-2 border-dashed rounded-lg p-5 sm:p-8 text-center hover:border-primary/50 transition-colors">
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileInputChange}
                  className="hidden"
                  id="camera-capture"
                />
                <label htmlFor="camera-capture" className="cursor-pointer">
                  <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-sm font-medium mb-1">
                    Cliquez pour ouvrir l'appareil photo
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Prenez une photo claire du problème mathématique
                  </p>
                </label>
              </div>
            </div>

            {selectedFile && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Photo capturée</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedFile(null)
                      setFilePreview(null)
                      if (cameraInputRef.current) cameraInputRef.current.value = ""
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {filePreview && (
                  <div className="relative rounded-lg overflow-hidden border">
                    <img
                      src={filePreview}
                      alt="Captured"
                      className="w-full max-h-64 object-contain bg-muted"
                    />
                  </div>
                )}
              </div>
            )}

            <Button
              onClick={handleSolveFile}
              disabled={isLoading || !selectedFile}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyse en cours...
                </>
              ) : (
                <>
                  <MathSophosIcon size={20} className="mr-2" />
                  Analyser et résoudre
                </>
              )}
            </Button>
          </TabsContent>
        </Tabs>

        {/* Error Display */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-900 dark:text-red-100">Erreur</p>
              <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
          </div>
        )}

        {/* Solution Display */}
        {solution && (
          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <h3 className="font-semibold text-lg">Solution</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyToClipboard}
                  className="gap-1.5 sm:gap-2 flex-1 sm:flex-initial"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Copié !
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copier
                    </>
                  )}
                </Button>
                <Dialog open={pdfDialogOpen} onOpenChange={setPdfDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      disabled={isDownloading}
                    >
                      {isDownloading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Génération...
                        </>
                      ) : (
                        <>
                          <FileDown className="h-4 w-4" />
                          Télécharger PDF
                        </>
                      )}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Télécharger la solution en PDF</DialogTitle>
                      <DialogDescription>
                        Personnalisez le titre du document PDF avant le téléchargement.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="pdf-title">Titre du document</Label>
                        <Input
                          id="pdf-title"
                          value={pdfTitle}
                          onChange={(e) => setPdfTitle(e.target.value)}
                          placeholder="Solution Mathématique"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        onClick={handleDownload}
                        disabled={isDownloading || !pdfTitle.trim()}
                        className="gap-2"
                      >
                        {isDownloading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Génération...
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            Télécharger
                          </>
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" size="sm" onClick={handleClear}>
                  <X className="h-4 w-4 mr-2" />
                  Effacer
                </Button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 text-slate-900 [--foreground:#0f172a] [--muted-foreground:#334155] [--primary:#1d4ed8] dark:from-[#0b1f44] dark:via-[#0f2957] dark:to-[#13224a] dark:text-slate-100 dark:[--foreground:#f8fafc] dark:[--muted-foreground:#cbd5e1] dark:[--primary:#60a5fa] rounded-xl border-2 border-blue-300 dark:border-blue-500/50 shadow-lg shadow-blue-950/20">
              <div className="max-w-none space-y-2">
                <SolverContentRenderer content={solution} />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
