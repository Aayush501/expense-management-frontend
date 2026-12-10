import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import InvestmentsSummary from "../../../components/tables/InvestmentsSummary";
import Headings from "../../../constants/InvestmentSummaryHeadings";
import { texts } from "../../../application-texts/ApplicationTexts";

vi.mock("../../../redux/slices/investmentsSlice", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    fetchInvestmentsForSpecificUser: () => ({ type: "investments/fetchAll" }),
  };
});

const makeStore = (investments = []) =>
  configureStore({ reducer: { investments: () => ({ value: investments, ledger: [] }) } });

describe("InvestmentsSummary", () => {
  beforeEach(() => vi.clearAllMocks());

  it("renders all column headings", () => {
    render(
      <Provider store={makeStore()}>
        <InvestmentsSummary />
      </Provider>
    );
    Headings.forEach((h) => expect(screen.getByText(h)).toBeDefined());
  });

  it("renders Add Investment button", () => {
    render(
      <Provider store={makeStore()}>
        <InvestmentsSummary />
      </Provider>
    );
    expect(screen.getByText(texts.investmentsSummary.addInvestmentButton)).toBeDefined();
  });

  it("renders investment rows", () => {
    const investments = [
      { investmentId: "I1", name: "Mutual Fund", type: "SIP", installment: 1000, cumulative: 12, payment: 12000, currentValue: 13000 },
    ];
    render(
      <Provider store={makeStore(investments)}>
        <InvestmentsSummary />
      </Provider>
    );
    expect(screen.getByText("Mutual Fund")).toBeDefined();
    expect(screen.getByText("SIP")).toBeDefined();
    expect(screen.getByText("1000")).toBeDefined();
    expect(screen.getByText("13000")).toBeDefined();
  });

  it("renders edit button for each investment row", () => {
    const investments = [
      { investmentId: "I1", name: "Gold ETF", type: "One Time", installment: 5000, cumulative: 1, payment: 5000, currentValue: 5500 },
      { investmentId: "I2", name: "PPF", type: "SIP", installment: 500, cumulative: 24, payment: 12000, currentValue: 12500 },
    ];
    render(
      <Provider store={makeStore(investments)}>
        <InvestmentsSummary />
      </Provider>
    );
    const editButtons = screen.getAllByText(texts.investmentsSummary.editButton);
    expect(editButtons.length).toBe(2);
  });

  it("renders empty table body when no investments", () => {
    render(
      <Provider store={makeStore([])}>
        <InvestmentsSummary />
      </Provider>
    );
    const rows = document.querySelectorAll("tbody tr");
    expect(rows.length).toBe(0);
  });

  it("opens add investment form on button click", async () => {
    render(
      <Provider store={makeStore()}>
        <InvestmentsSummary />
      </Provider>
    );
    fireEvent.click(screen.getByRole("button", { name: texts.investmentsSummary.addInvestmentButton }));
    expect(await screen.findByText(texts.addInvestmentForm.title)).toBeDefined();
  });
});
