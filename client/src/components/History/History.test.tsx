import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";
import History from "./index";
import type { HistoryRow, Result } from "@/types/domain";

const makeRow = (
  id: string,
  player: number,
  computer: number,
  result: Result
): HistoryRow => ({
  id,
  at: 1710000000000,
  player,
  computer,
  result,
});

const nameOf = (id: number) =>
  (({ 1: "rock", 2: "paper", 3: "scissors", 4: "lizard", 5: "spock" } as const)[
    id
  ]!);

test("renders mapped names instead of numeric ids", () => {
  const rows = [makeRow("r1", 2, 1, "win")]; // paper vs rock

  render(<History rows={rows} onReset={() => {}} nameOf={nameOf} />);

  // Assert on the whole <li> content (handles nested spans nicely)
  const li = screen.getByRole("listitem");
  expect(li).toHaveTextContent(/you\s*paper\s*vs\s*cpu\s*rock/i);
  expect(li).toHaveTextContent(/win/i);
});

test("clicking Reset calls onReset", async () => {
  const user = userEvent.setup();
  const onReset = vi.fn();

  render(
    <History
      rows={[makeRow("r1", 3, 2, "lose")]}
      onReset={onReset}
      nameOf={nameOf}
    />
  );

  await user.click(screen.getByRole("button", { name: /reset/i }));
  expect(onReset).toHaveBeenCalledTimes(1);
});

test("shows empty message when there are no rows", () => {
  render(<History rows={[]} onReset={() => {}} nameOf={nameOf} />);
  expect(screen.getByText(/no rounds yet/i)).toBeInTheDocument();
});
