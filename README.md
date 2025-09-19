# Rock · Paper · Scissors · Lizard · Spock

Modern UI + REST API re-implementation of the classic game (based on the Billups coding challenge).

- **Frontend:** React + Vite + Tailwind
- **Backend:** Node.js + Express (TypeScript)
- **Containers:** Docker + docker-compose
- **Tests (frontend):** Vitest + React Testing Library

---

## Features

- Play vs computer (computer’s choice fetched from a random API)
- Clean, modern UI (pentagon layout, result screen with highlight)
- Scoreboard of the last 10 rounds per user
- Reset scoreboard
- Multiple users via a simple `userId` text input
- Fully dockerized client & server

---

## Project Structure

```
├── client/        # React app (Vite, Tailwind, Vitest)
│   ├── public/icons/*.svg   # game icons (rock, paper, scissors, lizard, spock)
│   └── src/…
├── server/        # Express API (TypeScript)
│   └── src/…
├── docker-compose.yml
└── README.md
```

---

## Quick Start

### Option A — Docker (recommended)

Prereqs:

- Docker Desktop (Windows/macOS) or Docker Engine (Linux)
- On Windows: enable WSL2 and start Docker Desktop

From the project root:

```bash
docker compose up --build
```

- UI: http://localhost:5173
- API: http://localhost:8080

The client container sets `VITE_API_BASE=/api` and Nginx proxies `/api/*` to the server container (`http://server:8080`).

To stop:

```bash
docker compose down
```

### Option B — Local dev (no Docker)

1. Start API

```bash
cd server
npm install
npm run dev    # http://localhost:8080
```

2. Start Client (in a second terminal)

```bash
cd client
npm install

# point the client directly to the API for local dev
# Bash:
echo VITE_API_BASE=http://localhost:8080 > .env

# PowerShell:
# Set-Content -Path .env -Value "VITE_API_BASE=http://localhost:8080"

npm run dev    # http://localhost:5173
```

---

## API Endpoints

Base URL (local dev): `http://localhost:8080`  
Base URL (with Docker via browser): `http://localhost:5173/api`

GET /choices
Returns all playable choices.

```json
[
  { "id": 1, "name": "rock" },
  { "id": 2, "name": "paper" },
  { "id": 3, "name": "scissors" },
  { "id": 4, "name": "lizard" },
  { "id": 5, "name": "spock" }
]
```

GET /choice
Returns a random choice from the backend.

```json
{ "id": 2, "name": "paper" }
```

POST /play
Plays one round vs the computer.

Request:

```json
{ "player": 1, "userId": "guest" }
```

Response:

```json
{ "results": "win", "player": 1, "computer": 4 }
```

`results = "win" | "lose" | "tie"`

GET /history?userId=guest&limit=10
Returns the most recent rounds for a user.

```json
[
  {
    "id": "uuid",
    "at": 1710000000000,
    "userId": "guest",
    "player": 1,
    "computer": 4,
    "result": "win"
  }
]
```

POST /reset
Clears the scoreboard for a user.

Request:

```json
{ "userId": "guest" }
```

Response:

```json
{ "ok": true }
```

---

## Frontend Tests

```bash
cd client
npm run test           # run once
npm run test:watch     # watch mode
```

Tests use Vitest + @testing-library/react + jest-dom and cover:

- Component layout/interaction (Pentagon, ResultView, History)
- App flow (load choices, play a round, random suggestion, reset)

---

## Useful Scripts

Client:

- `npm run dev` – Vite dev server
- `npm run build` – type-check + production build
- `npm run preview` – preview build
- `npm run lint` – ESLint
- `npm run test` / `npm run test:watch` – Vitest

Server:

- `npm run dev` – ts-node-dev (watch mode)
- `npm run build` – TypeScript build
- `npm start` – run compiled server

---

## Environment

Client (local dev only):

```
VITE_API_BASE=http://localhost:8080
```

In Docker, `VITE_API_BASE` is set to `/api` in the client image; Nginx proxies to the server.

Server:

- `PORT` (optional, defaults to 8080)

---

## Troubleshooting

- Windows + Docker: ensure WSL2 is installed/updated (`wsl --status`, `wsl --update`), then restart Docker Desktop.
- Port already in use: stop the conflicting process or change published ports in `docker-compose.yml`.
- CORS (local dev): make sure the client `.env` points to `http://localhost:8080`.

---

## Credits

- Game rules: http://www.samkass.com/theories/RPSSL.html
- Random number service: https://codechallenge.boohma.com/random
- Icons: SVGs included in `client/public/icons`
