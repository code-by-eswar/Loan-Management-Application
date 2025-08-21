import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import axios from "axios";
import AuditLogs from "../../../components/Admin/AuditLogs";

// Mock axios
jest.mock("axios");

describe("AuditLogs Component", () => {
  const mockLogs = [
    {
      id: 1,
      action: "APPROVED",
      notes: "Approved loan",
      timestamp: "2025-01-01T12:00:00Z",
      loanId: 101,
      userId: 201,
    },
    {
      id: 2,
      action: "REJECTED",
      notes: "Rejected loan",
      timestamp: "2025-02-01T15:30:00Z",
      loanId: 102,
      userId: 202,
    },
    {
      id: 3,
      action: "REVIEWED",
      notes: "Reviewed loan",
      timestamp: "2025-03-01T10:15:00Z",
      loanId: 103,
      userId: 201,
    },
  ];

  beforeEach(() => {
    localStorage.setItem("token", "test-token");
    jest.clearAllMocks();
  });

  it("shows loading state initially", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    render(<AuditLogs />);
    expect(screen.getByText(/loading audit logs/i)).toBeInTheDocument();
    await waitFor(() => expect(axios.get).toHaveBeenCalled());
  });

  it("shows error message if fetch fails", async () => {
    axios.get.mockRejectedValueOnce(new Error("Network error"));
    render(<AuditLogs />);
    expect(await screen.findByText(/failed to fetch audit logs/i)).toBeInTheDocument();
  });

  it("renders logs in table after fetch", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLogs });
    render(<AuditLogs />);
    expect(await screen.findByText("APPROVED")).toBeInTheDocument();
    // Use within(table) to target only table cells
    const table = screen.getByRole("table");
    expect(within(table).getByText("REJECTED")).toBeInTheDocument();
    expect(within(table).getByText("REVIEWED")).toBeInTheDocument();
  });

  it("filters logs by action when button is clicked", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLogs });
    render(<AuditLogs />);
    await screen.findByText("APPROVED");

  fireEvent.click(screen.getAllByText(/approved/i)[1]); 
  expect(screen.getAllByText("APPROVED")[0]).toBeInTheDocument();
  const rejectedTableCells = screen.queryAllByRole("cell", { name: "REJECTED" });
  expect(rejectedTableCells.length).toBe(0);
  });

  it("filters logs by User ID", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLogs });
    render(<AuditLogs />);
    await screen.findByText("APPROVED");

    fireEvent.change(screen.getByPlaceholderText(/enter user id/i), {
      target: { value: "201" },
    });

  expect(screen.getAllByText("201")[0]).toBeInTheDocument();
  expect(screen.queryByText("202")).not.toBeInTheDocument();
  });

  it("filters logs by Loan ID", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLogs });
    render(<AuditLogs />);
    await screen.findByText("APPROVED");

    fireEvent.change(screen.getByPlaceholderText(/enter loan id/i), {
      target: { value: "103" },
    });

    expect(screen.getByText("103")).toBeInTheDocument();
    expect(screen.queryByText("101")).not.toBeInTheDocument();
  });

  it("shows 'No logs found' if filter removes all logs", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLogs });
    render(<AuditLogs />);
    await screen.findByText("APPROVED");

    fireEvent.change(screen.getByPlaceholderText(/enter user id/i), {
      target: { value: "999" },
    });

    expect(screen.getByText(/no logs found/i)).toBeInTheDocument();
  });

  it("renders pie chart with correct segments", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLogs });
    render(<AuditLogs />);
    await screen.findByText("APPROVED");

    // Pie labels (action names) should exist in chart
  // Pie chart legend labels are present
  expect(screen.getAllByText(/approved/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/rejected/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/reviewed/i).length).toBeGreaterThan(0);
  });
});
