import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { test, expect, vi } from "vitest";
import ResultView from "./index";

test("shows YOU WIN and triggers Play Again", async () => {
  const user = userEvent.setup();
  const onPlayAgain = vi.fn();

  render(
    <ResultView
      playerName="paper"
      computerName="rock"
      playerIcon={<div data-testid="p" />}
      computerIcon={<div data-testid="c" />}
      outcome="win"
      message="paper covers rock."
      onPlayAgain={onPlayAgain}
    />
  );

  expect(screen.getByText(/^you win$/i)).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /play again/i }));
  expect(onPlayAgain).toHaveBeenCalled();
});
