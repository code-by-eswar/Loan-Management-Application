import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders main header with LoanMS text", () => {
  render(<App />);
  // Use 'getAllByText' and check the first occurrence (the main header)
  const headerElements = screen.getAllByText(/LoanMS/i);
  expect(headerElements[0]).toBeInTheDocument();
});
