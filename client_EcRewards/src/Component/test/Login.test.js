import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import Login from "../Login";
 
// Mock axios and useNavigate
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));


 
describe("Login Component Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
 
  test("renders username and password fields", () => {
    render(
<MemoryRouter>
<Login language="en" />
</MemoryRouter>
    );
 
    expect(screen.getByText(/Username/i)).toBeInTheDocument();
    expect(screen.getByText(/Password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Login/i })).toBeInTheDocument();
  });
 
  test("shows validation errors when fields are empty", async () => {
    render(
<MemoryRouter>
<Login language="en" />
</MemoryRouter>
    );
 
    fireEvent.click(screen.getByRole("button", { name: /Login/i }));
 
    expect(await screen.findByText("Username is required.")).toBeInTheDocument();
    expect(await screen.findByText("Password is required.")).toBeInTheDocument();
  });
 
  test("submits the form successfully", async () => {
    axios.post.mockResolvedValue({
      data: { success: true, user: { name: "John" } },
    });
 
    render(
<MemoryRouter>
<Login language="en" />
</MemoryRouter>
    );
 
    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "john" },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: "12345" },
    });
 
    fireEvent.click(screen.getByRole("button", { name: /Login/i }));
 
    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith("http://localhost:5000/login", {
        username: "john",
        pass: "12345",
      });
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });
 
  test("shows general error message for invalid credentials", async () => {
    axios.post.mockRejectedValue({
      response: { data: { message: "Incorrect username or password." } },
    });
 
    render(
<MemoryRouter>
<Login language="en" />
</MemoryRouter>
    );
 
    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "wrong" },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: "wrongpass" },
    });
 
    fireEvent.click(screen.getByRole("button", { name: /Login/i }));
 
    expect(
      await screen.findByText("Incorrect username or password.")
    ).toBeInTheDocument();
  });
 
  test("displays 'Logging in...' while submitting", async () => {
    axios.post.mockResolvedValue({
      data: { success: true, user: { name: "John" } },
    });
 
    render(
<MemoryRouter>
<Login language="en" />
</MemoryRouter>
    );
 
    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "john" },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: "12345" },
    });
 
    fireEvent.click(screen.getByRole("button", { name: /Login/i }));
 
    // Should temporarily show "Logging in..."
    expect(screen.getByText(/Logging in/i)).toBeInTheDocument();
 
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith("/");
    });
  });
});