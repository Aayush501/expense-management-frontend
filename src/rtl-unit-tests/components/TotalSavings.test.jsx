import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import TotalSavings from "../../components/TotalSavings";
import { texts } from "../../application-texts/ApplicationTexts";

const makeStore = (shared = []) =>
  configureStore({ reducer: { budget: () => ({ shared }) } });

describe("TotalSavings", () => {
  it("renders total savings label", () => {
    render(
      <Provider store={makeStore()}>
        <TotalSavings />
      </Provider>
    );
    expect(screen.getByText(texts.totalSavings.totalSavingsThisMonth)).toBeDefined();
  });

  it("renders 'Not Fetched Yet' when savings is undefined", () => {
    render(
      <Provider store={makeStore({})}>
        <TotalSavings />
      </Provider>
    );
    expect(screen.getByText("Not Fetched Yet")).toBeDefined();
  });

  it("renders savings value when available", () => {
    render(
      <Provider store={makeStore({ totalSavings: 12000 })}>
        <TotalSavings />
      </Provider>
    );
    expect(screen.getByText("12000")).toBeDefined();
  });

  it("renders a table element", () => {
    render(
      <Provider store={makeStore()}>
        <TotalSavings />
      </Provider>
    );
    expect(document.querySelector("table")).toBeDefined();
  });
});
