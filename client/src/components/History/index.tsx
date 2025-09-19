import type { HistoryRow, ChoiceName } from "@/types/domain";

type Props = {
  rows: HistoryRow[];
  onReset: () => void;
  nameOf: (id: number) => ChoiceName;
};

export default function History({ rows, onReset, nameOf }: Props) {
  return (
    <div className="mt-10 w-full max-w-md rounded-2xl border border-slate-700 p-4 bg-slate-900/60">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl text-cyan-300 font-semibold">Recent History</h3>
        <button
          onClick={onReset}
          className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white"
        >
          Reset
        </button>
      </div>

      <ul className="space-y-2">
        {rows.length === 0 && (
          <li className="text-slate-400">No rounds yet.</li>
        )}

        {rows.map((r) => {
          const pName = nameOf(r.player);
          const cName = nameOf(r.computer);

          return (
            <li
              key={r.id}
              className="flex items-center justify-between bg-slate-800/80 rounded px-3 py-2"
            >
              <span className="text-slate-300 tabular-nums">
                {new Date(r.at).toLocaleTimeString()}
              </span>

              <span className="text-slate-200 flex items-center gap-1">
                <span className="text-slate-400">You</span>
                <span className="capitalize">{pName}</span>
                <span className="text-slate-400">vs</span>
                <span className="text-slate-400">CPU</span>
                <span className="capitalize">{cName}</span>
              </span>

              <span
                className={
                  r.result === "win"
                    ? "text-emerald-400"
                    : r.result === "lose"
                    ? "text-rose-400"
                    : "text-amber-300"
                }
              >
                {r.result.toUpperCase()}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
