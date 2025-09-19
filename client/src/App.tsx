import { useEffect, useMemo, useState, useCallback } from "react";
import {
  getChoices,
  play,
  getHistory,
  reset,
  getRandomChoice,
} from "@/services/api";
import type {
  Choice,
  Round,
  Result as Outcome,
  ChoiceName,
} from "@/types/domain";

import History from "@/components/History";
import Pentagon from "@/components/Pentagon";
import Spinner from "@/components/Spinner";
import ResultView from "@/components/ResultView";

type Phase = "pick" | "loading" | "result";

export default function App() {
  const [choices, setChoices] = useState<Choice[]>([]);
  const [userId, setUserId] = useState(
    () => localStorage.getItem("userId") || "guest"
  );
  const [history, setHistory] = useState<Round[]>([]);
  const [phase, setPhase] = useState<Phase>("pick");
  const [result, setResult] = useState<{
    outcome: Outcome;
    player: number;
    computer: number;
  } | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await getChoices();
        setChoices(data);
      } catch (err) {
        console.error("getChoices failed:", err);
      }
    })();
  }, []);

  useEffect(() => {
    localStorage.setItem("userId", userId);
    (async () => {
      try {
        const data = await getHistory(userId, 10);
        setHistory(data);
      } catch (err) {
        console.error("getHistory failed:", err);
      }
    })();
  }, [userId]);

  const onPick = useCallback(
    async (id: number) => {
      setPhase("loading");
      try {
        const r = await play(id, userId); // { results, player, computer }

        setResult({
          outcome: r.results,
          player: r.player,
          computer: r.computer,
        });

        const h = await getHistory(userId, 10);
        setHistory(h);

        setPhase("result");
      } catch (err) {
        console.error("play failed:", err);
        setPhase("pick");
      }
    },
    [userId]
  );

  const onPlayAgain = useCallback(() => {
    setPhase("pick");
    setResult(null);
  }, []);

  const onReset = useCallback(async () => {
    try {
      await reset(userId);
      setHistory([]);
    } catch (err) {
      console.error("reset failed:", err);
    }
  }, [userId]);

  const icons = useMemo(
    () => ({
      rock: <img src="/icons/rock.svg" className="w-20 h-20" alt="rock" />,
      paper: <img src="/icons/paper.svg" className="w-20 h-20" alt="paper" />,
      scissors: (
        <img src="/icons/scissors.svg" className="w-20 h-20" alt="scissors" />
      ),
      lizard: (
        <img src="/icons/lizard.svg" className="w-20 h-20" alt="lizard" />
      ),
      spock: <img src="/icons/spock.svg" className="w-20 h-20" alt="spock" />,
    }),
    []
  );

  const idToName = useMemo(
    () =>
      new Map<number, Choice["name"]>(
        choices.map((c) => [c.id, c.name] as const)
      ),
    [choices]
  );

  const nameOf = useCallback(
    (id: number) => (idToName.get(id) ?? "rock") as ChoiceName,
    [idToName]
  );

  const items = useMemo(
    () =>
      choices.map((c) => ({
        id: c.id,
        name: c.name,
        icon: icons[c.name],
      })),
    [choices, icons]
  );

  function verdictLine(a: Choice["name"], b: Choice["name"]) {
    if (a === b) return "It's a tie.";
    const rules: Record<
      Choice["name"],
      Partial<Record<Choice["name"], string>>
    > = {
      rock: { scissors: "crushes", lizard: "crushes" },
      paper: { rock: "covers", spock: "disproves" },
      scissors: { paper: "cuts", lizard: "decapitates" },
      lizard: { spock: "poisons", paper: "eats" },
      spock: { scissors: "smashes", rock: "vaporizes" },
    };
    const v = rules[a]?.[b];
    if (v) return `${a} ${v} ${b}.`;
    const v2 = rules[b]?.[a];
    if (v2) return `${b} ${v2} ${a}.`;
    return `${a} vs ${b}.`;
  }

  const resultBlock =
    phase === "result" && result
      ? (() => {
          const pName = idToName.get(result.player) ?? "rock";
          const cName = idToName.get(result.computer) ?? "rock";
          const playerIcon = icons[pName];
          const computerIcon = icons[cName];
          const msg =
            result.outcome === "tie"
              ? "It's a tie."
              : result.outcome === "win"
              ? verdictLine(pName, cName)
              : verdictLine(cName, pName);
          return (
            <ResultView
              playerName={pName}
              computerName={cName}
              playerIcon={playerIcon}
              computerIcon={computerIcon}
              outcome={result.outcome}
              message={msg}
              onPlayAgain={onPlayAgain}
            />
          );
        })()
      : null;

  return (
    <div
      className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center 
      py-10 w-full mx-auto px-4"
    >
      <h1
        className="max-w-3xl text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text 
        bg-gradient-to-r from-cyan-400 to-purple-400 mb-2 flex flex-col text-center"
      >
        Rock, Paper, Scissors, Lizard, Spock
      </h1>

      <div className="flex items-center gap-2 my-6">
        <label className="text-slate-300">User:</label>
        <input
          className="bg-slate-800 text-white rounded px-3 py-2"
          value={userId}
          onChange={(e) => setUserId(e.target.value.trim() || "guest")}
          disabled={phase === "loading"}
        />
      </div>

      <h2 className="text-2xl text-cyan-300 mb-6">Choose your weapon!</h2>

      {phase === "pick" && (
        <div className="mb-8">
          <Pentagon items={items} onPick={onPick} onSuggest={getRandomChoice} />
        </div>
      )}
      {phase === "loading" && <Spinner />}
      {phase === "result" && resultBlock}

      <History rows={history} onReset={onReset} nameOf={nameOf} />
    </div>
  );
}
