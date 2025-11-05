"use client";

import { useEffect, useRef } from "react";

interface TranscriptEntry {
  id: string;
  role: "user" | "assistant" | "system";
  text: string;
}

export interface TranscriptPaneProps {
  entries: TranscriptEntry[];
}

export default function TranscriptPane({ entries }: TranscriptPaneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: "smooth" });
  }, [entries]);

  return (
    <div
      ref={containerRef}
      className="h-[520px] space-y-3 overflow-y-auto rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm"
    >
      {entries.map((entry) => (
        <div key={entry.id} className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-wide text-slate-400">{entry.role}</span>
          <p className="leading-relaxed text-slate-100">{entry.text}</p>
        </div>
      ))}
    </div>
  );
}
