import type { ChoiceButtonProps } from "./ChoiceButton.props";

export default function ChoiceButton({
  id,
  label,
  icon,
  onPick,
}: ChoiceButtonProps) {
  return (
    <button
      onClick={() => onPick(id)}
      className="w-40 h-40 rounded-2xl border border-sky-700 bg-slate-900 
        hover:bg-slate-800 flex flex-col items-center justify-center"
    >
      <div className="text-5xl">{icon}</div>
      <div className="text-slate-200 tracking-wide">{label.toUpperCase()}</div>
    </button>
  );
}
