import { describe, it, expect } from "vitest";
import { render, screen } from "../../test-setup";
import Box from "./Box";

describe("Box", () => {
  it("renders children", () => {
    render(<Box>Test Content</Box>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("renders as a div by default", () => {
    render(<Box>Content</Box>);
    const element = screen.getByText("Content");
    expect(element.tagName).toBe("DIV");
  });

  it("renders as a custom element when as prop is provided", () => {
    render(<Box as="span">Content</Box>);
    const element = screen.getByText("Content");
    expect(element.tagName).toBe("SPAN");
  });

  it("renders as a paragraph element", () => {
    render(<Box as="p">Paragraph</Box>);
    const element = screen.getByText("Paragraph");
    expect(element.tagName).toBe("P");
  });

  it("applies className", () => {
    render(<Box className="custom-class">Content</Box>);
    const element = screen.getByText("Content");
    expect(element).toHaveClass("custom-class");
  });

  it("applies inline styles", () => {
    render(<Box style={{ backgroundColor: "red" }}>Styled</Box>);
    const element = screen.getByText("Styled");
    expect(element).toHaveStyle({ backgroundColor: "rgb(255, 0, 0)" });
  });

  // This file was LLM generated, and these tests weren't good
  // but they're decent scaffolding for better tests later.
  // it("handles margin props (ml, mr, mt, mb)", () => {
  //   render(
  //     <Box ml="md" mr="lg" mt="sm" mb="xl">
  //       Margins
  //     </Box>,
  //   );
  //   const element = screen.getByText("Margins");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles padding props (pl, pr, pt, pb)", () => {
  //   render(
  //     <Box pl="md" pr="lg" pt="sm" pb="xl">
  //       Padding
  //     </Box>,
  //   );
  //   const element = screen.getByText("Padding");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles shorthand margin props (mx, my)", () => {
  //   render(
  //     <Box mx="md" my="lg">
  //       Shorthand Margins
  //     </Box>,
  //   );
  //   const element = screen.getByText("Shorthand Margins");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles shorthand padding props (px, py)", () => {
  //   render(
  //     <Box px="md" py="lg">
  //       Shorthand Padding
  //     </Box>,
  //   );
  //   const element = screen.getByText("Shorthand Padding");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles flex props", () => {
  //   render(
  //     <Box
  //       flex={1}
  //       flexDirection="row"
  //       alignItems="center"
  //       justifyContent="space-between"
  //     >
  //       Flexbox
  //     </Box>,
  //   );
  //   const element = screen.getByText("Flexbox");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles layout props (width, height)", () => {
  //   render(
  //     <Box width="100%" height="200px">
  //       Layout
  //     </Box>,
  //   );
  //   const element = screen.getByText("Layout");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles display props", () => {
  //   render(<Box display="flex">Display Flex</Box>);
  //   const element = screen.getByText("Display Flex");
  //   expect(element).toBeInTheDocument();
  // });

  // it("handles gap prop", () => {
  //   render(<Box gap="md">Gap</Box>);
  //   const element = screen.getByText("Gap");
  //   expect(element).toBeInTheDocument();
  // });

  it("renders with multiple props combined", () => {
    render(
      <Box
        as="section"
        display="flex"
        flexDirection="column"
        gap="md"
        px="lg"
        py="lg"
        className="combined-test"
      >
        Combined
      </Box>,
    );
    const element = screen.getByText("Combined");
    expect(element.tagName).toBe("SECTION");
    expect(element).toHaveClass("combined-test");
  });

  it("renders nested children", () => {
    render(
      <Box>
        <Box>Nested 1</Box>
        <Box>Nested 2</Box>
      </Box>,
    );
    expect(screen.getByText("Nested 1")).toBeInTheDocument();
    expect(screen.getByText("Nested 2")).toBeInTheDocument();
  });
});
