import { describe, it, expect } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import Signup from "../../pages/Signup";
import { texts } from "../../application-texts/ApplicationTexts";
import { renderWithProviders } from "./testUtils";

const renderSignup = () =>
  renderWithProviders(
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<div>Home Page</div>} />
    </Routes>,
    { route: "/signup" }
  );

describe("Signup", () => {
  it("renders all signup fields", () => {
    renderSignup();
    expect(screen.getByLabelText(texts.signupPage.firstNameLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.signupPage.lastNameLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.signupPage.usernameLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.signupPage.passwordLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.signupPage.emailLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(texts.signupPage.phoneLabel)).toBeInTheDocument();
  });

  it("renders the signup placeholders", () => {
    renderSignup();
    expect(screen.getByPlaceholderText(texts.signupPage.firstNamePlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.signupPage.lastNamePlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.signupPage.usernamePlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.signupPage.passwordPlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.signupPage.emailPlaceholder)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(texts.signupPage.phonePlaceholder)).toBeInTheDocument();
  });

  it("accepts input in all signup fields", () => {
    renderSignup();
    fireEvent.change(screen.getByLabelText(texts.signupPage.firstNameLabel), { target: { value: "John" } });
    fireEvent.change(screen.getByLabelText(texts.signupPage.lastNameLabel), { target: { value: "Doe" } });
    fireEvent.change(screen.getByLabelText(texts.signupPage.usernameLabel), { target: { value: "johndoe" } });
    fireEvent.change(screen.getByLabelText(texts.signupPage.passwordLabel), { target: { value: "password123" } });
    fireEvent.change(screen.getByLabelText(texts.signupPage.emailLabel), { target: { value: "john@example.com" } });
    fireEvent.change(screen.getByLabelText(texts.signupPage.phoneLabel), { target: { value: "1234567890" } });
    expect(screen.getByLabelText(texts.signupPage.firstNameLabel)).toHaveValue("John");
    expect(screen.getByLabelText(texts.signupPage.lastNameLabel)).toHaveValue("Doe");
    expect(screen.getByLabelText(texts.signupPage.usernameLabel)).toHaveValue("johndoe");
    expect(screen.getByLabelText(texts.signupPage.passwordLabel)).toHaveValue("password123");
    expect(screen.getByLabelText(texts.signupPage.emailLabel)).toHaveValue("john@example.com");
    expect(screen.getByLabelText(texts.signupPage.phoneLabel)).toHaveValue("1234567890");
  });

  it("renders the submit and login buttons", () => {
    renderSignup();
    expect(screen.getByRole("button", { name: texts.signupPage.submitButton })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: texts.signupPage.loginButton })).toBeInTheDocument();
  });

  it("navigates to the home page when the login button is clicked", () => {
    renderSignup();
    fireEvent.click(screen.getByRole("button", { name: texts.signupPage.loginButton }));
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });
});