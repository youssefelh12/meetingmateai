import Link from "next/link";

const mockMeetings = [
  {
    id: "1",
    title: "Investor Sync",
    persona: "Investor",
    status: "Scheduled",
    lastUpdated: "2024-06-01"
  },
  {
    id: "2",
    title: "Growth Experiments",
    persona: "Product Consultant",
    status: "In progress",
    lastUpdated: "2024-06-02"
  }
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Meetings</h2>
          <p className="text-sm text-slate-400">Track active and past conversations.</p>
        </div>
        <Link
          href="/meetings/new"
          className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow"
        >
          New meeting
        </Link>
      </div>
      <div className="grid gap-3">
        {mockMeetings.map((meeting) => (
          <Link
            key={meeting.id}
            href={`/meetings/${meeting.id}`}
            className="flex flex-col gap-1 rounded-lg border border-slate-800 bg-slate-900/60 p-4 transition hover:border-emerald-500"
          >
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>{meeting.status}</span>
              <span>Updated {meeting.lastUpdated}</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-100">{meeting.title}</h3>
            <p className="text-sm text-slate-400">Persona: {meeting.persona}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
