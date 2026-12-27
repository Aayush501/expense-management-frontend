import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import NavigationBar from "../../components/Navigationbar";
import { texts } from "../../application-texts/ApplicationTexts";

const makeStore = () =>
  configureStore({
    reducer: {
      user: () => ({ value: { firstName: "John" } }),
      banks: () => ({ value: [] }),
      budget: () => ({ shared: [] }),
      debts: () => ({ value: [] }),
      investments: () => ({ value: [] }),
      ledger: () => ({ value: [] }),
      receivables: () => ({ value: [] }),
    },
  });

const renderNav = (path = "/") =>
  render(
    <Provider store={makeStore()}>
      <MemoryRouter initialEntries={[path]}>
        <NavigationBar />
      </MemoryRouter>
    </Provider>
  );

describe("NavigationBar", () => {
  it("renders Home nav item", () => {
    renderNav();
    expect(screen.getByText(texts.navigationBar.home)).toBeDefined();
  });

  it("renders Ledger nav item", () => {
    renderNav();
    expect(screen.getByText(texts.navigationBar.ledger)).toBeDefined();
  });

  it("renders Portfolio nav item", () => {
    renderNav();
    expect(screen.getByText(texts.navigationBar.portfolio)).toBeDefined();
  });

  it("renders Budget nav item", () => {
    renderNav();
    expect(screen.getByText(texts.navigationBar.budget)).toBeDefined();
  });

  it("renders account options button", () => {
    renderNav();
    expect(screen.getByRole("button", { name: /hello/i })).toBeDefined();
  });

  it("renders a navbar element", () => {
    renderNav();
    expect(document.querySelector(".navbar")).toBeDefined();
  });
});
