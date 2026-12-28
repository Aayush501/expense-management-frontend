import { vi } from "vitest";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import userReducer from "../../redux/slices/userSlice";
import banksReducer from "../../redux/slices/banksSlice";
import ledgerReducer from "../../redux/slices/ledgerSlice";
import debtsReducer from "../../redux/slices/debtsSlice";
import receivablesReducer from "../../redux/slices/receivablesSlice";
import investmentsReducer from "../../redux/slices/investmentsSlice";
import budgetReducer from "../../redux/slices/budgetSlice";
import applicationStateReducer from "../../redux/slices/applicationStateSlice";

export const makeStore = (preloadedState) =>
  configureStore({
    reducer: {
      user: userReducer,
      banks: banksReducer,
      ledger: ledgerReducer,
      debts: debtsReducer,
      receivables: receivablesReducer,
      investments: investmentsReducer,
      budget: budgetReducer,
      applicationState: applicationStateReducer,
    },
    preloadedState,
  });

export const jsonResponse = (data) => ({
  ok: true,
  json: async () => data,
});

export const mockFetch = (handler) => {
  vi.stubGlobal("fetch", vi.fn(handler));
};

export const renderWithProviders = (ui, { store = makeStore(), route = "/" } = {}) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={Array.isArray(route) ? route : [route]}>
        {ui}
      </MemoryRouter>
    </Provider>
  );