import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { AuthContext, AuthProvider } from "../../context/AuthContext";

const TestComponent = () => {
  const { token, role, userId, login, logout } = React.useContext(AuthContext);

  return (
    <div>
      <p data-testid="token">{token}</p>
      <p data-testid="role">{role}</p>
      <p data-testid="userId">{userId}</p>
      <button
        onClick={() => login("test-token", "admin", "123")}
      >
        Login
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe("AuthContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("login sets token, role, and userId", () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByText("Login"));

    expect(screen.getByTestId("token").textContent).toBe("test-token");
    expect(screen.getByTestId("role").textContent).toBe("admin");
    expect(screen.getByTestId("userId").textContent).toBe("123");

    // Check localStorage
    expect(localStorage.getItem("token")).toBe("test-token");
    expect(localStorage.getItem("role")).toBe("admin");
    expect(localStorage.getItem("userId")).toBe("123");
  });

  test("logout clears token, role, and userId", () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    fireEvent.click(screen.getByText("Login")); // First login
    fireEvent.click(screen.getByText("Logout")); // Then logout

    expect(screen.getByTestId("token").textContent).toBe("");
    expect(screen.getByTestId("role").textContent).toBe("");
    expect(screen.getByTestId("userId").textContent).toBe("");

    // Check localStorage cleared
    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("role")).toBeNull();
    expect(localStorage.getItem("userId")).toBeNull();
  });
});
