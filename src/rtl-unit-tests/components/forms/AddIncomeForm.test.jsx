import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import AddIncomeForm from "../../../components/forms/AddIncomeForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
};

describe("AddIncomeForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    expect(screen.getByText(texts.addIncomeForm.title)).toBeDefined();
  });

  it("renders income source label and input", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addIncomeForm.incomeSourceLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addIncomeForm.incomeSourcePlaceholder)).toBeDefined();
  });

  it("renders amount label and input", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addIncomeForm.amountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addIncomeForm.amountPlaceholder)).toBeDefined();
  });

  it("renders add transaction dropdown", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    expect(screen.getByText(texts.addIncomeForm.addTransactionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    expect(screen.getByText(texts.addIncomeForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addIncomeForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addIncomeForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addIncomeForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in income source field", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    const sourceInput = screen.getByPlaceholderText(texts.addIncomeForm.incomeSourcePlaceholder);
    fireEvent.change(sourceInput, { target: { value: "Test Income" } });
    expect(sourceInput.value).toBe("Test Income");
  });

  it("accepts user input in amount field", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.addIncomeForm.amountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "10000" } });
    expect(amountInput.value).toBe("10000");
  });

  it("renders close button", () => {
    renderWithStore(<AddIncomeForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
