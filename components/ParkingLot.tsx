"use client";

interface ParkingLotItem {
  id: string;
  text: string;
}

export interface ParkingLotProps {
  items: ParkingLotItem[];
}

export default function ParkingLot({ items }: ParkingLotProps) {
  return (
    <div className="space-y-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4">
      <header className="text-xs uppercase tracking-wide text-slate-400">Parking Lot</header>
      <ul className="space-y-2 text-sm text-slate-300">
        {items.length === 0 && <li className="text-xs text-slate-500">No open questions.</li>}
        {items.map((item) => (
          <li key={item.id} className="rounded border border-slate-800 p-3">
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
