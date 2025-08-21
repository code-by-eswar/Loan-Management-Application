import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../../../components/Auth/Login";
import axios from "axios";

jest.mock("axios");

// Mock useNavigate
const mockedNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockedNavigate,
}));

describe("Login Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
    // Mock ResizeObserver for jsdom environment
    beforeAll(() => {
      global.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    });

  const setup = () =>
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

  test("renders form fields correctly", () => {
    setup();
  expect(screen.getByText(/welcome back/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/enter your password/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });

  test("can toggle password visibility", () => {
    setup();
  const passwordInput = screen.getByPlaceholderText(/enter your password/i);
    expect(passwordInput).toHaveAttribute("type", "password");

    const toggle = screen.getByLabelText(/show password/i);
    fireEvent.click(toggle);

    expect(passwordInput).toHaveAttribute("type", "text");
  });

  test("successful login shows success notification and navigates to /otp", async () => {
    axios.post.mockResolvedValueOnce({ data: {} });
    setup();

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "user@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
      target: { value: "secret123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /log in/i }));

    expect(await screen.findByText(/login successful/i)).toBeInTheDocument();

    await waitFor(() =>
      expect(mockedNavigate).toHaveBeenCalledWith("/otp", {
        state: { role: "BORROWER", email: "user@example.com" },
      })
    );
  });

  test("failed login shows error notification and clears password", async () => {
    axios.post.mockRejectedValueOnce({
      response: { status: 401, data: { message: "Invalid credentials" } },
    });

    setup();

    const emailInput = screen.getByLabelText(/email/i);
  const passwordInput = screen.getByPlaceholderText(/enter your password/i);

    fireEvent.change(emailInput, { target: { value: "user@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "wrongpass" } });

    fireEvent.click(screen.getByRole("button", { name: /log in/i }));

    expect(
      await screen.findByText(/invalid credentials/i)
    ).toBeInTheDocument();

    // Password cleared
    expect(passwordInput).toHaveValue("");
  });

  test("role selection works", async () => {
    setup();

    // open dropdown
    fireEvent.click(screen.getByRole("button", { name: "BORROWER" }));

    // select OFFICER
    fireEvent.click(await screen.findByText("OFFICER"));

    expect(screen.getByRole("button", { name: "OFFICER" })).toBeInTheDocument();
  });

  test("clicking Register navigates to /signup", () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: /register/i }));
    expect(mockedNavigate).toHaveBeenCalledWith("/signup");
  });
});
