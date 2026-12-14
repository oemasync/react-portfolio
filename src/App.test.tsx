import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

test("renders portfolio hero and sections", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
  expect(screen.getAllByText("Omar Minaya").length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Full Stack Developer/i).length).toBeGreaterThan(0);
});
