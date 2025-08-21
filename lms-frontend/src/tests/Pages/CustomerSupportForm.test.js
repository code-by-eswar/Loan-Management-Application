import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import CustomerSupportForm from "../../pages/CustomerSupportForm";

jest.mock("axios");

// Utility to render with Router
const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("CustomerSupportForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  test("renders navbar links", () => {
    renderWithRouter(<CustomerSupportForm />);
    expect(screen.getByText(/LoanMS/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Support/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Login\/Signup/i })).toBeInTheDocument();
  });

  test("renders form inputs and submit button", () => {
    renderWithRouter(<CustomerSupportForm />);
    expect(screen.getByPlaceholderText(/Your full name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter 10-digit mobile number/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/you@example.com/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/How can we help you/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Submit/i })).toBeInTheDocument();
  });

  test("updates input values on change", () => {
    renderWithRouter(<CustomerSupportForm />);
    const nameInput = screen.getByPlaceholderText(/Your full name/i);
    const mobileInput = screen.getByPlaceholderText(/Enter 10-digit mobile number/i);
    const emailInput = screen.getByPlaceholderText(/you@example.com/i);
    const queryInput = screen.getByPlaceholderText(/How can we help you/i);

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(mobileInput, { target: { value: "1234567890" } });
    fireEvent.change(emailInput, { target: { value: "john@example.com" } });
    fireEvent.change(queryInput, { target: { value: "Need help" } });

    expect(nameInput.value).toBe("John Doe");
    expect(mobileInput.value).toBe("1234567890");
    expect(emailInput.value).toBe("john@example.com");
    expect(queryInput.value).toBe("Need help");
  });

  test("shows validation error if inputs are invalid", async () => {
    renderWithRouter(<CustomerSupportForm />);
    const submitBtn = screen.getByRole("button", { name: /Submit/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/Please fix/i)).toBeInTheDocument();
    expect(screen.getByText(/Name, Mobile \(10 digits only\), Email/i)).toBeInTheDocument();
  });

  test("submits form successfully and shows success toast", async () => {
    axios.post.mockResolvedValueOnce({ data: {} });

    renderWithRouter(<CustomerSupportForm />);
    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), { target: { value: "Jane" } });
    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), { target: { value: "jane@example.com" } });

    fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

    expect(await screen.findByText(/We’ll get back to you/i)).toBeInTheDocument();
  });

  test("handles API error and shows failure toast", async () => {
    axios.post.mockRejectedValueOnce(new Error("Network error"));

    renderWithRouter(<CustomerSupportForm />);
    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), { target: { value: "Jane" } });
    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), { target: { value: "jane@example.com" } });

    fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

    expect(await screen.findByText(/Submission failed/i)).toBeInTheDocument();
  });

  test("toast auto-dismisses after 4 seconds", async () => {
    axios.post.mockResolvedValueOnce({ data: {} });

    renderWithRouter(<CustomerSupportForm />);
    fireEvent.change(screen.getByPlaceholderText(/Your full name/i), { target: { value: "Jane" } });
    fireEvent.change(screen.getByPlaceholderText(/Enter 10-digit mobile number/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), { target: { value: "jane@example.com" } });

    fireEvent.click(screen.getByRole("button", { name: /Submit/i }));

    const toastMsg = await screen.findByText(/We’ll get back to you/i);
    expect(toastMsg).toBeInTheDocument();

    jest.advanceTimersByTime(4000);

    await waitFor(() =>
      expect(toastMsg).not.toBeInTheDocument()
    );
  });
});
