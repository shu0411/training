import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Game from "./App.jsx";

function squares(container) {
  return Array.from(container.querySelectorAll("button.square"));
}

describe("三目並べ", () => {
  it("9マスの盤面と最初の手番が表示される", () => {
    const { container } = render(<Game />);
    expect(squares(container)).toHaveLength(9);
    expect(screen.getByText("Next player: X")).toBeTruthy();
  });

  it("マスを押すとXが入り、手番がOに変わる", () => {
    const { container } = render(<Game />);
    fireEvent.click(squares(container)[0]);
    expect(squares(container)[0].textContent).toBe("X");
    expect(screen.getByText("Next player: O")).toBeTruthy();
  });

  it("3つそろうと勝者が表示される", () => {
    const { container } = render(<Game />);
    // X: 0, 1, 2 / O: 3, 4
    for (const i of [0, 3, 1, 4, 2]) {
      fireEvent.click(squares(container)[i]);
    }
    expect(screen.getByText("Winner: X")).toBeTruthy();
  });
});
