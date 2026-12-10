import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import BalanceSummaryTable from "../../../components/tables/BalanceSummaryTable";
import { texts } from "../../../application-texts/ApplicationTexts";

const makeStore = (banks) =>
  configureStore({ reducer: { banks: () => ({ value: banks }) } });

describe("BalanceSummaryTable", () => {
  it("shows loading text when banks is empty", () => {
    render(
      <Provider store={makeStore([])}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText(texts.balanceSummaryTable.dataLoading)).toBeDefined();
  });

  it("renders heading", () => {
    render(
      <Provider store={makeStore([])}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText(texts.userDashboardHomePage.balanceSummary)).toBeDefined();
  });

  it("renders bank name columns when banks exist", () => {
    const banks = [
      { id: "1", name: "HDFC", balance: 1000 },
      { id: "2", name: "SBI", balance: 2000 },
    ];
    render(
      <Provider store={makeStore(banks)}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText("HDFC")).toBeDefined();
    expect(screen.getByText("SBI")).toBeDefined();
  });

  it("renders Total column header", () => {
    const banks = [{ id: "1", name: "HDFC", balance: 500 }];
    render(
      <Provider store={makeStore(banks)}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText(texts.balanceSummaryTable.total)).toBeDefined();
  });

  it("renders Current Balance row label", () => {
    const banks = [{ id: "1", name: "HDFC", balance: 500 }];
    render(
      <Provider store={makeStore(banks)}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText(texts.balanceSummaryTable.currentBalance)).toBeDefined();
  });

  it("renders individual bank balances", () => {
    const banks = [
      { id: "1", name: "HDFC", balance: 1000 },
      { id: "2", name: "SBI", balance: 2000 },
    ];
    render(
      <Provider store={makeStore(banks)}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText("1000")).toBeDefined();
    expect(screen.getByText("2000")).toBeDefined();
  });

  it("renders correct total balance", () => {
    const banks = [
      { id: "1", name: "HDFC", balance: 1000 },
      { id: "2", name: "SBI", balance: 2000 },
    ];
    render(
      <Provider store={makeStore(banks)}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getByText("3000")).toBeDefined();
  });

  it("renders total as 0 for single bank with zero balance", () => {
    const banks = [{ id: "1", name: "HDFC", balance: 0 }];
    render(
      <Provider store={makeStore(banks)}>
        <BalanceSummaryTable />
      </Provider>
    );
    expect(screen.getAllByText("0").length).toBeGreaterThan(0);
  });
});
