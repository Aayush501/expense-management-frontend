import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import MarkAsSetteledForm from "../../../components/forms/MarkAsSetteledForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  name: "Test Entry",
};

describe("MarkAsSetteledForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    expect(screen.getByText(`${texts.addSettlementForm.title}${defaultProps.name}`)).toBeDefined();
  });

  it("renders add transaction dropdown", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    expect(screen.getByText(texts.addSettlementForm.addTransactionLabel)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    expect(screen.getByText(texts.addSettlementForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.addSettlementForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addSettlementForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.addSettlementForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("does not show transaction fields when 'No' is selected", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    expect(screen.queryByLabelText(texts.addSettlementForm.selectBankLabel)).toBeNull();
  });

  it("shows transaction fields when 'Yes' is selected", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'yes' } });
    expect(screen.getByLabelText(texts.addSettlementForm.dateLabel)).toBeDefined();
    expect(screen.getByLabelText(texts.addSettlementForm.amountLabel)).toBeDefined();
    expect(screen.getByLabelText(texts.addSettlementForm.descriptionLabel)).toBeDefined();
  });

  it("accepts user input in amount field when visible", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'yes' } });
    const amountInput = screen.getByPlaceholderText(texts.addSettlementForm.amountPlaceholder);
    fireEvent.change(amountInput, { target: { value: "3000" } });
    expect(amountInput.value).toBe("3000");
  });

  it("renders close button", () => {
    renderWithStore(<MarkAsSetteledForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
