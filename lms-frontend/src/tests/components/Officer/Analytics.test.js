import React from "react";
import { render, screen, waitFor, act, fireEvent } from "@testing-library/react";
import Analytics from "../../../components/Officer/Analytics";

// Mock ResizeObserver for recharts ResponsiveContainer
if (typeof window !== "undefined" && !window.ResizeObserver) {
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

describe("Analytics Component", () => {
  const mockLoans = [
    { id: 1, status: "PENDING" },
    { id: 2, status: "APPROVED" },
    { id: 3, status: "REVIEWED" },
    { id: 4, status: "APPLIED" },
    { id: 5, status: "REJECTED" },
  ];

  beforeEach(() => {
    jest.restoreAllMocks();
    localStorage.setItem("token", "mock-token");
  });

  test("shows loading initially", async () => {
    global.fetch = jest.fn(() =>
      new Promise(() => {}) // never resolves
    );

    render(<Analytics />);
    expect(screen.getByText(/Loading analytics/i)).toBeInTheDocument();
  });

  test("renders error state when fetch fails", async () => {
    global.fetch = jest.fn(() => Promise.reject("API is down"));

    render(<Analytics />);
    expect(await screen.findByText(/Failed to fetch analytics/i)).toBeInTheDocument();
  });

  test("renders analytics data on success", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockLoans),
      })
    );

    render(<Analytics />);

    // Wait until loading disappears
    await waitFor(() => expect(screen.queryByText(/Loading/i)).not.toBeInTheDocument());

    // Check numbers
    expect(screen.getByText("5")).toBeInTheDocument(); // total loans
    expect(screen.getByText("3")).toBeInTheDocument(); // reviewed (reviewed+approved+rejected)
    expect(screen.getByText("2")).toBeInTheDocument(); // pending (pending+applied)
    expect(screen.getByText("1")).toBeInTheDocument(); // approved
  });

  test("responds to custom refresh event", async () => {
    const fetchSpy = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockLoans),
      })
    );
    global.fetch = fetchSpy;

    render(<Analytics />);

    // First fetch
    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1));

    // Trigger custom event
    act(() => {
      window.dispatchEvent(new Event("officer-analytics-refresh"));
    });

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(2));
  });
});
