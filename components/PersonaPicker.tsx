"use client";

import { useState } from "react";

const personas = [
  { id: "investor", name: "Investor", traits: "Skeptical, metrics-first, time-boxed" },
  { id: "product", name: "Product Consultant", traits: "Pragmatic, prioritization-focused" },
  { id: "tutor", name: "Tutor", traits: "Patient, Socratic, checks understanding" }
];

export interface PersonaPickerProps {
  onSelect?: (id: string) => void;
}

export default function PersonaPicker({ onSelect }: PersonaPickerProps) {
  const [selected, setSelected] = useState(personas[0]?.id ?? "");

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Persona</h3>
      <div className="grid gap-3">
        {personas.map((persona) => {
          const active = persona.id === selected;
          return (
            <button
              key={persona.id}
              type="button"
              onClick={() => {
                setSelected(persona.id);
                onSelect?.(persona.id);
              }}
              className={`rounded-lg border p-4 text-left transition ${
                active ? "border-emerald-500 bg-emerald-500/10" : "border-slate-800"
              }`}
            >
              <p className="font-semibold text-slate-100">{persona.name}</p>
              <p className="text-xs text-slate-400">{persona.traits}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
