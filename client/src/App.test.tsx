// src/App.test.tsx
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  describe,
  test,
  beforeEach,
  afterEach,
  expect,
  vi,
  type Mock,
} from "vitest";

vi.mock("@/services/api", () => ({
  getChoices: vi.fn(),
  getHistory: vi.fn(),
  play: vi.fn(),
  reset: vi.fn(),
  getRandomChoice: vi.fn(),
}));

import * as api from "@/services/api";
import App from "./App";

type ApiModule = typeof import("@/services/api");
type MockedApi = {
  [K in keyof ApiModule]: ApiModule[K] extends (...a: any[]) => any
    ? Mock
    : ApiModule[K];
};
const mApi = api as unknown as MockedApi;

const choices = [
  { id: 1, name: "rock" as const },
  { id: 2, name: "paper" as const },
  { id: 3, name: "scissors" as const },
  { id: 4, name: "lizard" as const },
  { id: 5, name: "spock" as const },
];

describe("<App />", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mApi.getChoices.mockResolvedValue(choices);
    mApi.getHistory.mockResolvedValue([]);
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  test("loads choices, lets you play a round, shows result and play-again", async () => {
    mApi.play.mockResolvedValue({
      results: "win",
      player: 1,
      computer: 4,
    });

    render(<App />);

    const user = userEvent.setup();
    const rockBtn = await screen.findByRole("button", { name: /rock/i });
    await user.click(rockBtn);

    expect(await screen.findByText(/^you win$/i)).toBeInTheDocument();
    expect(screen.getByText(/^rock$/i)).toBeInTheDocument();
    expect(screen.getByText(/^lizard$/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /play again/i }));
    await screen.findByRole("button", { name: /rock/i });
  });

  test("RANDOM uses backend suggestion then plays suggested choice", async () => {
    mApi.getRandomChoice.mockResolvedValue({ id: 2, name: "paper" });
    mApi.play.mockResolvedValue({ results: "tie", player: 2, computer: 2 });

    render(<App />);

    const user = userEvent.setup();
    await screen.findByRole("button", { name: /rock/i });
    await user.click(screen.getByRole("button", { name: /random/i }));

    const playSuggested = await screen.findByRole("button", {
      name: /play\s+paper/i,
    });
    await user.click(playSuggested);

    expect(await screen.findByText(/^it's a tie$/i)).toBeInTheDocument();
    expect(mApi.play).toHaveBeenCalledWith(2, "guest");
  });

  test("Reset clears history list", async () => {
    mApi.getHistory.mockResolvedValueOnce([
      {
        id: "r1",
        at: 1710000000000,
        player: 3,
        computer: 2,
        result: "lose",
        userId: "guest",
      },
    ]);
    mApi.reset.mockResolvedValue({ ok: true });

    render(<App />);

    await screen.findByText(/recent history/i);

    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /reset/i }));

    await waitFor(() =>
      expect(screen.getByText(/no rounds yet/i)).toBeInTheDocument()
    );

    expect(mApi.reset).toHaveBeenCalledWith("guest");
  });
});
