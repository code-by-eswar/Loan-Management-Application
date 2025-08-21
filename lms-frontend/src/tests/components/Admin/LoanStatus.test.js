import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoanStatus from "../../../components/Admin/LoanStatus";
import axios from "axios";

// Mock axios
jest.mock("axios");

describe("LoanStatus Component", () => {
  beforeAll(() => {
    if (!URL.createObjectURL) {
      URL.createObjectURL = jest.fn(() => "blob:test");
    }
    if (!URL.revokeObjectURL) {
      URL.revokeObjectURL = jest.fn();
    }
  });

  const mockLoans = [
    {
      id: 1,
      amount: 5000,
      status: "APPROVED",
      user: { id: "101", name: "Alice" },
      product: { name: "Personal Loan" },
      officerRemark: "Looks good",
      reviewedBy: { name: "Officer1" },
      purpose: "Business",
      createdAt: "2025-01-10T00:00:00.000Z"
    },
    {
      id: 2,
      amount: 2000,
      status: "REVIEWED",
      user: { id: "102", name: "Bob" },
      product: { name: "Car Loan" },
      officerRemark: "Needs check",
      reviewedBy: { name: "Officer2" },
      purpose: "Car Purchase",
      createdAt: "2025-02-10T00:00:00.000Z"
    }
  ];
  beforeEach(() => {
    localStorage.setItem("token", "test-token");
    jest.clearAllMocks();
  });

  it("renders loading state initially", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    render(<LoanStatus />);
    expect(screen.getByText(/loading loans/i)).toBeInTheDocument();
    await waitFor(() => expect(axios.get).toHaveBeenCalled());
  });

  it("renders error toast on fetch failure", async () => {
    axios.get.mockRejectedValueOnce(new Error("Network error"));
    render(<LoanStatus />);
    expect(await screen.findByText(/failed to load loans/i)).toBeInTheDocument();
  });

  it("renders loans in table after fetch", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<LoanStatus />);
    expect(await screen.findByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
    expect(screen.getByText("APPROVED")).toBeInTheDocument();
    expect(screen.getByText("REVIEWED")).toBeInTheDocument();
  });

  it("filters loans by User ID", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<LoanStatus />);
    await screen.findByText("Alice");

    fireEvent.change(screen.getByPlaceholderText(/filter by user id/i), {
      target: { value: "101" },
    });

    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.queryByText("Bob")).not.toBeInTheDocument();
  });

  it("filters loans by Status", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<LoanStatus />);
    await screen.findByText("Alice");

    fireEvent.change(screen.getByDisplayValue("All Statuses"), {
      target: { value: "APPROVED" },
    });

    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.queryByText("Bob")).not.toBeInTheDocument();
  });

  it("calls approve endpoint when Approve is clicked", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    axios.put.mockResolvedValueOnce({ data: "Loan approved" });

    render(<LoanStatus />);
    await screen.findByText("Bob"); // REVEIWED loan

    const approveBtn = screen.getAllByText("Approve")[1];
    fireEvent.click(approveBtn);

    await waitFor(() =>
      expect(axios.put).toHaveBeenCalledWith(
        expect.stringContaining("/approve/2"),
        {},
        expect.any(Object)
      )
    );
  });

  it("calls reject endpoint when Reject is clicked", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    axios.put.mockResolvedValueOnce({ data: "Loan rejected" });

    render(<LoanStatus />);
    await screen.findByText("Bob"); // REVIEWED loan

    const rejectBtn = screen.getAllByText("Reject")[1];
    fireEvent.click(rejectBtn);

    await waitFor(() =>
      expect(axios.put).toHaveBeenCalledWith(
        expect.stringContaining("/reject/2"),
        {},
        expect.any(Object)
      )
    );
  });

  it("triggers CSV download on button click", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<LoanStatus />);
    await screen.findByText("Alice");

    const createObjectURLSpy = jest
      .spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:test");

    const downloadBtn = screen.getByText(/download csv/i);
    fireEvent.click(downloadBtn);

    expect(createObjectURLSpy).toHaveBeenCalled();
    createObjectURLSpy.mockRestore();
  });
});
