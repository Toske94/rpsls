import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";
import Pentagon from "./index";
import type { PentagonItem } from "./Pentagon.props";

// Simple stub icons for testing
const I = (id: string) => <div data-testid={id} />;

const items: PentagonItem[] = [
  { id: 1, name: "rock", icon: I("i-rock") },
  { id: 2, name: "paper", icon: I("i-paper") },
  { id: 3, name: "scissors", icon: I("i-scissors") },
  { id: 4, name: "lizard", icon: I("i-lizard") },
  { id: 5, name: "spock", icon: I("i-spock") },
];

test("renders five choice buttons by name", () => {
  const onPick = vi.fn();
  render(<Pentagon items={items} onPick={onPick} />);

  // Each button has title=name
  for (const it of items) {
    expect(screen.getByTitle(it.name)).toBeInTheDocument();
  }
});

test("RANDOM calls onSuggest and shows 'Try: ...', then onPick", async () => {
  const user = userEvent.setup();
  const onPick = vi.fn();
  const onSuggest = vi.fn().mockResolvedValue({ id: 3, name: "scissors" });

  render(<Pentagon items={items} onPick={onPick} onSuggest={onSuggest} />);

  await user.click(screen.getByRole("button", { name: /random/i }));
  expect(onSuggest).toHaveBeenCalled();

  // "Play suggested" button is aria-labeled "Play scissors"
  const tryBtn = await screen.findByRole("button", { name: /play scissors/i });
  await user.click(tryBtn);

  expect(onPick).toHaveBeenCalledWith(3);
});
