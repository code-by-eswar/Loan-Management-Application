import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import Profile from "../../pages/Profile";

jest.mock("axios");

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderWithRouter = (ui) => render(<BrowserRouter>{ui}</BrowserRouter>);

describe("Profile Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    localStorage.setItem("token", "fake-token");
    localStorage.setItem("userName", "TestUser");
  });

  test("renders navbar with username and LoanMS brand", () => {
    renderWithRouter(<Profile />);
    expect(screen.getByText(/LoanMS/i)).toBeInTheDocument();
    expect(screen.getByText(/TestUser/i)).toBeInTheDocument();
  });

  test("fetches and displays user profile data", async () => {
    axios.get.mockResolvedValueOnce({ data: { name: "John Doe", email: "john@example.com" } });

    renderWithRouter(<Profile />);

    await waitFor(() => {
      expect(screen.getByDisplayValue("John Doe")).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(screen.getByDisplayValue("john@example.com")).toBeInTheDocument();
    });
  });

  test("shows error message if profile fetch fails", async () => {
    axios.get.mockRejectedValueOnce(new Error("Network error"));

    renderWithRouter(<Profile />);

    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch user details/i)).toBeInTheDocument();
    });
  });

  test("enables edit mode and updates name and password", async () => {
    axios.get.mockResolvedValueOnce({ data: { name: "John Doe", email: "john@example.com" } });
    axios.put.mockResolvedValueOnce({});

    renderWithRouter(<Profile />);

    // Wait for initial fetch
    await screen.findByDisplayValue("John Doe");

    // Enter edit mode
    fireEvent.click(screen.getByRole("button", { name: /Edit/i }));

    const nameInput = screen.getByDisplayValue("John Doe");
    fireEvent.change(nameInput, { target: { value: "Jane Doe" } });

    const passwordInput = screen.getByPlaceholderText(/Enter new password/i);
    fireEvent.change(passwordInput, { target: { value: "newpass123" } });

    fireEvent.click(screen.getByRole("button", { name: /Save Changes/i }));

    await waitFor(() => {
      expect(axios.put).toHaveBeenCalledWith(
        "http://localhost:8080/api/user/profile",
        { name: "Jane Doe", password: "newpass123" },
        { headers: { Authorization: "Bearer fake-token" } }
      );
    });
  });

  test("shows error when trying to save with empty name", async () => {
    axios.get.mockResolvedValueOnce({ data: { name: "John Doe", email: "john@example.com" } });

    renderWithRouter(<Profile />);
    await screen.findByDisplayValue("John Doe");

    fireEvent.click(screen.getByRole("button", { name: /Edit/i }));
    const nameInput = screen.getByDisplayValue("John Doe");
    fireEvent.change(nameInput, { target: { value: "" } });

    fireEvent.click(screen.getByRole("button", { name: /Save Changes/i }));

    await waitFor(() => {
      expect(screen.getByText(/Name cannot be empty/i)).toBeInTheDocument();
    });
  });

  test("handles API error when updating profile", async () => {
    axios.get.mockResolvedValueOnce({ data: { name: "John Doe", email: "john@example.com" } });
    axios.put.mockRejectedValueOnce({ response: { data: { message: "Update failed" } } });

    renderWithRouter(<Profile />);
    await screen.findByDisplayValue("John Doe");

    fireEvent.click(screen.getByRole("button", { name: /Edit/i }));
    fireEvent.click(screen.getByRole("button", { name: /Save Changes/i }));

    await waitFor(() => {
      expect(screen.getByText(/Update failed/i)).toBeInTheDocument();
    });
  });

  test("dropdown toggles and dashboard redirection works", async () => {
    axios.get.mockResolvedValueOnce({ data: { name: "John Doe", email: "john@example.com" } });

    localStorage.setItem("role", "ADMIN");

    renderWithRouter(<Profile />);
    await screen.findByDisplayValue("John Doe");

    fireEvent.click(screen.getByText(/TestUser/i));
    fireEvent.click(screen.getByRole("button", { name: /Dashboard/i }));

    expect(mockNavigate).toHaveBeenCalledWith("/admindashboard");
  });

  test("logout clears storage and navigates to login", async () => {
    axios.get.mockResolvedValueOnce({ data: { name: "John Doe", email: "john@example.com" } });

    renderWithRouter(<Profile />);
    await screen.findByDisplayValue("John Doe");

    fireEvent.click(screen.getByText(/TestUser/i));
    fireEvent.click(screen.getByRole("button", { name: /Logout/i }));

    expect(localStorage.getItem("token")).toBeNull();
    expect(mockNavigate).toHaveBeenCalledWith("/login");
  });
});
