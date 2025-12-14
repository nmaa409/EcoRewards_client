import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import FeedbackModal from "../FeedbackModal";
import "@testing-library/jest-dom";
// Mock axios
jest.mock("axios");
describe("FeedbackModal Component", () => {
 const mockUser = { email: "test@example.com" };
 const mockTranslate = { feedback: "Feedback", submit: "Submit", rateUs: "Rate us" };
 beforeEach(() => {
   jest.clearAllMocks();
 });
 test("renders feedback button", () => {
   render(<FeedbackModal t={mockTranslate} user={mockUser} />);
   const button = screen.getByRole("button");
   expect(button).toBeInTheDocument();
 });
 test("opens modal when feedback button is clicked", () => {
   render(<FeedbackModal t={mockTranslate} user={mockUser} />);
   fireEvent.click(screen.getByRole("button"));
   expect(screen.getByText(/Feedback/i)).toBeInTheDocument();
 });
 test("renders email and message fields inside modal", () => {
   render(<FeedbackModal t={mockTranslate} user={mockUser} />);
   fireEvent.click(screen.getByRole("button"));
   expect(screen.getByPlaceholderText(/Enter your email/i)).toBeInTheDocument();
   expect(screen.getByPlaceholderText(/Write your feedback/i)).toBeInTheDocument();
 });
 test("submits feedback successfully", async () => {
   axios.post.mockResolvedValue({ data: { success: true } });
   render(<FeedbackModal t={mockTranslate} user={mockUser} />);
   fireEvent.click(screen.getByRole("button")); // open modal
   fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), {
     target: { value: "test@example.com" },
   });
   fireEvent.change(screen.getByPlaceholderText(/Write your feedback/i), {
     target: { value: "Great app!" },
   });
   fireEvent.click(screen.getByText(/Submit/i));
   await waitFor(() => {
     expect(axios.post).toHaveBeenCalledWith("http://localhost:5000/api/feedback", {
       email: "test@example.com",
       message: "Great app!",
       rating: 5,
     });
   });
   // Should now show rating screen
   expect(screen.getByText(/Rate us/i)).toBeInTheDocument();
 });
 test("handles feedback submission error", async () => {
   axios.post.mockRejectedValue(new Error("Network Error"));
   render(<FeedbackModal t={mockTranslate} user={mockUser} />);
   fireEvent.click(screen.getByRole("button"));
   fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), {
     target: { value: "test@example.com" },
   });
   fireEvent.change(screen.getByPlaceholderText(/Write your feedback/i), {
     target: { value: "Bad experience!" },
   });
   fireEvent.click(screen.getByText(/Submit/i));
   await waitFor(() => {
     expect(axios.post).toHaveBeenCalled();
   });
 });
 test("allows user to select rating after submission", async () => {
   axios.post.mockResolvedValue({ data: { success: true } });
   render(<FeedbackModal t={mockTranslate} user={mockUser} />);
   fireEvent.click(screen.getByRole("button"));
   fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), {
     target: { value: "test@example.com" },
   });
   fireEvent.change(screen.getByPlaceholderText(/Write your feedback/i), {
     target: { value: "Nice!" },
   });
   fireEvent.click(screen.getByText(/Submit/i));
   await waitFor(() => screen.getByText(/Rate us/i));
   const stars = screen.getAllByText("★");
   fireEvent.click(stars[4]); // 5 stars
   expect(screen.getByText(/You rated 5 stars/i)).toBeInTheDocument();
 });
});