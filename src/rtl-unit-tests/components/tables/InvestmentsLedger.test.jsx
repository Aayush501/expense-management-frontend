import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import InvestmentsLedger from "../../../components/tables/InvestmentsLedger";
import headings from "../../../constants/InvestmentsLedgerHeadings";

vi.mock("../../../redux/slices/investmentsSlice", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    fetchInvestmentLedgerForSpecificUser: () => ({ type: "investments/fetchLedger" }),
  };
});

const makeStore = (ledger = []) =>
  configureStore({ reducer: { investments: () => ({ value: [], ledger }) } });

describe("InvestmentsLedger", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders all column headings", () => {
    render(
      <Provider store={makeStore()}>
        <InvestmentsLedger />
      </Provider>
    );
    headings.forEach((h) => expect(screen.getByText(h)).toBeDefined());
  });

  it("renders ledger entry rows", () => {
    const ledger = [
      { id: "L1", transactionType: "CREDIT", investmentId: "INV1", investmentName: "Mutual Fund", amount: 5000 },
      { id: "L2", transactionType: "DEBIT", investmentId: "INV2", investmentName: "Gold ETF", amount: 2000 },
    ];
    render(
      <Provider store={makeStore(ledger)}>
        <InvestmentsLedger />
      </Provider>
    );
    expect(screen.getByText("L1")).toBeDefined();
    expect(screen.getByText("CREDIT")).toBeDefined();
    expect(screen.getByText("Mutual Fund")).toBeDefined();
    expect(screen.getByText("5000")).toBeDefined();
    expect(screen.getByText("L2")).toBeDefined();
    expect(screen.getByText("Gold ETF")).toBeDefined();
  });

  it("renders empty table body when no ledger entries", () => {
    render(
      <Provider store={makeStore([])}>
        <InvestmentsLedger />
      </Provider>
    );
    const rows = document.querySelectorAll("tbody tr");
    expect(rows.length).toBe(0);
  });
});
