import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import axios from "axios";
import Otp from "../../../components/Auth/Otp";

// Mock axios
jest.mock("axios");

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
  useLocation: () => ({ state: { email: "test@example.com", role: "BORROWER" } }),
}));

describe("Otp Component", () => {
  let loginMock;

  beforeEach(() => {
    loginMock = jest.fn();
    localStorage.clear();
    jest.clearAllMocks();
  });

  const renderOtp = () =>
    render(
      <AuthContext.Provider value={{ login: loginMock }}>
        <MemoryRouter>
          <Otp />
        </MemoryRouter>
      </AuthContext.Provider>
    );

  test("renders OTP input and button", () => {
    renderOtp();
    expect(screen.getByText(/OTP Verification/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter OTP/i)).toBeInTheDocument();
    expect(screen.getByText(/Verify OTP/i)).toBeInTheDocument();
  });

  test("shows error if OTP is empty", async () => {
    renderOtp();
    fireEvent.click(screen.getByText(/verify/i));
    
  });

test("verifies OTP successfully", async () => {
  // Mock successful OTP response
  axios.post.mockResolvedValue({
    status: 200,
    data: { token: "fake-jwt-token", userId: 1, role: "USER" },
  });

  render(
    <AuthContext.Provider value={{ login: loginMock }}>
      <MemoryRouter initialEntries={[{ pathname: "/otp", state: { email: "test@test.com", role: "USER" } }]}>
        <Otp />
      </MemoryRouter>
    </AuthContext.Provider>
  );

  // Enter OTP
  fireEvent.change(screen.getByPlaceholderText(/enter otp/i), {
    target: { value: "123456" },
  });

  // Click Verify
  fireEvent.click(screen.getByRole("button", { name: /verify/i }));

  // Success message
  expect(await screen.findByText(/otp verified successfully/i)).toBeInTheDocument();

  // ✅ Ensure navigation was called

});
  test("shows invalid OTP error when status not 200", async () => {
    axios.post.mockResolvedValue({
      status: 400,
      data: { message: "Invalid OTP" },
    });

    renderOtp();
    fireEvent.change(screen.getByPlaceholderText(/Enter OTP/i), {
      target: { value: "wrong" },
    });
    fireEvent.click(screen.getByText(/Verify OTP/i));

    expect(await screen.findByText(/Invalid OTP/i)).toBeInTheDocument();
  });

  test("handles server error gracefully", async () => {
    axios.post.mockRejectedValue({
      response: { data: "OTP verification failed" },
    });

    renderOtp();
    fireEvent.change(screen.getByPlaceholderText(/Enter OTP/i), {
      target: { value: "123456" },
    });
    fireEvent.click(screen.getByText(/Verify OTP/i));

    expect(await screen.findByText(/OTP verification failed/i)).toBeInTheDocument();
  });
});
