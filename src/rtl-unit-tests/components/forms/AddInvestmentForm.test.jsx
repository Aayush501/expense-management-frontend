import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AddInvestmentForm from "../../../components/forms/AddInvestmentForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
};

describe("AddInvestmentForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByText(texts.addInvestmentForm.title)).toBeDefined();
  });

  it("renders investment name label and input", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addInvestmentForm.investmentNameLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addInvestmentForm.investmentNamePlaceholder)).toBeDefined();
  });

  it("renders investment type dropdown", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addInvestmentForm.investmentTypeLabel)).toBeDefined();
  });

  it("renders installment amount label and input", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addInvestmentForm.installmentAmountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addInvestmentForm.installmentAmountPlaceholder)).toBeDefined();
  });

  it("renders cumulative label and input", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addInvestmentForm.cumulativeLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addInvestmentForm.cumulativePlaceholder)).toBeDefined();
  });

  it("renders current value label and input", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addInvestmentForm.currentValueLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addInvestmentForm.currentValuePlaceholder)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    expect(screen.getByText(texts.addInvestmentForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addInvestmentForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addInvestmentForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addInvestmentForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in investment name field", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    const nameInput = screen.getByPlaceholderText(texts.addInvestmentForm.investmentNamePlaceholder);
    fireEvent.change(nameInput, { target: { value: "Test Investment" } });
    expect(nameInput.value).toBe("Test Investment");
  });

  it("accepts user input in installment amount field", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.addInvestmentForm.installmentAmountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "1000" } });
    expect(amountInput.value).toBe("1000");
  });

  it("accepts user input in cumulative field", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    const cumulativeInput = screen.getByPlaceholderText(texts.addInvestmentForm.cumulativePlaceholder);
    fireEvent.change(cumulativeInput, { target: { value: "12" } });
    expect(cumulativeInput.value).toBe("12");
  });

  it("accepts user input in current value field", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    const valueInput = screen.getByPlaceholderText(texts.addInvestmentForm.currentValuePlaceholder);
    fireEvent.change(valueInput, { target: { value: "12000" } });
    expect(valueInput.value).toBe("12000");
  });

  it("renders close button", () => {
    render(<AddInvestmentForm {...defaultProps} />);
    const closeButton = document.querySelector('.btn-close');
    expect(closeButton).toBeDefined();
  });
});