import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { screen, fireEvent, within } from "@testing-library/react";
import Budget from "../../pages/Budget";
import { texts } from "../../application-texts/ApplicationTexts";
import budgetData from "../../../public/data/BudgetData.json";
import { mockFetch, renderWithProviders, jsonResponse } from "./testUtils";

const mockBudget = () => {
  mockFetch((url) => {
    if (url.endsWith("/data/BudgetData.json")) return Promise.resolve(jsonResponse(budgetData));
    return Promise.resolve(jsonResponse([]));
  });
};

const renderBudget = () => renderWithProviders(<Budget />, { route: "/budget" });

describe("Budget", () => {
  beforeEach(() => {
    mockBudget();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the credit and debit sections", () => {
    renderBudget();
    expect(screen.getByText(texts.budgetPage.credit.heading)).toBeInTheDocument();
    expect(screen.getByText(texts.budgetPage.debit.heading)).toBeInTheDocument();
  });

  it("renders the month and year picker", () => {
    renderBudget();
    expect(screen.getByText("Select Month and Year")).toBeInTheDocument();
    expect(document.querySelector("input[type='month']")).toBeInTheDocument();
  });

  it("renders the total savings section", () => {
    renderBudget();
    expect(screen.getByText(texts.totalSavings.totalSavingsThisMonth)).toBeInTheDocument();
    expect(document.querySelector("table")).toBeInTheDocument();
  });

  it("renders the add income and add expected expense buttons", () => {
    renderBudget();
    expect(screen.getByRole("button", { name: texts.budgetPage.credit.addIncomeButton })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: texts.budgetPage.debit.addExpectedExpenseButton })).toBeInTheDocument();
  });

  it("opens the add income modal", () => {
    renderBudget();
    fireEvent.click(screen.getByRole("button", { name: texts.budgetPage.credit.addIncomeButton }));
    expect(within(screen.getByRole("dialog")).getByText(texts.addIncomeForm.title)).toBeInTheDocument();
    expect(within(screen.getByRole("dialog")).getByLabelText(texts.addIncomeForm.incomeSourceLabel)).toBeInTheDocument();
    expect(within(screen.getByRole("dialog")).getByLabelText(texts.addIncomeForm.amountLabel)).toBeInTheDocument();
  });

  it("opens the add expected expense modal", () => {
    renderBudget();
    fireEvent.click(screen.getByRole("button", { name: texts.budgetPage.debit.addExpectedExpenseButton }));
    expect(within(screen.getByRole("dialog")).getByText(texts.expectedExpenseForm.title)).toBeInTheDocument();
    expect(within(screen.getByRole("dialog")).getByLabelText(texts.expectedExpenseForm.expenseNameLabel)).toBeInTheDocument();
    expect(within(screen.getByRole("dialog")).getByLabelText(texts.expectedExpenseForm.expectedAmountLabel)).toBeInTheDocument();
  });

  it("updates the budget when the month changes", async () => {
    renderBudget();
    const monthInput = document.querySelector("input[type='month']");
    fireEvent.change(monthInput, { target: { value: "2026-01" } });
    expect(await screen.findByText("salary")).toBeInTheDocument();
  });
});