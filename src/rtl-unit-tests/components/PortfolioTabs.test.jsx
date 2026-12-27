import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import PortfolioTabs from "../../components/PortfolioTabs";

const renderTabs = (name, path = "/portfolio/investments") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/portfolio/investments/*" element={<PortfolioTabs name={name} />} />
        <Route path="/portfolio/debts/*" element={<PortfolioTabs name={name} />} />
        <Route path="/portfolio/receivables/*" element={<PortfolioTabs name={name} />} />
      </Routes>
    </MemoryRouter>
  );

describe("PortfolioTabs", () => {
  it("renders Summary and Ledger tabs for INVESTMENTS", () => {
    renderTabs("INVESTMENTS");
    expect(screen.getByText("Summary")).toBeDefined();
    expect(screen.getByText("Ledger")).toBeDefined();
  });

  it("renders Remaining and Paid tabs for DEBTS", () => {
    renderTabs("DEBTS", "/portfolio/debts");
    expect(screen.getByText("Remaining")).toBeDefined();
    expect(screen.getByText("Paid")).toBeDefined();
  });

  it("renders Remaining and Received tabs for RECEIVABLES", () => {
    renderTabs("RECEIVABLES", "/portfolio/receivables");
    expect(screen.getByText("Remaining")).toBeDefined();
    expect(screen.getByText("Received")).toBeDefined();
  });

  it("renders nav links as anchor elements", () => {
    renderTabs("INVESTMENTS");
    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThanOrEqual(2);
  });
});
