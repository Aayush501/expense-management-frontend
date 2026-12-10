import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import DebtsTable from "../../../components/tables/DebtsTable";
import { texts } from "../../../application-texts/ApplicationTexts";

vi.mock("../../../redux/slices/debtsSlice", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    fetchRemainingDebts: () => ({ type: "debts/fetchRemaining" }),
    fetchPaidDebt: () => ({ type: "debts/fetchPaid" }),
  };
});

const makeStore = (debts = []) =>
  configureStore({ reducer: { debts: () => ({ value: debts }) } });

describe("DebtsTable", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows nothing-to-show text when debts is empty", () => {
    render(
      <Provider store={makeStore()}>
        <DebtsTable statusProp="REMAINING" />
      </Provider>
    );
    expect(screen.getByText(texts.debtsTable.nothingToShowHere)).toBeDefined();
  });

  it("renders Add Debt button when statusProp is REMAINING", () => {
    render(
      <Provider store={makeStore()}>
        <DebtsTable statusProp="REMAINING" />
      </Provider>
    );
    expect(screen.getByText(texts.debtsTable.addDebtButton)).toBeDefined();
  });

  it("does not render Add Debt button when statusProp is PAID", () => {
    render(
      <Provider store={makeStore()}>
        <DebtsTable statusProp="PAID" />
      </Provider>
    );
    expect(screen.queryByText(texts.debtsTable.addDebtButton)).toBeNull();
  });

  it("renders debt cards when debts exist", () => {
    const debts = [
      { debtId: "d1", amount: 5000, takenFrom: "Alice", date: "2024-01-01", description: "Loan", status: "REMAINING" },
      { debtId: "d2", amount: 3000, takenFrom: "Bob", date: "2024-02-01", description: "Borrow", status: "REMAINING" },
    ];
    render(
      <Provider store={makeStore(debts)}>
        <DebtsTable statusProp="REMAINING" />
      </Provider>
    );
    expect(screen.findAllByText(/From:/i)).toBeDefined();
    expect(screen.getByText(/Alice/i)).toBeDefined();
    expect(screen.getByText(/Bob/i)).toBeDefined();
  });

  it("renders paid debts without Add Debt button", () => {
    const debts = [
      { debtId: "d1", amount: 1000, takenFrom: "Charlie", date: "2024-03-01", description: "Settled", status: "PAID" },
    ];
    render(
      <Provider store={makeStore(debts)}>
        <DebtsTable statusProp="PAID" />
      </Provider>
    );
    expect(screen.getByText(/From:/i)).toBeInTheDocument();
    expect(screen.getByText(/Charlie/i)).toBeInTheDocument();
    expect(screen.queryByText(texts.debtsTable.addDebtButton)).toBeNull();
  });
});
