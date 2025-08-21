import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LoanStatus from "../../../components/User/LoanStatus";
import axios from "axios";
import { ToastContainer } from "react-toastify";

// Mock ResizeObserver for chart components (Recharts)
global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

jest.mock("axios");

describe("LoanStatus Component", () => {
  const mockLoans = [
    {
      loanId: 1,
      status: "PENDING",
      productName: "Car Loan",
      amount: 500000,
      termMonths: 24,
      interestRate: 7.5,
      purpose: "Car Purchase",
      createdAt: "2025-08-18T10:00:00Z",
    },
    {
      loanId: 2,
      status: "APPROVED",
      productName: "Home Loan",
      amount: 2000000,
      termMonths: 120,
      interestRate: 6.5,
      purpose: "Home Purchase",
      createdAt: "2025-08-10T10:00:00Z",
    },
  ];

  beforeEach(() => {
    localStorage.setItem("token", "fake-token");
    axios.get.mockImplementation((url) => {
      // Always return an array for loans endpoint
      if (url.includes("/api/user/loans")) {
        return Promise.resolve({ data: Array.isArray(mockLoans) ? mockLoans : [] });
      }
      // For other endpoints, return a blob or default
      return Promise.resolve({ data: new Blob(["pdf content"], { type: "application/pdf" }) });
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  const renderComponent = () =>
    render(
      <>
        <LoanStatus />
        <ToastContainer />
      </>
    );

  test("renders LoanStatus heading and loan table", async () => {
    renderComponent();
    expect(screen.getByText(/Your Loan Applications/i)).toBeInTheDocument();
    // Wait for loans to load
  await screen.findByText("Car Loan");
  await screen.findByText("Home Loan");
  });

  test("filters loans by status when button clicked", async () => {
    renderComponent();
  await screen.findByText("Car Loan");

    // Click PENDING filter
    fireEvent.click(screen.getByText("Pending"));
    expect(screen.getByText("Car Loan")).toBeInTheDocument();
    expect(screen.queryByText("Home Loan")).not.toBeInTheDocument();

    // Click APPROVED filter
    fireEvent.click(screen.getByText("Approved"));
    expect(screen.getByText("Home Loan")).toBeInTheDocument();
    expect(screen.queryByText("Car Loan")).not.toBeInTheDocument();
  });

  test("shows toast error when downloading non-approved loan", async () => {
    renderComponent();
  await screen.findByText("Car Loan");

    const downloadButton = screen.getAllByText("Download")[0]; // PENDING loan
    fireEvent.click(downloadButton);

    await waitFor(() => {
      expect(
        screen.getByText(/Unable to download because your loan is not yet sanctioned/i)
      ).toBeInTheDocument();
    });
  });

  test("attempts to download approved loan", async () => {
    const mockBlob = new Blob(["pdf content"], { type: "application/pdf" });
    axios.get.mockImplementation((url) => {
      if (url.includes("/api/user/loans")) {
        return Promise.resolve({ data: Array.isArray(mockLoans) ? mockLoans : [] });
      }
      return Promise.resolve({ data: mockBlob });
    });

    // Mock URL.createObjectURL
    const createObjectURLMock = jest.fn(() => "blob:mock-url");
    global.URL.createObjectURL = createObjectURLMock;

    renderComponent();
    await screen.findByText("Home Loan");

    const downloadButton = screen.getAllByText("Download")[1]; // APPROVED loan
    fireEvent.click(downloadButton);

    await waitFor(() => {
      expect(createObjectURLMock).toHaveBeenCalled();
    });
  });

  test("shows message when no loans match filter", async () => {
    renderComponent();
  await screen.findByText("Car Loan");

    // Click REJECTED filter (none exist)
    fireEvent.click(screen.getByText("Rejected"));
    expect(
      screen.getByText(/No loans found for selected status/i)
    ).toBeInTheDocument();
  });
});
