import { CHOICES, ChoiceName, Result } from "./types";

const beats: Record<ChoiceName, ChoiceName[]> = {
  rock: ["scissors", "lizard"],
  paper: ["rock", "spock"],
  scissors: ["paper", "lizard"],
  lizard: ["spock", "paper"],
  spock: ["scissors", "rock"],
};

export function idToChoice(id: number): ChoiceName {
  const item = CHOICES.find((c) => c.id === id);
  if (!item) throw new Error(`Unknown choice id: ${id}`);
  return item.name;
}

export function choiceToId(name: ChoiceName): number {
  const item = CHOICES.find((c) => c.name === name);
  if (!item) throw new Error(`Unknown choice name: ${name}`);
  return item.id;
}

export function getResult(player: ChoiceName, cpu: ChoiceName): Result {
  if (player === cpu) return "tie";
  return beats[player].includes(cpu) ? "win" : "lose";
}

export function randomToChoice(n: number): ChoiceName {
  if (n <= 20) return "rock";
  if (n <= 40) return "paper";
  if (n <= 60) return "scissors";
  if (n <= 80) return "lizard";
  return "spock";
}
