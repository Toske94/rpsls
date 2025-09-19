const BASE = import.meta.env.VITE_API_BASE ?? "/api";

import type { Result, Choice, Round, ChoiceSingle } from "@/types/domain";

export type ChoicesRes = Choice[];

export interface PlayReq {
  player: number;
  userId: string;
}
export interface PlayRes {
  results: Result;
  player: number;
  computer: number;
}

export type HistoryRes = Round[];

export interface ResetReq {
  userId: string;
}
export interface ResetRes {
  ok: boolean;
}

export async function getChoices(): Promise<ChoicesRes> {
  const res = await fetch(`${BASE}/choices`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<ChoicesRes>;
}

export async function play(player: number, userId: string): Promise<PlayRes> {
  const res = await fetch(`${BASE}/play`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ player, userId } satisfies PlayReq),
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<PlayRes>;
}

export async function getHistory(
  userId: string,
  limit = 10
): Promise<HistoryRes> {
  const qs = new URLSearchParams({ userId, limit: String(limit) }).toString();
  const res = await fetch(`${BASE}/history?${qs}`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<HistoryRes>;
}

export async function reset(userId: string): Promise<ResetRes> {
  const res = await fetch(`${BASE}/reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId } satisfies ResetReq),
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<ResetRes>;
}

export async function getRandomChoice(): Promise<ChoiceSingle> {
  const res = await fetch(`${BASE}/choice`);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<ChoiceSingle>;
}
