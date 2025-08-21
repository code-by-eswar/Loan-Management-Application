// PendingReviews.test.jsx
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import PendingReviews from "../../../components/Officer/PendingReviews";
import axios from "axios";

// Mock axios
jest.mock("axios");

describe("PendingReviews Component", () => {
  beforeEach(() => {
    localStorage.setItem("token", "fake-token");
    localStorage.setItem("officerEmail", "officer@test.com");
    jest.clearAllMocks();
  });

  test("renders loading state initially", () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    render(<PendingReviews />);
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  test("renders no pending approvals message", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    render(<PendingReviews />);
    expect(await screen.findByText(/No pending approvals found/i)).toBeInTheDocument();
  });

  test("renders pending loans in table", async () => {
    const loans = [
      {
        id: 1,
        applicantName: "John Doe",
        amount: 5000,
        termMonths: 12,
        purpose: "Medical",
        aadhaarNumber: "1234-5678-9012",
        panNumber: "ABCDE1234F",
        monthlyIncome: 20000,
        status: "PENDING",
      },
    ];
    axios.get.mockResolvedValueOnce({ data: loans });

    render(<PendingReviews />);

    expect(await screen.findByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("5000")).toBeInTheDocument();
    expect(screen.getByText("Medical")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Review/i })).toBeInTheDocument();
  });

  test("opens and closes review modal", async () => {
    const loans = [
      {
        id: 1,
        applicantName: "John Doe",
        amount: 5000,
        termMonths: 12,
        status: "PENDING",
      },
    ];
    axios.get.mockResolvedValueOnce({ data: loans });

    render(<PendingReviews />);
    fireEvent.click(await screen.findByRole("button", { name: /Review/i }));

    expect(await screen.findByText(/Review Loan #1/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Cancel/i }));
    await waitFor(() =>
      expect(screen.queryByText(/Review Loan #1/i)).not.toBeInTheDocument()
    );
  });

  test("requires remark before submitting", async () => {
    const loans = [{ id: 1, applicantName: "John", status: "PENDING" }];
    axios.get.mockResolvedValueOnce({ data: loans });

    render(<PendingReviews />);
    fireEvent.click(await screen.findByRole("button", { name: /Review/i }));

    fireEvent.click(screen.getByRole("button", { name: /Submit Review/i }));
    expect(await screen.findByText(/Remark is required/i)).toBeInTheDocument();
  });

  test("submits review successfully", async () => {
    const loans = [{ id: 1, applicantName: "John", status: "PENDING" }];
    axios.get.mockResolvedValueOnce({ data: loans }); // Initial fetch
    axios.put.mockResolvedValueOnce({}); // Submit review
    axios.get.mockResolvedValueOnce({ data: [] }); // Refresh after review

    render(<PendingReviews />);
    fireEvent.click(await screen.findByRole("button", { name: /Review/i }));

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "Looks good" } });

    fireEvent.click(screen.getByRole("button", { name: /Submit Review/i }));

    expect(await screen.findByText(/Review submitted successfully/i)).toBeInTheDocument();
  });

  test("shows error toast on review failure", async () => {
    const loans = [{ id: 1, applicantName: "John", status: "PENDING" }];
    axios.get.mockResolvedValueOnce({ data: loans });
    axios.put.mockRejectedValueOnce(new Error("Network error"));

    render(<PendingReviews />);
    fireEvent.click(await screen.findByRole("button", { name: /Review/i }));

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "Rejected due to risk" } });

    fireEvent.click(screen.getByRole("button", { name: /Submit Review/i }));

    expect(await screen.findByText(/Failed to submit review/i)).toBeInTheDocument();
  });
});
