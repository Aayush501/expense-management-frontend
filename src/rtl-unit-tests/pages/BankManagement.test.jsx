import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import BankManagement from "../../pages/BankManagement";
import { texts } from "../../application-texts/ApplicationTexts";
import bankData from "../../../public/data/BankData.json";
import { mockFetch, renderWithProviders, jsonResponse } from "./testUtils";

const mockBanks = (banks = bankData) => {
  mockFetch((url) => {
    if (url.endsWith("/data/BankData.json")) return Promise.resolve(jsonResponse(banks));
    return Promise.resolve(jsonResponse([]));
  });
};

const renderBanks = () => renderWithProviders(<BankManagement />, { route: "/user/banks" });

describe("BankManagement", () => {
  beforeEach(() => {
    mockBanks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the back and add new bank buttons", () => {
    renderBanks();
    expect(screen.getByText(texts.bankManagementPage.backButton)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: texts.bankManagementPage.addNewBankButton })).toBeInTheDocument();
  });

  it("renders a card for each bank", async () => {
    renderBanks();
    expect(await screen.findByText("1. First")).toBeInTheDocument();
    expect(screen.getByText("2. Second")).toBeInTheDocument();
    expect(screen.getAllByText("1234567890")).toHaveLength(2);
  });

  it("shows the no banks message when there are no banks", async () => {
    mockBanks([]);
    renderBanks();
    expect(await screen.findByText(texts.bankManagementPage.noBanksAvailable)).toBeInTheDocument();
  });

  it("opens the add bank modal when add new bank is clicked", () => {
    renderBanks();
    fireEvent.click(screen.getByRole("button", { name: texts.bankManagementPage.addNewBankButton }));
    expect(screen.getByText(texts.addBankForm.title)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.addBankForm.addBankNameLable)).toBeInTheDocument();
  });

  it("opens the edit bank modal from a bank card", async () => {
    renderBanks();
    await screen.findByText("1. First");
    fireEvent.click(screen.getAllByRole("link", { name: "Edit" })[0]);
    expect(screen.getByText(texts.editBankForm.title)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.editBankForm.updateBankName)).toBeInTheDocument();
  });

  it("navigates back when the back button is clicked", async () => {
    renderWithProviders(
      <Routes>
        <Route path="/ledger" element={<div>Ledger Page</div>} />
        <Route path="/user/banks" element={<BankManagement />} />
      </Routes>,
      { route: ["/ledger", "/user/banks"] }
    );
    await screen.findByText("1. First");
    fireEvent.click(screen.getByText(texts.bankManagementPage.backButton));
    expect(await screen.findByText("Ledger Page")).toBeInTheDocument();
  });
});