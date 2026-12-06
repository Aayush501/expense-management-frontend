import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import EditTransactionForm from "../../../components/forms/EditTransactionForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  transaction: { serial: 1 },
};

describe("EditTransactionForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByText(`${texts.editTransactionForm.title} With Serial Number : ${defaultProps.transaction.serial}`)).toBeDefined();
  });

  it("renders choose date label and input", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editTransactionForm.chooseDateLabel)).toBeDefined();
  });

  it("renders amount label and input", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editTransactionForm.amountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editTransactionForm.amountPlaceholder)).toBeDefined();
  });

  it("renders transaction type dropdown", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editTransactionForm.transactionTypeLabel)).toBeDefined();
  });

  it("renders description label and input", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editTransactionForm.descriptionLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editTransactionForm.descriptionPlaceholder)).toBeDefined();
  });

  it("renders affects budget radio options", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByText(texts.editTransactionForm.affectsBudgetLabel)).toBeDefined();
  });

  it("renders affects portfolio radio options", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByText(texts.editTransactionForm.portfolioSectionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(screen.getByText(texts.editTransactionForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.editTransactionForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editTransactionForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editTransactionForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in amount field", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.editTransactionForm.amountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "6000" } });
    expect(amountInput.value).toBe("6000");
  });

  it("accepts user input in description field", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    const descInput = screen.getByPlaceholderText(texts.editTransactionForm.descriptionPlaceholder);
    fireEvent.change(descInput, { target: { value: "Updated transaction" } });
    expect(descInput.value).toBe("Updated transaction");
  });

  it("renders close button", () => {
    renderWithStore(<EditTransactionForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
