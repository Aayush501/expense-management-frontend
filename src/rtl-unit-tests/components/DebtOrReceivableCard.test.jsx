import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import DebtOrReceivableCard from "../../components/DebtOrReceivableCard";
import { texts } from "../../application-texts/ApplicationTexts";

const makeStore = () =>
  configureStore({ reducer: { banks: () => ({ value: [] }) } });

const baseProps = {
  serial: 1,
  from: "John Doe",
  amount: 5000,
  date: new Date("2024-01-15"),
  description: "Test debt",
  status: "REMAINING",
  name: "debt",
};

const renderCard = (props = {}) =>
  render(
    <Provider store={makeStore()}>
      <DebtOrReceivableCard {...baseProps} {...props} />
    </Provider>
  );

describe("DebtOrReceivableCard", () => {
  it("renders serial and status in header", () => {
    renderCard();
    expect(screen.getByText(`${baseProps.serial}.${baseProps.status}`)).toBeDefined();
  });

  it("renders from label with value", () => {
    renderCard();
    expect(
      screen.getByText((content, element) =>
        element.tagName.toLowerCase() === "div" &&
        element.classList.contains("list-group-item") &&
        element.textContent.includes(texts.debtOrReceivableCard.fromLabel) &&
        element.textContent.includes(baseProps.from)
      )
    ).toBeInTheDocument();
  });

  it("renders amount label with value", () => {
    renderCard();
    expect(
      screen.getByText((content, element) =>
        element.tagName.toLowerCase() === "div" &&
        element.classList.contains("list-group-item") &&
        element.textContent.includes(texts.debtOrReceivableCard.amountLabel) &&
        element.textContent.includes(baseProps.amount)
      )
    ).toBeInTheDocument();
  });

  it("renders date label with formatted date", () => {
    renderCard();
    expect(
      screen.getByText((content, element) =>
        element.tagName.toLowerCase() === "div" &&
        element.classList.contains("list-group-item") &&
        element.textContent.includes(baseProps.date.toDateString())
      )
    ).toBeInTheDocument();
  });

  it("renders description", () => {
    renderCard();
    expect(screen.getByText(baseProps.description)).toBeDefined();
  });

  it("renders mark as settled and edit buttons when status is REMAINING", () => {
    renderCard();
    expect(screen.getByText(texts.debtOrReceivableCard.markAsSettledButton)).toBeDefined();
    expect(screen.getByText(texts.debtOrReceivableCard.editButton)).toBeDefined();
  });

  it("does not render action buttons when status is not REMAINING", () => {
    renderCard({ status: "PAID" });
    expect(screen.queryByText(texts.debtOrReceivableCard.markAsSettledButton)).toBeNull();
    expect(screen.queryByText(texts.debtOrReceivableCard.editButton)).toBeNull();
  });

  it("shows mark as settled form when mark as settled button is clicked", async () => {
    renderCard();
    fireEvent.click(screen.getByText(texts.debtOrReceivableCard.markAsSettledButton));
    expect(document.querySelector(".modal")).toBeDefined();
  });
});
