import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ApplyLoan from "../../../components/User/ApplyLoan";
import axios from "axios";

jest.mock("axios");

describe("ApplyLoan Component", () => {
  const mockProducts = [
    { id: 1, name: "Car Loan", interestRate: 7.5, tenureMonths: 24 },
    { id: 2, name: "Home Loan", interestRate: 6.5, tenureMonths: 120 },
  ];

  beforeEach(() => {
    localStorage.setItem("token", "fake-token");
    axios.get.mockResolvedValue({ data: mockProducts });
  });

  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  const fillForm = () => {
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: "1", name: "productId" },
    });

    fireEvent.change(screen.getAllByRole('spinbutton')[0], {
      target: { value: "10000", name: "amount" },
    });

    fireEvent.change(screen.getAllByRole('spinbutton')[1], {
      target: { value: "12", name: "termMonths" },
    });

    fireEvent.change(screen.getAllByRole('textbox')[0], {
      target: { value: "Car Purchase", name: "purpose" },
    });

    fireEvent.change(screen.getAllByRole('textbox')[1], {
      target: { value: "John Doe", name: "applicantName" },
    });

    fireEvent.change(screen.getAllByRole('textbox')[2], {
      target: { value: "9876543210", name: "phoneNumber" },
    });

    fireEvent.change(screen.getAllByRole('textbox')[3], {
      target: { value: "123456789012", name: "aadhaarNumber" },
    });

    fireEvent.change(screen.getAllByRole('textbox')[4], {
      target: { value: "ABCDE1234F", name: "panNumber" },
    });

    fireEvent.change(screen.getAllByRole('spinbutton')[2], {
      target: { value: "50000", name: "monthlyIncome" },
    });
  };

  test("renders heading and loads loan products", async () => {
    render(<ApplyLoan />);
    expect(screen.getByText(/Apply for a Loan/i)).toBeInTheDocument();

  await screen.findByText(/Car Loan/i);
  });

  test("shows validation errors for incorrect Aadhaar, PAN, and Phone", async () => {
    render(<ApplyLoan />);
  await screen.findByText(/Car Loan/i);

    fireEvent.change(screen.getAllByRole('textbox')[3], {
      target: { value: "123", name: "aadhaarNumber" },
    });
    expect(
      screen.getByText(/Aadhaar must be exactly 12 digits/i)
    ).toBeInTheDocument();

    fireEvent.change(screen.getAllByRole('textbox')[4], {
      target: { value: "1234", name: "panNumber" },
    });
    expect(
      screen.getByText(/PAN must be 10 characters/i)
    ).toBeInTheDocument();

    fireEvent.change(screen.getAllByRole('textbox')[2], {
      target: { value: "999", name: "phoneNumber" },
    });
    expect(
      screen.getByText(/Phone number must be exactly 10 digits/i)
    ).toBeInTheDocument();
  });

  test("shows validation error when term exceeds limit", async () => {
    render(<ApplyLoan />);
  await screen.findByText(/Car Loan/i);

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: "1", name: "productId" }, // Car Loan (max 24 months)
    });

    fireEvent.change(screen.getAllByRole('spinbutton')[1], {
      target: { value: "36", name: "termMonths" },
    });

    expect(
      await screen.findByText(/Max allowed term:\s*24\s*months/i)
    ).toBeInTheDocument();
  });

  test("submits successfully when all inputs are valid", async () => {
    axios.post.mockResolvedValueOnce({});
    render(<ApplyLoan />);
  await screen.findByText(/Car Loan/i);

  fillForm();

  fireEvent.click(screen.getByText(/Submit Application/i));

  await screen.findByText(/Loan application submitted successfully/i);
  });

  test("shows error message when API submission fails", async () => {
    axios.post.mockRejectedValueOnce(new Error("API Error"));
    render(<ApplyLoan />);
  await screen.findByText(/Car Loan/i);

  fillForm();

  fireEvent.click(screen.getByText(/Submit Application/i));

  await screen.findByText(/Failed to apply for loan/i);
  });
});
