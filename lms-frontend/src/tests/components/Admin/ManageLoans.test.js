import React from "react";
import { render, screen, fireEvent, waitFor,within } from "@testing-library/react";
import AdminLoanManager from "../../../components/Admin/ManageLoans";
import axios from "axios";

jest.mock("axios");

const mockLoans = [
  { id: 101, name: "Home Loan", interestRate: 7.5, tenureMonths: 20, minAmount: 5000, maxAmount: 2000000 },
  { id: 102, name: "Car Loan", interestRate: 9.2, tenureMonths: 7, minAmount: 2000, maxAmount: 1500000 },
];

describe("AdminLoanManager Component", () => {
  beforeEach(() => {
    axios.get.mockResolvedValue({ data: mockLoans });
    localStorage.setItem("token", "mockToken");
  });

  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders loan products table", async () => {
    render(<AdminLoanManager />);
    await waitFor(() => {
      expect(screen.getByText("Home Loan")).toBeInTheDocument();
      expect(screen.getByText("Car Loan")).toBeInTheDocument();
    });
  });

  test("can type into the form fields", async () => {
    render(<AdminLoanManager />);
    fireEvent.change(screen.getByPlaceholderText(/Loan Name/i), { target: { value: "Test Loan" } });
    fireEvent.change(screen.getByPlaceholderText(/Interest Rate/i), { target: { value: "10" } });
    fireEvent.change(screen.getByPlaceholderText(/Tenure/i), { target: { value: "12" } });
    fireEvent.change(screen.getByPlaceholderText(/Min Amount/i), { target: { value: "5000" } });
    fireEvent.change(screen.getByPlaceholderText(/Max Amount/i), { target: { value: "10000" } });

    expect(screen.getByPlaceholderText(/Loan Name/i).value).toBe("Test Loan");
    expect(screen.getByPlaceholderText(/Interest Rate/i).value).toBe("10");
    expect(screen.getByPlaceholderText(/Tenure/i).value).toBe("12");
    expect(screen.getByPlaceholderText(/Min Amount/i).value).toBe("5000");
    expect(screen.getByPlaceholderText(/Max Amount/i).value).toBe("10000");
  });


  test("can add a new loan product", async () => {
    render(<AdminLoanManager />);
    fireEvent.change(screen.getByPlaceholderText(/Loan Name/i), { target: { value: "Test Loan" } });
    fireEvent.change(screen.getByPlaceholderText(/Interest Rate/i), { target: { value: "9" } });
    fireEvent.change(screen.getByPlaceholderText(/Tenure/i), { target: { value: "24" } });
    fireEvent.change(screen.getByPlaceholderText(/Min Amount/i), { target: { value: "5000" } });
    fireEvent.change(screen.getByPlaceholderText(/Max Amount/i), { target: { value: "100000" } });

    axios.post.mockResolvedValue({ data: {} });

    fireEvent.click(screen.getByText(/Add Product/i));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalled();
    });
  });

  test("can edit a loan product", async () => {
    render(<AdminLoanManager />);
    await waitFor(() => screen.getByText("Home Loan"));

    fireEvent.click(screen.getAllByText(/Edit/i)[0]);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Loan Name/i).value).toBe("Home Loan");
    });

    fireEvent.change(screen.getByPlaceholderText(/Loan Name/i), { target: { value: "Home Loan Edited" } });
    axios.put.mockResolvedValue({ data: {} });
    fireEvent.click(screen.getByText(/Update Product/i));

    await waitFor(() => {
      expect(axios.put).toHaveBeenCalled();
    });
  });

test("can delete a loan product", async () => {
  render(<AdminLoanManager />);
  await waitFor(() => screen.getByText("Home Loan"));

  fireEvent.click(screen.getAllByText(/Delete/i)[0]); // click first row's delete

  await waitFor(() => screen.getByText(/Confirm Deletion/i));

  axios.delete.mockResolvedValue({ data: {} });

  // Scoped click inside modal
  const modal = screen.getByText(/Confirm Deletion/i).closest("div");
  const deleteBtn = within(modal).getByText(/^Delete$/i);
  fireEvent.click(deleteBtn);

  await waitFor(() => {
    expect(axios.delete).toHaveBeenCalled();
  });
});

  test("search/filter works", async () => {
    render(<AdminLoanManager />);
    await waitFor(() => screen.getByText("Home Loan"));

    const searchInput = screen.getByPlaceholderText(/Filter by Name/i);
    fireEvent.change(searchInput, { target: { value: "Car" } });

    await waitFor(() => {
      expect(screen.getByText(/Car Loan/i)).toBeInTheDocument();
      expect(screen.queryByText(/Home Loan/i)).toBeNull();
    });
  });
});
