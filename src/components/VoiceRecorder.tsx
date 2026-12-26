"use client";

import { useRef, useState } from "react";
import { Mic, Square, Trash2 } from "lucide-react";

/**
 * Browser-native voice message recorder.
 * Requests microphone permission strictly when the user clicks Record.
 */
export function VoiceRecorder() {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startRecording() {
    setError(null);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError("Microphone recording is not supported in this browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
    } catch {
      setError("Microphone permission was denied.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  }

  function clearRecording() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
  }

  return (
    <div className="space-y-3 rounded-2xl border-2 border-[#26232B]/20 bg-[#FFF9F5] p-3.5">
      <p className="text-xs font-bold text-[#26232B]">Voice Note (Private Preview)</p>
      <p className="text-[11px] text-[#26232B]/65">
        Record a short heartfelt note directly in your browser. Mic access is requested only when you tap Record.
      </p>

      <div className="flex items-center gap-2">
        {!recording ? (
          <button
            type="button"
            onClick={startRecording}
            className="comic-btn inline-flex items-center gap-1.5 rounded-full bg-[#FFB8D1] px-4 py-2 text-xs font-bold text-[#26232B]"
          >
            <Mic className="h-3.5 w-3.5" /> Record Voice Note
          </button>
        ) : (
          <button
            type="button"
            onClick={stopRecording}
            className="comic-btn inline-flex items-center gap-1.5 rounded-full bg-[#FF887A] px-4 py-2 text-xs font-bold text-white"
          >
            <Square className="h-3.5 w-3.5" /> Stop Recording
          </button>
        )}
        {audioUrl && (
          <button
            type="button"
            onClick={clearRecording}
            aria-label="Delete recording"
            className="rounded-full border border-[#26232B]/25 p-2 text-rose-600 hover:bg-rose-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {audioUrl && <audio controls src={audioUrl} className="w-full pt-1" />}
      {error && <p className="text-[11px] font-medium text-rose-700">{error}</p>}
    </div>
  );
}
