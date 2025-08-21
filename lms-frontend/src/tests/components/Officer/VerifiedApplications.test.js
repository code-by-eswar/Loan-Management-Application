import React from "react";
import { render, screen } from "@testing-library/react";
import VerifiedApplications from "../../../components/Officer/VerifiedApplications";
import axios from "axios";

// Mock axios
jest.mock("axios");

describe("VerifiedApplications Component", () => {
  beforeEach(() => {
    localStorage.setItem("token", "fake-jwt-token");
  });

  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  test("renders loading state initially", async () => {
    axios.get.mockReturnValue(new Promise(() => {})); // never resolves

    render(<VerifiedApplications />);
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  test("renders no data message when no verified applications", async () => {
    axios.get.mockResolvedValue({ data: [] });

    render(<VerifiedApplications />);

    expect(
      await screen.findByText(/No verified applications found/i)
    ).toBeInTheDocument();
  });

  test("renders table with verified applications", async () => {
    axios.get.mockResolvedValue({
      data: [
        {
          id: 1,
          status: "APPROVED",
          user: { name: "John Doe" },
          amount: 5000,
          termMonths: 12,
          officerRemark: "All good",
          reviewedBy: { name: "Officer A" },
        },
      ],
    });

    render(<VerifiedApplications />);

    // Wait for the table row to show up
    expect(await screen.findByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("5000")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("All good")).toBeInTheDocument();
    expect(screen.getByText("Officer A")).toBeInTheDocument();
  });

  test("handles API error gracefully", async () => {
    axios.get.mockRejectedValue(new Error("Network error"));

    render(<VerifiedApplications />);

    expect(
      await screen.findByText(/No verified applications found/i)
    ).toBeInTheDocument();
  });
});
