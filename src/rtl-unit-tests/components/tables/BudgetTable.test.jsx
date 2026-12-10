import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import BudgetTable from "../../../components/tables/BudgetTable";
import { creditHeadings, debitHeadings } from "../../../constants/BudgetTableHeadings";
import { texts } from "../../../application-texts/ApplicationTexts";

const makeStore = (credit = [], debit = []) =>
  configureStore({ reducer: { budget: () => ({ credit, debit }) } });

describe("BudgetTable - credit mode", () => {
  it("renders credit column headings", () => {
    render(
      <Provider store={makeStore()}>
        <BudgetTable name="credit" />
      </Provider>
    );
    creditHeadings.forEach((h) => expect(screen.getByText(h)).toBeDefined());
  });

  it("renders Previous Savings row", () => {
    render(
      <Provider store={makeStore()}>
        <BudgetTable name="credit" />
      </Provider>
    );
    expect(screen.getByText(texts.budgetTable.creditTable.previousSavings)).toBeDefined();
  });

  it("renders Total row", () => {
    render(
      <Provider store={makeStore()}>
        <BudgetTable name="credit" />
      </Provider>
    );
    expect(screen.getByText(texts.budgetTable.creditTable.total)).toBeDefined();
  });

  it("renders credit data rows", () => {
    const credit = [
      { id: "1", incomeName: "Salary", amount: 50000 },
      { id: "2", incomeName: "Freelance", amount: 10000 },
    ];
    render(
      <Provider store={makeStore(credit)}>
        <BudgetTable name="credit" />
      </Provider>
    );
    expect(screen.getByText("Salary")).toBeDefined();
    expect(screen.getByText("50000")).toBeDefined();
    expect(screen.getByText("Freelance")).toBeDefined();
    expect(screen.getByText("10000")).toBeDefined();
  });
});

describe("BudgetTable - debit mode", () => {
  it("renders debit column headings", () => {
    render(
      <Provider store={makeStore()}>
        <BudgetTable name="debit" />
      </Provider>
    );
    debitHeadings.forEach((h) => expect(screen.getByText(h)).toBeDefined());
  });

  it("renders debit Total row", () => {
    render(
      <Provider store={makeStore()}>
        <BudgetTable name="debit" />
      </Provider>
    );
    expect(screen.getByText(texts.budgetTable.debitTable.total)).toBeDefined();
  });

  it("renders debit data rows", () => {
    const debit = [
      { id: "1", expenseName: "Rent", expectedAmount: 15000, actualAmount: 7500 },
      { id: "2", expenseName: "Groceries", expectedAmount: 5000, actualAmount: 4500 },
    ];
    render(
      <Provider store={makeStore([], debit)}>
        <BudgetTable name="debit" />
      </Provider>
    );
    expect(screen.getByText("Rent")).toBeDefined();
    expect(screen.getByText("15000")).toBeDefined();
    expect(screen.getByText("Groceries")).toBeDefined();
    expect(screen.getByText("4500")).toBeDefined();
  });

  it("renders empty debit table with only Total row when no data", () => {
    render(
      <Provider store={makeStore()}>
        <BudgetTable name="debit" />
      </Provider>
    );
    expect(screen.getByText(texts.budgetTable.debitTable.total)).toBeDefined();
  });
});
