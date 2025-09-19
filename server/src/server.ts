import express from "express";
import cors from "cors";
import { randomUUID } from "crypto";
import { CHOICES, Result } from "./types";
import { getResult, idToChoice, randomToChoice, choiceToId } from "./logic";
import { getRandomNumber } from "./random";
import { addRound, getRounds, resetRounds } from "./store";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/choices", (_req, res) => res.json(CHOICES));

app.get("/choice", async (_req, res) => {
  const n = await getRandomNumber();
  const name = randomToChoice(n);
  res.json({ id: choiceToId(name), name });
});

app.post("/play", async (req, res) => {
  const playerId = Number(req.body?.player);
  const userId = String(req.body?.userId ?? "guest");
  if (![1, 2, 3, 4, 5].includes(playerId))
    return res.status(400).json({ error: "invalid player" });

  const n = await getRandomNumber();
  const cpuName = randomToChoice(n);
  const playerName = idToChoice(playerId);
  const result: Result = getResult(playerName, cpuName);

  const round = {
    id: randomUUID(),
    at: Date.now(),
    player: playerId,
    computer: choiceToId(cpuName),
    result,
    userId,
  };
  addRound(round);
  res.json({ results: result, player: round.player, computer: round.computer });
});

app.get("/history", (req, res) => {
  const userId = String(req.query.userId ?? "guest");
  const limit = Number(req.query.limit ?? 10);
  res.json(getRounds(userId, limit));
});

app.post("/reset", (req, res) => {
  const userId = String(req.body?.userId ?? "guest");
  resetRounds(userId);
  res.json({ ok: true });
});

const PORT = process.env.PORT ?? 8080;
app.listen(PORT, () => console.log(`backend on :${PORT}`));
