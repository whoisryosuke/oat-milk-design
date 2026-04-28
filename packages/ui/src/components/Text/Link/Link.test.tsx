import { describe, it, expect } from "vitest";
import { render, screen } from "../../../test-setup";
import Link from "./Link";

describe("Link", () => {
  describe("anchor link (as='a')", () => {
    it("renders as an anchor element", () => {
      render(<Link as="a">Link Text</Link>);
      const element = screen.getByText("Link Text");
      expect(element.tagName).toBe("A");
    });

    it("renders with href attribute", () => {
      render(
        <Link as="a" href="https://example.com">
          Link Text
        </Link>,
      );
      const element = screen.getByText("Link Text");
      expect(element).toHaveAttribute("href", "https://example.com");
    });

    it("renders with target attribute", () => {
      render(
        <Link as="a" href="https://example.com" target="_blank">
          Link Text
        </Link>,
      );
      const element = screen.getByText("Link Text");
      expect(element).toHaveAttribute("target", "_blank");
    });
  });

  describe("button style link (as='button')", () => {
    it("renders as a button element", () => {
      render(<Link as="button">Button Text</Link>);
      const element = screen.getByText("Button Text");
      expect(element.tagName).toBe("BUTTON");
    });

    it("renders with type attribute", () => {
      render(
        <Link as="button" type="submit">
          Button Text
        </Link>,
      );
      const element = screen.getByText("Button Text");
      expect(element).toHaveAttribute("type", "submit");
    });
  });

  describe("common functionality", () => {
    it("renders children", () => {
      render(<Link as="a">Test Content</Link>);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("applies className", () => {
      render(
        <Link as="a" className="custom-class">
          Link Text
        </Link>,
      );
      const element = screen.getByText("Link Text");
      expect(element).toHaveClass("custom-class");
    });

    it("applies inline styles", () => {
      render(
        <Link as="a" style={{ backgroundColor: "red" }}>
          Link Text
        </Link>,
      );
      const element = screen.getByText("Link Text");
      expect(element).toHaveStyle({ backgroundColor: "rgb(255, 0, 0)" });
    });

    it("renders nested content", () => {
      render(
        <Link as="a">
          <strong>Bold</strong> and normal text
        </Link>,
      );
      expect(screen.getByText("Bold")).toBeInTheDocument();
      expect(screen.getByText("and normal text")).toBeInTheDocument();
    });

    it("renders with multiple combined props", () => {
      render(
        <Link as="a" className="nav-link">
          Combined Link
        </Link>,
      );
      const element = screen.getByText("Combined Link");
      expect(element.tagName).toBe("A");
      expect(element).toHaveClass("nav-link");
    });
  });
});
