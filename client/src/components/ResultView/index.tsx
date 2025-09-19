import type { ReactNode } from "react";

type Props = {
  playerName: string;
  computerName: string;
  playerIcon: ReactNode;
  computerIcon: ReactNode;
  outcome: "win" | "lose" | "tie";
  message: string;
  onPlayAgain: () => void;
};

export default function ResultView({
  playerName,
  computerName,
  playerIcon,
  computerIcon,
  outcome,
  message,
  onPlayAgain,
}: Props) {
  const title =
    outcome === "win"
      ? "YOU WIN"
      : outcome === "lose"
      ? "YOU LOSE"
      : "IT'S A TIE";

  const titleCls =
    outcome === "win"
      ? "text-emerald-400"
      : outcome === "lose"
      ? "text-rose-400"
      : "text-amber-300";

  // ko dobija žuti krug
  const playerHighlight = outcome === "win";
  const cpuHighlight = outcome === "lose";

  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  function PickCircle({
    highlight,
    children,
  }: {
    highlight: boolean;
    children: ReactNode;
  }) {
    return (
      <div
        className={
          "w-30 h-30 rounded-full flex items-center justify-center " +
          (highlight
            ? "bg-slate-900/60 border-4 border-yellow-400 shadow-[0_0_40px_rgba(250,204,21,0.25)]"
            : "bg-slate-900/40 border-4 border-slate-600")
        }
      >
        <div className="w-20 h-20">{children}</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* You picked */}
        <div className="flex flex-col items-center">
          <div className="text-slate-400 tracking-widest font-semibold mb-4">
            YOU PICKED
          </div>
          <PickCircle highlight={playerHighlight}>{playerIcon}</PickCircle>
          <div className="mt-4 text-xl">{cap(playerName)}</div>
        </div>

        {/* Center result */}
        <div className="flex flex-col items-center text-center">
          <div className={`text-3xl md:text-4xl font-extrabold ${titleCls}`}>
            {title}
          </div>
          <p className="mt-4 text-slate-300">
            {message}{" "}
            {outcome === "win"
              ? "You win!"
              : outcome === "lose"
              ? "You lose!"
              : ""}
          </p>
          <button
            onClick={onPlayAgain}
            className="mt-6 px-6 py-3 rounded-md bg-white text-slate-900 font-semibold hover:bg-slate-200"
          >
            Play Again
          </button>
        </div>

        {/* Computer picked */}
        <div className="flex flex-col items-center">
          <div className="text-slate-400 tracking-widest font-semibold mb-4">
            COMPUTER PICKED
          </div>
          <PickCircle highlight={cpuHighlight}>{computerIcon}</PickCircle>
          <div className="mt-4 text-xl">{cap(computerName)}</div>
        </div>
      </div>
    </div>
  );
}
