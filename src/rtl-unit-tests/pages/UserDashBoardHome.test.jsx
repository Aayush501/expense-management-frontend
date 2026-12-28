import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import UserDashBoardHome from "../../pages/UserDashBoardHome";
import BalanceSummaryTable from "../../components/tables/BalanceSummaryTable";
import { texts } from "../../application-texts/ApplicationTexts";
import bankData from "../../../public/data/BankData.json";
import { mockFetch, renderWithProviders, jsonResponse } from "./testUtils";

const mockBanks = () => {
  mockFetch((url) => {
    if (url.endsWith("/data/BankData.json")) return Promise.resolve(jsonResponse(bankData));
    return Promise.resolve(jsonResponse([]));
  });
};

const renderDashboard = (indexElement = <div>Dashboard Index</div>) =>
  renderWithProviders(
    <Routes>
      <Route path="/" element={<UserDashBoardHome />}>
        <Route index element={indexElement} />
        <Route path="balanceSummary" element={<div>Balance Summary Page</div>} />
        <Route path="ledgerSummary" element={<div>Ledger Summary Page</div>} />
      </Route>
    </Routes>,
    { route: "/" }
  );

describe("UserDashBoardHome", () => {
  beforeEach(() => {
    mockBanks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the dashboard navigation links", () => {
    renderDashboard();
    expect(screen.getByRole("link", { name: texts.userDashboardHomePage.balanceSummary })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: texts.userDashboardHomePage.ledgerSummary })).toBeInTheDocument();
  });

  it("renders the outlet content", () => {
    renderDashboard();
    expect(screen.getByText("Dashboard Index")).toBeInTheDocument();
  });

  it("navigates to the ledger summary page", async () => {
    renderDashboard();
    fireEvent.click(screen.getByRole("link", { name: texts.userDashboardHomePage.ledgerSummary }));
    expect(await screen.findByText("Ledger Summary Page")).toBeInTheDocument();
  });

  it("navigates to the balance summary page", async () => {
    renderDashboard();
    fireEvent.click(screen.getByRole("link", { name: texts.userDashboardHomePage.balanceSummary }));
    expect(await screen.findByText("Balance Summary Page")).toBeInTheDocument();
  });

  it("loads the banks for the dashboard outlet", async () => {
    renderDashboard(<BalanceSummaryTable />);
    expect(await screen.findByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
  });
});