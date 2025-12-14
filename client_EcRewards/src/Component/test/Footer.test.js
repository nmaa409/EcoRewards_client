import React from "react";
import { render, screen } from "@testing-library/react";
import Footer from "../Footer";
import { MemoryRouter } from "react-router-dom";

// Mock QRCodeSVG to avoid rendering complexities
jest.mock("qrcode.react", () => ({
  QRCodeSVG: () => <div data-testid="qrcode" />,
}));

describe("Footer Component Tests", () => {
  test("renders English footer correctly", () => {
    render(
      <MemoryRouter>
        <Footer language="en" />
      </MemoryRouter>
    );

    // Headings
    expect(screen.getByText(/EcoRewards/i)).toBeInTheDocument();
    expect(screen.getByText(/Contact/i)).toBeInTheDocument();
    expect(screen.getByText(/QR Codes/i)).toBeInTheDocument();

    // Contact channels
    expect(screen.getByText(/Instagram/i)).toBeInTheDocument();
    expect(screen.getByText(/WhatsApp/i)).toBeInTheDocument();

    // Address
    expect(screen.getByText(/Muscat, Oman/i)).toBeInTheDocument();

    // Rights
    expect(
      screen.getByText(
        new RegExp(`All rights reserved.`, "i")
      )
    ).toBeInTheDocument();
  });

  test("renders Arabic footer correctly", () => {
    render(
      <MemoryRouter>
        <Footer language="ar" />
      </MemoryRouter>
    );

    expect(screen.getByText(/تواصل معنا/i)).toBeInTheDocument();
    expect(screen.getByText(/رموز QR/i)).toBeInTheDocument();
    expect(screen.getByText(/مسقط، عمان/i)).toBeInTheDocument();
    expect(screen.getByText(/جميع الحقوق محفوظة/i)).toBeInTheDocument();

    // Check RTL direction
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveAttribute("dir", "rtl");
  });

  test("renders QR codes correctly", () => {
    render(
      <MemoryRouter>
        <Footer language="en" />
      </MemoryRouter>
    );

    const qrCodes = screen.getAllByTestId("qrcode");
    expect(qrCodes.length).toBe(2); // Instagram + WhatsApp
  });

  test("contains correct external links", () => {
    render(
      <MemoryRouter>
        <Footer language="en" />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: /Instagram/i })
    ).toHaveAttribute("href", "https://www.instagram.com/ecorewards__/");

    expect(
      screen.getByRole("link", { name: /WhatsApp/i })
    ).toHaveAttribute("href", "https://wa.me/96890406060");

    expect(
      screen.getByRole("link", { name: /info@ecorewards.com/i })
    ).toHaveAttribute("href", "mailto:info@ecorewards.com");
  });

  test("shows the current year in the rights text", () => {
    const currentYear = new Date().getFullYear();

    render(
      <MemoryRouter>
        <Footer language="en" />
      </MemoryRouter>
    );

    expect(
      screen.getByText(new RegExp(`${currentYear}`, "i"))
    ).toBeInTheDocument();
  });
});
