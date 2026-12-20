"use client";

import { useState, useRef } from "react";
import {
  Paperclip,
  File,
  FileText,
  Image as ImageIcon,
  Download,
  X,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export interface FileAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedBy: string;
  uploadedAt: number;
}

interface FileShareProps {
  onFileSelect: (file: FileAttachment) => void | Promise<void>;
  maxSizeMB?: number;
  disabled?: boolean;
  uploaderName?: string;
}

export function FileShare({
  onFileSelect,
  maxSizeMB = 1.5,
  disabled = false,
  uploaderName = "Participant",
}: FileShareProps) {
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      toast.error(`Fichier trop volumineux (max ${maxSizeMB} Mo pour le partage en direct).`);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setUploading(true);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => resolve(event.target?.result as string);
        reader.onerror = () => reject(new Error("Lecture du fichier échouée"));
        reader.readAsDataURL(file);
      });

      const attachment: FileAttachment = {
        id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
        url: dataUrl,
        uploadedBy: uploaderName,
        uploadedAt: Date.now(),
      };

      await onFileSelect(attachment);
      toast.success(`« ${file.name} » partagé avec la classe.`);
    } catch (error) {
      console.error("File share error:", error);
      toast.error("Impossible de partager ce fichier.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="relative">
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*,.pdf,.doc,.docx,.txt"
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading || disabled}
        className="text-zinc-400 hover:text-white hover:bg-zinc-800 shrink-0"
        title={`Partager un fichier (max ${maxSizeMB} Mo)`}
      >
        <Paperclip className="h-4 w-4" />
      </Button>
    </div>
  );
}

export function FileAttachmentCard({
  attachment,
  onDownload,
  onPreview,
}: {
  attachment: FileAttachment;
  onDownload: () => void;
  onPreview?: () => void;
}) {
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} o`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} Mo`;
  };

  const getFileIcon = () => {
    if (attachment.type.startsWith("image/")) {
      return <ImageIcon className="h-4 w-4 text-blue-400" />;
    }
    if (attachment.type.includes("pdf")) {
      return <FileText className="h-4 w-4 text-rose-400" />;
    }
    return <File className="h-4 w-4 text-zinc-400" />;
  };

  const isImage = attachment.type.startsWith("image/");
  const isPDF = attachment.type.includes("pdf");

  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/90 hover:bg-zinc-800/90 transition-colors">
      <div className="shrink-0">{getFileIcon()}</div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-zinc-100 truncate">{attachment.name}</p>
        <p className="text-[10px] text-zinc-400 truncate">
          {formatFileSize(attachment.size)} • {attachment.uploadedBy}
        </p>
      </div>

      <div className="flex gap-1 shrink-0">
        {(isImage || isPDF) && onPreview && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-zinc-300 hover:text-white"
            onClick={onPreview}
            title="Aperçu"
          >
            <Eye className="h-3.5 w-3.5" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-zinc-300 hover:text-white"
          onClick={onDownload}
          title="Télécharger"
        >
          <Download className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

export function FilePreviewModal({
  attachment,
  onClose,
}: {
  attachment: FileAttachment;
  onClose: () => void;
}) {
  const isImage = attachment.type.startsWith("image/");
  const isPDF = attachment.type.includes("pdf");

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = attachment.url;
    a.download = attachment.name;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between gap-2 p-4 border-b border-zinc-800">
          <h3 className="font-semibold text-white truncate flex-1">{attachment.name}</h3>
          <Button variant="outline" size="sm" onClick={handleDownload} className="border-zinc-700 text-zinc-200 gap-1.5">
            <Download className="h-3.5 w-3.5" />
            Télécharger
          </Button>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-zinc-300 hover:text-white">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-4 overflow-auto flex-1">
          {isImage ? (
            <img src={attachment.url} alt={attachment.name} className="max-w-full h-auto mx-auto rounded-lg" />
          ) : isPDF ? (
            <iframe src={attachment.url} className="w-full h-[65vh] border-0 rounded-lg bg-white" title={attachment.name} />
          ) : (
            <div className="text-center py-12 text-zinc-400">
              <File className="h-14 w-14 mx-auto mb-3 text-zinc-500" />
              <p className="text-sm">Aperçu indisponible pour ce format de fichier.</p>
              <Button variant="outline" className="mt-4 border-zinc-700 text-white" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
