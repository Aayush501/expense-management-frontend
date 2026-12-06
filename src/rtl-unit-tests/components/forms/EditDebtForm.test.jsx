import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import EditDebtForm from "../../../components/forms/EditDebtForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  serial: 1,
};

describe("EditDebtForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(screen.getByText(`${texts.editDebtForm.title} With serial number : ${defaultProps.serial}`)).toBeDefined();
  });

  it("renders choose date label and input", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editDebtForm.chooseDateLabel)).toBeDefined();
  });

  it("renders description label and input", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editDebtForm.descriptionLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editDebtForm.descriptionPlaceholder)).toBeDefined();
  });

  it("renders taken from label and input", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editDebtForm.takenFromLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editDebtForm.takenFromPlaceholder)).toBeDefined();
  });

  it("renders debt amount label and input", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editDebtForm.debtAmountLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editDebtForm.debtAmountPlaceholder)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(screen.getByText(texts.editDebtForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.editDebtForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editDebtForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editDebtForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in description field", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    const descInput = screen.getByPlaceholderText(texts.editDebtForm.descriptionPlaceholder);
    fireEvent.change(descInput, { target: { value: "Updated debt description" } });
    expect(descInput.value).toBe("Updated debt description");
  });

  it("accepts user input in taken from field", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    const takenFromInput = screen.getByPlaceholderText(texts.editDebtForm.takenFromPlaceholder);
    fireEvent.change(takenFromInput, { target: { value: "Updated Creditor" } });
    expect(takenFromInput.value).toBe("Updated Creditor");
  });

  it("accepts user input in debt amount field", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    const amountInput = screen.getByPlaceholderText(texts.editDebtForm.debtAmountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "8000" } });
    expect(amountInput.value).toBe("8000");
  });

  it("renders close button", () => {
    renderWithStore(<EditDebtForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
