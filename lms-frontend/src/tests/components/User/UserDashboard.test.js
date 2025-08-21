import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import UserDashboard from "../../../components/User/UserDashboard";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";

// Mock ResizeObserver for chart components (Recharts)
global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Mock axios
jest.mock("axios");

// Mock useNavigate
const mockedNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockedNavigate,
}));

describe("UserDashboard", () => {
  const mockLoans = [
    { id: 1, status: "PENDING" },
    { id: 2, status: "APPROVED" },
    { id: 3, status: "REJECTED" },
  ];

  beforeEach(() => {
    localStorage.setItem("userName", "roshni");
    localStorage.setItem("token", "fake-token");
    axios.get.mockResolvedValue({ data: mockLoans });
  });

  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  const renderComponent = () =>
    render(
      <BrowserRouter>
        <UserDashboard />
      </BrowserRouter>
    );

  test("renders welcome message with capitalized user name", async () => {
    renderComponent();
    expect(await screen.findByText(/Welcome, Roshni!/i)).toBeInTheDocument();
  });

  test("renders loan status cards after fetching loans", async () => {
    renderComponent();
    await waitFor(() => {
      expect(screen.getByText("PENDING")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText("APPROVED")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByText("REJECTED")).toBeInTheDocument();
    });
    const statusCounts = screen.getAllByText("1");
    expect(statusCounts.length).toBeGreaterThan(1);
  });

  test("dropdown opens and navigates to profile", async () => {
    renderComponent();
    const dropdownButton = screen.getByText("Roshni");
    fireEvent.click(dropdownButton);

    const profileButton = await screen.findByText("Profile");
    expect(profileButton).toBeInTheDocument();

    fireEvent.click(profileButton);
    expect(mockedNavigate).toHaveBeenCalledWith("/profile");
  });

  test("logout clears localStorage and navigates to /login", async () => {
    renderComponent();
    const dropdownButton = screen.getByText("Roshni");
    fireEvent.click(dropdownButton);

    const logoutButton = await screen.findByText("Logout");
    fireEvent.click(logoutButton);

    expect(localStorage.getItem("token")).toBeNull();
    expect(mockedNavigate).toHaveBeenCalledWith("/login");
  });

  test("switches tabs correctly", async () => {
    renderComponent();

    const applyLoanTab = screen.getByText("Apply Loan");
    fireEvent.click(applyLoanTab);
    expect(await screen.findByText(/Apply Loan/i)).toBeInTheDocument();

  const loanStatusTab = screen.getByText("Loan Status");
  fireEvent.click(loanStatusTab);
  });
});
