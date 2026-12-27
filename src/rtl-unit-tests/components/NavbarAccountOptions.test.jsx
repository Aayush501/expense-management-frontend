import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import NavbarAccountOptions from "../../components/NavbarAccountOptions";
import { texts } from "../../application-texts/ApplicationTexts";

const makeStore = (firstName = "John") =>
  configureStore({
    reducer: {
      user: () => ({ value: { firstName } }),
      banks: () => ({ value: [] }),
      budget: () => ({ shared: [] }),
      debts: () => ({ value: [] }),
      investments: () => ({ value: [] }),
      ledger: () => ({ value: [] }),
      receivables: () => ({ value: [] }),
    },
  });

const renderComponent = (path = "/", firstName = "John") =>
  render(
    <Provider store={makeStore(firstName)}>
      <MemoryRouter initialEntries={[path]}>
        <NavbarAccountOptions />
      </MemoryRouter>
    </Provider>
  );

describe("NavbarAccountOptions", () => {
  it("renders hello button with uppercased username", () => {
    renderComponent("/", "John");
    expect(screen.getByText("Hello JOHN")).toBeDefined();
  });

  it("opens popover when button is clicked", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("button", { name: /hello/i }));
    expect(screen.getByText(texts.navbarAccountOptions.popover.logout)).toBeDefined();
  });

  it("shows See Profile option when not on profile page", () => {
    renderComponent("/");
    fireEvent.click(screen.getByRole("button", { name: /hello/i }));
    expect(screen.getByText(texts.navbarAccountOptions.popover.seeProfile)).toBeDefined();
  });

  it("hides See Profile option when on profile page", () => {
    renderComponent("/user/profile");
    fireEvent.click(screen.getByRole("button", { name: /hello/i }));
    expect(screen.queryByText(texts.navbarAccountOptions.popover.seeProfile)).toBeNull();
  });

  it("shows Bank Management option when not on banks page", () => {
    renderComponent("/");
    fireEvent.click(screen.getByRole("button", { name: /hello/i }));
    expect(screen.getByText(texts.navbarAccountOptions.popover.bankManagement)).toBeDefined();
  });

  it("hides Bank Management option when on banks page", () => {
    renderComponent("/user/banks");
    fireEvent.click(screen.getByRole("button", { name: /hello/i }));
    expect(screen.queryByText(texts.navbarAccountOptions.popover.bankManagement)).toBeNull();
  });

  it("always shows Logout option", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("button", { name: /hello/i }));
    expect(screen.getByText(texts.navbarAccountOptions.popover.logout)).toBeDefined();
  });
});
