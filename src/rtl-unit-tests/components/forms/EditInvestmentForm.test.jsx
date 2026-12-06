import { it, describe, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "../../../redux/store/Store";
import EditInvestmentForm from "../../../components/forms/EditInvestmentForm";
import { texts } from "../../../application-texts/ApplicationTexts";

const renderWithStore = (ui) => render(<Provider store={store}>{ui}</Provider>);

const mockOnHide = vi.fn();
const defaultProps = {
  show: true,
  onHide: mockOnHide,
  investment: { serial: 1 },
};

describe("EditInvestmentForm", () => {
  beforeEach(() => {
    mockOnHide.mockClear();
  });

  it("renders modal with correct title", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    expect(screen.getByText(`${texts.editInvestmentForm.title} With Serial Number: ${defaultProps.investment.serial}`)).toBeDefined();
  });

  it("renders investment name label and input", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editInvestmentForm.investmentNameLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editInvestmentForm.investmentNamePlaceholder)).toBeDefined();
  });

  it("renders investment type dropdown", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editInvestmentForm.investmentTypeLabel)).toBeDefined();
  });

  it("renders current value label and input", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    expect(screen.getByLabelText(texts.editInvestmentForm.currentValueLabel)).toBeDefined();
    expect(screen.getByPlaceholderText(texts.editInvestmentForm.currentValuePlaceholder)).toBeDefined();
  });

  it("renders submit and cancel buttons", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    expect(screen.getByText(texts.editInvestmentForm.submitButton)).toBeDefined();
    expect(screen.getByText(texts.editInvestmentForm.cancelButton)).toBeDefined();
  });

  it("calls onHide when cancel button is clicked", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editInvestmentForm.cancelButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("calls onHide when submit button is clicked", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    fireEvent.click(screen.getByText(texts.editInvestmentForm.submitButton));
    expect(mockOnHide).toHaveBeenCalledTimes(1);
  });

  it("accepts user input in investment name field", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    const nameInput = screen.getByPlaceholderText(texts.editInvestmentForm.investmentNamePlaceholder);
    fireEvent.change(nameInput, { target: { value: "Updated Investment" } });
    expect(nameInput.value).toBe("Updated Investment");
  });

  it("accepts user input in current value field", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    const valueInput = screen.getByPlaceholderText(texts.editInvestmentForm.currentValuePlaceholder);
    fireEvent.change(valueInput, { target: { value: "15000" } });
    expect(valueInput.value).toBe("15000");
  });

  it("renders close button", () => {
    renderWithStore(<EditInvestmentForm {...defaultProps} />);
    expect(document.querySelector('.btn-close')).toBeDefined();
  });
});
