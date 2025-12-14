import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import WhatWeDo from "../WhatWeDo";

// Mock images
jest.mock("../recycle.png", () => "recycle.png");
jest.mock("../planet.png", () => "planet.png");
jest.mock("../donation.png", () => "donation.png");
jest.mock("../empact.png", () => "empact.png");
jest.mock("../one.png", () => "one.png");
jest.mock("../two.png", () => "two.png");
jest.mock("../three.png", () => "three.png");
jest.mock("../four.png", () => "four.png");
jest.mock("../map.png", () => "map.png");
jest.mock("../mm.jpg", () => "mm.jpg");

describe("WhatWeDo Page Tests", () => {
  test("renders title in English", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="en" />
      </MemoryRouter>
    );

    expect(screen.getByText(/WHAT WE DO/i)).toBeInTheDocument();
  });

  test("renders intro paragraph in English", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="en" />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/We are an innovative digital platform dedicated/i)
    ).toBeInTheDocument();
  });

  test("renders the 4 main sections (EN)", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="en" />
      </MemoryRouter>
    );

    expect(screen.getByText("Smart Recycling")).toBeInTheDocument();
    expect(screen.getByText("Rewards System")).toBeInTheDocument();
    expect(screen.getByText("Donations")).toBeInTheDocument();
    expect(screen.getByText("Environmental Impact")).toBeInTheDocument();
  });

  test("renders the collection sites section (EN)", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="en" />
      </MemoryRouter>
    );

    expect(screen.getByText("Our Collection Sites")).toBeInTheDocument();
    expect(screen.getByText("Sohar")).toBeInTheDocument();
    expect(screen.getByText("Muscat")).toBeInTheDocument();
    expect(screen.getByText("Salalah")).toBeInTheDocument();
    expect(screen.getByText("Al Buraimi")).toBeInTheDocument();
  });

  test("renders title in Arabic", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="ar" />
      </MemoryRouter>
    );

    expect(screen.getByText("ماذا نفعل")).toBeInTheDocument();
  });

  test("renders Arabic sections", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="ar" />
      </MemoryRouter>
    );

    expect(screen.getByText("إعادة التدوير الذكية")).toBeInTheDocument();
    expect(screen.getByText("نظام المكافآت")).toBeInTheDocument();
    expect(screen.getByText("التبرعات")).toBeInTheDocument();
    expect(screen.getByText("الأثر البيئي")).toBeInTheDocument();
  });

  test("renders Arabic collection sites", () => {
    render(
      <MemoryRouter>
        <WhatWeDo language="ar" />
      </MemoryRouter>
    );

    expect(screen.getByText("صحار")).toBeInTheDocument();
    expect(screen.getByText("مسقط")).toBeInTheDocument();
    expect(screen.getByText("صلالة")).toBeInTheDocument();
    expect(screen.getByText("البريمي")).toBeInTheDocument();
  });
});
