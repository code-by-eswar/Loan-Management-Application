import React from "react";
import { render, screen } from "@testing-library/react";
import AdminDashboard from "../../../components/Admin/AdminDashboard";

// Mock react-router-dom
jest.mock("react-router-dom", () => ({
  BrowserRouter: ({ children }) => <div>{children}</div>,
  Routes: ({ children }) => <div>{children}</div>,
  Route: ({ children }) => <div>{children}</div>,
  Link: ({ children }) => <div>{children}</div>,
  useNavigate: () => jest.fn(),
  useParams: () => ({ section: "Dashboard" }),
}));

describe("AdminDashboard Component", () => {
  test("renders dashboard sidebar label", () => {
    render(<AdminDashboard />);
    expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
  });

  test("renders navbar title", () => {
    render(<AdminDashboard />);
    expect(screen.getByText(/loanms/i)).toBeInTheDocument();
  });
test("renders total loans count box", async () => {
  render(<AdminDashboard />);
  expect(await screen.findByText(/total loans/i)).toBeInTheDocument();
});

});
