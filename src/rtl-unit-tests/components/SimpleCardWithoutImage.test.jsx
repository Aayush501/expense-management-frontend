import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SimpleCardWithoutImage from "../../components/SimpleCardWithoutImage";

const defaultProps = {
  title: "Test Title",
  subtitle: "Test Subtitle",
  texts: ["Text line 1", "Text line 2"],
  links: [{ text: "Click me", link: "/some-path", onClick: vi.fn() }],
};

describe("SimpleCardWithoutImage", () => {
  it("renders the title", () => {
    render(<SimpleCardWithoutImage {...defaultProps} />);
    expect(screen.getByText("Test Title")).toBeDefined();
  });

  it("renders the subtitle", () => {
    render(<SimpleCardWithoutImage {...defaultProps} />);
    expect(screen.getByText("Test Subtitle")).toBeDefined();
  });

  it("renders all text lines", () => {
    render(<SimpleCardWithoutImage {...defaultProps} />);
    expect(screen.getByText("Text line 1")).toBeDefined();
    expect(screen.getByText("Text line 2")).toBeDefined();
  });

  it("renders all links", () => {
    render(<SimpleCardWithoutImage {...defaultProps} />);
    expect(screen.getByText("Click me")).toBeDefined();
  });

  it("calls onClick when link is clicked", () => {
    const onClick = vi.fn();
    render(
      <SimpleCardWithoutImage
        {...defaultProps}
        links={[{ text: "Click me", link: "/path", onClick }]}
      />
    );
    fireEvent.click(screen.getByText("Click me"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders empty texts array without error", () => {
    render(<SimpleCardWithoutImage {...defaultProps} texts={[]} />);
    expect(screen.getByText("Test Title")).toBeDefined();
  });

  it("renders empty links array without error", () => {
    render(<SimpleCardWithoutImage {...defaultProps} links={[]} />);
    expect(screen.getByText("Test Title")).toBeDefined();
  });
});
