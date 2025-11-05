"use client";

import { useState } from "react";
import { Mic, MicOff, PhoneOff } from "lucide-react";

export default function VoiceControls() {
  const [isMuted, setMuted] = useState(false);
  const [isJoined, setJoined] = useState(false);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wide text-slate-400">Voice Channel</span>
        <span className={`text-xs font-medium ${isJoined ? "text-emerald-400" : "text-slate-500"}`}>
          {isJoined ? "Connected" : "Offline"}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          className={`flex flex-1 items-center justify-center gap-2 rounded-md border px-3 py-2 font-semibold transition ${
            isJoined ? "border-emerald-500 bg-emerald-500/10" : "border-slate-800"
          }`}
          onClick={() => setJoined((prev) => !prev)}
        >
          {isJoined ? <PhoneOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          {isJoined ? "Leave" : "Join"}
        </button>
        <button
          type="button"
          disabled={!isJoined}
          className={`flex items-center justify-center gap-2 rounded-md border px-3 py-2 font-semibold transition ${
            isMuted ? "border-amber-400 text-amber-300" : "border-slate-800 text-slate-200"
          } disabled:cursor-not-allowed disabled:opacity-50`}
          onClick={() => setMuted((prev) => !prev)}
        >
          {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          {isMuted ? "Muted" : "Mute"}
        </button>
      </div>
    </div>
  );
}
