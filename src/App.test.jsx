import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App.jsx";

describe("React Demo App", () => {
  it("renders the app heading", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /react demo app/i })
    ).toBeInTheDocument();
  });

  it("starts the counter at zero", () => {
    render(<App />);
    expect(screen.getByLabelText(/click count/i)).toHaveTextContent("0");
  });

  it("increases the counter when the button is clicked", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /click me/i }));
    expect(screen.getByLabelText(/click count/i)).toHaveTextContent("1");
  });
});