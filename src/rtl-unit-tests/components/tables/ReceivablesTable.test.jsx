import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import ReceivablesTable from "../../../components/tables/ReceivablesTable";
import { texts } from "../../../application-texts/ApplicationTexts";

vi.mock("../../../redux/slices/receivablesSlice", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    fetchRemainingReceivables: () => ({ type: "receivables/fetchRemaining" }),
    fetchReceivedReceivables: () => ({ type: "receivables/fetchReceived" }),
  };
});

const makeStore = (receivables = []) =>
  configureStore({ reducer: { receivables: () => ({ value: receivables }) } });

describe("ReceivablesTable", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows nothing-to-show text when receivables is empty", () => {
    render(
      <Provider store={makeStore()}>
        <ReceivablesTable status="REMAINING" />
      </Provider>
    );
    expect(screen.getByText(texts.receivablesTable.nothingToShowHere)).toBeDefined();
  });

  it("renders Add Receivable button when status is REMAINING", () => {
    render(
      <Provider store={makeStore()}>
        <ReceivablesTable status="REMAINING" />
      </Provider>
    );
    expect(screen.getByText(texts.receivablesTable.addReceivableButton)).toBeDefined();
  });

  it("does not render Add Receivable button when status is RECEIVED", () => {
    render(
      <Provider store={makeStore()}>
        <ReceivablesTable status="RECEIVED" />
      </Provider>
    );
    expect(screen.queryByText(texts.receivablesTable.addReceivableButton)).toBeNull();
  });

  it("renders receivable cards when receivables exist", () => {
    const receivables = [
      { id: "r1", givenTo: "Alice", amount: 2000, date: "2024-01-01", description: "Lent", status: "REMAINING" },
      { id: "r2", givenTo: "Bob", amount: 1500, date: "2024-02-01", description: "Borrowed", status: "REMAINING" },
    ];
    render(
      <Provider store={makeStore(receivables)}>
        <ReceivablesTable status="REMAINING" />
      </Provider>
    );
    expect(screen.findAllByText(/From:/i)).toBeDefined();
    expect(screen.getByText(/Alice/i)).toBeDefined();
    expect(screen.getByText(/Bob/i)).toBeDefined();
  });

  it("renders received receivables without Add Receivable button", () => {
    const receivables = [
      { id: "r1", givenTo: "Charlie", amount: 500, date: "2024-03-01", description: "Returned", status: "RECEIVED" },
    ];
    render(
      <Provider store={makeStore(receivables)}>
        <ReceivablesTable status="RECEIVED" />
      </Provider>
    );
    expect(screen.getByText(/From:/i)).toBeInTheDocument();
    expect(screen.getByText(/Charlie/i)).toBeInTheDocument();
    expect(screen.queryByText(texts.receivablesTable.addReceivableButton)).toBeNull();
  });
});
