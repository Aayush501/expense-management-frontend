import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import AddExpectedExpenseForm from "../../../components/forms/AddExpectedExpenseForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
};

describe("AddExpectedExpenseForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    expect(screen.getByText(texts.expectedExpenseForm.title)).toBeDefined();
  });

  it("renders expense name label and input", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.expectedExpenseForm.expenseNameLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.expectedExpenseForm.expectedExpensePlaceholder)).toBeDefined();
  });

  it("renders expected amount label and input", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.expectedExpenseForm.expectedAmountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.expectedExpenseForm.expectedAmountPlaceholder)).toBeDefined();
  });

  it("renders add transaction dropdown", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    expect(screen.getByText(texts.expectedExpenseForm.addTransactionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    expect(screen.getByText(texts.expectedExpenseForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.expectedExpenseForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.expectedExpenseForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.expectedExpenseForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in expense name field", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    const nameInput = screen.getByPlaceholderText(texts.expectedExpenseForm.expectedExpensePlaceholder);
    fireEvent.change(nameInput, { target: { value: "Test Expense" } });
    expect(nameInput.value).toBe("Test Expense");
  });

  it("accepts user input in expected amount field", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.expectedExpenseForm.expectedAmountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "5000" } });
    expect(amountInput.value).toBe("5000");
  });

  it("renders close button", () => {
    renderWithStore(<AddExpectedExpenseForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
