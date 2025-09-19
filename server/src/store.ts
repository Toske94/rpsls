import { Round } from "./types";

const rounds = new Map<string, Round[]>();

export function addRound(r: Round) {
  const arr = rounds.get(r.userId) ?? [];
  arr.unshift(r);
  rounds.set(r.userId, arr.slice(0, 1000));
}

export function getRounds(userId: string, limit = 10) {
  return (rounds.get(userId) ?? []).slice(0, limit);
}

export function resetRounds(userId: string) {
  rounds.set(userId, []);
}
