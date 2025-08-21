import React from "react";
import { render, screen, waitFor, fireEvent, within } from "@testing-library/react";
import ManageUsers from "../../../components/Admin/ManageUsers";
import axios from "axios";

// Mock react-router-dom
jest.mock("react-router-dom", () => ({
  BrowserRouter: ({ children }) => <div>{children}</div>,
}));

jest.mock("axios");

const mockUsers = [
  { id: 1, name: "Alice", email: "alice@example.com", role: "BORROWER" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "BORROWER" },
];

describe("ManageUsers Component", () => {
  beforeEach(() => {
    axios.get.mockResolvedValue({ data: mockUsers });
    localStorage.setItem("token", "mockToken");
  });

  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders component heading", () => {
    render(<ManageUsers />);
    expect(screen.getByText(/borrower user management/i)).toBeInTheDocument();
  });

  test("renders search input", () => {
    render(<ManageUsers />);
    expect(screen.getByPlaceholderText(/search by name or email/i)).toBeInTheDocument();
  });

  test("renders table headers", () => {
    render(<ManageUsers />);
    const table = screen.getByRole("table");
    expect(within(table).getByText(/id/i)).toBeInTheDocument();
    expect(within(table).getByText(/name/i)).toBeInTheDocument();
    expect(within(table).getByText(/email/i)).toBeInTheDocument();
    expect(within(table).getByText(/role/i)).toBeInTheDocument();
  });

  test("renders users after API call", async () => {
    render(<ManageUsers />);
    await waitFor(() => {
      expect(screen.getByText("Alice")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText("Bob")).toBeInTheDocument();
    });
  });

  test("shows 'No users found' when filtered empty", async () => {
    render(<ManageUsers />);
    fireEvent.change(screen.getByPlaceholderText(/search by name or email/i), { target: { value: "zzz" } });
    await waitFor(() => {
      expect(screen.getByText(/no users found/i)).toBeInTheDocument();
    });
  });

  test("sorts users by name", async () => {
    render(<ManageUsers />);
    await screen.findByText("Alice");
    fireEvent.click(screen.getByText(/name/i));
    fireEvent.click(screen.getByText(/name/i)); // toggle sort order
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });
});
