import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import DropDownMenu from "../../components/DropDownMenu";
import { texts } from "../../application-texts/ApplicationTexts";

const makeStore = (banks = []) =>
  configureStore({ reducer: { banks: () => ({ value: banks }) } });

describe("DropDownMenu", () => {
  it("renders default select the bank option", () => {
    render(
      <Provider store={makeStore()}>
        <DropDownMenu setBankName={vi.fn()} />
      </Provider>
    );
    expect(screen.getByText(texts.dropDownMenu.selectTheBank)).toBeDefined();
  });

  it("renders bank options when banks exist in store", () => {
    const banks = [
      { id: "1", name: "HDFC" },
      { id: "2", name: "SBI" },
    ];
    render(
      <Provider store={makeStore(banks)}>
        <DropDownMenu setBankName={vi.fn()} />
      </Provider>
    );
    expect(screen.getByText("HDFC")).toBeDefined();
    expect(screen.getByText("SBI")).toBeDefined();
  });

  it("renders a combobox", () => {
    render(
      <Provider store={makeStore()}>
        <DropDownMenu setBankName={vi.fn()} />
      </Provider>
    );
    expect(screen.getByRole("combobox")).toBeDefined();
  });

  it("calls setBankName when a bank is selected", () => {
    const banks = [{ id: "1", name: "HDFC" }];
    const setBankName = vi.fn();
    render(
      <Provider store={makeStore(banks)}>
        <DropDownMenu setBankName={setBankName} />
      </Provider>
    );
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "HDFC" } });
    expect(setBankName).toHaveBeenCalledWith("HDFC");
  });

  it("renders no bank options when banks list is empty", () => {
    render(
      <Provider store={makeStore([])}>
        <DropDownMenu setBankName={vi.fn()} />
      </Provider>
    );
    const options = screen.getAllByRole("option");
    expect(options.length).toBe(1);
  });
});
