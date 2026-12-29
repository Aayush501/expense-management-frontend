import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AddBankForm from "../../../components/forms/AddBankForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
};

describe("AddBankForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    render(<AddBankForm {...defaultProps} />);
    expect(screen.getByText(texts.addBankForm.title)).toBeDefined();
  });

  it("renders bank name label and input", () => {
    render(<AddBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addBankForm.addBankNameLable)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addBankForm.addBankNamePlaceholder)).toBeDefined();
  });

  it("renders linked email label and input", () => {
    render(<AddBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addBankForm.enterLinkedEmailLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addBankForm.enterLinkedEmailPlaceholder)).toBeDefined();
  });

  it("renders linked phone number label and input", () => {
    render(<AddBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addBankForm.linkedPhoneNumberLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addBankForm.linkedPhoneNumberPlaceholder)).toBeDefined();
  });

  it("renders initial balance label and input", () => {
    render(<AddBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.addBankForm.initialBalanceLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.addBankForm.initialBalancePlaceholder)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    render(<AddBankForm {...defaultProps} />);
    expect(screen.getByText(texts.addBankForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addBankForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    render(<AddBankForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addBankForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    render(<AddBankForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addBankForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in bank name field", () => {
    render(<AddBankForm {...defaultProps} />);
    const bankNameInput = screen.getByPlaceholderText(texts.addBankForm.addBankNamePlaceholder);
    fireEvent.change(bankNameInput, { target: { value: "Test Bank" } });
    expect(bankNameInput.value).toBe("Test Bank");
  });

  it("accepts user input in email field", () => {
    render(<AddBankForm {...defaultProps} />);
    const emailInput = screen.getByPlaceholderText(texts.addBankForm.enterLinkedEmailPlaceholder);
    fireEvent.change(emailInput, { target: { value: "test@bank.com" } });
    expect(emailInput.value).toBe("test@bank.com");
  });

  it("accepts user input in phone number field", () => {
    render(<AddBankForm {...defaultProps} />);
    const phoneInput = screen.getByPlaceholderText(texts.addBankForm.linkedPhoneNumberPlaceholder);
    fireEvent.change(phoneInput, { target: { value: "1234567890" } });
    expect(phoneInput.value).toBe("1234567890");
  });

  it("accepts user input in initial balance field", () => {
    render(<AddBankForm {...defaultProps} />);
    const balanceInput = screen.getByPlaceholderText(texts.addBankForm.initialBalancePlaceholder);
    fireEvent.change(balanceInput, { target: { value: "10000" } });
    expect(balanceInput.value).toBe("10000");
  });

  it("renders all form groups", () => {
    render(<AddBankForm {...defaultProps} />);
    const formGroups = document.querySelectorAll(".mb-3");
    expect(formGroups).toHaveLength(4);
  });
});