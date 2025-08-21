import { render, screen, waitFor, within } from "@testing-library/react";
import axios from "axios";
import AdminSupportRequests from "../../../components/Admin/AdminSupportRequests";

// mock axios
jest.mock("axios");

describe("AdminSupportRequests", () => {
  test("renders support requests correctly", async () => {
    axios.get.mockResolvedValueOnce({
      data: [
        {
          id: 1,
          name: "John",
          email: "john@example.com",
          mobile: "1234567890",
          query: "Need help",
          status: "Pending",
        },
      ],
    });

    render(<AdminSupportRequests />);

    // wait for row with John to appear
    const row = await screen.findByRole("row", { name: /john/i });

    // check columns inside John's row
    expect(within(row).getByText("John")).toBeInTheDocument();
    expect(within(row).getByText("Need help")).toBeInTheDocument();
    expect(within(row).getByText(/pending/i)).toBeInTheDocument();
  });

  test("shows loading initially", () => {
    axios.get.mockResolvedValueOnce({ data: [] });
    render(<AdminSupportRequests />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
