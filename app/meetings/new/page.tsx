import PersonaPicker from "@/components/PersonaPicker";
import AgendaEditor from "@/components/AgendaEditor";

const defaultAgenda = [
  { id: "1", title: "Welcome", duration: 5 },
  { id: "2", title: "Discussion", duration: 20 }
];

export default function NewMeetingPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside className="space-y-6">
        <PersonaPicker />
      </aside>
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">Create a new meeting</h2>
          <p className="text-sm text-slate-400">
            Choose a persona, outline an agenda, and share the invite link.
          </p>
        </div>
        <AgendaEditor items={defaultAgenda} />
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-300">
          <h3 className="text-sm font-semibold text-slate-100">Context Uploads</h3>
          <p className="text-xs text-slate-400">
            Attach PDFs, DOCX, CSV, or TXT files up to 10MB each. These files become searchable during the
            call.
          </p>
        </div>
      </section>
    </div>
  );
}
