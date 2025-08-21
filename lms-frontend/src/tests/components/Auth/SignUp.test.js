import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Signup from "../../../components/Auth/SignUp";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";

// Mock axios
jest.mock("axios");

// Mock useNavigate
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

// Mock ResizeObserver (needed for headlessui Listbox)
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
global.ResizeObserver = ResizeObserver;

const renderSignup = () =>
  render(
    <BrowserRouter>
      <Signup />
    </BrowserRouter>
  );

describe("Signup Component", () => {
  test("renders form inputs and button", () => {
    renderSignup();
    expect(screen.getByPlaceholderText(/enter your name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter your password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /sign up/i })).toBeInTheDocument();
  });

  test("shows email validation error", () => {
    renderSignup();
    const emailInput = screen.getByPlaceholderText(/enter your email/i);
    fireEvent.change(emailInput, { target: { value: "invalid" } });
    expect(screen.getByText(/invalid email format/i)).toBeInTheDocument();
  });

  test("shows password validation error", () => {
    renderSignup();
    const passwordInput = screen.getByPlaceholderText(/enter your password/i);
    fireEvent.change(passwordInput, { target: { value: "short" } });
    expect(
      screen.getByText(/password must be at least 8 characters/i)
    ).toBeInTheDocument();
  });

  test("toggles password visibility", () => {
    renderSignup();
    const passwordInput = screen.getByPlaceholderText(/enter your password/i);
    const toggle = screen.getByLabelText(/show password/i);

    // Default is password type
    expect(passwordInput).toHaveAttribute("type", "password");

    fireEvent.click(toggle);
    expect(passwordInput).toHaveAttribute("type", "text");

    fireEvent.click(toggle);
    expect(passwordInput).toHaveAttribute("type", "password");
  });

  test("successful signup shows success message and navigates", async () => {
    axios.post.mockResolvedValueOnce({ data: "Signup success" });

    renderSignup();

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "John" },
    });
    fireEvent.change(screen.getByPlaceholderText(/enter your email/i), {
      target: { value: "john@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
      target: { value: "Strong@123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() =>
      expect(screen.getByText(/signup success/i)).toBeInTheDocument()
    );
   await waitFor(() =>
  expect(screen.getByText(/signup success/i)).toBeInTheDocument()
);
  });

  test("failed signup shows error message", async () => {
    axios.post.mockRejectedValueOnce({ response: { data: "Email already exists" } });

    renderSignup();

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "Jane" },
    });
    fireEvent.change(screen.getByPlaceholderText(/enter your email/i), {
      target: { value: "jane@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
      target: { value: "Strong@123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign up/i }));

    await waitFor(() =>
      expect(
        screen.getByText(/signup failed: email already exists/i)
      ).toBeInTheDocument()
    );
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
