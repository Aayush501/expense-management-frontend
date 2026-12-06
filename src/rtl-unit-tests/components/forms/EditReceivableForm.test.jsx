import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import EditReceivableForm from "../../../components/forms/EditReceivableForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  serial: 1,
};

describe("EditReceivableForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(screen.getByText(`${texts.editReceivableForm.title} With serial number : ${defaultProps.serial}`)).toBeDefined();
  });

  it("renders choose date label and input", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editReceivableForm.chooseDateLabel)).toBeDefined();
  });

  it("renders description label and input", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editReceivableForm.descriptionLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editReceivableForm.descriptionPlaceholder)).toBeDefined();
  });

  it("renders given to label and input", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editReceivableForm.givenToLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editReceivableForm.givenToPlaceholder)).toBeDefined();
  });

  it("renders receivable amount label and input", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editReceivableForm.receivableAmountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editReceivableForm.receivableAmountPlaceholder)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(screen.getByText(texts.editReceivableForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.editReceivableForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editReceivableForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editReceivableForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in description field", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    const descInput = screen.getByPlaceholderText(texts.editReceivableForm.descriptionPlaceholder);
    fireEvent.change(descInput, { target: { value: "Updated receivable description" } });
    expect(descInput.value).toBe("Updated receivable description");
  });

  it("accepts user input in given to field", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    const givenToInput = screen.getByPlaceholderText(texts.editReceivableForm.givenToPlaceholder);
    fireEvent.change(givenToInput, { target: { value: "Updated Debtor" } });
    expect(givenToInput.value).toBe("Updated Debtor");
  });

  it("accepts user input in receivable amount field", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.editReceivableForm.receivableAmountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "7000" } });
    expect(amountInput.value).toBe("7000");
  });

  it("renders close button", () => {
    renderWithStore(<EditReceivableForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
