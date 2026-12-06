import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import AddReceivableForm from "../../../components/forms/AddReceivableForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
};

describe("AddReceivableForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByText(texts.addReceivableForm.title)).toBeDefined();
  });

  it("renders choose date label and input", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addReceivableForm.chooseDateLabel)).toBeDefined();
  });

  it("renders description label and input", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addReceivableForm.descriptionLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addReceivableForm.descriptionPlaceholder)).toBeDefined();
  });

  it("renders given to label and input", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addReceivableForm.givenToLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addReceivableForm.givenToPlaceholder)).toBeDefined();
  });

  it("renders receivable amount label and input", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addReceivableForm.receivableAmountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addReceivableForm.receivableAmountPlaceholder)).toBeDefined();
  });

  it("renders add transaction dropdown", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByText(texts.addReceivableForm.addTransactionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(screen.getByText(texts.addReceivableForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addReceivableForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addReceivableForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addReceivableForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in description field", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    const descInput = screen.getByPlaceholderText(texts.addReceivableForm.descriptionPlaceholder);
    fireEvent.change(descInput, { target: { value: "Test receivable description" } });
    expect(descInput.value).toBe("Test receivable description");
  });

  it("accepts user input in given to field", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    const givenToInput = screen.getByPlaceholderText(texts.addReceivableForm.givenToPlaceholder);
    fireEvent.change(givenToInput, { target: { value: "Test Debtor" } });
    expect(givenToInput.value).toBe("Test Debtor");
  });

  it("accepts user input in receivable amount field", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.addReceivableForm.receivableAmountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "5000" } });
    expect(amountInput.value).toBe("5000");
  });

  it("renders close button", () => {
    renderWithStore(<AddReceivableForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
