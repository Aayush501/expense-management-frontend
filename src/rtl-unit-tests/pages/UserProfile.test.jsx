import { describe, it, expect } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Routes, Route } from "react-router-dom";
import UserProfile from "../../pages/UserProfile";
import { texts } from "../../application-texts/ApplicationTexts";
import { renderWithProviders } from "./testUtils";

const user = {
  username: "Aks",
  firstName: "Ashu",
  lastName: "Kumar",
  email: "ashu@gmail.com",
  phone: "9876543210",
};

const makeStore = () => configureStore({ reducer: { user: () => ({ value: user }) } });

const renderProfile = () =>
  renderWithProviders(
    <Routes>
      <Route path="/ledger" element={<div>Ledger Page</div>} />
      <Route path="/user/profile" element={<UserProfile />} />
    </Routes>,
    { route: ["/ledger", "/user/profile"], store: makeStore() }
  );

describe("UserProfile", () => {
  it("renders the back button", () => {
    renderProfile();
    expect(screen.getByText(texts.userProfilePage.backButton)).toBeInTheDocument();
  });

  it("renders the logged in username", () => {
    renderProfile();
    expect(screen.getByRole("heading", { name: "Aks" })).toBeInTheDocument();
  });

  it("renders the profile details", () => {
    renderProfile();
    expect(screen.getByText(texts.userProfilePage.fullNameLabel)).toBeInTheDocument();
    expect(screen.getByText("Ashu Kumar")).toBeInTheDocument();
    expect(screen.getByText(texts.userProfilePage.emailLabel)).toBeInTheDocument();
    expect(screen.getByText("ashu@gmail.com")).toBeInTheDocument();
    expect(screen.getByText(texts.userProfilePage.phoneLabel)).toBeInTheDocument();
    expect(screen.getByText("9876543210")).toBeInTheDocument();
  });

  it("renders the profile action buttons", () => {
    renderProfile();
    expect(screen.getByRole("button", { name: texts.userProfilePage.updateProfileButton })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: texts.userProfilePage.changePasswordButton })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: texts.userProfilePage.deleteAccountButton })).toBeInTheDocument();
  });

  it("navigates back when the back button is clicked", () => {
    renderProfile();
    fireEvent.click(screen.getByText(texts.userProfilePage.backButton));
    expect(screen.getByText("Ledger Page")).toBeInTheDocument();
  });
});