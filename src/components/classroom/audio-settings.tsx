"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Room } from "livekit-client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Mic,
  Settings,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  X,
  Volume2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AudioDevice {
  deviceId: string;
  label: string;
  kind: MediaDeviceKind;
}

interface AudioSettingsProps {
  room: Room;
  onClose: () => void;
}

export function AudioSettings({ room, onClose }: AudioSettingsProps) {
  const [audioDevices, setAudioDevices] = useState<AudioDevice[]>([]);
  const [selectedMicrophone, setSelectedMicrophone] = useState<string>("");
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>("");
  const [audioLevel, setAudioLevel] = useState(0);
  const [isMicrophoneWorking, setIsMicrophoneWorking] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<"granted" | "denied" | "prompt">("prompt");
  const [isTestingMic, setIsTestingMic] = useState(false);

  const testCleanupRef = useRef<(() => void) | null>(null);

  const loadAudioDevices = useCallback(async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const inputs = devices
        .filter((d) => d.kind === "audioinput" && d.deviceId.trim().length > 0)
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Microphone ${idx + 1}`,
          kind: d.kind,
        }));
      const outputs = devices
        .filter((d) => d.kind === "audiooutput" && d.deviceId.trim().length > 0)
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Haut-parleur ${idx + 1}`,
          kind: d.kind,
        }));

      setAudioDevices([...inputs, ...outputs]);

      const activeMic = room.getActiveDevice("audioinput");
      const activeSpk = room.getActiveDevice("audiooutput");
      setSelectedMicrophone((prev) => prev || activeMic || inputs[0]?.deviceId || "");
      setSelectedSpeaker((prev) => prev || activeSpk || outputs[0]?.deviceId || "");
    } catch (error) {
      console.error("Failed to load audio devices:", error);
      toast.error("Impossible de charger les périphériques audio");
    }
  }, [room]);

  useEffect(() => {
    loadAudioDevices();

    let statusObj: PermissionStatus | null = null;
    const checkPermission = async () => {
      try {
        statusObj = await navigator.permissions.query({ name: "microphone" as PermissionName });
        setPermissionStatus(statusObj.state);
        statusObj.onchange = () => {
          if (statusObj) setPermissionStatus(statusObj.state);
        };
      } catch {
        // Ignore unsupported browsers
      }
    };
    checkPermission();

    return () => {
      if (statusObj) statusObj.onchange = null;
      testCleanupRef.current?.();
    };
  }, [loadAudioDevices]);

  const requestMicrophonePermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      setPermissionStatus("granted");
      await loadAudioDevices();
      toast.success("Accès microphone autorisé !");
    } catch (error) {
      console.error("Permission denied:", error);
      setPermissionStatus("denied");
      toast.error("Permission refusée. Veuillez autoriser le microphone.");
    }
  };

  const stopMicTest = () => {
    testCleanupRef.current?.();
    testCleanupRef.current = null;
    setIsTestingMic(false);
    setAudioLevel(0);
  };

  const testMicrophone = async () => {
    if (isTestingMic) {
      stopMicTest();
      return;
    }

    setIsTestingMic(true);
    let stream: MediaStream | null = null;
    let audioContext: AudioContext | null = null;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let active = true;

    const cleanup = () => {
      active = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
      stream?.getTracks().forEach((t) => t.stop());
      if (audioContext && audioContext.state !== "closed") {
        audioContext.close().catch(() => null);
      }
    };
    testCleanupRef.current = cleanup;

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: selectedMicrophone ? { deviceId: { exact: selectedMicrophone } } : true,
      });

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContext = new AudioCtx();
      if (audioContext.state === "suspended") await audioContext.resume();

      const analyser = audioContext.createAnalyser();
      analyser.smoothingTimeConstant = 0.8;
      analyser.fftSize = 512;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      const tick = () => {
        if (!active) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const level = Math.min(100, Math.round((sum / data.length) * 2.2));
        setAudioLevel(level);
        if (level > 5) setIsMicrophoneWorking(true);
        rafId = requestAnimationFrame(tick);
      };
      tick();

      timeoutId = setTimeout(() => {
        cleanup();
        testCleanupRef.current = null;
        setIsTestingMic(false);
        setAudioLevel(0);
      }, 10000);
    } catch (error) {
      console.error("Microphone test failed:", error);
      cleanup();
      testCleanupRef.current = null;
      setIsTestingMic(false);
      toast.error("Test du microphone échoué");
    }
  };

  const testSpeaker = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.45);
      setTimeout(() => ctx.close().catch(() => null), 600);
      toast.success("Son de test envoyé");
    } catch {
      toast.error("Impossible de jouer le son de test");
    }
  };

  const changeMicrophone = async (deviceId: string) => {
    try {
      setSelectedMicrophone(deviceId);
      await room.switchActiveDevice("audioinput", deviceId);
      toast.success("Microphone changé");
    } catch (error) {
      console.error("Failed to change microphone:", error);
      toast.error("Impossible de changer le microphone");
    }
  };

  const changeSpeaker = async (deviceId: string) => {
    try {
      setSelectedSpeaker(deviceId);
      await room.switchActiveDevice("audiooutput", deviceId);
      toast.success("Haut-parleur changé");
    } catch (error) {
      console.error("Failed to change speaker:", error);
      toast.error("Impossible de changer le haut-parleur (navigateur non supporté)");
    }
  };

  const microphones = audioDevices.filter((d) => d.kind === "audioinput");
  const speakers = audioDevices.filter((d) => d.kind === "audiooutput");

  return (
    <div className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="bg-zinc-950 border-zinc-800 w-full max-w-xl shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
              <Settings className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Paramètres Audio</h2>
              <p className="text-xs text-zinc-400">Configurez et testez vos périphériques</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-zinc-300 hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-5 space-y-5">
          <Card
            className={cn(
              "p-3.5 border",
              permissionStatus === "granted" && "bg-emerald-500/10 border-emerald-500/25",
              permissionStatus === "denied" && "bg-rose-500/10 border-rose-500/25",
              permissionStatus === "prompt" && "bg-amber-500/10 border-amber-500/25"
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {permissionStatus === "granted" ? (
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-amber-400 shrink-0" />
                )}
                <div>
                  <p className="text-sm font-semibold text-white">
                    {permissionStatus === "granted" && "Microphone autorisé"}
                    {permissionStatus === "denied" && "Microphone bloqué"}
                    {permissionStatus === "prompt" && "Autorisation requise"}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {permissionStatus === "granted" && "Votre micro est prêt pour le cours"}
                    {permissionStatus === "denied" && "Autorisez l'accès dans les paramètres du navigateur"}
                    {permissionStatus === "prompt" && "Cliquez pour activer l'accès au microphone"}
                  </p>
                </div>
              </div>
              {permissionStatus !== "granted" && (
                <Button size="sm" onClick={requestMicrophonePermission} className="bg-blue-600 hover:bg-blue-700">
                  Autoriser
                </Button>
              )}
            </div>
          </Card>

          <div className="space-y-2">
            <Label className="text-zinc-200 text-xs font-semibold">Microphone</Label>
            <Select value={selectedMicrophone || undefined} onValueChange={changeMicrophone}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue placeholder={microphones.length > 0 ? "Sélectionnez un microphone" : "Microphone par défaut"} />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                {microphones.map((d) => (
                  <SelectItem key={d.deviceId} value={d.deviceId}>
                    {d.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <Label className="text-zinc-200 text-xs font-semibold">Test du microphone</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={testMicrophone}
                className="border-zinc-700 text-zinc-200 hover:bg-zinc-800"
              >
                {isTestingMic ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 mr-2 animate-spin" />
                    Arrêter
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5 mr-2" />
                    Tester
                  </>
                )}
              </Button>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400">Niveau détecté</span>
              <Badge
                variant="outline"
                className={cn(
                  isMicrophoneWorking
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                    : "bg-zinc-800 text-zinc-400 border-zinc-700"
                )}
              >
                {isMicrophoneWorking ? "Fonctionnel" : "Silencieux"}
              </Badge>
            </div>
            <Progress value={audioLevel} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-zinc-200 text-xs font-semibold">Haut-parleurs</Label>
              <Button variant="ghost" size="sm" onClick={testSpeaker} className="h-7 text-xs text-blue-400 hover:text-blue-300">
                <Volume2 className="h-3.5 w-3.5 mr-1.5" />
                Tester le son
              </Button>
            </div>
            <Select value={selectedSpeaker || undefined} onValueChange={changeSpeaker}>
              <SelectTrigger className="bg-zinc-900 border-zinc-800 text-white">
                <SelectValue placeholder={speakers.length > 0 ? "Sélectionnez des haut-parleurs" : "Sortie audio par défaut"} />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                {speakers.map((d) => (
                  <SelectItem key={d.deviceId} value={d.deviceId}>
                    {d.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 p-4 border-t border-zinc-800">
          <Button variant="outline" size="sm" onClick={loadAudioDevices} className="border-zinc-700 text-zinc-200">
            <RefreshCw className="h-3.5 w-3.5 mr-2" />
            Actualiser
          </Button>
          <Button size="sm" onClick={onClose} className="bg-blue-600 hover:bg-blue-700 text-white">
            Terminé
          </Button>
        </div>
      </Card>
    </div>
  );
}
