import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-6 rounded-xl border border-slate-800 bg-slate-900/60 p-8 shadow-lg">
        <h2 className="text-3xl font-bold tracking-tight">Run smarter meetings with AI</h2>
        <p className="text-slate-300">
          MeetingMate AI brings an adaptive persona into your voice-only meetings. Upload pre-read
          files, follow an agenda, and walk away with action items automatically summarized.
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-slate-200">
          <Link
            href="/dashboard"
            className="rounded-md bg-emerald-500 px-4 py-2 font-semibold text-slate-950 shadow hover:bg-emerald-400"
          >
            Go to dashboard
          </Link>
          <Link
            href="/meetings/new"
            className="rounded-md border border-emerald-500 px-4 py-2 font-semibold text-emerald-400 hover:bg-emerald-500/10"
          >
            Start a meeting
          </Link>
        </div>
      </section>
      <section className="grid gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-xl font-semibold">Launch Personas</h3>
        <ul className="grid gap-2 text-sm text-slate-300 md:grid-cols-3">
          <li className="rounded border border-slate-800 p-3">
            <p className="font-medium text-slate-100">Investor</p>
            <p>Skeptical, metrics-first, time-boxed facilitation.</p>
          </li>
          <li className="rounded border border-slate-800 p-3">
            <p className="font-medium text-slate-100">Product Consultant</p>
            <p>Pragmatic, prioritization-focused, user-centric dialogue.</p>
          </li>
          <li className="rounded border border-slate-800 p-3">
            <p className="font-medium text-slate-100">Tutor</p>
            <p>Patient, Socratic coach that checks understanding.</p>
          </li>
        </ul>
      </section>
    </div>
  );
}
