import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import Ledger from "../../pages/Ledger";
import { texts } from "../../application-texts/ApplicationTexts";
import bankData from "../../../public/data/BankData.json";
import ledgerData from "../../../public/data/LedgerData.json";
import { mockFetch, renderWithProviders, jsonResponse } from "./testUtils";

const mockLedger = () => {
  mockFetch((url) => {
    if (url.endsWith("/data/BankData.json")) return Promise.resolve(jsonResponse(bankData));
    if (url.endsWith("/data/LedgerData.json")) return Promise.resolve(jsonResponse(ledgerData));
    return Promise.resolve(jsonResponse([]));
  });
};

const renderLedger = () => renderWithProviders(<Ledger />, { route: "/ledger" });

const selectBank = async (bankName) => {
  await screen.findByRole("option", { name: bankName });
  fireEvent.change(screen.getByRole("combobox"), { target: { value: bankName } });
};

describe("Ledger", () => {
  beforeEach(() => {
    mockLedger();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the bank selection dropdown with the default option", () => {
    renderLedger();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByText(texts.dropDownMenu.selectTheBank)).toBeInTheDocument();
  });

  it("renders the ledger table headers", () => {
    renderLedger();
    const headers = texts.transactionTable.ledgerTableData;
    [headers.sNo, headers.transactionId, headers.date, headers.description, headers.amount, headers.transactionType, headers.balance].forEach(
      (header) => expect(screen.getByText(header)).toBeInTheDocument()
    );
    expect(screen.getByText(texts.transactionTable.nothingToShowHere)).toBeInTheDocument();
  });

  it("shows the add transaction button only after a bank is selected", async () => {
    renderLedger();
    expect(screen.queryByRole("button", { name: texts.ledgerPage.addTransactionButton })).not.toBeInTheDocument();
    await selectBank("First");
    expect(screen.getByRole("button", { name: texts.ledgerPage.addTransactionButton })).toBeInTheDocument();
  });

  it("loads the transactions for the selected bank", async () => {
    renderLedger();
    await selectBank("First");
    expect(await screen.findByText("Tr01")).toBeInTheDocument();
  });

  it("opens the add transaction form", async () => {
    renderLedger();
    await selectBank("First");
    fireEvent.click(screen.getByRole("button", { name: texts.ledgerPage.addTransactionButton }));
    expect(screen.getByText(/Add New Transaction/)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.addTransactionForm.amountLabel)).toBeInTheDocument();
  });
});