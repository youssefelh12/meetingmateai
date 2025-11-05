interface SummaryHighlight {
  label: string;
  items: string[];
}

interface SummaryData {
  title: string;
  date: string;
  persona: string;
  highlights: SummaryHighlight[];
}

export interface SummaryCardProps {
  summary: SummaryData;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 text-sm">
      <header>
        <h3 className="text-base font-semibold text-slate-100">{summary.title}</h3>
        <p className="text-xs text-slate-400">
          {summary.date} • Persona: {summary.persona}
        </p>
      </header>
      <div className="space-y-3 text-xs text-slate-300">
        {summary.highlights.map((highlight) => (
          <section key={highlight.label} className="space-y-1">
            <h4 className="font-semibold uppercase tracking-wide text-slate-400">{highlight.label}</h4>
            <ul className="list-disc space-y-1 pl-5">
              {highlight.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
