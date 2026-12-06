import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import EditBankForm from "../../../components/forms/EditBankForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  bankId: "123",
  bankName: "Old Bank Name",
  linkedEmail: "old@email.com",
  linkedPhoneNumber: "9876543210",
};

describe("EditBankForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(screen.getByText(texts.editBankForm.title)).toBeDefined();
  });

  it("renders bank id", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(screen.getByText(`ID : ${defaultProps.bankId}`)).toBeDefined();
  });

  it("renders current and update bank name fields", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editBankForm.currentBankName)).toBeDefined();
    expect(screen.getByLabelText(texts.editBankForm.updateBankName)).toBeDefined();
  });

  it("renders current and update linked email fields", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editBankForm.currentLinkedEmail)).toBeDefined();
    expect(screen.getByLabelText(texts.editBankForm.updateLinkedEmail)).toBeDefined();
  });

  it("renders current and update linked phone number fields", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editBankForm.currentLinkedPhoneNumber)).toBeDefined();
    expect(screen.getByLabelText(texts.editBankForm.updateLinkedPhoneNumber)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(screen.getByText(texts.editBankForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.editBankForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    render(<EditBankForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editBankForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    render(<EditBankForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editBankForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in update bank name field", () => {
    render(<EditBankForm {...defaultProps} />);
    const updateNameInput = screen.getByPlaceholderText(texts.editBankForm.updateBankNamePlaceholder);
    fireEvent.change(updateNameInput, { target: { value: "New Bank Name" } });
    expect(updateNameInput.value).toBe("New Bank Name");
  });

  it("accepts user input in update email field", () => {
    render(<EditBankForm {...defaultProps} />);
    const updateEmailInput = screen.getByPlaceholderText(texts.editBankForm.updateLinkedEmailPlaceholder);
    fireEvent.change(updateEmailInput, { target: { value: "new@email.com" } });
    expect(updateEmailInput.value).toBe("new@email.com");
  });

  it("accepts user input in update phone number field", () => {
    render(<EditBankForm {...defaultProps} />);
    const updatePhoneInput = screen.getByPlaceholderText(texts.editBankForm.updateLinkedPhoneNumberPlaceholder);
    fireEvent.change(updatePhoneInput, { target: { value: "1234567890" } });
    expect(updatePhoneInput.value).toBe("1234567890");
  });

  it("renders close button", () => {
    render(<EditBankForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
