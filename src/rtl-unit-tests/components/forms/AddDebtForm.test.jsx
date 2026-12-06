import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import AddDebtForm from "../../../components/forms/AddDebtForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
};

describe("AddDebtForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByText(texts.addDebtForm.title)).toBeDefined();
  });

  it("renders choose date label and input", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addDebtForm.chooseDateLabel)).toBeDefined();
  });

  it("renders description label and input", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addDebtForm.descriptionLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addDebtForm.descriptionPlaceholder)).toBeDefined();
  });

  it("renders taken from label and input", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addDebtForm.takenFromLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addDebtForm.takenFromPlaceholder)).toBeDefined();
  });

  it("renders debt amount label and input", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addDebtForm.debtAmountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addDebtForm.debtAmountPlaceholder)).toBeDefined();
  });

  it("renders add transaction dropdown", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByText(texts.addDebtForm.addTransactionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    expect(screen.getByText(texts.addDebtForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addDebtForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addDebtForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addDebtForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in description field", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    const descInput = screen.getByPlaceholderText(texts.addDebtForm.descriptionPlaceholder);
    fireEvent.change(descInput, { target: { value: "Test debt description" } });
    expect(descInput.value).toBe("Test debt description");
  });

  it("accepts user input in taken from field", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    const takenFromInput = screen.getByPlaceholderText(texts.addDebtForm.takenFromPlaceholder);
    fireEvent.change(takenFromInput, { target: { value: "Test Creditor" } });
    expect(takenFromInput.value).toBe("Test Creditor");
  });

  it("accepts user input in debt amount field", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.addDebtForm.debtAmountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "5000" } });
    expect(amountInput.value).toBe("5000");
  });

  it("renders close button", () => {
    renderWithStore(<AddDebtForm {...defaultProps} />);
    const closeButton = document.querySelector('.btn-close');
    expect(closeButton).toBeDefined();
  });
});
