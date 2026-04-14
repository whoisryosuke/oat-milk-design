import * as stylex from "@stylexjs/stylex";
import React from "react";
import { ResponsiveStyleProp } from "../../themes/variables/breakpoints.stylex";
import {
  accentThemes,
  AccentThemes,
} from "../../themes/variables/accent.stylex";
import {
  radiusStyles,
  sizeStyles,
  variantStyles,
  resizeStyles,
} from "./TextArea.stylex";

export type TextAreaProps = Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "size"
> & {
  size?: ResponsiveStyleProp<"1" | "2" | "3">;
  variant?: "classic" | "surface" | "soft";
  resize?: ResponsiveStyleProp<"none" | "vertical" | "horizontal" | "both">;
  color?: AccentThemes;
  radius?: keyof typeof radiusStyles;
};

const baseStyles = stylex.create({
  textarea: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    border: 0,
    outline: "none",
    fontFamily: "inherit",
    minHeight: "80px",
  },
});

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      size = "2",
      variant = "surface",
      resize,
      color,
      radius,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const resolvedSize =
      typeof size === "object" ? (size.default ?? "2") : size;
    const resolvedVariant = variant;

    let colorStyle: React.CSSProperties = {};
    if (color && accentThemes[color]) {
      colorStyle = {
        ...colorStyle,
        backgroundColor: `var(--oat-${color.replace(/([A-Z])/g, "-$1").toLowerCase()}-alpha-3)`,
      };
    }

    const resizeStyle: React.CSSProperties = {};
    if (resize) {
      if (typeof resize === "string") {
        resizeStyle.resize = resize;
      } else {
        resizeStyle.resize = resize.default;
      }
    }

    const radiusStyle: React.CSSProperties = {};
    if (radius && radiusStyles[radius]) {
      const radiusClass = radiusStyles[radius];
      const sxProps = stylex.props(radiusClass);
      if (sxProps.className) {
        Object.assign(radiusStyle, sxProps.style);
      }
    }

    const sizeStyle = sizeStyles[resolvedSize as keyof typeof sizeStyles];
    const variantStyle =
      variantStyles[resolvedVariant as keyof typeof variantStyles];
    const resizeVariantStyle =
      resize && resizeStyles[resize as keyof typeof resizeStyles];

    const sx = stylex.props(
      baseStyles.textarea,
      sizeStyle,
      variantStyle,
      resizeVariantStyle,
    );

    return (
      <textarea
        ref={ref}
        className={`${sx.className ?? ""} ${className ?? ""}`}
        style={{
          ...sx.style,
          ...resizeStyle,
          ...radiusStyle,
          ...colorStyle,
          ...style,
        }}
        {...props}
      />
    );
  },
);

TextArea.displayName = "TextArea";

export default TextArea;
