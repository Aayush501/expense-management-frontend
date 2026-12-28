import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { screen, fireEvent, waitFor } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import Login from "../../pages/Login";
import { texts } from "../../application-texts/ApplicationTexts";
import userData from "../../../public/data/UserData.json";
import { makeStore, mockFetch, renderWithProviders, jsonResponse } from "./testUtils";

const mockLogin = () => {
  mockFetch((url) => {
    if (url.endsWith("/data/UserData.json")) return Promise.resolve(jsonResponse(userData));
    return Promise.resolve(jsonResponse([]));
  });
};

const renderLogin = (store = makeStore()) =>
  renderWithProviders(
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<div>Signup Page</div>} />
    </Routes>,
    { route: "/login", store }
  );

describe("Login", () => {
  beforeEach(() => {
    mockLogin();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders the username and password fields", () => {
    renderLogin();
    expect(screen.getByLabelText(texts.loginPage.usernameOrEmailLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.loginPage.passwordLabel)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.loginPage.usernameOrEmailControlPlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.loginPage.passwordControlPlaceholder)).toBeInTheDocument();
  });

  it("accepts input in the username and password fields", () => {
    renderLogin();
    fireEvent.change(screen.getByLabelText(texts.loginPage.usernameOrEmailLabel), { target: { value: "Aks" } });
    fireEvent.change(screen.getByLabelText(texts.loginPage.passwordLabel), { target: { value: "aks" } });
    expect(screen.getByLabelText(texts.loginPage.usernameOrEmailLabel)).toHaveValue("Aks");
    expect(screen.getByLabelText(texts.loginPage.passwordLabel)).toHaveValue("aks");
  });

  it("shows an alert when submitting empty credentials", () => {
    renderLogin();
    fireEvent.click(screen.getByRole("button", { name: texts.loginPage.submitButton }));
    expect(window.alert).toHaveBeenCalledWith(texts.loginPage.alertMessage);
  });

  it("logs in with valid credentials", async () => {
    const store = makeStore();
    renderLogin(store);
    fireEvent.change(screen.getByLabelText(texts.loginPage.usernameOrEmailLabel), { target: { value: "Aks" } });
    fireEvent.change(screen.getByLabelText(texts.loginPage.passwordLabel), { target: { value: "aks" } });
    fireEvent.click(screen.getByRole("button", { name: texts.loginPage.submitButton }));
    await waitFor(() => expect(store.getState().user.value.username).toBe("Aks"));
  });

  it("navigates to the signup page when the signup button is clicked", () => {
    renderLogin();
    fireEvent.click(screen.getByRole("button", { name: texts.loginPage.signupButton }));
    expect(screen.getByText("Signup Page")).toBeInTheDocument();
  });
});