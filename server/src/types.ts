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

export const CHOICES: Choice[] = [
  { id: 1, name: "rock" },
  { id: 2, name: "paper" },
  { id: 3, name: "scissors" },
  { id: 4, name: "lizard" },
  { id: 5, name: "spock" },
];
