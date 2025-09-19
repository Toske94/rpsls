import type { ReactNode } from "react";
import type { Result } from "@/types/domain";

export type ResultViewProps = {
  playerName: string;
  computerName: string;
  playerIcon: ReactNode;
  computerIcon: ReactNode;
  outcome: Result;
  message: string;
  onPlayAgain: () => void;
};
