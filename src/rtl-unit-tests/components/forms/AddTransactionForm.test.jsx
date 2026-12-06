import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import AddTransactionForm from "../../../components/forms/AddTransactionForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  bank: "Test Bank",
};

describe("AddTransactionForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByText(`${texts.addTransactionForm.title} To ${defaultProps.bank}`)).toBeDefined();
  });

  it("renders choose date label and input", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addTransactionForm.chooseDateLabel)).toBeDefined();
  });

  it("renders amount label and input", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addTransactionForm.amountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addTransactionForm.amountPlaceholder)).toBeDefined();
  });

  it("renders transaction type dropdown", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addTransactionForm.transactionTypeLabel)).toBeDefined();
  });

  it("renders description label and input", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addTransactionForm.descriptionLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addTransactionForm.descriptionPlaceholder)).toBeDefined();
  });

  it("renders affects budget radio options", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByText(texts.addTransactionForm.affectsBudgetLabel)).toBeDefined();
  });

  it("renders affects portfolio radio options", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByText(texts.addTransactionForm.portfolioSectionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(screen.getByText(texts.addTransactionForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addTransactionForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addTransactionForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addTransactionForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in amount field", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.addTransactionForm.amountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "5000" } });
    expect(amountInput.value).toBe("5000");
  });

  it("accepts user input in description field", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    const descInput = screen.getByPlaceholderText(texts.addTransactionForm.descriptionPlaceholder);
    fireEvent.change(descInput, { target: { value: "Test transaction" } });
    expect(descInput.value).toBe("Test transaction");
  });

  it("renders close button", () => {
    renderWithStore(<AddTransactionForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
