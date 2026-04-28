import { describe, it, expect } from "vitest";
import {
  getTokenForProp,
  handleResponsiveProps,
  LAYOUT_PROP_TO_TOKEN,
  TEXT_PROP_TO_TOKEN,
} from "./responsive";
import { responsive } from "../../themes/variants/responsive.stylex";

describe("getTokenForProp", () => {
  it("returns CSS variable when token exists in the token map", () => {
    const result = getTokenForProp("width", "1", LAYOUT_PROP_TO_TOKEN);
    expect(result).toBe("var(--oat-space-1)");
  });

  it("returns raw value when token does not exist", () => {
    const result = getTokenForProp("width", "100%", LAYOUT_PROP_TO_TOKEN);
    expect(result).toBe("100%");
  });

  it("returns raw value when token map is empty for the prop", () => {
    const result = getTokenForProp("flex", "1", LAYOUT_PROP_TO_TOKEN);
    expect(result).toBe("1");
  });

  it("uses default token map when prop is not in custom map", () => {
    const result = getTokenForProp("height", "4", LAYOUT_PROP_TO_TOKEN);
    expect(result).toBe("var(--oat-space-4)");
  });

  it("handles fontSize prop with fontSizes token map", () => {
    const result = getTokenForProp("fontSize", "2", TEXT_PROP_TO_TOKEN);
    expect(result).toBe("2");
  });

  it("returns raw value for non-existent font size token", () => {
    const result = getTokenForProp("fontSize", "large", TEXT_PROP_TO_TOKEN);
    expect(result).toBe("large");
  });
});

describe("handleResponsiveProps", () => {
  describe("non-responsive values", () => {
    it("returns inline styles for non-responsive values", () => {
      const props = { width: 2 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.style).toEqual({ "--width": "var(--oat-space-2)" });
    });

    it("returns raw CSS values as inline styles", () => {
      const props = { width: "100%" };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.style).toEqual({ "--width": "100%" });
    });

    it("returns className array for supported props", () => {
      const props = { width: 1 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.className).toContain(responsive.width);
    });
  });

  describe("responsive values with breakpoints", () => {
    it("generates correct CSS var names for default breakpoint", () => {
      const props = {
        width: { default: 2, sm: 4, md: 6 },
      };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      const style = result.style as Record<string, string>;
      expect(style["--width"]).toBe("var(--oat-space-2)");
      expect(style["--width-sm"]).toBe("var(--oat-space-4)");
      expect(style["--width-md"]).toBe("var(--oat-space-6)");
    });

    it("generates breakpoint CSS vars with correct suffix", () => {
      const props = {
        display: { default: "flex", lg: "grid" },
      };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      const style = result.style as Record<string, string>;
      expect(style["--display"]).toBe("flex");
      expect(style["--display-lg"]).toBe("grid");
    });
  });

  describe("shorthand props", () => {
    it("returns multiple classes for mx shorthand", () => {
      const props = { mx: 2 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.className).toContain(responsive.marginLeft);
      expect(result.className).toContain(responsive.marginRight);
    });

    it("returns multiple classes for my shorthand", () => {
      const props = { my: 3 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.className).toContain(responsive.marginTop);
      expect(result.className).toContain(responsive.marginBottom);
    });

    it("returns multiple classes for px shorthand", () => {
      const props = { px: 1 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.className).toContain(responsive.paddingLeft);
      expect(result.className).toContain(responsive.paddingRight);
    });

    it("returns multiple classes for py shorthand", () => {
      const props = { py: 4 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.className).toContain(responsive.paddingTop);
      expect(result.className).toContain(responsive.paddingBottom);
    });

    it("returns single class for directional shorthand (ml, mr, mt, mb)", () => {
      const props = { ml: 2 };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.className).toContain(responsive.marginLeft);
      expect(result.className.length).toBe(1);
    });
  });

  describe("unsupported props and edge cases", () => {
    it("skips undefined values", () => {
      const props = { width: undefined };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.style).toEqual({});
      expect(result.className).toEqual([]);
    });

    it("skips null values", () => {
      const props = { width: null };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.style).toEqual({});
      expect(result.className).toEqual([]);
    });

    it("skips unsupported props", () => {
      const props = { backgroundColor: "red", color: "blue" };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.style).toEqual({});
      expect(result.className).toEqual([]);
    });

    it("handles empty props object", () => {
      const result = handleResponsiveProps(
        {},
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      expect(result.style).toEqual({});
      expect(result.className).toEqual([]);
    });

    it("handles mixed supported and unsupported props", () => {
      const props = {
        width: 2,
        backgroundColor: "red",
        mx: 1,
        unknown: "value",
      };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      const style = result.style as Record<string, string>;
      expect(style["--width"]).toBe("var(--oat-space-2)");
      expect(style["--unknown"]).toBeUndefined();
      expect(result.className.length).toBe(3);
    });
  });

  describe("multiple props", () => {
    it("handles multiple props with different types", () => {
      const props = {
        width: 2,
        display: "flex",
        mx: 3,
        fontSize: 4,
      };
      const result = handleResponsiveProps(
        props,
        LAYOUT_PROP_TO_TOKEN,
        responsive,
      );
      const style = result.style as Record<string, string>;
      expect(style["--width"]).toBe("var(--oat-space-2)");
      expect(result.className).toContain(responsive.width);
      expect(result.className).toContain(responsive.marginLeft);
      expect(result.className).toContain(responsive.marginRight);
    });
  });
});
