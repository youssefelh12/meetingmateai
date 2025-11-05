"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";

interface AgendaItem {
  id: string;
  title: string;
  duration: number;
}

export interface AgendaEditorProps {
  items: AgendaItem[];
}

export default function AgendaEditor({ items }: AgendaEditorProps) {
  const [agenda, setAgenda] = useState(items);

  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4">
      <header className="flex items-center justify-between text-xs uppercase tracking-wide text-slate-400">
        <span>Agenda</span>
        <button
          type="button"
          className="flex items-center gap-1 rounded border border-slate-700 px-2 py-1 text-[10px] uppercase text-slate-300"
          onClick={() =>
            setAgenda((prev) => [
              ...prev,
              { id: crypto.randomUUID(), title: "New item", duration: 5 }
            ])
          }
        >
          <PlusIcon className="h-3 w-3" /> Add
        </button>
      </header>
      <ul className="space-y-2">
        {agenda.map((item) => (
          <li key={item.id} className="rounded border border-slate-800 p-3">
            <p className="text-sm font-medium text-slate-100">{item.title}</p>
            <p className="text-xs text-slate-400">{item.duration} min</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
