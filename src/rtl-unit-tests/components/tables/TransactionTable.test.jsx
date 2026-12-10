import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import TransactionTable from "../../../components/tables/TransactionTable";
import { texts } from "../../../application-texts/ApplicationTexts";

const makeStore = (ledgerEntries = []) =>
  configureStore({ reducer: { ledger: () => ({ value: ledgerEntries, summary: { credit: { total: 0 }, debit: { total: 0 }, netCOrD: { total: { amount: 0 } } } }) } });

const validProps = { name: "HDFC", month: "01", year: "2024", bankNameProp: "HDFC" };

describe("TransactionTable", () => {
  it("shows nothing-to-show text when any prop is null", () => {
    render(
      <Provider store={makeStore()}>
        <TransactionTable name={null} month={null} year={null} bankNameProp={null} />
      </Provider>
    );
    expect(screen.getByText(texts.transactionTable.nothingToShowHere)).toBeDefined();
  });

  it("renders all column headings when props are valid", () => {
    render(
      <Provider store={makeStore()}>
        <TransactionTable {...validProps} />
      </Provider>
    );
    const t = texts.transactionTable.ledgerTableData;
    [t.sNo, t.transactionId, t.date, t.description, t.amount, t.transactionType, t.balance].forEach(
      (h) => expect(screen.getByText(h)).toBeDefined()
    );
  });

  it("renders transaction rows", () => {
    const entries = [
      { transactionId: "T1", date: "2024-01-15", description: "Salary", amount: 50000, transactionType: "CREDIT", balanceAfterThisTransaction: 55000 },
      { transactionId: "T2", date: "2024-01-20", description: "Rent", amount: 15000, transactionType: "DEBIT", balanceAfterThisTransaction: 40000 },
    ];
    render(
      <Provider store={makeStore(entries)}>
        <TransactionTable {...validProps} />
      </Provider>
    );
    expect(screen.getByText("T1")).toBeDefined();
    expect(screen.getByText("Salary")).toBeDefined();
    expect(screen.getByText("50000")).toBeDefined();
    expect(screen.getByText("CREDIT")).toBeDefined();
    expect(screen.getByText("T2")).toBeDefined();
    expect(screen.getByText("Rent")).toBeDefined();
  });

  it("renders serial numbers starting from 1", () => {
    const entries = [
      { transactionId: "T1", date: "2024-01-15", description: "Salary", amount: 50000, transactionType: "CREDIT", balanceAfterThisTransaction: 50000 },
    ];
    render(
      <Provider store={makeStore(entries)}>
        <TransactionTable {...validProps} />
      </Provider>
    );
    expect(screen.getByText("1")).toBeDefined();
  });

  it("renders edit button for each transaction row", () => {
    const entries = [
      { transactionId: "T1", date: "2024-01-15", description: "Salary", amount: 50000, transactionType: "CREDIT", balanceAfterThisTransaction: 50000 },
      { transactionId: "T2", date: "2024-01-20", description: "Rent", amount: 15000, transactionType: "DEBIT", balanceAfterThisTransaction: 35000 },
    ];
    render(
      <Provider store={makeStore(entries)}>
        <TransactionTable {...validProps} />
      </Provider>
    );
    const editButtons = screen.getAllByText(texts.transactionTable.ledgerTableData.editButton);
    expect(editButtons.length).toBe(2);
  });

  it("renders empty table body when no transactions", () => {
    render(
      <Provider store={makeStore([])}>
        <TransactionTable {...validProps} />
      </Provider>
    );
    const rows = document.querySelectorAll("tbody tr");
    expect(rows.length).toBe(0);
  });
});
