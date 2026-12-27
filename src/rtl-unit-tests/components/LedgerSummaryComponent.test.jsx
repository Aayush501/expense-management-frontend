import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import LedgerSummaryComponent from "../../components/LedgerSummaryComponent";
import { texts } from "../../application-texts/ApplicationTexts";

const makeStore = () =>
  configureStore({
    reducer: {
      applicationState: () => ({ LedgerSummaryMonth: "01", LedgerSummaryYear: "2024" }),
      ledger: () => ({ summary: [] }),
      banks: () => ({ value: []})
    },
  });

describe("LedgerSummaryComponent", () => {
  it("renders ledger summary heading", () => {
    render(
      <Provider store={makeStore()}>
        <LedgerSummaryComponent />
      </Provider>
    );
    expect(screen.getByText(texts.userDashboardHomePage.ledgerSummary)).toBeDefined();
  });

  it("renders date picker with label", () => {
    render(
      <Provider store={makeStore()}>
        <LedgerSummaryComponent />
      </Provider>
    );
    expect(screen.getByText("Select Month and Year")).toBeDefined();
  });

  it("renders a month input for date selection", () => {
    render(
      <Provider store={makeStore()}>
        <LedgerSummaryComponent />
      </Provider>
    );
    expect(document.querySelector("input[type='month']")).toBeDefined();
  });
});
