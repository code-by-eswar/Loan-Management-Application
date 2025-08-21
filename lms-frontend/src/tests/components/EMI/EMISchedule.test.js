import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import EMISchedule from "../../../components/EMI/EMISchedule";
import { AuthContext } from "../../../context/AuthContext";

jest.mock("axios");

const renderWithAuth = (ui, { userId = "123" } = {}) => {
  return render(
    <AuthContext.Provider value={{ userId }}>{ui}</AuthContext.Provider>
  );
};

describe("EMISchedule Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.setItem("token", "fake-token");
  });

  test("renders loading state initially", () => {
    renderWithAuth(<EMISchedule />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  test("renders no EMI records if API returns empty", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    renderWithAuth(<EMISchedule />);

    await waitFor(() => {
      expect(screen.getByText(/No EMI records found/i)).toBeInTheDocument();
    });
  });

  test("renders EMI records from API", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, loanId: 101, dueDate: "2025-08-01", amount: 5000, status: "DUE" },
      ],
    });

    renderWithAuth(<EMISchedule />);

    await waitFor(() => {
      expect(screen.getByText("1")).toBeInTheDocument();
    });
    expect(screen.getByText("101")).toBeInTheDocument();
    expect(screen.getByText(/₹5,000.00/)).toBeInTheDocument();
    expect(screen.getByText(/DUE/)).toBeInTheDocument();
  });

  test("filters EMI records by Loan ID", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, loanId: 101, dueDate: "2025-08-01", amount: 5000, status: "DUE" },
        { id: 2, loanId: 202, dueDate: "2025-08-10", amount: 7000, status: "DUE" },
      ],
    });

    renderWithAuth(<EMISchedule />);
    await screen.findByText("101");

    fireEvent.change(screen.getByPlaceholderText(/Enter Loan ID/i), {
      target: { value: "202" },
    });

    expect(screen.queryByText("101")).not.toBeInTheDocument();
    expect(screen.getByText("202")).toBeInTheDocument();
  });

  test("marks EMI as paid when Make Payment is clicked", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, loanId: 101, dueDate: "2025-08-01", amount: 5000, status: "DUE" },
      ],
    });

    renderWithAuth(<EMISchedule />);
    await screen.findByText("101");

    const button = screen.getByRole("button", { name: /Make Payment/i });
    fireEvent.click(button);

    await waitFor(() => {
      const paidElements = screen.getAllByText(/Paid/i);
      expect(paidElements.length).toBeGreaterThan(0);
    });
    expect(screen.getByText(/Payment done/i)).toBeInTheDocument();
  });

  test("disables Make Payment if previous EMI is unpaid", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, loanId: 101, dueDate: "2025-08-01", amount: 5000, status: "DUE" },
        { id: 2, loanId: 101, dueDate: "2025-09-01", amount: 6000, status: "DUE" },
      ],
    });

    renderWithAuth(<EMISchedule />);
    // There are multiple '101' elements, so use getAllByText
    await waitFor(() => {
      const loanIdElements = screen.getAllByText("101");
      expect(loanIdElements.length).toBeGreaterThan(1);
    });

    const secondButton = screen.getAllByRole("button", { name: /Make Payment/i })[1];
    expect(secondButton).toBeDisabled();
  });

  test("pagination works correctly", async () => {
    const emis = Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      loanId: 200 + i,
      dueDate: "2025-08-01",
      amount: 1000,
      status: "DUE",
    }));

    axios.get.mockResolvedValueOnce({ data: emis });

    renderWithAuth(<EMISchedule />);
    await screen.findByText("1");

    // Page 1 should show EMI 1
    expect(screen.getByText("1")).toBeInTheDocument();

    // Go to next page
    fireEvent.click(screen.getByRole("button", { name: /Next/i }));

    await waitFor(() => {
      expect(screen.getByText("9")).toBeInTheDocument();
    });

    // Go back to previous page
    fireEvent.click(screen.getByRole("button", { name: /Previous/i }));
    await waitFor(() => {
      expect(screen.getByText("1")).toBeInTheDocument();
    });
  });

  test("renders overdue status correctly", async () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 5);

    axios.get.mockResolvedValueOnce({
      data: [
        { id: 1, loanId: 101, dueDate: pastDate.toISOString(), amount: 5000, status: "DUE" },
      ],
    });

    renderWithAuth(<EMISchedule />);
    await waitFor(() => {
      expect(screen.getByText(/OVERDUE/)).toBeInTheDocument();
    });
  });
});
