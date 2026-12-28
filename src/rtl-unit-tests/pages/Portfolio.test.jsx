import { describe, it, expect } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import Portfolio from "../../pages/Portfolio";
import { texts } from "../../application-texts/ApplicationTexts";
import { renderWithProviders } from "./testUtils";

const renderPortfolio = (initialRoute = "/portfolio") =>
  renderWithProviders(
    <Routes>
      <Route path="/portfolio" element={<Portfolio />}>
        <Route path="investments" element={<div>Investments Page</div>} />
        <Route path="debts" element={<div>Debts Page</div>} />
        <Route path="receivables" element={<div>Receivables Page</div>} />
      </Route>
    </Routes>,
    { route: initialRoute }
  );

describe("Portfolio", () => {
  it("redirects from /portfolio to the investments section", async () => {
    renderPortfolio("/portfolio");
    expect(await screen.findByText("Investments Page")).toBeInTheDocument();
  });

  it("renders the portfolio navigation links", () => {
    renderPortfolio("/portfolio/investments");
    expect(screen.getByRole("link", { name: texts.portfolioPage.investments })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: texts.portfolioPage.debts })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: texts.portfolioPage.receivables })).toBeInTheDocument();
  });

  it("navigates to debts when Debts is clicked", async () => {
    renderPortfolio("/portfolio/investments");
    fireEvent.click(screen.getByRole("link", { name: texts.portfolioPage.debts }));
    expect(await screen.findByText("Debts Page")).toBeInTheDocument();
  });

  it("navigates to receivables when Receivables is clicked", async () => {
    renderPortfolio("/portfolio/investments");
    fireEvent.click(screen.getByRole("link", { name: texts.portfolioPage.receivables }));
    expect(await screen.findByText("Receivables Page")).toBeInTheDocument();
  });
});