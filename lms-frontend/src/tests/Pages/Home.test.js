import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter, MemoryRouter } from "react-router-dom";
import Home from "../../pages/Home"; 

// Utility wrapper for Router
const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

beforeAll(() => {
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

describe("Home Component", () => {
  test("renders navbar with LoanMS brand and navigation links", () => {
    renderWithRouter(<Home />);
    // There are multiple LoanMS elements, so use getAllByText
    const brandElements = screen.getAllByText(/LoanMS/i);
    expect(brandElements.length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Home/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Support/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Login\/Signup/i })).toBeInTheDocument();
  });

  test("renders hero section with main heading and buttons", () => {
    renderWithRouter(<Home />);
    expect(
      screen.getByRole("heading", { name: /Manage Your Loans Effortlessly/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Get Started/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Login$/i })).toBeInTheDocument();
  });

  test("renders features section", () => {
    renderWithRouter(<Home />);
    // There are multiple 'Apply for Loan' elements, so use getAllByText
    const applyElements = screen.getAllByText(/Apply for Loan/i);
    expect(applyElements.length).toBeGreaterThan(0);
    expect(screen.getByText(/Track EMIs/i)).toBeInTheDocument();
    expect(screen.getByText(/Secure Access/i)).toBeInTheDocument();
  });

  test("renders loan product buttons", () => {
    renderWithRouter(<Home />);
    expect(screen.getByRole("button", { name: /Personal Loan/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Home Loan/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Business Loan/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Education Loan/i })).toBeInTheDocument();
  });

  test("shows calculator after selecting a loan type", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    // Simulate selecting a loan type
    fireEvent.click(screen.getByRole("button", { name: /Personal Loan/i }));

    expect(screen.getByText(/Min Amount/i)).toBeInTheDocument();
    expect(screen.getByText(/Max Amount/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Interest Rate/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Tenure Range/i)).toBeInTheDocument();
  });

  test("updates loan amount and tenure inputs correctly", async () => {
    renderWithRouter(<Home />);
    fireEvent.click(screen.getByRole("button", { name: /Personal Loan/i }));

    const amountInput = await screen.findByLabelText(/Loan amount/i);
    const tenureInput = await screen.findByLabelText(/Tenure in months/i);

    fireEvent.change(amountInput, { target: { value: "100000" } });
    fireEvent.change(tenureInput, { target: { value: "24" } });

    expect(amountInput.value).toBe("100000");
    expect(tenureInput.value).toBe("24");
  });

  test("calculates EMI and displays repayment summary", async () => {
    renderWithRouter(<Home />);
    fireEvent.click(screen.getByRole("button", { name: /Personal Loan/i }));

    const amountInput = await screen.findByLabelText(/Loan amount/i);
    const tenureInput = await screen.findByLabelText(/Tenure in months/i);

    fireEvent.change(amountInput, { target: { value: "100000" } });
    fireEvent.change(tenureInput, { target: { value: "12" } });

    await waitFor(() => {
      expect(screen.getByText(/Monthly EMI/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/Total Interest/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Payable/i)).toBeInTheDocument();
  });

  test("renders footer with contact info", () => {
    renderWithRouter(<Home />);
    expect(screen.getByText(/support@loanms.com/i)).toBeInTheDocument();
  });

  test("navbar contains multiple instances of LoanMS brand", () => {
    renderWithRouter(<Home />);
    const brandElements = screen.getAllByText(/LoanMS/i);
    expect(brandElements.length).toBeGreaterThan(0);
  });

  test("features section contains multiple instances of 'Apply for Loan' text", () => {
    renderWithRouter(<Home />);
    const featureHeadings = screen.getAllByText(/Apply for Loan/i);
    expect(featureHeadings.length).toBeGreaterThan(0);
  });
});
