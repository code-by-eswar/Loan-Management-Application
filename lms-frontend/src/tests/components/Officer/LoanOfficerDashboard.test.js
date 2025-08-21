import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import LoanOfficerDashboard from "../../../components/Officer/LoanOfficerDashboard";

// Mock children components
jest.mock("../../../components/Officer/TotalLoanApplications", () => () => <div>MockTotalLoanApplications</div>);
jest.mock("../../../components/Officer/PendingReviews", () => () => <div>MockPendingReviews</div>);
jest.mock("../../../components/Officer/VerifiedApplications", () => () => <div>MockVerifiedApplications</div>);
jest.mock("../../../components/Officer/Analytics", () => () => <div>MockAnalytics</div>);

// Mock react-router-dom's useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("LoanOfficerDashboard", () => {
  beforeEach(() => {
    localStorage.clear();
    mockNavigate.mockReset();
  });

  it("renders welcome banner with default officer name", () => {
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    expect(screen.getByText(/Welcome, Officer!/i)).toBeInTheDocument();
    expect(screen.getByText("MockAnalytics")).toBeInTheDocument();
  });

  it("capitalizes userName from localStorage", () => {
    localStorage.setItem("userName", "john");
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    expect(screen.getByText(/Welcome, John!/i)).toBeInTheDocument();
  });

  it("toggles dropdown menu on button click", () => {
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    const avatarButton = screen.getByRole("button", { name: /Officer/i });
    fireEvent.click(avatarButton);

    expect(screen.getByText(/Profile/i)).toBeInTheDocument();
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();

    fireEvent.click(avatarButton); // close dropdown
    expect(screen.queryByText(/Profile/i)).not.toBeInTheDocument();
  });

  it("navigates to profile when profile is clicked", () => {
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    const avatarButton = screen.getByRole("button", { name: /Officer/i });
    fireEvent.click(avatarButton);

    fireEvent.click(screen.getByText(/Profile/i));
    expect(mockNavigate).toHaveBeenCalledWith("/profile");
  });

  it("clears token and navigates to / on logout", () => {
    localStorage.setItem("token", "abc123");

    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    const avatarButton = screen.getByRole("button", { name: /Officer/i });
    fireEvent.click(avatarButton);

    fireEvent.click(screen.getByText(/Logout/i));

    expect(localStorage.getItem("token")).toBeNull();
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  it("renders Total Loan Applications when clicked in sidebar", () => {
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Total Loan Applications/i }));
    expect(screen.getByText("MockTotalLoanApplications")).toBeInTheDocument();
  });

  it("renders Pending Reviews when clicked in sidebar", () => {
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Pending Reviews/i }));
    expect(screen.getByText("MockPendingReviews")).toBeInTheDocument();
  });

  it("renders Verified Applications when clicked in sidebar", () => {
    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Verified Applications/i }));
    expect(screen.getByText("MockVerifiedApplications")).toBeInTheDocument();
  });

  it("dispatches custom event when Analytics is selected (via Dashboard)", () => {
    const dispatchSpy = jest.spyOn(window, "dispatchEvent");

    render(
      <MemoryRouter>
        <LoanOfficerDashboard />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /Dashboard/i }));

    expect(dispatchSpy).toHaveBeenCalledWith(expect.any(Event));
    expect(dispatchSpy.mock.calls[0][0].type).toBe("officer-analytics-refresh");
  });

  test('dummy test', () => {
    expect(true).toBe(true);
  });
});
