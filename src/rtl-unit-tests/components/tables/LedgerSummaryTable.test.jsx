import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import LedgerSummaryTable from "../../../components/tables/LedgerSummaryTable";
import { texts } from "../../../application-texts/ApplicationTexts";

const makeStore = (banks, summary) =>
  configureStore({
    reducer: {
      banks: () => ({ value: banks }),
      ledger: () => ({ value: [], summary }),
    },
  });

const defaultSummary = {
  credit: { total: 0 },
  debit: { total: 0 },
  netCOrD: { total: { amount: 0 } },
};

describe("LedgerSummaryTable", () => {
  it("renders Total column header", () => {
    render(
      <Provider store={makeStore(["Test-Bank"], defaultSummary)}>
        <LedgerSummaryTable />
      </Provider>
    );
    expect(screen.getByText(texts.transactionTable.ledgerSummary.total)).toBeDefined();
  });

  it("renders Credit, Debit, Net row labels", () => {
    render(
      <Provider store={makeStore(["Test-Bank"], defaultSummary)}>
        <LedgerSummaryTable />
      </Provider>
    );
    expect(screen.getByText(texts.transactionTable.ledgerSummary.credit)).toBeDefined();
    expect(screen.getByText(texts.transactionTable.ledgerSummary.debit)).toBeDefined();
    expect(screen.getByText(texts.transactionTable.ledgerSummary.netCreditOrDebit)).toBeDefined();
  });

  it("renders bank name columns", () => {
    const banks = [
      { id: "b1", name: "HDFC" },
      { id: "b2", name: "SBI" },
    ];
    render(
      <Provider store={makeStore(banks, defaultSummary)}>
        <LedgerSummaryTable />
      </Provider>
    );
    expect(screen.getByText("HDFC")).toBeDefined();
    expect(screen.getByText("SBI")).toBeDefined();
  });

  it("renders credit and debit totals", () => {
    const summary = {
      credit: { total: 10000 },
      debit: { total: 4000 },
      netCOrD: { total: { amount: 6000 } },
    };
    render(
      <Provider store={makeStore(["Test-Bank"], summary)}>
        <LedgerSummaryTable />
      </Provider>
    );
    expect(screen.getByText("10000")).toBeDefined();
    expect(screen.getByText("4000")).toBeDefined();
    expect(screen.getByText("6000")).toBeDefined();
  });

  it("renders per-bank credit and debit values", () => {
    const banks = [{ id: "b1", name: "HDFC" }];
    const summary = {
      credit: { b1: 8000, total: 8000 },
      debit: { b1: 3000, total: 3000 },
      netCOrD: { b1: { amount: 5000 }, total: { amount: 5000 } },
    };
    render(
      <Provider store={makeStore(banks, summary)}>
        <LedgerSummaryTable />
      </Provider>
    );
    expect(screen.getAllByText("8000").length).toBeGreaterThan(0);
    expect(screen.getAllByText("3000").length).toBeGreaterThan(0);
    expect(screen.getAllByText("5000").length).toBeGreaterThan(0);
  });

  it("shows 0 for missing bank credit/debit values", () => {
    const banks = [{ id: "b1", name: "HDFC" }];
    render(
      <Provider store={makeStore(banks, defaultSummary)}>
        <LedgerSummaryTable />
      </Provider>
    );
    expect(screen.getAllByText("0").length).toBeGreaterThan(0);
  });
});
