export type ChoiceName = "rock" | "paper" | "scissors" | "lizard" | "spock";
export type Result = "win" | "lose" | "tie";

export interface Choice {
  id: number;
  name: ChoiceName;
}
export interface Round {
  id: string;
  at: number;
  userId: string;
  player: number;
  computer: number;
  result: Result;
}

export interface HistoryRow {
  id: string;
  at: number;
  player: number;
  computer: number;
  result: Result;
}

export const DEFAULT_ORDER: ChoiceName[] = [
  "spock",
  "scissors",
  "lizard",
  "paper",
  "rock",
];

export interface ChoiceSingle {
  id: number;
  name: ChoiceName;
}
