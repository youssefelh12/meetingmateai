import AgendaEditor from "@/components/AgendaEditor";
import ParkingLot from "@/components/ParkingLot";
import TranscriptPane from "@/components/TranscriptPane";
import VoiceControls from "@/components/VoiceControls";
import SummaryCard from "@/components/SummaryCard";

const mockAgenda = [
  { id: "1", title: "Introductions", duration: 5 },
  { id: "2", title: "Metrics Review", duration: 15 },
  { id: "3", title: "Next Steps", duration: 10 }
];

const mockTranscript = [
  { id: "u1", role: "user", text: "Can you recap our growth numbers?" },
  { id: "a1", role: "assistant", text: "ARR grew 12% quarter-over-quarter with CAC steady." }
];

const mockParkingLot = [
  { id: "1", text: "Deep dive on hiring plan" }
];

const mockSummary = {
  title: "Investor Sync Summary",
  date: "2024-06-02",
  persona: "Investor",
  highlights: [
    {
      label: "Decisions",
      items: ["Increase marketing budget by 15%", "Prioritize onboarding revamp"]
    }
  ]
};

export default function MeetingPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)_260px]">
      <aside className="space-y-4">
        <VoiceControls />
        <AgendaEditor items={mockAgenda} />
        <ParkingLot items={mockParkingLot} />
      </aside>
      <section className="space-y-4">
        <TranscriptPane entries={mockTranscript} />
      </section>
      <aside className="space-y-4">
        <SummaryCard summary={mockSummary} />
        <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-300">
          <h3 className="mb-2 text-sm font-semibold text-slate-100">Context Snippets</h3>
          <ul className="space-y-2">
            <li>
              <p className="font-medium">Growth Brief.pdf</p>
              <p className="text-xs text-slate-400">"North America leads ARR with 60% share"</p>
            </li>
            <li>
              <p className="font-medium">HiringPlan.docx</p>
              <p className="text-xs text-slate-400">"Engineering attrition stabilized at 6%"</p>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
