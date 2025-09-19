import { useMemo, useState, useCallback } from "react";
import type { PentagonProps, PentagonItem, Suggestion } from "./Pentagon.props";
import { DEFAULT_ORDER } from "@/types/domain";

export default function Pentagon({
  items,
  onPick,
  order = DEFAULT_ORDER,
  radiusPct = 40,
  onSuggest,
}: PentagonProps) {
  const ordered = useMemo(() => {
    const byName = Object.fromEntries(items.map((i) => [i.name, i] as const));
    return order.map((n) => byName[n]).filter(Boolean) as PentagonItem[];
  }, [items, order]);

  const positions = useMemo(() => {
    const N = ordered.length;
    const startDeg = -90;
    return Array.from({ length: N }, (_, i) => {
      const ang = ((startDeg + i * (360 / N)) * Math.PI) / 180;
      const x = 50 + radiusPct * Math.cos(ang);
      const y = 50 + radiusPct * Math.sin(ang);
      return { x, y };
    });
  }, [ordered, radiusPct]);

  const [suggestion, setSuggestion] = useState<PentagonItem | null>(null);
  const [loadingSuggest, setLoadingSuggest] = useState(false);

  const doSuggest = useCallback(async () => {
    if (!ordered.length) return;

    if (onSuggest) {
      setLoadingSuggest(true);
      try {
        const s: Suggestion = await onSuggest(); // { id, name } sa backend-a
        const match =
          items.find((i) => i.id === s.id) ??
          items.find((i) => i.name === s.name) ??
          null;
        setSuggestion(match);
      } catch (e) {
        console.error("random suggest failed:", e);
        setSuggestion(null);
      } finally {
        setLoadingSuggest(false);
      }
      return;
    }

    const pick = ordered[Math.floor(Math.random() * ordered.length)];
    setSuggestion(pick);
  }, [onSuggest, items, ordered]);

  return (
    <div className="relative w-[min(90vw,28rem)] aspect-square select-none">
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 pointer-events-none"
      >
        <polygon
          points={positions.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="rgb(100 116 139 / 0.35)"
          strokeWidth={1.5}
        />
      </svg>

      {/* choices */}
      {ordered.map((it, idx) => {
        const p = positions[idx];
        return (
          <button
            key={it.id}
            onClick={() => onPick(it.id)}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            className="absolute w-30 h-30 rounded-full border border-sky-700
                       bg-slate-900 hover:bg-slate-800 shadow-lg
                       flex flex-col items-center justify-center
                       ring-offset-2 hover:ring-2 hover:ring-sky-500/50"
            aria-label={it.name}
            title={it.name}
          >
            <div className="w-20 h-20">{it.icon}</div>
            <div className="text-[11px] md:text-xs tracking-wide text-slate-200 uppercase">
              {it.name}
            </div>
          </button>
        );
      })}

      {/* suggest / random */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                   flex flex-col items-center gap-2"
      >
        <button
          onClick={doSuggest}
          disabled={loadingSuggest}
          className="px-4 py-2 rounded-md bg-white text-slate-900 font-semibold hover:bg-slate-200 shadow disabled:opacity-60"
        >
          {loadingSuggest ? "..." : "RANDOM"}
        </button>

        {suggestion && (
          <button
            onClick={() => onPick(suggestion.id)}
            className="px-3 py-1 rounded-full border border-slate-600 bg-slate-900/70
                       text-slate-200 text-sm hover:bg-slate-800"
            title="Play suggested"
            aria-label={`Play ${suggestion.name}`}
          >
            Try:{" "}
            <span className="uppercase font-semibold">{suggestion.name}</span>
          </button>
        )}
      </div>
    </div>
  );
}
