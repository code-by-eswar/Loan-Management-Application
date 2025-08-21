import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TotalLoanApplications from "../../../components/Officer/TotalLoanApplications";
import axios from "axios";

jest.mock("axios");

describe("TotalLoanApplications", () => {
  const mockLoans = [
    {
      id: 1,
      applicantName: "Alice",
      amount: 10000,
      termMonths: 12,
      purpose: "Education",
      status: "APPROVED",
    },
    {
      id: 2,
      user: { name: "Bob" },
      amount: 5000,
      termMonths: 6,
      purpose: "Business",
      status: "PENDING",
    },
    {
      id: 3,
      applicantName: "Charlie",
      amount: 8000,
      termMonths: 10,
      purpose: "Medical",
      status: "REJECTED",
    },
  ];

  beforeAll(() => {
    global.URL.revokeObjectURL = jest.fn();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders loading state", async () => {
    axios.get.mockImplementation(() => new Promise(() => {})); 
    render(<TotalLoanApplications />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  test("renders empty state", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    render(<TotalLoanApplications />);
    expect(await screen.findByText(/No loan applications found/i)).toBeInTheDocument();
  });

  test("renders loan applications correctly", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<TotalLoanApplications />);

    expect(await screen.findByText("Alice")).toBeInTheDocument();
    expect(await screen.findByText("Bob")).toBeInTheDocument();
    expect(await screen.findByText("Charlie")).toBeInTheDocument();
  });

  test("filters loan applications by search term", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<TotalLoanApplications />);

    expect(await screen.findByText("Alice")).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search by applicant name/i);
    fireEvent.change(searchInput, { target: { value: "Bob" } });

    expect(await screen.findByText("Bob")).toBeInTheDocument();
    expect(screen.queryByText("Alice")).not.toBeInTheDocument();
  });

  test("filters loan applications by status", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<TotalLoanApplications />);

    const filterSelect = screen.getByRole("combobox");
    fireEvent.change(filterSelect, { target: { value: "APPROVED" } });

    expect(await screen.findByText("Alice")).toBeInTheDocument();
    expect(screen.queryByText("Bob")).not.toBeInTheDocument();
    expect(screen.queryByText("Charlie")).not.toBeInTheDocument();
  });

  test("downloads CSV when button is clicked", async () => {
    axios.get.mockResolvedValueOnce({ data: mockLoans });
    render(<TotalLoanApplications />);

    expect(await screen.findByText("Alice")).toBeInTheDocument();

    // Mock createObjectURL
    const createObjectURLMock = jest.fn();
    global.URL.createObjectURL = createObjectURLMock;

    const downloadButton = screen.getByText(/Download CSV/i);
    fireEvent.click(downloadButton);

    expect(createObjectURLMock).toHaveBeenCalled();
  });
});
