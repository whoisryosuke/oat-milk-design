const tokens = {
  "aspectRatios.square": {
    "value": "1 / 1",
    "variable": "var(--aspect-ratios-square)"
  },
  "aspectRatios.landscape": {
    "value": "4 / 3",
    "variable": "var(--aspect-ratios-landscape)"
  },
  "aspectRatios.portrait": {
    "value": "3 / 4",
    "variable": "var(--aspect-ratios-portrait)"
  },
  "aspectRatios.wide": {
    "value": "16 / 9",
    "variable": "var(--aspect-ratios-wide)"
  },
  "aspectRatios.ultrawide": {
    "value": "18 / 5",
    "variable": "var(--aspect-ratios-ultrawide)"
  },
  "aspectRatios.golden": {
    "value": "1.618 / 1",
    "variable": "var(--aspect-ratios-golden)"
  },
  "borders.none": {
    "value": "none",
    "variable": "var(--borders-none)"
  },
  "easings.default": {
    "value": "cubic-bezier(0.4, 0, 0.2, 1)",
    "variable": "var(--easings-default)"
  },
  "easings.linear": {
    "value": "linear",
    "variable": "var(--easings-linear)"
  },
  "easings.in": {
    "value": "cubic-bezier(0.4, 0, 1, 1)",
    "variable": "var(--easings-in)"
  },
  "easings.out": {
    "value": "cubic-bezier(0, 0, 0.2, 1)",
    "variable": "var(--easings-out)"
  },
  "easings.in-out": {
    "value": "cubic-bezier(0.4, 0, 0.2, 1)",
    "variable": "var(--easings-in-out)"
  },
  "durations.fastest": {
    "value": "50ms",
    "variable": "var(--durations-fastest)"
  },
  "durations.faster": {
    "value": "100ms",
    "variable": "var(--durations-faster)"
  },
  "durations.fast": {
    "value": "150ms",
    "variable": "var(--durations-fast)"
  },
  "durations.normal": {
    "value": "200ms",
    "variable": "var(--durations-normal)"
  },
  "durations.slow": {
    "value": "300ms",
    "variable": "var(--durations-slow)"
  },
  "durations.slower": {
    "value": "400ms",
    "variable": "var(--durations-slower)"
  },
  "durations.slowest": {
    "value": "500ms",
    "variable": "var(--durations-slowest)"
  },
  "radii.xs": {
    "value": "0.125rem",
    "variable": "var(--radii-xs)"
  },
  "radii.sm": {
    "value": "0.25rem",
    "variable": "var(--radii-sm)"
  },
  "radii.md": {
    "value": "0.375rem",
    "variable": "var(--radii-md)"
  },
  "radii.lg": {
    "value": "0.5rem",
    "variable": "var(--radii-lg)"
  },
  "radii.xl": {
    "value": "0.75rem",
    "variable": "var(--radii-xl)"
  },
  "radii.2xl": {
    "value": "1rem",
    "variable": "var(--radii-2xl)"
  },
  "radii.3xl": {
    "value": "1.5rem",
    "variable": "var(--radii-3xl)"
  },
  "radii.4xl": {
    "value": "2rem",
    "variable": "var(--radii-4xl)"
  },
  "radii.full": {
    "value": "9999px",
    "variable": "var(--radii-full)"
  },
  "fontWeights.thin": {
    "value": "100",
    "variable": "var(--font-weights-thin)"
  },
  "fontWeights.extralight": {
    "value": "200",
    "variable": "var(--font-weights-extralight)"
  },
  "fontWeights.light": {
    "value": "300",
    "variable": "var(--font-weights-light)"
  },
  "fontWeights.normal": {
    "value": "400",
    "variable": "var(--font-weights-normal)"
  },
  "fontWeights.medium": {
    "value": "500",
    "variable": "var(--font-weights-medium)"
  },
  "fontWeights.semibold": {
    "value": "600",
    "variable": "var(--font-weights-semibold)"
  },
  "fontWeights.bold": {
    "value": "700",
    "variable": "var(--font-weights-bold)"
  },
  "fontWeights.extrabold": {
    "value": "800",
    "variable": "var(--font-weights-extrabold)"
  },
  "fontWeights.black": {
    "value": "900",
    "variable": "var(--font-weights-black)"
  },
  "lineHeights.none": {
    "value": "1",
    "variable": "var(--line-heights-none)"
  },
  "lineHeights.tight": {
    "value": "1.25",
    "variable": "var(--line-heights-tight)"
  },
  "lineHeights.snug": {
    "value": "1.375",
    "variable": "var(--line-heights-snug)"
  },
  "lineHeights.normal": {
    "value": "1.5",
    "variable": "var(--line-heights-normal)"
  },
  "lineHeights.relaxed": {
    "value": "1.625",
    "variable": "var(--line-heights-relaxed)"
  },
  "lineHeights.loose": {
    "value": "2",
    "variable": "var(--line-heights-loose)"
  },
  "fonts.sans": {
    "value": "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"",
    "variable": "var(--fonts-sans)"
  },
  "fonts.serif": {
    "value": "ui-serif, Georgia, Cambria, \"Times New Roman\", Times, serif",
    "variable": "var(--fonts-serif)"
  },
  "fonts.mono": {
    "value": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
    "variable": "var(--fonts-mono)"
  },
  "letterSpacings.tighter": {
    "value": "-0.05em",
    "variable": "var(--letter-spacings-tighter)"
  },
  "letterSpacings.tight": {
    "value": "-0.025em",
    "variable": "var(--letter-spacings-tight)"
  },
  "letterSpacings.normal": {
    "value": "0em",
    "variable": "var(--letter-spacings-normal)"
  },
  "letterSpacings.wide": {
    "value": "0.025em",
    "variable": "var(--letter-spacings-wide)"
  },
  "letterSpacings.wider": {
    "value": "0.05em",
    "variable": "var(--letter-spacings-wider)"
  },
  "letterSpacings.widest": {
    "value": "0.1em",
    "variable": "var(--letter-spacings-widest)"
  },
  "fontSizes.2xs": {
    "value": "0.5rem",
    "variable": "var(--font-sizes-2xs)"
  },
  "fontSizes.xs": {
    "value": "0.75rem",
    "variable": "var(--font-sizes-xs)"
  },
  "fontSizes.sm": {
    "value": "0.875rem",
    "variable": "var(--font-sizes-sm)"
  },
  "fontSizes.md": {
    "value": "1rem",
    "variable": "var(--font-sizes-md)"
  },
  "fontSizes.lg": {
    "value": "1.125rem",
    "variable": "var(--font-sizes-lg)"
  },
  "fontSizes.xl": {
    "value": "1.25rem",
    "variable": "var(--font-sizes-xl)"
  },
  "fontSizes.2xl": {
    "value": "1.5rem",
    "variable": "var(--font-sizes-2xl)"
  },
  "fontSizes.3xl": {
    "value": "1.875rem",
    "variable": "var(--font-sizes-3xl)"
  },
  "fontSizes.4xl": {
    "value": "2.25rem",
    "variable": "var(--font-sizes-4xl)"
  },
  "fontSizes.5xl": {
    "value": "3rem",
    "variable": "var(--font-sizes-5xl)"
  },
  "fontSizes.6xl": {
    "value": "3.75rem",
    "variable": "var(--font-sizes-6xl)"
  },
  "fontSizes.7xl": {
    "value": "4.5rem",
    "variable": "var(--font-sizes-7xl)"
  },
  "fontSizes.8xl": {
    "value": "6rem",
    "variable": "var(--font-sizes-8xl)"
  },
  "fontSizes.9xl": {
    "value": "8rem",
    "variable": "var(--font-sizes-9xl)"
  },
  "shadows.2xs": {
    "value": "0 1px rgb(0 0 0 / 0.05)",
    "variable": "var(--shadows-2xs)"
  },
  "shadows.xs": {
    "value": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    "variable": "var(--shadows-xs)"
  },
  "shadows.sm": {
    "value": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    "variable": "var(--shadows-sm)"
  },
  "shadows.md": {
    "value": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    "variable": "var(--shadows-md)"
  },
  "shadows.lg": {
    "value": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "variable": "var(--shadows-lg)"
  },
  "shadows.xl": {
    "value": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "variable": "var(--shadows-xl)"
  },
  "shadows.2xl": {
    "value": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    "variable": "var(--shadows-2xl)"
  },
  "shadows.inset-2xs": {
    "value": "inset 0 1px rgb(0 0 0 / 0.05)",
    "variable": "var(--shadows-inset-2xs)"
  },
  "shadows.inset-xs": {
    "value": "inset 0 1px 1px rgb(0 0 0 / 0.05)",
    "variable": "var(--shadows-inset-xs)"
  },
  "shadows.inset-sm": {
    "value": "inset 0 2px 4px rgb(0 0 0 / 0.05)",
    "variable": "var(--shadows-inset-sm)"
  },
  "colors.current": {
    "value": "currentColor",
    "variable": "var(--colors-current)"
  },
  "colors.black": {
    "value": "#000",
    "variable": "var(--colors-black)"
  },
  "colors.white": {
    "value": "#fff",
    "variable": "var(--colors-white)"
  },
  "colors.transparent": {
    "value": "rgb(0 0 0 / 0)",
    "variable": "var(--colors-transparent)"
  },
  "blurs.xs": {
    "value": "4px",
    "variable": "var(--blurs-xs)"
  },
  "blurs.sm": {
    "value": "8px",
    "variable": "var(--blurs-sm)"
  },
  "blurs.md": {
    "value": "12px",
    "variable": "var(--blurs-md)"
  },
  "blurs.lg": {
    "value": "16px",
    "variable": "var(--blurs-lg)"
  },
  "blurs.xl": {
    "value": "24px",
    "variable": "var(--blurs-xl)"
  },
  "blurs.2xl": {
    "value": "40px",
    "variable": "var(--blurs-2xl)"
  },
  "blurs.3xl": {
    "value": "64px",
    "variable": "var(--blurs-3xl)"
  },
  "spacing.0": {
    "value": "0rem",
    "variable": "var(--spacing-0)"
  },
  "spacing.1": {
    "value": "0.25rem",
    "variable": "var(--spacing-1)"
  },
  "spacing.2": {
    "value": "0.5rem",
    "variable": "var(--spacing-2)"
  },
  "spacing.3": {
    "value": "0.75rem",
    "variable": "var(--spacing-3)"
  },
  "spacing.4": {
    "value": "1rem",
    "variable": "var(--spacing-4)"
  },
  "spacing.5": {
    "value": "1.25rem",
    "variable": "var(--spacing-5)"
  },
  "spacing.6": {
    "value": "1.5rem",
    "variable": "var(--spacing-6)"
  },
  "spacing.7": {
    "value": "1.75rem",
    "variable": "var(--spacing-7)"
  },
  "spacing.8": {
    "value": "2rem",
    "variable": "var(--spacing-8)"
  },
  "spacing.9": {
    "value": "2.25rem",
    "variable": "var(--spacing-9)"
  },
  "spacing.10": {
    "value": "2.5rem",
    "variable": "var(--spacing-10)"
  },
  "spacing.11": {
    "value": "2.75rem",
    "variable": "var(--spacing-11)"
  },
  "spacing.12": {
    "value": "3rem",
    "variable": "var(--spacing-12)"
  },
  "spacing.14": {
    "value": "3.5rem",
    "variable": "var(--spacing-14)"
  },
  "spacing.16": {
    "value": "4rem",
    "variable": "var(--spacing-16)"
  },
  "spacing.20": {
    "value": "5rem",
    "variable": "var(--spacing-20)"
  },
  "spacing.24": {
    "value": "6rem",
    "variable": "var(--spacing-24)"
  },
  "spacing.28": {
    "value": "7rem",
    "variable": "var(--spacing-28)"
  },
  "spacing.32": {
    "value": "8rem",
    "variable": "var(--spacing-32)"
  },
  "spacing.36": {
    "value": "9rem",
    "variable": "var(--spacing-36)"
  },
  "spacing.40": {
    "value": "10rem",
    "variable": "var(--spacing-40)"
  },
  "spacing.44": {
    "value": "11rem",
    "variable": "var(--spacing-44)"
  },
  "spacing.48": {
    "value": "12rem",
    "variable": "var(--spacing-48)"
  },
  "spacing.52": {
    "value": "13rem",
    "variable": "var(--spacing-52)"
  },
  "spacing.56": {
    "value": "14rem",
    "variable": "var(--spacing-56)"
  },
  "spacing.60": {
    "value": "15rem",
    "variable": "var(--spacing-60)"
  },
  "spacing.64": {
    "value": "16rem",
    "variable": "var(--spacing-64)"
  },
  "spacing.72": {
    "value": "18rem",
    "variable": "var(--spacing-72)"
  },
  "spacing.80": {
    "value": "20rem",
    "variable": "var(--spacing-80)"
  },
  "spacing.96": {
    "value": "24rem",
    "variable": "var(--spacing-96)"
  },
  "spacing.0.5": {
    "value": "0.125rem",
    "variable": "var(--spacing-0\\.5)"
  },
  "spacing.1.5": {
    "value": "0.375rem",
    "variable": "var(--spacing-1\\.5)"
  },
  "spacing.2.5": {
    "value": "0.625rem",
    "variable": "var(--spacing-2\\.5)"
  },
  "spacing.3.5": {
    "value": "0.875rem",
    "variable": "var(--spacing-3\\.5)"
  },
  "spacing.4.5": {
    "value": "1.125rem",
    "variable": "var(--spacing-4\\.5)"
  },
  "spacing.5.5": {
    "value": "1.375rem",
    "variable": "var(--spacing-5\\.5)"
  },
  "sizes.0": {
    "value": "0rem",
    "variable": "var(--sizes-0)"
  },
  "sizes.1": {
    "value": "0.25rem",
    "variable": "var(--sizes-1)"
  },
  "sizes.2": {
    "value": "0.5rem",
    "variable": "var(--sizes-2)"
  },
  "sizes.3": {
    "value": "0.75rem",
    "variable": "var(--sizes-3)"
  },
  "sizes.4": {
    "value": "1rem",
    "variable": "var(--sizes-4)"
  },
  "sizes.5": {
    "value": "1.25rem",
    "variable": "var(--sizes-5)"
  },
  "sizes.6": {
    "value": "1.5rem",
    "variable": "var(--sizes-6)"
  },
  "sizes.7": {
    "value": "1.75rem",
    "variable": "var(--sizes-7)"
  },
  "sizes.8": {
    "value": "2rem",
    "variable": "var(--sizes-8)"
  },
  "sizes.9": {
    "value": "2.25rem",
    "variable": "var(--sizes-9)"
  },
  "sizes.10": {
    "value": "2.5rem",
    "variable": "var(--sizes-10)"
  },
  "sizes.11": {
    "value": "2.75rem",
    "variable": "var(--sizes-11)"
  },
  "sizes.12": {
    "value": "3rem",
    "variable": "var(--sizes-12)"
  },
  "sizes.14": {
    "value": "3.5rem",
    "variable": "var(--sizes-14)"
  },
  "sizes.16": {
    "value": "4rem",
    "variable": "var(--sizes-16)"
  },
  "sizes.20": {
    "value": "5rem",
    "variable": "var(--sizes-20)"
  },
  "sizes.24": {
    "value": "6rem",
    "variable": "var(--sizes-24)"
  },
  "sizes.28": {
    "value": "7rem",
    "variable": "var(--sizes-28)"
  },
  "sizes.32": {
    "value": "8rem",
    "variable": "var(--sizes-32)"
  },
  "sizes.36": {
    "value": "9rem",
    "variable": "var(--sizes-36)"
  },
  "sizes.40": {
    "value": "10rem",
    "variable": "var(--sizes-40)"
  },
  "sizes.44": {
    "value": "11rem",
    "variable": "var(--sizes-44)"
  },
  "sizes.48": {
    "value": "12rem",
    "variable": "var(--sizes-48)"
  },
  "sizes.52": {
    "value": "13rem",
    "variable": "var(--sizes-52)"
  },
  "sizes.56": {
    "value": "14rem",
    "variable": "var(--sizes-56)"
  },
  "sizes.60": {
    "value": "15rem",
    "variable": "var(--sizes-60)"
  },
  "sizes.64": {
    "value": "16rem",
    "variable": "var(--sizes-64)"
  },
  "sizes.72": {
    "value": "18rem",
    "variable": "var(--sizes-72)"
  },
  "sizes.80": {
    "value": "20rem",
    "variable": "var(--sizes-80)"
  },
  "sizes.96": {
    "value": "24rem",
    "variable": "var(--sizes-96)"
  },
  "sizes.0.5": {
    "value": "0.125rem",
    "variable": "var(--sizes-0\\.5)"
  },
  "sizes.1.5": {
    "value": "0.375rem",
    "variable": "var(--sizes-1\\.5)"
  },
  "sizes.2.5": {
    "value": "0.625rem",
    "variable": "var(--sizes-2\\.5)"
  },
  "sizes.3.5": {
    "value": "0.875rem",
    "variable": "var(--sizes-3\\.5)"
  },
  "sizes.4.5": {
    "value": "1.125rem",
    "variable": "var(--sizes-4\\.5)"
  },
  "sizes.5.5": {
    "value": "1.375rem",
    "variable": "var(--sizes-5\\.5)"
  },
  "sizes.xs": {
    "value": "20rem",
    "variable": "var(--sizes-xs)"
  },
  "sizes.sm": {
    "value": "24rem",
    "variable": "var(--sizes-sm)"
  },
  "sizes.md": {
    "value": "28rem",
    "variable": "var(--sizes-md)"
  },
  "sizes.lg": {
    "value": "32rem",
    "variable": "var(--sizes-lg)"
  },
  "sizes.xl": {
    "value": "36rem",
    "variable": "var(--sizes-xl)"
  },
  "sizes.2xl": {
    "value": "42rem",
    "variable": "var(--sizes-2xl)"
  },
  "sizes.3xl": {
    "value": "48rem",
    "variable": "var(--sizes-3xl)"
  },
  "sizes.4xl": {
    "value": "56rem",
    "variable": "var(--sizes-4xl)"
  },
  "sizes.5xl": {
    "value": "64rem",
    "variable": "var(--sizes-5xl)"
  },
  "sizes.6xl": {
    "value": "72rem",
    "variable": "var(--sizes-6xl)"
  },
  "sizes.7xl": {
    "value": "80rem",
    "variable": "var(--sizes-7xl)"
  },
  "sizes.8xl": {
    "value": "90rem",
    "variable": "var(--sizes-8xl)"
  },
  "sizes.prose": {
    "value": "65ch",
    "variable": "var(--sizes-prose)"
  },
  "sizes.full": {
    "value": "100%",
    "variable": "var(--sizes-full)"
  },
  "sizes.min": {
    "value": "min-content",
    "variable": "var(--sizes-min)"
  },
  "sizes.max": {
    "value": "max-content",
    "variable": "var(--sizes-max)"
  },
  "sizes.fit": {
    "value": "fit-content",
    "variable": "var(--sizes-fit)"
  },
  "sizes.breakpoint-sm": {
    "value": "640px",
    "variable": "var(--sizes-breakpoint-sm)"
  },
  "sizes.breakpoint-md": {
    "value": "768px",
    "variable": "var(--sizes-breakpoint-md)"
  },
  "sizes.breakpoint-lg": {
    "value": "1024px",
    "variable": "var(--sizes-breakpoint-lg)"
  },
  "sizes.breakpoint-xl": {
    "value": "1280px",
    "variable": "var(--sizes-breakpoint-xl)"
  },
  "sizes.breakpoint-2xl": {
    "value": "1536px",
    "variable": "var(--sizes-breakpoint-2xl)"
  },
  "animations.spin": {
    "value": "spin 1s linear infinite",
    "variable": "var(--animations-spin)"
  },
  "animations.ping": {
    "value": "ping 1s cubic-bezier(0, 0, 0.2, 1) infinite",
    "variable": "var(--animations-ping)"
  },
  "animations.pulse": {
    "value": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
    "variable": "var(--animations-pulse)"
  },
  "animations.bounce": {
    "value": "bounce 1s infinite",
    "variable": "var(--animations-bounce)"
  },
  "breakpoints.sm": {
    "value": "640px",
    "variable": "var(--breakpoints-sm)"
  },
  "breakpoints.md": {
    "value": "768px",
    "variable": "var(--breakpoints-md)"
  },
  "breakpoints.lg": {
    "value": "1024px",
    "variable": "var(--breakpoints-lg)"
  },
  "breakpoints.xl": {
    "value": "1280px",
    "variable": "var(--breakpoints-xl)"
  },
  "breakpoints.2xl": {
    "value": "1536px",
    "variable": "var(--breakpoints-2xl)"
  },
  "colors.tomato.0": {
    "value": "var(--colors-tomato-0)",
    "variable": "var(--colors-tomato-0)"
  },
  "colors.tomato.1": {
    "value": "var(--colors-tomato-1)",
    "variable": "var(--colors-tomato-1)"
  },
  "colors.tomato.2": {
    "value": "var(--colors-tomato-2)",
    "variable": "var(--colors-tomato-2)"
  },
  "colors.tomato.3": {
    "value": "var(--colors-tomato-3)",
    "variable": "var(--colors-tomato-3)"
  },
  "colors.tomato.4": {
    "value": "var(--colors-tomato-4)",
    "variable": "var(--colors-tomato-4)"
  },
  "colors.tomato.5": {
    "value": "var(--colors-tomato-5)",
    "variable": "var(--colors-tomato-5)"
  },
  "colors.tomato.6": {
    "value": "var(--colors-tomato-6)",
    "variable": "var(--colors-tomato-6)"
  },
  "colors.tomato.7": {
    "value": "var(--colors-tomato-7)",
    "variable": "var(--colors-tomato-7)"
  },
  "colors.tomato.8": {
    "value": "var(--colors-tomato-8)",
    "variable": "var(--colors-tomato-8)"
  },
  "colors.tomato.9": {
    "value": "var(--colors-tomato-9)",
    "variable": "var(--colors-tomato-9)"
  },
  "colors.red.0": {
    "value": "var(--colors-red-0)",
    "variable": "var(--colors-red-0)"
  },
  "colors.red.1": {
    "value": "var(--colors-red-1)",
    "variable": "var(--colors-red-1)"
  },
  "colors.red.2": {
    "value": "var(--colors-red-2)",
    "variable": "var(--colors-red-2)"
  },
  "colors.red.3": {
    "value": "var(--colors-red-3)",
    "variable": "var(--colors-red-3)"
  },
  "colors.red.4": {
    "value": "var(--colors-red-4)",
    "variable": "var(--colors-red-4)"
  },
  "colors.red.5": {
    "value": "var(--colors-red-5)",
    "variable": "var(--colors-red-5)"
  },
  "colors.red.6": {
    "value": "var(--colors-red-6)",
    "variable": "var(--colors-red-6)"
  },
  "colors.red.7": {
    "value": "var(--colors-red-7)",
    "variable": "var(--colors-red-7)"
  },
  "colors.red.8": {
    "value": "var(--colors-red-8)",
    "variable": "var(--colors-red-8)"
  },
  "colors.red.9": {
    "value": "var(--colors-red-9)",
    "variable": "var(--colors-red-9)"
  },
  "colors.crimson.0": {
    "value": "var(--colors-crimson-0)",
    "variable": "var(--colors-crimson-0)"
  },
  "colors.crimson.1": {
    "value": "var(--colors-crimson-1)",
    "variable": "var(--colors-crimson-1)"
  },
  "colors.crimson.2": {
    "value": "var(--colors-crimson-2)",
    "variable": "var(--colors-crimson-2)"
  },
  "colors.crimson.3": {
    "value": "var(--colors-crimson-3)",
    "variable": "var(--colors-crimson-3)"
  },
  "colors.crimson.4": {
    "value": "var(--colors-crimson-4)",
    "variable": "var(--colors-crimson-4)"
  },
  "colors.crimson.5": {
    "value": "var(--colors-crimson-5)",
    "variable": "var(--colors-crimson-5)"
  },
  "colors.crimson.6": {
    "value": "var(--colors-crimson-6)",
    "variable": "var(--colors-crimson-6)"
  },
  "colors.crimson.7": {
    "value": "var(--colors-crimson-7)",
    "variable": "var(--colors-crimson-7)"
  },
  "colors.crimson.8": {
    "value": "var(--colors-crimson-8)",
    "variable": "var(--colors-crimson-8)"
  },
  "colors.crimson.9": {
    "value": "var(--colors-crimson-9)",
    "variable": "var(--colors-crimson-9)"
  },
  "colors.pink.0": {
    "value": "var(--colors-pink-0)",
    "variable": "var(--colors-pink-0)"
  },
  "colors.pink.1": {
    "value": "var(--colors-pink-1)",
    "variable": "var(--colors-pink-1)"
  },
  "colors.pink.2": {
    "value": "var(--colors-pink-2)",
    "variable": "var(--colors-pink-2)"
  },
  "colors.pink.3": {
    "value": "var(--colors-pink-3)",
    "variable": "var(--colors-pink-3)"
  },
  "colors.pink.4": {
    "value": "var(--colors-pink-4)",
    "variable": "var(--colors-pink-4)"
  },
  "colors.pink.5": {
    "value": "var(--colors-pink-5)",
    "variable": "var(--colors-pink-5)"
  },
  "colors.pink.6": {
    "value": "var(--colors-pink-6)",
    "variable": "var(--colors-pink-6)"
  },
  "colors.pink.7": {
    "value": "var(--colors-pink-7)",
    "variable": "var(--colors-pink-7)"
  },
  "colors.pink.8": {
    "value": "var(--colors-pink-8)",
    "variable": "var(--colors-pink-8)"
  },
  "colors.pink.9": {
    "value": "var(--colors-pink-9)",
    "variable": "var(--colors-pink-9)"
  },
  "colors.plum.0": {
    "value": "var(--colors-plum-0)",
    "variable": "var(--colors-plum-0)"
  },
  "colors.plum.1": {
    "value": "var(--colors-plum-1)",
    "variable": "var(--colors-plum-1)"
  },
  "colors.plum.2": {
    "value": "var(--colors-plum-2)",
    "variable": "var(--colors-plum-2)"
  },
  "colors.plum.3": {
    "value": "var(--colors-plum-3)",
    "variable": "var(--colors-plum-3)"
  },
  "colors.plum.4": {
    "value": "var(--colors-plum-4)",
    "variable": "var(--colors-plum-4)"
  },
  "colors.plum.5": {
    "value": "var(--colors-plum-5)",
    "variable": "var(--colors-plum-5)"
  },
  "colors.plum.6": {
    "value": "var(--colors-plum-6)",
    "variable": "var(--colors-plum-6)"
  },
  "colors.plum.7": {
    "value": "var(--colors-plum-7)",
    "variable": "var(--colors-plum-7)"
  },
  "colors.plum.8": {
    "value": "var(--colors-plum-8)",
    "variable": "var(--colors-plum-8)"
  },
  "colors.plum.9": {
    "value": "var(--colors-plum-9)",
    "variable": "var(--colors-plum-9)"
  },
  "colors.purple.0": {
    "value": "var(--colors-purple-0)",
    "variable": "var(--colors-purple-0)"
  },
  "colors.purple.1": {
    "value": "var(--colors-purple-1)",
    "variable": "var(--colors-purple-1)"
  },
  "colors.purple.2": {
    "value": "var(--colors-purple-2)",
    "variable": "var(--colors-purple-2)"
  },
  "colors.purple.3": {
    "value": "var(--colors-purple-3)",
    "variable": "var(--colors-purple-3)"
  },
  "colors.purple.4": {
    "value": "var(--colors-purple-4)",
    "variable": "var(--colors-purple-4)"
  },
  "colors.purple.5": {
    "value": "var(--colors-purple-5)",
    "variable": "var(--colors-purple-5)"
  },
  "colors.purple.6": {
    "value": "var(--colors-purple-6)",
    "variable": "var(--colors-purple-6)"
  },
  "colors.purple.7": {
    "value": "var(--colors-purple-7)",
    "variable": "var(--colors-purple-7)"
  },
  "colors.purple.8": {
    "value": "var(--colors-purple-8)",
    "variable": "var(--colors-purple-8)"
  },
  "colors.purple.9": {
    "value": "var(--colors-purple-9)",
    "variable": "var(--colors-purple-9)"
  },
  "colors.violet.0": {
    "value": "var(--colors-violet-0)",
    "variable": "var(--colors-violet-0)"
  },
  "colors.violet.1": {
    "value": "var(--colors-violet-1)",
    "variable": "var(--colors-violet-1)"
  },
  "colors.violet.2": {
    "value": "var(--colors-violet-2)",
    "variable": "var(--colors-violet-2)"
  },
  "colors.violet.3": {
    "value": "var(--colors-violet-3)",
    "variable": "var(--colors-violet-3)"
  },
  "colors.violet.4": {
    "value": "var(--colors-violet-4)",
    "variable": "var(--colors-violet-4)"
  },
  "colors.violet.5": {
    "value": "var(--colors-violet-5)",
    "variable": "var(--colors-violet-5)"
  },
  "colors.violet.6": {
    "value": "var(--colors-violet-6)",
    "variable": "var(--colors-violet-6)"
  },
  "colors.violet.7": {
    "value": "var(--colors-violet-7)",
    "variable": "var(--colors-violet-7)"
  },
  "colors.violet.8": {
    "value": "var(--colors-violet-8)",
    "variable": "var(--colors-violet-8)"
  },
  "colors.violet.9": {
    "value": "var(--colors-violet-9)",
    "variable": "var(--colors-violet-9)"
  },
  "colors.indigo.0": {
    "value": "var(--colors-indigo-0)",
    "variable": "var(--colors-indigo-0)"
  },
  "colors.indigo.1": {
    "value": "var(--colors-indigo-1)",
    "variable": "var(--colors-indigo-1)"
  },
  "colors.indigo.2": {
    "value": "var(--colors-indigo-2)",
    "variable": "var(--colors-indigo-2)"
  },
  "colors.indigo.3": {
    "value": "var(--colors-indigo-3)",
    "variable": "var(--colors-indigo-3)"
  },
  "colors.indigo.4": {
    "value": "var(--colors-indigo-4)",
    "variable": "var(--colors-indigo-4)"
  },
  "colors.indigo.5": {
    "value": "var(--colors-indigo-5)",
    "variable": "var(--colors-indigo-5)"
  },
  "colors.indigo.6": {
    "value": "var(--colors-indigo-6)",
    "variable": "var(--colors-indigo-6)"
  },
  "colors.indigo.7": {
    "value": "var(--colors-indigo-7)",
    "variable": "var(--colors-indigo-7)"
  },
  "colors.indigo.8": {
    "value": "var(--colors-indigo-8)",
    "variable": "var(--colors-indigo-8)"
  },
  "colors.indigo.9": {
    "value": "var(--colors-indigo-9)",
    "variable": "var(--colors-indigo-9)"
  },
  "colors.blue.0": {
    "value": "var(--colors-blue-0)",
    "variable": "var(--colors-blue-0)"
  },
  "colors.blue.1": {
    "value": "var(--colors-blue-1)",
    "variable": "var(--colors-blue-1)"
  },
  "colors.blue.2": {
    "value": "var(--colors-blue-2)",
    "variable": "var(--colors-blue-2)"
  },
  "colors.blue.3": {
    "value": "var(--colors-blue-3)",
    "variable": "var(--colors-blue-3)"
  },
  "colors.blue.4": {
    "value": "var(--colors-blue-4)",
    "variable": "var(--colors-blue-4)"
  },
  "colors.blue.5": {
    "value": "var(--colors-blue-5)",
    "variable": "var(--colors-blue-5)"
  },
  "colors.blue.6": {
    "value": "var(--colors-blue-6)",
    "variable": "var(--colors-blue-6)"
  },
  "colors.blue.7": {
    "value": "var(--colors-blue-7)",
    "variable": "var(--colors-blue-7)"
  },
  "colors.blue.8": {
    "value": "var(--colors-blue-8)",
    "variable": "var(--colors-blue-8)"
  },
  "colors.blue.9": {
    "value": "var(--colors-blue-9)",
    "variable": "var(--colors-blue-9)"
  },
  "colors.cyan.0": {
    "value": "var(--colors-cyan-0)",
    "variable": "var(--colors-cyan-0)"
  },
  "colors.cyan.1": {
    "value": "var(--colors-cyan-1)",
    "variable": "var(--colors-cyan-1)"
  },
  "colors.cyan.2": {
    "value": "var(--colors-cyan-2)",
    "variable": "var(--colors-cyan-2)"
  },
  "colors.cyan.3": {
    "value": "var(--colors-cyan-3)",
    "variable": "var(--colors-cyan-3)"
  },
  "colors.cyan.4": {
    "value": "var(--colors-cyan-4)",
    "variable": "var(--colors-cyan-4)"
  },
  "colors.cyan.5": {
    "value": "var(--colors-cyan-5)",
    "variable": "var(--colors-cyan-5)"
  },
  "colors.cyan.6": {
    "value": "var(--colors-cyan-6)",
    "variable": "var(--colors-cyan-6)"
  },
  "colors.cyan.7": {
    "value": "var(--colors-cyan-7)",
    "variable": "var(--colors-cyan-7)"
  },
  "colors.cyan.8": {
    "value": "var(--colors-cyan-8)",
    "variable": "var(--colors-cyan-8)"
  },
  "colors.cyan.9": {
    "value": "var(--colors-cyan-9)",
    "variable": "var(--colors-cyan-9)"
  },
  "colors.teal.0": {
    "value": "var(--colors-teal-0)",
    "variable": "var(--colors-teal-0)"
  },
  "colors.teal.1": {
    "value": "var(--colors-teal-1)",
    "variable": "var(--colors-teal-1)"
  },
  "colors.teal.2": {
    "value": "var(--colors-teal-2)",
    "variable": "var(--colors-teal-2)"
  },
  "colors.teal.3": {
    "value": "var(--colors-teal-3)",
    "variable": "var(--colors-teal-3)"
  },
  "colors.teal.4": {
    "value": "var(--colors-teal-4)",
    "variable": "var(--colors-teal-4)"
  },
  "colors.teal.5": {
    "value": "var(--colors-teal-5)",
    "variable": "var(--colors-teal-5)"
  },
  "colors.teal.6": {
    "value": "var(--colors-teal-6)",
    "variable": "var(--colors-teal-6)"
  },
  "colors.teal.7": {
    "value": "var(--colors-teal-7)",
    "variable": "var(--colors-teal-7)"
  },
  "colors.teal.8": {
    "value": "var(--colors-teal-8)",
    "variable": "var(--colors-teal-8)"
  },
  "colors.teal.9": {
    "value": "var(--colors-teal-9)",
    "variable": "var(--colors-teal-9)"
  },
  "colors.green.0": {
    "value": "var(--colors-green-0)",
    "variable": "var(--colors-green-0)"
  },
  "colors.green.1": {
    "value": "var(--colors-green-1)",
    "variable": "var(--colors-green-1)"
  },
  "colors.green.2": {
    "value": "var(--colors-green-2)",
    "variable": "var(--colors-green-2)"
  },
  "colors.green.3": {
    "value": "var(--colors-green-3)",
    "variable": "var(--colors-green-3)"
  },
  "colors.green.4": {
    "value": "var(--colors-green-4)",
    "variable": "var(--colors-green-4)"
  },
  "colors.green.5": {
    "value": "var(--colors-green-5)",
    "variable": "var(--colors-green-5)"
  },
  "colors.green.6": {
    "value": "var(--colors-green-6)",
    "variable": "var(--colors-green-6)"
  },
  "colors.green.7": {
    "value": "var(--colors-green-7)",
    "variable": "var(--colors-green-7)"
  },
  "colors.green.8": {
    "value": "var(--colors-green-8)",
    "variable": "var(--colors-green-8)"
  },
  "colors.green.9": {
    "value": "var(--colors-green-9)",
    "variable": "var(--colors-green-9)"
  },
  "colors.grass.0": {
    "value": "var(--colors-grass-0)",
    "variable": "var(--colors-grass-0)"
  },
  "colors.grass.1": {
    "value": "var(--colors-grass-1)",
    "variable": "var(--colors-grass-1)"
  },
  "colors.grass.2": {
    "value": "var(--colors-grass-2)",
    "variable": "var(--colors-grass-2)"
  },
  "colors.grass.3": {
    "value": "var(--colors-grass-3)",
    "variable": "var(--colors-grass-3)"
  },
  "colors.grass.4": {
    "value": "var(--colors-grass-4)",
    "variable": "var(--colors-grass-4)"
  },
  "colors.grass.5": {
    "value": "var(--colors-grass-5)",
    "variable": "var(--colors-grass-5)"
  },
  "colors.grass.6": {
    "value": "var(--colors-grass-6)",
    "variable": "var(--colors-grass-6)"
  },
  "colors.grass.7": {
    "value": "var(--colors-grass-7)",
    "variable": "var(--colors-grass-7)"
  },
  "colors.grass.8": {
    "value": "var(--colors-grass-8)",
    "variable": "var(--colors-grass-8)"
  },
  "colors.grass.9": {
    "value": "var(--colors-grass-9)",
    "variable": "var(--colors-grass-9)"
  },
  "colors.orange.0": {
    "value": "var(--colors-orange-0)",
    "variable": "var(--colors-orange-0)"
  },
  "colors.orange.1": {
    "value": "var(--colors-orange-1)",
    "variable": "var(--colors-orange-1)"
  },
  "colors.orange.2": {
    "value": "var(--colors-orange-2)",
    "variable": "var(--colors-orange-2)"
  },
  "colors.orange.3": {
    "value": "var(--colors-orange-3)",
    "variable": "var(--colors-orange-3)"
  },
  "colors.orange.4": {
    "value": "var(--colors-orange-4)",
    "variable": "var(--colors-orange-4)"
  },
  "colors.orange.5": {
    "value": "var(--colors-orange-5)",
    "variable": "var(--colors-orange-5)"
  },
  "colors.orange.6": {
    "value": "var(--colors-orange-6)",
    "variable": "var(--colors-orange-6)"
  },
  "colors.orange.7": {
    "value": "var(--colors-orange-7)",
    "variable": "var(--colors-orange-7)"
  },
  "colors.orange.8": {
    "value": "var(--colors-orange-8)",
    "variable": "var(--colors-orange-8)"
  },
  "colors.orange.9": {
    "value": "var(--colors-orange-9)",
    "variable": "var(--colors-orange-9)"
  },
  "colors.brown.0": {
    "value": "var(--colors-brown-0)",
    "variable": "var(--colors-brown-0)"
  },
  "colors.brown.1": {
    "value": "var(--colors-brown-1)",
    "variable": "var(--colors-brown-1)"
  },
  "colors.brown.2": {
    "value": "var(--colors-brown-2)",
    "variable": "var(--colors-brown-2)"
  },
  "colors.brown.3": {
    "value": "var(--colors-brown-3)",
    "variable": "var(--colors-brown-3)"
  },
  "colors.brown.4": {
    "value": "var(--colors-brown-4)",
    "variable": "var(--colors-brown-4)"
  },
  "colors.brown.5": {
    "value": "var(--colors-brown-5)",
    "variable": "var(--colors-brown-5)"
  },
  "colors.brown.6": {
    "value": "var(--colors-brown-6)",
    "variable": "var(--colors-brown-6)"
  },
  "colors.brown.7": {
    "value": "var(--colors-brown-7)",
    "variable": "var(--colors-brown-7)"
  },
  "colors.brown.8": {
    "value": "var(--colors-brown-8)",
    "variable": "var(--colors-brown-8)"
  },
  "colors.brown.9": {
    "value": "var(--colors-brown-9)",
    "variable": "var(--colors-brown-9)"
  },
  "colors.sky.0": {
    "value": "var(--colors-sky-0)",
    "variable": "var(--colors-sky-0)"
  },
  "colors.sky.1": {
    "value": "var(--colors-sky-1)",
    "variable": "var(--colors-sky-1)"
  },
  "colors.sky.2": {
    "value": "var(--colors-sky-2)",
    "variable": "var(--colors-sky-2)"
  },
  "colors.sky.3": {
    "value": "var(--colors-sky-3)",
    "variable": "var(--colors-sky-3)"
  },
  "colors.sky.4": {
    "value": "var(--colors-sky-4)",
    "variable": "var(--colors-sky-4)"
  },
  "colors.sky.5": {
    "value": "var(--colors-sky-5)",
    "variable": "var(--colors-sky-5)"
  },
  "colors.sky.6": {
    "value": "var(--colors-sky-6)",
    "variable": "var(--colors-sky-6)"
  },
  "colors.sky.7": {
    "value": "var(--colors-sky-7)",
    "variable": "var(--colors-sky-7)"
  },
  "colors.sky.8": {
    "value": "var(--colors-sky-8)",
    "variable": "var(--colors-sky-8)"
  },
  "colors.sky.9": {
    "value": "var(--colors-sky-9)",
    "variable": "var(--colors-sky-9)"
  },
  "colors.mint.0": {
    "value": "var(--colors-mint-0)",
    "variable": "var(--colors-mint-0)"
  },
  "colors.mint.1": {
    "value": "var(--colors-mint-1)",
    "variable": "var(--colors-mint-1)"
  },
  "colors.mint.2": {
    "value": "var(--colors-mint-2)",
    "variable": "var(--colors-mint-2)"
  },
  "colors.mint.3": {
    "value": "var(--colors-mint-3)",
    "variable": "var(--colors-mint-3)"
  },
  "colors.mint.4": {
    "value": "var(--colors-mint-4)",
    "variable": "var(--colors-mint-4)"
  },
  "colors.mint.5": {
    "value": "var(--colors-mint-5)",
    "variable": "var(--colors-mint-5)"
  },
  "colors.mint.6": {
    "value": "var(--colors-mint-6)",
    "variable": "var(--colors-mint-6)"
  },
  "colors.mint.7": {
    "value": "var(--colors-mint-7)",
    "variable": "var(--colors-mint-7)"
  },
  "colors.mint.8": {
    "value": "var(--colors-mint-8)",
    "variable": "var(--colors-mint-8)"
  },
  "colors.mint.9": {
    "value": "var(--colors-mint-9)",
    "variable": "var(--colors-mint-9)"
  },
  "colors.lime.0": {
    "value": "var(--colors-lime-0)",
    "variable": "var(--colors-lime-0)"
  },
  "colors.lime.1": {
    "value": "var(--colors-lime-1)",
    "variable": "var(--colors-lime-1)"
  },
  "colors.lime.2": {
    "value": "var(--colors-lime-2)",
    "variable": "var(--colors-lime-2)"
  },
  "colors.lime.3": {
    "value": "var(--colors-lime-3)",
    "variable": "var(--colors-lime-3)"
  },
  "colors.lime.4": {
    "value": "var(--colors-lime-4)",
    "variable": "var(--colors-lime-4)"
  },
  "colors.lime.5": {
    "value": "var(--colors-lime-5)",
    "variable": "var(--colors-lime-5)"
  },
  "colors.lime.6": {
    "value": "var(--colors-lime-6)",
    "variable": "var(--colors-lime-6)"
  },
  "colors.lime.7": {
    "value": "var(--colors-lime-7)",
    "variable": "var(--colors-lime-7)"
  },
  "colors.lime.8": {
    "value": "var(--colors-lime-8)",
    "variable": "var(--colors-lime-8)"
  },
  "colors.lime.9": {
    "value": "var(--colors-lime-9)",
    "variable": "var(--colors-lime-9)"
  },
  "colors.yellow.0": {
    "value": "var(--colors-yellow-0)",
    "variable": "var(--colors-yellow-0)"
  },
  "colors.yellow.1": {
    "value": "var(--colors-yellow-1)",
    "variable": "var(--colors-yellow-1)"
  },
  "colors.yellow.2": {
    "value": "var(--colors-yellow-2)",
    "variable": "var(--colors-yellow-2)"
  },
  "colors.yellow.3": {
    "value": "var(--colors-yellow-3)",
    "variable": "var(--colors-yellow-3)"
  },
  "colors.yellow.4": {
    "value": "var(--colors-yellow-4)",
    "variable": "var(--colors-yellow-4)"
  },
  "colors.yellow.5": {
    "value": "var(--colors-yellow-5)",
    "variable": "var(--colors-yellow-5)"
  },
  "colors.yellow.6": {
    "value": "var(--colors-yellow-6)",
    "variable": "var(--colors-yellow-6)"
  },
  "colors.yellow.7": {
    "value": "var(--colors-yellow-7)",
    "variable": "var(--colors-yellow-7)"
  },
  "colors.yellow.8": {
    "value": "var(--colors-yellow-8)",
    "variable": "var(--colors-yellow-8)"
  },
  "colors.yellow.9": {
    "value": "var(--colors-yellow-9)",
    "variable": "var(--colors-yellow-9)"
  },
  "colors.amber.0": {
    "value": "var(--colors-amber-0)",
    "variable": "var(--colors-amber-0)"
  },
  "colors.amber.1": {
    "value": "var(--colors-amber-1)",
    "variable": "var(--colors-amber-1)"
  },
  "colors.amber.2": {
    "value": "var(--colors-amber-2)",
    "variable": "var(--colors-amber-2)"
  },
  "colors.amber.3": {
    "value": "var(--colors-amber-3)",
    "variable": "var(--colors-amber-3)"
  },
  "colors.amber.4": {
    "value": "var(--colors-amber-4)",
    "variable": "var(--colors-amber-4)"
  },
  "colors.amber.5": {
    "value": "var(--colors-amber-5)",
    "variable": "var(--colors-amber-5)"
  },
  "colors.amber.6": {
    "value": "var(--colors-amber-6)",
    "variable": "var(--colors-amber-6)"
  },
  "colors.amber.7": {
    "value": "var(--colors-amber-7)",
    "variable": "var(--colors-amber-7)"
  },
  "colors.amber.8": {
    "value": "var(--colors-amber-8)",
    "variable": "var(--colors-amber-8)"
  },
  "colors.amber.9": {
    "value": "var(--colors-amber-9)",
    "variable": "var(--colors-amber-9)"
  },
  "colors.gray.0": {
    "value": "var(--colors-gray-0)",
    "variable": "var(--colors-gray-0)"
  },
  "colors.gray.1": {
    "value": "var(--colors-gray-1)",
    "variable": "var(--colors-gray-1)"
  },
  "colors.gray.2": {
    "value": "var(--colors-gray-2)",
    "variable": "var(--colors-gray-2)"
  },
  "colors.gray.3": {
    "value": "var(--colors-gray-3)",
    "variable": "var(--colors-gray-3)"
  },
  "colors.gray.4": {
    "value": "var(--colors-gray-4)",
    "variable": "var(--colors-gray-4)"
  },
  "colors.gray.5": {
    "value": "var(--colors-gray-5)",
    "variable": "var(--colors-gray-5)"
  },
  "colors.gray.6": {
    "value": "var(--colors-gray-6)",
    "variable": "var(--colors-gray-6)"
  },
  "colors.gray.7": {
    "value": "var(--colors-gray-7)",
    "variable": "var(--colors-gray-7)"
  },
  "colors.gray.8": {
    "value": "var(--colors-gray-8)",
    "variable": "var(--colors-gray-8)"
  },
  "colors.gray.9": {
    "value": "var(--colors-gray-9)",
    "variable": "var(--colors-gray-9)"
  },
  "colors.mauve.0": {
    "value": "var(--colors-mauve-0)",
    "variable": "var(--colors-mauve-0)"
  },
  "colors.mauve.1": {
    "value": "var(--colors-mauve-1)",
    "variable": "var(--colors-mauve-1)"
  },
  "colors.mauve.2": {
    "value": "var(--colors-mauve-2)",
    "variable": "var(--colors-mauve-2)"
  },
  "colors.mauve.3": {
    "value": "var(--colors-mauve-3)",
    "variable": "var(--colors-mauve-3)"
  },
  "colors.mauve.4": {
    "value": "var(--colors-mauve-4)",
    "variable": "var(--colors-mauve-4)"
  },
  "colors.mauve.5": {
    "value": "var(--colors-mauve-5)",
    "variable": "var(--colors-mauve-5)"
  },
  "colors.mauve.6": {
    "value": "var(--colors-mauve-6)",
    "variable": "var(--colors-mauve-6)"
  },
  "colors.mauve.7": {
    "value": "var(--colors-mauve-7)",
    "variable": "var(--colors-mauve-7)"
  },
  "colors.mauve.8": {
    "value": "var(--colors-mauve-8)",
    "variable": "var(--colors-mauve-8)"
  },
  "colors.mauve.9": {
    "value": "var(--colors-mauve-9)",
    "variable": "var(--colors-mauve-9)"
  },
  "colors.slate.0": {
    "value": "var(--colors-slate-0)",
    "variable": "var(--colors-slate-0)"
  },
  "colors.slate.1": {
    "value": "var(--colors-slate-1)",
    "variable": "var(--colors-slate-1)"
  },
  "colors.slate.2": {
    "value": "var(--colors-slate-2)",
    "variable": "var(--colors-slate-2)"
  },
  "colors.slate.3": {
    "value": "var(--colors-slate-3)",
    "variable": "var(--colors-slate-3)"
  },
  "colors.slate.4": {
    "value": "var(--colors-slate-4)",
    "variable": "var(--colors-slate-4)"
  },
  "colors.slate.5": {
    "value": "var(--colors-slate-5)",
    "variable": "var(--colors-slate-5)"
  },
  "colors.slate.6": {
    "value": "var(--colors-slate-6)",
    "variable": "var(--colors-slate-6)"
  },
  "colors.slate.7": {
    "value": "var(--colors-slate-7)",
    "variable": "var(--colors-slate-7)"
  },
  "colors.slate.8": {
    "value": "var(--colors-slate-8)",
    "variable": "var(--colors-slate-8)"
  },
  "colors.slate.9": {
    "value": "var(--colors-slate-9)",
    "variable": "var(--colors-slate-9)"
  },
  "colors.sage.0": {
    "value": "var(--colors-sage-0)",
    "variable": "var(--colors-sage-0)"
  },
  "colors.sage.1": {
    "value": "var(--colors-sage-1)",
    "variable": "var(--colors-sage-1)"
  },
  "colors.sage.2": {
    "value": "var(--colors-sage-2)",
    "variable": "var(--colors-sage-2)"
  },
  "colors.sage.3": {
    "value": "var(--colors-sage-3)",
    "variable": "var(--colors-sage-3)"
  },
  "colors.sage.4": {
    "value": "var(--colors-sage-4)",
    "variable": "var(--colors-sage-4)"
  },
  "colors.sage.5": {
    "value": "var(--colors-sage-5)",
    "variable": "var(--colors-sage-5)"
  },
  "colors.sage.6": {
    "value": "var(--colors-sage-6)",
    "variable": "var(--colors-sage-6)"
  },
  "colors.sage.7": {
    "value": "var(--colors-sage-7)",
    "variable": "var(--colors-sage-7)"
  },
  "colors.sage.8": {
    "value": "var(--colors-sage-8)",
    "variable": "var(--colors-sage-8)"
  },
  "colors.sage.9": {
    "value": "var(--colors-sage-9)",
    "variable": "var(--colors-sage-9)"
  },
  "colors.olive.0": {
    "value": "var(--colors-olive-0)",
    "variable": "var(--colors-olive-0)"
  },
  "colors.olive.1": {
    "value": "var(--colors-olive-1)",
    "variable": "var(--colors-olive-1)"
  },
  "colors.olive.2": {
    "value": "var(--colors-olive-2)",
    "variable": "var(--colors-olive-2)"
  },
  "colors.olive.3": {
    "value": "var(--colors-olive-3)",
    "variable": "var(--colors-olive-3)"
  },
  "colors.olive.4": {
    "value": "var(--colors-olive-4)",
    "variable": "var(--colors-olive-4)"
  },
  "colors.olive.5": {
    "value": "var(--colors-olive-5)",
    "variable": "var(--colors-olive-5)"
  },
  "colors.olive.6": {
    "value": "var(--colors-olive-6)",
    "variable": "var(--colors-olive-6)"
  },
  "colors.olive.7": {
    "value": "var(--colors-olive-7)",
    "variable": "var(--colors-olive-7)"
  },
  "colors.olive.8": {
    "value": "var(--colors-olive-8)",
    "variable": "var(--colors-olive-8)"
  },
  "colors.olive.9": {
    "value": "var(--colors-olive-9)",
    "variable": "var(--colors-olive-9)"
  },
  "colors.sand.0": {
    "value": "var(--colors-sand-0)",
    "variable": "var(--colors-sand-0)"
  },
  "colors.sand.1": {
    "value": "var(--colors-sand-1)",
    "variable": "var(--colors-sand-1)"
  },
  "colors.sand.2": {
    "value": "var(--colors-sand-2)",
    "variable": "var(--colors-sand-2)"
  },
  "colors.sand.3": {
    "value": "var(--colors-sand-3)",
    "variable": "var(--colors-sand-3)"
  },
  "colors.sand.4": {
    "value": "var(--colors-sand-4)",
    "variable": "var(--colors-sand-4)"
  },
  "colors.sand.5": {
    "value": "var(--colors-sand-5)",
    "variable": "var(--colors-sand-5)"
  },
  "colors.sand.6": {
    "value": "var(--colors-sand-6)",
    "variable": "var(--colors-sand-6)"
  },
  "colors.sand.7": {
    "value": "var(--colors-sand-7)",
    "variable": "var(--colors-sand-7)"
  },
  "colors.sand.8": {
    "value": "var(--colors-sand-8)",
    "variable": "var(--colors-sand-8)"
  },
  "colors.sand.9": {
    "value": "var(--colors-sand-9)",
    "variable": "var(--colors-sand-9)"
  },
  "colors.bronze.0": {
    "value": "var(--colors-bronze-0)",
    "variable": "var(--colors-bronze-0)"
  },
  "colors.bronze.1": {
    "value": "var(--colors-bronze-1)",
    "variable": "var(--colors-bronze-1)"
  },
  "colors.bronze.2": {
    "value": "var(--colors-bronze-2)",
    "variable": "var(--colors-bronze-2)"
  },
  "colors.bronze.3": {
    "value": "var(--colors-bronze-3)",
    "variable": "var(--colors-bronze-3)"
  },
  "colors.bronze.4": {
    "value": "var(--colors-bronze-4)",
    "variable": "var(--colors-bronze-4)"
  },
  "colors.bronze.5": {
    "value": "var(--colors-bronze-5)",
    "variable": "var(--colors-bronze-5)"
  },
  "colors.bronze.6": {
    "value": "var(--colors-bronze-6)",
    "variable": "var(--colors-bronze-6)"
  },
  "colors.bronze.7": {
    "value": "var(--colors-bronze-7)",
    "variable": "var(--colors-bronze-7)"
  },
  "colors.bronze.8": {
    "value": "var(--colors-bronze-8)",
    "variable": "var(--colors-bronze-8)"
  },
  "colors.bronze.9": {
    "value": "var(--colors-bronze-9)",
    "variable": "var(--colors-bronze-9)"
  },
  "colors.gold.0": {
    "value": "var(--colors-gold-0)",
    "variable": "var(--colors-gold-0)"
  },
  "colors.gold.1": {
    "value": "var(--colors-gold-1)",
    "variable": "var(--colors-gold-1)"
  },
  "colors.gold.2": {
    "value": "var(--colors-gold-2)",
    "variable": "var(--colors-gold-2)"
  },
  "colors.gold.3": {
    "value": "var(--colors-gold-3)",
    "variable": "var(--colors-gold-3)"
  },
  "colors.gold.4": {
    "value": "var(--colors-gold-4)",
    "variable": "var(--colors-gold-4)"
  },
  "colors.gold.5": {
    "value": "var(--colors-gold-5)",
    "variable": "var(--colors-gold-5)"
  },
  "colors.gold.6": {
    "value": "var(--colors-gold-6)",
    "variable": "var(--colors-gold-6)"
  },
  "colors.gold.7": {
    "value": "var(--colors-gold-7)",
    "variable": "var(--colors-gold-7)"
  },
  "colors.gold.8": {
    "value": "var(--colors-gold-8)",
    "variable": "var(--colors-gold-8)"
  },
  "colors.gold.9": {
    "value": "var(--colors-gold-9)",
    "variable": "var(--colors-gold-9)"
  },
  "colors.overlays-black-alpha.0": {
    "value": "var(--colors-overlays-black-alpha-0)",
    "variable": "var(--colors-overlays-black-alpha-0)"
  },
  "colors.overlays-black-alpha.1": {
    "value": "var(--colors-overlays-black-alpha-1)",
    "variable": "var(--colors-overlays-black-alpha-1)"
  },
  "colors.overlays-black-alpha.2": {
    "value": "var(--colors-overlays-black-alpha-2)",
    "variable": "var(--colors-overlays-black-alpha-2)"
  },
  "colors.overlays-black-alpha.3": {
    "value": "var(--colors-overlays-black-alpha-3)",
    "variable": "var(--colors-overlays-black-alpha-3)"
  },
  "colors.overlays-black-alpha.4": {
    "value": "var(--colors-overlays-black-alpha-4)",
    "variable": "var(--colors-overlays-black-alpha-4)"
  },
  "colors.overlays-black-alpha.5": {
    "value": "var(--colors-overlays-black-alpha-5)",
    "variable": "var(--colors-overlays-black-alpha-5)"
  },
  "colors.overlays-black-alpha.6": {
    "value": "var(--colors-overlays-black-alpha-6)",
    "variable": "var(--colors-overlays-black-alpha-6)"
  },
  "colors.overlays-black-alpha.7": {
    "value": "var(--colors-overlays-black-alpha-7)",
    "variable": "var(--colors-overlays-black-alpha-7)"
  },
  "colors.overlays-black-alpha.8": {
    "value": "var(--colors-overlays-black-alpha-8)",
    "variable": "var(--colors-overlays-black-alpha-8)"
  },
  "colors.overlays-black-alpha.9": {
    "value": "var(--colors-overlays-black-alpha-9)",
    "variable": "var(--colors-overlays-black-alpha-9)"
  },
  "colors.tomato-alpha.0": {
    "value": "var(--colors-tomato-alpha-0)",
    "variable": "var(--colors-tomato-alpha-0)"
  },
  "colors.tomato-alpha.1": {
    "value": "var(--colors-tomato-alpha-1)",
    "variable": "var(--colors-tomato-alpha-1)"
  },
  "colors.tomato-alpha.2": {
    "value": "var(--colors-tomato-alpha-2)",
    "variable": "var(--colors-tomato-alpha-2)"
  },
  "colors.tomato-alpha.3": {
    "value": "var(--colors-tomato-alpha-3)",
    "variable": "var(--colors-tomato-alpha-3)"
  },
  "colors.tomato-alpha.4": {
    "value": "var(--colors-tomato-alpha-4)",
    "variable": "var(--colors-tomato-alpha-4)"
  },
  "colors.tomato-alpha.5": {
    "value": "var(--colors-tomato-alpha-5)",
    "variable": "var(--colors-tomato-alpha-5)"
  },
  "colors.tomato-alpha.6": {
    "value": "var(--colors-tomato-alpha-6)",
    "variable": "var(--colors-tomato-alpha-6)"
  },
  "colors.tomato-alpha.7": {
    "value": "var(--colors-tomato-alpha-7)",
    "variable": "var(--colors-tomato-alpha-7)"
  },
  "colors.tomato-alpha.8": {
    "value": "var(--colors-tomato-alpha-8)",
    "variable": "var(--colors-tomato-alpha-8)"
  },
  "colors.tomato-alpha.9": {
    "value": "var(--colors-tomato-alpha-9)",
    "variable": "var(--colors-tomato-alpha-9)"
  },
  "colors.purple-alpha.0": {
    "value": "var(--colors-purple-alpha-0)",
    "variable": "var(--colors-purple-alpha-0)"
  },
  "colors.purple-alpha.1": {
    "value": "var(--colors-purple-alpha-1)",
    "variable": "var(--colors-purple-alpha-1)"
  },
  "colors.purple-alpha.2": {
    "value": "var(--colors-purple-alpha-2)",
    "variable": "var(--colors-purple-alpha-2)"
  },
  "colors.purple-alpha.3": {
    "value": "var(--colors-purple-alpha-3)",
    "variable": "var(--colors-purple-alpha-3)"
  },
  "colors.purple-alpha.4": {
    "value": "var(--colors-purple-alpha-4)",
    "variable": "var(--colors-purple-alpha-4)"
  },
  "colors.purple-alpha.5": {
    "value": "var(--colors-purple-alpha-5)",
    "variable": "var(--colors-purple-alpha-5)"
  },
  "colors.purple-alpha.6": {
    "value": "var(--colors-purple-alpha-6)",
    "variable": "var(--colors-purple-alpha-6)"
  },
  "colors.purple-alpha.7": {
    "value": "var(--colors-purple-alpha-7)",
    "variable": "var(--colors-purple-alpha-7)"
  },
  "colors.purple-alpha.8": {
    "value": "var(--colors-purple-alpha-8)",
    "variable": "var(--colors-purple-alpha-8)"
  },
  "colors.purple-alpha.9": {
    "value": "var(--colors-purple-alpha-9)",
    "variable": "var(--colors-purple-alpha-9)"
  },
  "colors.violet-alpha.0": {
    "value": "var(--colors-violet-alpha-0)",
    "variable": "var(--colors-violet-alpha-0)"
  },
  "colors.violet-alpha.1": {
    "value": "var(--colors-violet-alpha-1)",
    "variable": "var(--colors-violet-alpha-1)"
  },
  "colors.violet-alpha.2": {
    "value": "var(--colors-violet-alpha-2)",
    "variable": "var(--colors-violet-alpha-2)"
  },
  "colors.violet-alpha.3": {
    "value": "var(--colors-violet-alpha-3)",
    "variable": "var(--colors-violet-alpha-3)"
  },
  "colors.violet-alpha.4": {
    "value": "var(--colors-violet-alpha-4)",
    "variable": "var(--colors-violet-alpha-4)"
  },
  "colors.violet-alpha.5": {
    "value": "var(--colors-violet-alpha-5)",
    "variable": "var(--colors-violet-alpha-5)"
  },
  "colors.violet-alpha.6": {
    "value": "var(--colors-violet-alpha-6)",
    "variable": "var(--colors-violet-alpha-6)"
  },
  "colors.violet-alpha.7": {
    "value": "var(--colors-violet-alpha-7)",
    "variable": "var(--colors-violet-alpha-7)"
  },
  "colors.violet-alpha.8": {
    "value": "var(--colors-violet-alpha-8)",
    "variable": "var(--colors-violet-alpha-8)"
  },
  "colors.violet-alpha.9": {
    "value": "var(--colors-violet-alpha-9)",
    "variable": "var(--colors-violet-alpha-9)"
  },
  "colors.indigo-alpha.0": {
    "value": "var(--colors-indigo-alpha-0)",
    "variable": "var(--colors-indigo-alpha-0)"
  },
  "colors.indigo-alpha.1": {
    "value": "var(--colors-indigo-alpha-1)",
    "variable": "var(--colors-indigo-alpha-1)"
  },
  "colors.indigo-alpha.2": {
    "value": "var(--colors-indigo-alpha-2)",
    "variable": "var(--colors-indigo-alpha-2)"
  },
  "colors.indigo-alpha.3": {
    "value": "var(--colors-indigo-alpha-3)",
    "variable": "var(--colors-indigo-alpha-3)"
  },
  "colors.indigo-alpha.4": {
    "value": "var(--colors-indigo-alpha-4)",
    "variable": "var(--colors-indigo-alpha-4)"
  },
  "colors.indigo-alpha.5": {
    "value": "var(--colors-indigo-alpha-5)",
    "variable": "var(--colors-indigo-alpha-5)"
  },
  "colors.indigo-alpha.6": {
    "value": "var(--colors-indigo-alpha-6)",
    "variable": "var(--colors-indigo-alpha-6)"
  },
  "colors.indigo-alpha.7": {
    "value": "var(--colors-indigo-alpha-7)",
    "variable": "var(--colors-indigo-alpha-7)"
  },
  "colors.indigo-alpha.8": {
    "value": "var(--colors-indigo-alpha-8)",
    "variable": "var(--colors-indigo-alpha-8)"
  },
  "colors.indigo-alpha.9": {
    "value": "var(--colors-indigo-alpha-9)",
    "variable": "var(--colors-indigo-alpha-9)"
  },
  "colors.blue-alpha.0": {
    "value": "var(--colors-blue-alpha-0)",
    "variable": "var(--colors-blue-alpha-0)"
  },
  "colors.blue-alpha.1": {
    "value": "var(--colors-blue-alpha-1)",
    "variable": "var(--colors-blue-alpha-1)"
  },
  "colors.blue-alpha.2": {
    "value": "var(--colors-blue-alpha-2)",
    "variable": "var(--colors-blue-alpha-2)"
  },
  "colors.blue-alpha.3": {
    "value": "var(--colors-blue-alpha-3)",
    "variable": "var(--colors-blue-alpha-3)"
  },
  "colors.blue-alpha.4": {
    "value": "var(--colors-blue-alpha-4)",
    "variable": "var(--colors-blue-alpha-4)"
  },
  "colors.blue-alpha.5": {
    "value": "var(--colors-blue-alpha-5)",
    "variable": "var(--colors-blue-alpha-5)"
  },
  "colors.blue-alpha.6": {
    "value": "var(--colors-blue-alpha-6)",
    "variable": "var(--colors-blue-alpha-6)"
  },
  "colors.blue-alpha.7": {
    "value": "var(--colors-blue-alpha-7)",
    "variable": "var(--colors-blue-alpha-7)"
  },
  "colors.blue-alpha.8": {
    "value": "var(--colors-blue-alpha-8)",
    "variable": "var(--colors-blue-alpha-8)"
  },
  "colors.blue-alpha.9": {
    "value": "var(--colors-blue-alpha-9)",
    "variable": "var(--colors-blue-alpha-9)"
  },
  "colors.cyan-alpha.0": {
    "value": "var(--colors-cyan-alpha-0)",
    "variable": "var(--colors-cyan-alpha-0)"
  },
  "colors.cyan-alpha.1": {
    "value": "var(--colors-cyan-alpha-1)",
    "variable": "var(--colors-cyan-alpha-1)"
  },
  "colors.cyan-alpha.2": {
    "value": "var(--colors-cyan-alpha-2)",
    "variable": "var(--colors-cyan-alpha-2)"
  },
  "colors.cyan-alpha.3": {
    "value": "var(--colors-cyan-alpha-3)",
    "variable": "var(--colors-cyan-alpha-3)"
  },
  "colors.cyan-alpha.4": {
    "value": "var(--colors-cyan-alpha-4)",
    "variable": "var(--colors-cyan-alpha-4)"
  },
  "colors.cyan-alpha.5": {
    "value": "var(--colors-cyan-alpha-5)",
    "variable": "var(--colors-cyan-alpha-5)"
  },
  "colors.cyan-alpha.6": {
    "value": "var(--colors-cyan-alpha-6)",
    "variable": "var(--colors-cyan-alpha-6)"
  },
  "colors.cyan-alpha.7": {
    "value": "var(--colors-cyan-alpha-7)",
    "variable": "var(--colors-cyan-alpha-7)"
  },
  "colors.cyan-alpha.8": {
    "value": "var(--colors-cyan-alpha-8)",
    "variable": "var(--colors-cyan-alpha-8)"
  },
  "colors.cyan-alpha.9": {
    "value": "var(--colors-cyan-alpha-9)",
    "variable": "var(--colors-cyan-alpha-9)"
  },
  "colors.teal-alpha.0": {
    "value": "var(--colors-teal-alpha-0)",
    "variable": "var(--colors-teal-alpha-0)"
  },
  "colors.teal-alpha.1": {
    "value": "var(--colors-teal-alpha-1)",
    "variable": "var(--colors-teal-alpha-1)"
  },
  "colors.teal-alpha.2": {
    "value": "var(--colors-teal-alpha-2)",
    "variable": "var(--colors-teal-alpha-2)"
  },
  "colors.teal-alpha.3": {
    "value": "var(--colors-teal-alpha-3)",
    "variable": "var(--colors-teal-alpha-3)"
  },
  "colors.teal-alpha.4": {
    "value": "var(--colors-teal-alpha-4)",
    "variable": "var(--colors-teal-alpha-4)"
  },
  "colors.teal-alpha.5": {
    "value": "var(--colors-teal-alpha-5)",
    "variable": "var(--colors-teal-alpha-5)"
  },
  "colors.teal-alpha.6": {
    "value": "var(--colors-teal-alpha-6)",
    "variable": "var(--colors-teal-alpha-6)"
  },
  "colors.teal-alpha.7": {
    "value": "var(--colors-teal-alpha-7)",
    "variable": "var(--colors-teal-alpha-7)"
  },
  "colors.teal-alpha.8": {
    "value": "var(--colors-teal-alpha-8)",
    "variable": "var(--colors-teal-alpha-8)"
  },
  "colors.teal-alpha.9": {
    "value": "var(--colors-teal-alpha-9)",
    "variable": "var(--colors-teal-alpha-9)"
  },
  "colors.green-alpha.0": {
    "value": "var(--colors-green-alpha-0)",
    "variable": "var(--colors-green-alpha-0)"
  },
  "colors.green-alpha.1": {
    "value": "var(--colors-green-alpha-1)",
    "variable": "var(--colors-green-alpha-1)"
  },
  "colors.green-alpha.2": {
    "value": "var(--colors-green-alpha-2)",
    "variable": "var(--colors-green-alpha-2)"
  },
  "colors.green-alpha.3": {
    "value": "var(--colors-green-alpha-3)",
    "variable": "var(--colors-green-alpha-3)"
  },
  "colors.green-alpha.4": {
    "value": "var(--colors-green-alpha-4)",
    "variable": "var(--colors-green-alpha-4)"
  },
  "colors.green-alpha.5": {
    "value": "var(--colors-green-alpha-5)",
    "variable": "var(--colors-green-alpha-5)"
  },
  "colors.green-alpha.6": {
    "value": "var(--colors-green-alpha-6)",
    "variable": "var(--colors-green-alpha-6)"
  },
  "colors.green-alpha.7": {
    "value": "var(--colors-green-alpha-7)",
    "variable": "var(--colors-green-alpha-7)"
  },
  "colors.green-alpha.8": {
    "value": "var(--colors-green-alpha-8)",
    "variable": "var(--colors-green-alpha-8)"
  },
  "colors.green-alpha.9": {
    "value": "var(--colors-green-alpha-9)",
    "variable": "var(--colors-green-alpha-9)"
  },
  "colors.grass-alpha.0": {
    "value": "var(--colors-grass-alpha-0)",
    "variable": "var(--colors-grass-alpha-0)"
  },
  "colors.grass-alpha.1": {
    "value": "var(--colors-grass-alpha-1)",
    "variable": "var(--colors-grass-alpha-1)"
  },
  "colors.grass-alpha.2": {
    "value": "var(--colors-grass-alpha-2)",
    "variable": "var(--colors-grass-alpha-2)"
  },
  "colors.grass-alpha.3": {
    "value": "var(--colors-grass-alpha-3)",
    "variable": "var(--colors-grass-alpha-3)"
  },
  "colors.grass-alpha.4": {
    "value": "var(--colors-grass-alpha-4)",
    "variable": "var(--colors-grass-alpha-4)"
  },
  "colors.grass-alpha.5": {
    "value": "var(--colors-grass-alpha-5)",
    "variable": "var(--colors-grass-alpha-5)"
  },
  "colors.grass-alpha.6": {
    "value": "var(--colors-grass-alpha-6)",
    "variable": "var(--colors-grass-alpha-6)"
  },
  "colors.grass-alpha.7": {
    "value": "var(--colors-grass-alpha-7)",
    "variable": "var(--colors-grass-alpha-7)"
  },
  "colors.grass-alpha.8": {
    "value": "var(--colors-grass-alpha-8)",
    "variable": "var(--colors-grass-alpha-8)"
  },
  "colors.grass-alpha.9": {
    "value": "var(--colors-grass-alpha-9)",
    "variable": "var(--colors-grass-alpha-9)"
  },
  "colors.orange-alpha.0": {
    "value": "var(--colors-orange-alpha-0)",
    "variable": "var(--colors-orange-alpha-0)"
  },
  "colors.orange-alpha.1": {
    "value": "var(--colors-orange-alpha-1)",
    "variable": "var(--colors-orange-alpha-1)"
  },
  "colors.orange-alpha.2": {
    "value": "var(--colors-orange-alpha-2)",
    "variable": "var(--colors-orange-alpha-2)"
  },
  "colors.orange-alpha.3": {
    "value": "var(--colors-orange-alpha-3)",
    "variable": "var(--colors-orange-alpha-3)"
  },
  "colors.orange-alpha.4": {
    "value": "var(--colors-orange-alpha-4)",
    "variable": "var(--colors-orange-alpha-4)"
  },
  "colors.orange-alpha.5": {
    "value": "var(--colors-orange-alpha-5)",
    "variable": "var(--colors-orange-alpha-5)"
  },
  "colors.orange-alpha.6": {
    "value": "var(--colors-orange-alpha-6)",
    "variable": "var(--colors-orange-alpha-6)"
  },
  "colors.orange-alpha.7": {
    "value": "var(--colors-orange-alpha-7)",
    "variable": "var(--colors-orange-alpha-7)"
  },
  "colors.orange-alpha.8": {
    "value": "var(--colors-orange-alpha-8)",
    "variable": "var(--colors-orange-alpha-8)"
  },
  "colors.orange-alpha.9": {
    "value": "var(--colors-orange-alpha-9)",
    "variable": "var(--colors-orange-alpha-9)"
  },
  "colors.brown-alpha.0": {
    "value": "var(--colors-brown-alpha-0)",
    "variable": "var(--colors-brown-alpha-0)"
  },
  "colors.brown-alpha.1": {
    "value": "var(--colors-brown-alpha-1)",
    "variable": "var(--colors-brown-alpha-1)"
  },
  "colors.brown-alpha.2": {
    "value": "var(--colors-brown-alpha-2)",
    "variable": "var(--colors-brown-alpha-2)"
  },
  "colors.brown-alpha.3": {
    "value": "var(--colors-brown-alpha-3)",
    "variable": "var(--colors-brown-alpha-3)"
  },
  "colors.brown-alpha.4": {
    "value": "var(--colors-brown-alpha-4)",
    "variable": "var(--colors-brown-alpha-4)"
  },
  "colors.brown-alpha.5": {
    "value": "var(--colors-brown-alpha-5)",
    "variable": "var(--colors-brown-alpha-5)"
  },
  "colors.brown-alpha.6": {
    "value": "var(--colors-brown-alpha-6)",
    "variable": "var(--colors-brown-alpha-6)"
  },
  "colors.brown-alpha.7": {
    "value": "var(--colors-brown-alpha-7)",
    "variable": "var(--colors-brown-alpha-7)"
  },
  "colors.brown-alpha.8": {
    "value": "var(--colors-brown-alpha-8)",
    "variable": "var(--colors-brown-alpha-8)"
  },
  "colors.brown-alpha.9": {
    "value": "var(--colors-brown-alpha-9)",
    "variable": "var(--colors-brown-alpha-9)"
  },
  "colors.red-alpha.0": {
    "value": "var(--colors-red-alpha-0)",
    "variable": "var(--colors-red-alpha-0)"
  },
  "colors.red-alpha.1": {
    "value": "var(--colors-red-alpha-1)",
    "variable": "var(--colors-red-alpha-1)"
  },
  "colors.red-alpha.2": {
    "value": "var(--colors-red-alpha-2)",
    "variable": "var(--colors-red-alpha-2)"
  },
  "colors.red-alpha.3": {
    "value": "var(--colors-red-alpha-3)",
    "variable": "var(--colors-red-alpha-3)"
  },
  "colors.red-alpha.4": {
    "value": "var(--colors-red-alpha-4)",
    "variable": "var(--colors-red-alpha-4)"
  },
  "colors.red-alpha.5": {
    "value": "var(--colors-red-alpha-5)",
    "variable": "var(--colors-red-alpha-5)"
  },
  "colors.red-alpha.6": {
    "value": "var(--colors-red-alpha-6)",
    "variable": "var(--colors-red-alpha-6)"
  },
  "colors.red-alpha.7": {
    "value": "var(--colors-red-alpha-7)",
    "variable": "var(--colors-red-alpha-7)"
  },
  "colors.red-alpha.8": {
    "value": "var(--colors-red-alpha-8)",
    "variable": "var(--colors-red-alpha-8)"
  },
  "colors.red-alpha.9": {
    "value": "var(--colors-red-alpha-9)",
    "variable": "var(--colors-red-alpha-9)"
  },
  "colors.crimson-alpha.0": {
    "value": "var(--colors-crimson-alpha-0)",
    "variable": "var(--colors-crimson-alpha-0)"
  },
  "colors.crimson-alpha.1": {
    "value": "var(--colors-crimson-alpha-1)",
    "variable": "var(--colors-crimson-alpha-1)"
  },
  "colors.crimson-alpha.2": {
    "value": "var(--colors-crimson-alpha-2)",
    "variable": "var(--colors-crimson-alpha-2)"
  },
  "colors.crimson-alpha.3": {
    "value": "var(--colors-crimson-alpha-3)",
    "variable": "var(--colors-crimson-alpha-3)"
  },
  "colors.crimson-alpha.4": {
    "value": "var(--colors-crimson-alpha-4)",
    "variable": "var(--colors-crimson-alpha-4)"
  },
  "colors.crimson-alpha.5": {
    "value": "var(--colors-crimson-alpha-5)",
    "variable": "var(--colors-crimson-alpha-5)"
  },
  "colors.crimson-alpha.6": {
    "value": "var(--colors-crimson-alpha-6)",
    "variable": "var(--colors-crimson-alpha-6)"
  },
  "colors.crimson-alpha.7": {
    "value": "var(--colors-crimson-alpha-7)",
    "variable": "var(--colors-crimson-alpha-7)"
  },
  "colors.crimson-alpha.8": {
    "value": "var(--colors-crimson-alpha-8)",
    "variable": "var(--colors-crimson-alpha-8)"
  },
  "colors.crimson-alpha.9": {
    "value": "var(--colors-crimson-alpha-9)",
    "variable": "var(--colors-crimson-alpha-9)"
  },
  "colors.pink-alpha.0": {
    "value": "var(--colors-pink-alpha-0)",
    "variable": "var(--colors-pink-alpha-0)"
  },
  "colors.pink-alpha.1": {
    "value": "var(--colors-pink-alpha-1)",
    "variable": "var(--colors-pink-alpha-1)"
  },
  "colors.pink-alpha.2": {
    "value": "var(--colors-pink-alpha-2)",
    "variable": "var(--colors-pink-alpha-2)"
  },
  "colors.pink-alpha.3": {
    "value": "var(--colors-pink-alpha-3)",
    "variable": "var(--colors-pink-alpha-3)"
  },
  "colors.pink-alpha.4": {
    "value": "var(--colors-pink-alpha-4)",
    "variable": "var(--colors-pink-alpha-4)"
  },
  "colors.pink-alpha.5": {
    "value": "var(--colors-pink-alpha-5)",
    "variable": "var(--colors-pink-alpha-5)"
  },
  "colors.pink-alpha.6": {
    "value": "var(--colors-pink-alpha-6)",
    "variable": "var(--colors-pink-alpha-6)"
  },
  "colors.pink-alpha.7": {
    "value": "var(--colors-pink-alpha-7)",
    "variable": "var(--colors-pink-alpha-7)"
  },
  "colors.pink-alpha.8": {
    "value": "var(--colors-pink-alpha-8)",
    "variable": "var(--colors-pink-alpha-8)"
  },
  "colors.pink-alpha.9": {
    "value": "var(--colors-pink-alpha-9)",
    "variable": "var(--colors-pink-alpha-9)"
  },
  "colors.plum-alpha.0": {
    "value": "var(--colors-plum-alpha-0)",
    "variable": "var(--colors-plum-alpha-0)"
  },
  "colors.plum-alpha.1": {
    "value": "var(--colors-plum-alpha-1)",
    "variable": "var(--colors-plum-alpha-1)"
  },
  "colors.plum-alpha.2": {
    "value": "var(--colors-plum-alpha-2)",
    "variable": "var(--colors-plum-alpha-2)"
  },
  "colors.plum-alpha.3": {
    "value": "var(--colors-plum-alpha-3)",
    "variable": "var(--colors-plum-alpha-3)"
  },
  "colors.plum-alpha.4": {
    "value": "var(--colors-plum-alpha-4)",
    "variable": "var(--colors-plum-alpha-4)"
  },
  "colors.plum-alpha.5": {
    "value": "var(--colors-plum-alpha-5)",
    "variable": "var(--colors-plum-alpha-5)"
  },
  "colors.plum-alpha.6": {
    "value": "var(--colors-plum-alpha-6)",
    "variable": "var(--colors-plum-alpha-6)"
  },
  "colors.plum-alpha.7": {
    "value": "var(--colors-plum-alpha-7)",
    "variable": "var(--colors-plum-alpha-7)"
  },
  "colors.plum-alpha.8": {
    "value": "var(--colors-plum-alpha-8)",
    "variable": "var(--colors-plum-alpha-8)"
  },
  "colors.plum-alpha.9": {
    "value": "var(--colors-plum-alpha-9)",
    "variable": "var(--colors-plum-alpha-9)"
  },
  "colors.sky-alpha.0": {
    "value": "var(--colors-sky-alpha-0)",
    "variable": "var(--colors-sky-alpha-0)"
  },
  "colors.sky-alpha.1": {
    "value": "var(--colors-sky-alpha-1)",
    "variable": "var(--colors-sky-alpha-1)"
  },
  "colors.sky-alpha.2": {
    "value": "var(--colors-sky-alpha-2)",
    "variable": "var(--colors-sky-alpha-2)"
  },
  "colors.sky-alpha.3": {
    "value": "var(--colors-sky-alpha-3)",
    "variable": "var(--colors-sky-alpha-3)"
  },
  "colors.sky-alpha.4": {
    "value": "var(--colors-sky-alpha-4)",
    "variable": "var(--colors-sky-alpha-4)"
  },
  "colors.sky-alpha.5": {
    "value": "var(--colors-sky-alpha-5)",
    "variable": "var(--colors-sky-alpha-5)"
  },
  "colors.sky-alpha.6": {
    "value": "var(--colors-sky-alpha-6)",
    "variable": "var(--colors-sky-alpha-6)"
  },
  "colors.sky-alpha.7": {
    "value": "var(--colors-sky-alpha-7)",
    "variable": "var(--colors-sky-alpha-7)"
  },
  "colors.sky-alpha.8": {
    "value": "var(--colors-sky-alpha-8)",
    "variable": "var(--colors-sky-alpha-8)"
  },
  "colors.sky-alpha.9": {
    "value": "var(--colors-sky-alpha-9)",
    "variable": "var(--colors-sky-alpha-9)"
  },
  "colors.mint-alpha.0": {
    "value": "var(--colors-mint-alpha-0)",
    "variable": "var(--colors-mint-alpha-0)"
  },
  "colors.mint-alpha.1": {
    "value": "var(--colors-mint-alpha-1)",
    "variable": "var(--colors-mint-alpha-1)"
  },
  "colors.mint-alpha.2": {
    "value": "var(--colors-mint-alpha-2)",
    "variable": "var(--colors-mint-alpha-2)"
  },
  "colors.mint-alpha.3": {
    "value": "var(--colors-mint-alpha-3)",
    "variable": "var(--colors-mint-alpha-3)"
  },
  "colors.mint-alpha.4": {
    "value": "var(--colors-mint-alpha-4)",
    "variable": "var(--colors-mint-alpha-4)"
  },
  "colors.mint-alpha.5": {
    "value": "var(--colors-mint-alpha-5)",
    "variable": "var(--colors-mint-alpha-5)"
  },
  "colors.mint-alpha.6": {
    "value": "var(--colors-mint-alpha-6)",
    "variable": "var(--colors-mint-alpha-6)"
  },
  "colors.mint-alpha.7": {
    "value": "var(--colors-mint-alpha-7)",
    "variable": "var(--colors-mint-alpha-7)"
  },
  "colors.mint-alpha.8": {
    "value": "var(--colors-mint-alpha-8)",
    "variable": "var(--colors-mint-alpha-8)"
  },
  "colors.mint-alpha.9": {
    "value": "var(--colors-mint-alpha-9)",
    "variable": "var(--colors-mint-alpha-9)"
  },
  "colors.lime-alpha.0": {
    "value": "var(--colors-lime-alpha-0)",
    "variable": "var(--colors-lime-alpha-0)"
  },
  "colors.lime-alpha.1": {
    "value": "var(--colors-lime-alpha-1)",
    "variable": "var(--colors-lime-alpha-1)"
  },
  "colors.lime-alpha.2": {
    "value": "var(--colors-lime-alpha-2)",
    "variable": "var(--colors-lime-alpha-2)"
  },
  "colors.lime-alpha.3": {
    "value": "var(--colors-lime-alpha-3)",
    "variable": "var(--colors-lime-alpha-3)"
  },
  "colors.lime-alpha.4": {
    "value": "var(--colors-lime-alpha-4)",
    "variable": "var(--colors-lime-alpha-4)"
  },
  "colors.lime-alpha.5": {
    "value": "var(--colors-lime-alpha-5)",
    "variable": "var(--colors-lime-alpha-5)"
  },
  "colors.lime-alpha.6": {
    "value": "var(--colors-lime-alpha-6)",
    "variable": "var(--colors-lime-alpha-6)"
  },
  "colors.lime-alpha.7": {
    "value": "var(--colors-lime-alpha-7)",
    "variable": "var(--colors-lime-alpha-7)"
  },
  "colors.lime-alpha.8": {
    "value": "var(--colors-lime-alpha-8)",
    "variable": "var(--colors-lime-alpha-8)"
  },
  "colors.lime-alpha.9": {
    "value": "var(--colors-lime-alpha-9)",
    "variable": "var(--colors-lime-alpha-9)"
  },
  "colors.yellow-alpha.0": {
    "value": "var(--colors-yellow-alpha-0)",
    "variable": "var(--colors-yellow-alpha-0)"
  },
  "colors.yellow-alpha.1": {
    "value": "var(--colors-yellow-alpha-1)",
    "variable": "var(--colors-yellow-alpha-1)"
  },
  "colors.yellow-alpha.2": {
    "value": "var(--colors-yellow-alpha-2)",
    "variable": "var(--colors-yellow-alpha-2)"
  },
  "colors.yellow-alpha.3": {
    "value": "var(--colors-yellow-alpha-3)",
    "variable": "var(--colors-yellow-alpha-3)"
  },
  "colors.yellow-alpha.4": {
    "value": "var(--colors-yellow-alpha-4)",
    "variable": "var(--colors-yellow-alpha-4)"
  },
  "colors.yellow-alpha.5": {
    "value": "var(--colors-yellow-alpha-5)",
    "variable": "var(--colors-yellow-alpha-5)"
  },
  "colors.yellow-alpha.6": {
    "value": "var(--colors-yellow-alpha-6)",
    "variable": "var(--colors-yellow-alpha-6)"
  },
  "colors.yellow-alpha.7": {
    "value": "var(--colors-yellow-alpha-7)",
    "variable": "var(--colors-yellow-alpha-7)"
  },
  "colors.yellow-alpha.8": {
    "value": "var(--colors-yellow-alpha-8)",
    "variable": "var(--colors-yellow-alpha-8)"
  },
  "colors.yellow-alpha.9": {
    "value": "var(--colors-yellow-alpha-9)",
    "variable": "var(--colors-yellow-alpha-9)"
  },
  "colors.amber-alpha.0": {
    "value": "var(--colors-amber-alpha-0)",
    "variable": "var(--colors-amber-alpha-0)"
  },
  "colors.amber-alpha.1": {
    "value": "var(--colors-amber-alpha-1)",
    "variable": "var(--colors-amber-alpha-1)"
  },
  "colors.amber-alpha.2": {
    "value": "var(--colors-amber-alpha-2)",
    "variable": "var(--colors-amber-alpha-2)"
  },
  "colors.amber-alpha.3": {
    "value": "var(--colors-amber-alpha-3)",
    "variable": "var(--colors-amber-alpha-3)"
  },
  "colors.amber-alpha.4": {
    "value": "var(--colors-amber-alpha-4)",
    "variable": "var(--colors-amber-alpha-4)"
  },
  "colors.amber-alpha.5": {
    "value": "var(--colors-amber-alpha-5)",
    "variable": "var(--colors-amber-alpha-5)"
  },
  "colors.amber-alpha.6": {
    "value": "var(--colors-amber-alpha-6)",
    "variable": "var(--colors-amber-alpha-6)"
  },
  "colors.amber-alpha.7": {
    "value": "var(--colors-amber-alpha-7)",
    "variable": "var(--colors-amber-alpha-7)"
  },
  "colors.amber-alpha.8": {
    "value": "var(--colors-amber-alpha-8)",
    "variable": "var(--colors-amber-alpha-8)"
  },
  "colors.amber-alpha.9": {
    "value": "var(--colors-amber-alpha-9)",
    "variable": "var(--colors-amber-alpha-9)"
  },
  "colors.gray-alpha.0": {
    "value": "var(--colors-gray-alpha-0)",
    "variable": "var(--colors-gray-alpha-0)"
  },
  "colors.gray-alpha.1": {
    "value": "var(--colors-gray-alpha-1)",
    "variable": "var(--colors-gray-alpha-1)"
  },
  "colors.gray-alpha.2": {
    "value": "var(--colors-gray-alpha-2)",
    "variable": "var(--colors-gray-alpha-2)"
  },
  "colors.gray-alpha.3": {
    "value": "var(--colors-gray-alpha-3)",
    "variable": "var(--colors-gray-alpha-3)"
  },
  "colors.gray-alpha.4": {
    "value": "var(--colors-gray-alpha-4)",
    "variable": "var(--colors-gray-alpha-4)"
  },
  "colors.gray-alpha.5": {
    "value": "var(--colors-gray-alpha-5)",
    "variable": "var(--colors-gray-alpha-5)"
  },
  "colors.gray-alpha.6": {
    "value": "var(--colors-gray-alpha-6)",
    "variable": "var(--colors-gray-alpha-6)"
  },
  "colors.gray-alpha.7": {
    "value": "var(--colors-gray-alpha-7)",
    "variable": "var(--colors-gray-alpha-7)"
  },
  "colors.gray-alpha.8": {
    "value": "var(--colors-gray-alpha-8)",
    "variable": "var(--colors-gray-alpha-8)"
  },
  "colors.gray-alpha.9": {
    "value": "var(--colors-gray-alpha-9)",
    "variable": "var(--colors-gray-alpha-9)"
  },
  "colors.mauve-alpha.0": {
    "value": "var(--colors-mauve-alpha-0)",
    "variable": "var(--colors-mauve-alpha-0)"
  },
  "colors.mauve-alpha.1": {
    "value": "var(--colors-mauve-alpha-1)",
    "variable": "var(--colors-mauve-alpha-1)"
  },
  "colors.mauve-alpha.2": {
    "value": "var(--colors-mauve-alpha-2)",
    "variable": "var(--colors-mauve-alpha-2)"
  },
  "colors.mauve-alpha.3": {
    "value": "var(--colors-mauve-alpha-3)",
    "variable": "var(--colors-mauve-alpha-3)"
  },
  "colors.mauve-alpha.4": {
    "value": "var(--colors-mauve-alpha-4)",
    "variable": "var(--colors-mauve-alpha-4)"
  },
  "colors.mauve-alpha.5": {
    "value": "var(--colors-mauve-alpha-5)",
    "variable": "var(--colors-mauve-alpha-5)"
  },
  "colors.mauve-alpha.6": {
    "value": "var(--colors-mauve-alpha-6)",
    "variable": "var(--colors-mauve-alpha-6)"
  },
  "colors.mauve-alpha.7": {
    "value": "var(--colors-mauve-alpha-7)",
    "variable": "var(--colors-mauve-alpha-7)"
  },
  "colors.mauve-alpha.8": {
    "value": "var(--colors-mauve-alpha-8)",
    "variable": "var(--colors-mauve-alpha-8)"
  },
  "colors.mauve-alpha.9": {
    "value": "var(--colors-mauve-alpha-9)",
    "variable": "var(--colors-mauve-alpha-9)"
  },
  "colors.slate-alpha.0": {
    "value": "var(--colors-slate-alpha-0)",
    "variable": "var(--colors-slate-alpha-0)"
  },
  "colors.slate-alpha.1": {
    "value": "var(--colors-slate-alpha-1)",
    "variable": "var(--colors-slate-alpha-1)"
  },
  "colors.slate-alpha.2": {
    "value": "var(--colors-slate-alpha-2)",
    "variable": "var(--colors-slate-alpha-2)"
  },
  "colors.slate-alpha.3": {
    "value": "var(--colors-slate-alpha-3)",
    "variable": "var(--colors-slate-alpha-3)"
  },
  "colors.slate-alpha.4": {
    "value": "var(--colors-slate-alpha-4)",
    "variable": "var(--colors-slate-alpha-4)"
  },
  "colors.slate-alpha.5": {
    "value": "var(--colors-slate-alpha-5)",
    "variable": "var(--colors-slate-alpha-5)"
  },
  "colors.slate-alpha.6": {
    "value": "var(--colors-slate-alpha-6)",
    "variable": "var(--colors-slate-alpha-6)"
  },
  "colors.slate-alpha.7": {
    "value": "var(--colors-slate-alpha-7)",
    "variable": "var(--colors-slate-alpha-7)"
  },
  "colors.slate-alpha.8": {
    "value": "var(--colors-slate-alpha-8)",
    "variable": "var(--colors-slate-alpha-8)"
  },
  "colors.slate-alpha.9": {
    "value": "var(--colors-slate-alpha-9)",
    "variable": "var(--colors-slate-alpha-9)"
  },
  "colors.sage-alpha.0": {
    "value": "var(--colors-sage-alpha-0)",
    "variable": "var(--colors-sage-alpha-0)"
  },
  "colors.sage-alpha.1": {
    "value": "var(--colors-sage-alpha-1)",
    "variable": "var(--colors-sage-alpha-1)"
  },
  "colors.sage-alpha.2": {
    "value": "var(--colors-sage-alpha-2)",
    "variable": "var(--colors-sage-alpha-2)"
  },
  "colors.sage-alpha.3": {
    "value": "var(--colors-sage-alpha-3)",
    "variable": "var(--colors-sage-alpha-3)"
  },
  "colors.sage-alpha.4": {
    "value": "var(--colors-sage-alpha-4)",
    "variable": "var(--colors-sage-alpha-4)"
  },
  "colors.sage-alpha.5": {
    "value": "var(--colors-sage-alpha-5)",
    "variable": "var(--colors-sage-alpha-5)"
  },
  "colors.sage-alpha.6": {
    "value": "var(--colors-sage-alpha-6)",
    "variable": "var(--colors-sage-alpha-6)"
  },
  "colors.sage-alpha.7": {
    "value": "var(--colors-sage-alpha-7)",
    "variable": "var(--colors-sage-alpha-7)"
  },
  "colors.sage-alpha.8": {
    "value": "var(--colors-sage-alpha-8)",
    "variable": "var(--colors-sage-alpha-8)"
  },
  "colors.sage-alpha.9": {
    "value": "var(--colors-sage-alpha-9)",
    "variable": "var(--colors-sage-alpha-9)"
  },
  "colors.olive-alpha.0": {
    "value": "var(--colors-olive-alpha-0)",
    "variable": "var(--colors-olive-alpha-0)"
  },
  "colors.olive-alpha.1": {
    "value": "var(--colors-olive-alpha-1)",
    "variable": "var(--colors-olive-alpha-1)"
  },
  "colors.olive-alpha.2": {
    "value": "var(--colors-olive-alpha-2)",
    "variable": "var(--colors-olive-alpha-2)"
  },
  "colors.olive-alpha.3": {
    "value": "var(--colors-olive-alpha-3)",
    "variable": "var(--colors-olive-alpha-3)"
  },
  "colors.olive-alpha.4": {
    "value": "var(--colors-olive-alpha-4)",
    "variable": "var(--colors-olive-alpha-4)"
  },
  "colors.olive-alpha.5": {
    "value": "var(--colors-olive-alpha-5)",
    "variable": "var(--colors-olive-alpha-5)"
  },
  "colors.olive-alpha.6": {
    "value": "var(--colors-olive-alpha-6)",
    "variable": "var(--colors-olive-alpha-6)"
  },
  "colors.olive-alpha.7": {
    "value": "var(--colors-olive-alpha-7)",
    "variable": "var(--colors-olive-alpha-7)"
  },
  "colors.olive-alpha.8": {
    "value": "var(--colors-olive-alpha-8)",
    "variable": "var(--colors-olive-alpha-8)"
  },
  "colors.olive-alpha.9": {
    "value": "var(--colors-olive-alpha-9)",
    "variable": "var(--colors-olive-alpha-9)"
  },
  "colors.sand-alpha.0": {
    "value": "var(--colors-sand-alpha-0)",
    "variable": "var(--colors-sand-alpha-0)"
  },
  "colors.sand-alpha.1": {
    "value": "var(--colors-sand-alpha-1)",
    "variable": "var(--colors-sand-alpha-1)"
  },
  "colors.sand-alpha.2": {
    "value": "var(--colors-sand-alpha-2)",
    "variable": "var(--colors-sand-alpha-2)"
  },
  "colors.sand-alpha.3": {
    "value": "var(--colors-sand-alpha-3)",
    "variable": "var(--colors-sand-alpha-3)"
  },
  "colors.sand-alpha.4": {
    "value": "var(--colors-sand-alpha-4)",
    "variable": "var(--colors-sand-alpha-4)"
  },
  "colors.sand-alpha.5": {
    "value": "var(--colors-sand-alpha-5)",
    "variable": "var(--colors-sand-alpha-5)"
  },
  "colors.sand-alpha.6": {
    "value": "var(--colors-sand-alpha-6)",
    "variable": "var(--colors-sand-alpha-6)"
  },
  "colors.sand-alpha.7": {
    "value": "var(--colors-sand-alpha-7)",
    "variable": "var(--colors-sand-alpha-7)"
  },
  "colors.sand-alpha.8": {
    "value": "var(--colors-sand-alpha-8)",
    "variable": "var(--colors-sand-alpha-8)"
  },
  "colors.sand-alpha.9": {
    "value": "var(--colors-sand-alpha-9)",
    "variable": "var(--colors-sand-alpha-9)"
  },
  "colors.bronze-alpha.0": {
    "value": "var(--colors-bronze-alpha-0)",
    "variable": "var(--colors-bronze-alpha-0)"
  },
  "colors.bronze-alpha.1": {
    "value": "var(--colors-bronze-alpha-1)",
    "variable": "var(--colors-bronze-alpha-1)"
  },
  "colors.bronze-alpha.2": {
    "value": "var(--colors-bronze-alpha-2)",
    "variable": "var(--colors-bronze-alpha-2)"
  },
  "colors.bronze-alpha.3": {
    "value": "var(--colors-bronze-alpha-3)",
    "variable": "var(--colors-bronze-alpha-3)"
  },
  "colors.bronze-alpha.4": {
    "value": "var(--colors-bronze-alpha-4)",
    "variable": "var(--colors-bronze-alpha-4)"
  },
  "colors.bronze-alpha.5": {
    "value": "var(--colors-bronze-alpha-5)",
    "variable": "var(--colors-bronze-alpha-5)"
  },
  "colors.bronze-alpha.6": {
    "value": "var(--colors-bronze-alpha-6)",
    "variable": "var(--colors-bronze-alpha-6)"
  },
  "colors.bronze-alpha.7": {
    "value": "var(--colors-bronze-alpha-7)",
    "variable": "var(--colors-bronze-alpha-7)"
  },
  "colors.bronze-alpha.8": {
    "value": "var(--colors-bronze-alpha-8)",
    "variable": "var(--colors-bronze-alpha-8)"
  },
  "colors.bronze-alpha.9": {
    "value": "var(--colors-bronze-alpha-9)",
    "variable": "var(--colors-bronze-alpha-9)"
  },
  "colors.gold-alpha.0": {
    "value": "var(--colors-gold-alpha-0)",
    "variable": "var(--colors-gold-alpha-0)"
  },
  "colors.gold-alpha.1": {
    "value": "var(--colors-gold-alpha-1)",
    "variable": "var(--colors-gold-alpha-1)"
  },
  "colors.gold-alpha.2": {
    "value": "var(--colors-gold-alpha-2)",
    "variable": "var(--colors-gold-alpha-2)"
  },
  "colors.gold-alpha.3": {
    "value": "var(--colors-gold-alpha-3)",
    "variable": "var(--colors-gold-alpha-3)"
  },
  "colors.gold-alpha.4": {
    "value": "var(--colors-gold-alpha-4)",
    "variable": "var(--colors-gold-alpha-4)"
  },
  "colors.gold-alpha.5": {
    "value": "var(--colors-gold-alpha-5)",
    "variable": "var(--colors-gold-alpha-5)"
  },
  "colors.gold-alpha.6": {
    "value": "var(--colors-gold-alpha-6)",
    "variable": "var(--colors-gold-alpha-6)"
  },
  "colors.gold-alpha.7": {
    "value": "var(--colors-gold-alpha-7)",
    "variable": "var(--colors-gold-alpha-7)"
  },
  "colors.gold-alpha.8": {
    "value": "var(--colors-gold-alpha-8)",
    "variable": "var(--colors-gold-alpha-8)"
  },
  "colors.gold-alpha.9": {
    "value": "var(--colors-gold-alpha-9)",
    "variable": "var(--colors-gold-alpha-9)"
  },
  "colors.overlays-white-alpha.0": {
    "value": "var(--colors-overlays-white-alpha-0)",
    "variable": "var(--colors-overlays-white-alpha-0)"
  },
  "colors.overlays-white-alpha.1": {
    "value": "var(--colors-overlays-white-alpha-1)",
    "variable": "var(--colors-overlays-white-alpha-1)"
  },
  "colors.overlays-white-alpha.2": {
    "value": "var(--colors-overlays-white-alpha-2)",
    "variable": "var(--colors-overlays-white-alpha-2)"
  },
  "colors.overlays-white-alpha.3": {
    "value": "var(--colors-overlays-white-alpha-3)",
    "variable": "var(--colors-overlays-white-alpha-3)"
  },
  "colors.overlays-white-alpha.4": {
    "value": "var(--colors-overlays-white-alpha-4)",
    "variable": "var(--colors-overlays-white-alpha-4)"
  },
  "colors.overlays-white-alpha.5": {
    "value": "var(--colors-overlays-white-alpha-5)",
    "variable": "var(--colors-overlays-white-alpha-5)"
  },
  "colors.overlays-white-alpha.6": {
    "value": "var(--colors-overlays-white-alpha-6)",
    "variable": "var(--colors-overlays-white-alpha-6)"
  },
  "colors.overlays-white-alpha.7": {
    "value": "var(--colors-overlays-white-alpha-7)",
    "variable": "var(--colors-overlays-white-alpha-7)"
  },
  "colors.overlays-white-alpha.8": {
    "value": "var(--colors-overlays-white-alpha-8)",
    "variable": "var(--colors-overlays-white-alpha-8)"
  },
  "colors.overlays-white-alpha.9": {
    "value": "var(--colors-overlays-white-alpha-9)",
    "variable": "var(--colors-overlays-white-alpha-9)"
  },
  "colors.ruby.0": {
    "value": "var(--colors-ruby-0)",
    "variable": "var(--colors-ruby-0)"
  },
  "colors.ruby.1": {
    "value": "var(--colors-ruby-1)",
    "variable": "var(--colors-ruby-1)"
  },
  "colors.ruby.2": {
    "value": "var(--colors-ruby-2)",
    "variable": "var(--colors-ruby-2)"
  },
  "colors.ruby.3": {
    "value": "var(--colors-ruby-3)",
    "variable": "var(--colors-ruby-3)"
  },
  "colors.ruby.4": {
    "value": "var(--colors-ruby-4)",
    "variable": "var(--colors-ruby-4)"
  },
  "colors.ruby.5": {
    "value": "var(--colors-ruby-5)",
    "variable": "var(--colors-ruby-5)"
  },
  "colors.ruby.6": {
    "value": "var(--colors-ruby-6)",
    "variable": "var(--colors-ruby-6)"
  },
  "colors.ruby.7": {
    "value": "var(--colors-ruby-7)",
    "variable": "var(--colors-ruby-7)"
  },
  "colors.ruby.8": {
    "value": "var(--colors-ruby-8)",
    "variable": "var(--colors-ruby-8)"
  },
  "colors.ruby.9": {
    "value": "var(--colors-ruby-9)",
    "variable": "var(--colors-ruby-9)"
  },
  "colors.ruby-alpha.0": {
    "value": "var(--colors-ruby-alpha-0)",
    "variable": "var(--colors-ruby-alpha-0)"
  },
  "colors.ruby-alpha.1": {
    "value": "var(--colors-ruby-alpha-1)",
    "variable": "var(--colors-ruby-alpha-1)"
  },
  "colors.ruby-alpha.2": {
    "value": "var(--colors-ruby-alpha-2)",
    "variable": "var(--colors-ruby-alpha-2)"
  },
  "colors.ruby-alpha.3": {
    "value": "var(--colors-ruby-alpha-3)",
    "variable": "var(--colors-ruby-alpha-3)"
  },
  "colors.ruby-alpha.4": {
    "value": "var(--colors-ruby-alpha-4)",
    "variable": "var(--colors-ruby-alpha-4)"
  },
  "colors.ruby-alpha.5": {
    "value": "var(--colors-ruby-alpha-5)",
    "variable": "var(--colors-ruby-alpha-5)"
  },
  "colors.ruby-alpha.6": {
    "value": "var(--colors-ruby-alpha-6)",
    "variable": "var(--colors-ruby-alpha-6)"
  },
  "colors.ruby-alpha.7": {
    "value": "var(--colors-ruby-alpha-7)",
    "variable": "var(--colors-ruby-alpha-7)"
  },
  "colors.ruby-alpha.8": {
    "value": "var(--colors-ruby-alpha-8)",
    "variable": "var(--colors-ruby-alpha-8)"
  },
  "colors.ruby-alpha.9": {
    "value": "var(--colors-ruby-alpha-9)",
    "variable": "var(--colors-ruby-alpha-9)"
  },
  "colors.iris-alpha.0": {
    "value": "var(--colors-iris-alpha-0)",
    "variable": "var(--colors-iris-alpha-0)"
  },
  "colors.iris-alpha.1": {
    "value": "var(--colors-iris-alpha-1)",
    "variable": "var(--colors-iris-alpha-1)"
  },
  "colors.iris-alpha.2": {
    "value": "var(--colors-iris-alpha-2)",
    "variable": "var(--colors-iris-alpha-2)"
  },
  "colors.iris-alpha.3": {
    "value": "var(--colors-iris-alpha-3)",
    "variable": "var(--colors-iris-alpha-3)"
  },
  "colors.iris-alpha.4": {
    "value": "var(--colors-iris-alpha-4)",
    "variable": "var(--colors-iris-alpha-4)"
  },
  "colors.iris-alpha.5": {
    "value": "var(--colors-iris-alpha-5)",
    "variable": "var(--colors-iris-alpha-5)"
  },
  "colors.iris-alpha.6": {
    "value": "var(--colors-iris-alpha-6)",
    "variable": "var(--colors-iris-alpha-6)"
  },
  "colors.iris-alpha.7": {
    "value": "var(--colors-iris-alpha-7)",
    "variable": "var(--colors-iris-alpha-7)"
  },
  "colors.iris-alpha.8": {
    "value": "var(--colors-iris-alpha-8)",
    "variable": "var(--colors-iris-alpha-8)"
  },
  "colors.iris-alpha.9": {
    "value": "var(--colors-iris-alpha-9)",
    "variable": "var(--colors-iris-alpha-9)"
  },
  "colors.iris.0": {
    "value": "var(--colors-iris-0)",
    "variable": "var(--colors-iris-0)"
  },
  "colors.iris.1": {
    "value": "var(--colors-iris-1)",
    "variable": "var(--colors-iris-1)"
  },
  "colors.iris.2": {
    "value": "var(--colors-iris-2)",
    "variable": "var(--colors-iris-2)"
  },
  "colors.iris.3": {
    "value": "var(--colors-iris-3)",
    "variable": "var(--colors-iris-3)"
  },
  "colors.iris.4": {
    "value": "var(--colors-iris-4)",
    "variable": "var(--colors-iris-4)"
  },
  "colors.iris.5": {
    "value": "var(--colors-iris-5)",
    "variable": "var(--colors-iris-5)"
  },
  "colors.iris.6": {
    "value": "var(--colors-iris-6)",
    "variable": "var(--colors-iris-6)"
  },
  "colors.iris.7": {
    "value": "var(--colors-iris-7)",
    "variable": "var(--colors-iris-7)"
  },
  "colors.iris.8": {
    "value": "var(--colors-iris-8)",
    "variable": "var(--colors-iris-8)"
  },
  "colors.iris.9": {
    "value": "var(--colors-iris-9)",
    "variable": "var(--colors-iris-9)"
  },
  "colors.jade.0": {
    "value": "var(--colors-jade-0)",
    "variable": "var(--colors-jade-0)"
  },
  "colors.jade.1": {
    "value": "var(--colors-jade-1)",
    "variable": "var(--colors-jade-1)"
  },
  "colors.jade.2": {
    "value": "var(--colors-jade-2)",
    "variable": "var(--colors-jade-2)"
  },
  "colors.jade.3": {
    "value": "var(--colors-jade-3)",
    "variable": "var(--colors-jade-3)"
  },
  "colors.jade.4": {
    "value": "var(--colors-jade-4)",
    "variable": "var(--colors-jade-4)"
  },
  "colors.jade.5": {
    "value": "var(--colors-jade-5)",
    "variable": "var(--colors-jade-5)"
  },
  "colors.jade.6": {
    "value": "var(--colors-jade-6)",
    "variable": "var(--colors-jade-6)"
  },
  "colors.jade.7": {
    "value": "var(--colors-jade-7)",
    "variable": "var(--colors-jade-7)"
  },
  "colors.jade.8": {
    "value": "var(--colors-jade-8)",
    "variable": "var(--colors-jade-8)"
  },
  "colors.jade.9": {
    "value": "var(--colors-jade-9)",
    "variable": "var(--colors-jade-9)"
  },
  "colors.jade-alpha.0": {
    "value": "var(--colors-jade-alpha-0)",
    "variable": "var(--colors-jade-alpha-0)"
  },
  "colors.jade-alpha.1": {
    "value": "var(--colors-jade-alpha-1)",
    "variable": "var(--colors-jade-alpha-1)"
  },
  "colors.jade-alpha.2": {
    "value": "var(--colors-jade-alpha-2)",
    "variable": "var(--colors-jade-alpha-2)"
  },
  "colors.jade-alpha.3": {
    "value": "var(--colors-jade-alpha-3)",
    "variable": "var(--colors-jade-alpha-3)"
  },
  "colors.jade-alpha.4": {
    "value": "var(--colors-jade-alpha-4)",
    "variable": "var(--colors-jade-alpha-4)"
  },
  "colors.jade-alpha.5": {
    "value": "var(--colors-jade-alpha-5)",
    "variable": "var(--colors-jade-alpha-5)"
  },
  "colors.jade-alpha.6": {
    "value": "var(--colors-jade-alpha-6)",
    "variable": "var(--colors-jade-alpha-6)"
  },
  "colors.jade-alpha.7": {
    "value": "var(--colors-jade-alpha-7)",
    "variable": "var(--colors-jade-alpha-7)"
  },
  "colors.jade-alpha.8": {
    "value": "var(--colors-jade-alpha-8)",
    "variable": "var(--colors-jade-alpha-8)"
  },
  "colors.jade-alpha.9": {
    "value": "var(--colors-jade-alpha-9)",
    "variable": "var(--colors-jade-alpha-9)"
  },
  "colors.custom.0": {
    "value": "var(--colors-custom-0)",
    "variable": "var(--colors-custom-0)"
  },
  "colors.custom.1": {
    "value": "var(--colors-custom-1)",
    "variable": "var(--colors-custom-1)"
  },
  "colors.custom.2": {
    "value": "var(--colors-custom-2)",
    "variable": "var(--colors-custom-2)"
  },
  "colors.custom.3": {
    "value": "var(--colors-custom-3)",
    "variable": "var(--colors-custom-3)"
  },
  "colors.custom.4": {
    "value": "var(--colors-custom-4)",
    "variable": "var(--colors-custom-4)"
  },
  "colors.custom.5": {
    "value": "var(--colors-custom-5)",
    "variable": "var(--colors-custom-5)"
  },
  "colors.custom.6": {
    "value": "var(--colors-custom-6)",
    "variable": "var(--colors-custom-6)"
  },
  "colors.custom.7": {
    "value": "var(--colors-custom-7)",
    "variable": "var(--colors-custom-7)"
  },
  "colors.custom.8": {
    "value": "var(--colors-custom-8)",
    "variable": "var(--colors-custom-8)"
  },
  "colors.custom.9": {
    "value": "var(--colors-custom-9)",
    "variable": "var(--colors-custom-9)"
  },
  "colors.custom-alpha.0": {
    "value": "var(--colors-custom-alpha-0)",
    "variable": "var(--colors-custom-alpha-0)"
  },
  "colors.custom-alpha.1": {
    "value": "var(--colors-custom-alpha-1)",
    "variable": "var(--colors-custom-alpha-1)"
  },
  "colors.custom-alpha.2": {
    "value": "var(--colors-custom-alpha-2)",
    "variable": "var(--colors-custom-alpha-2)"
  },
  "colors.custom-alpha.3": {
    "value": "var(--colors-custom-alpha-3)",
    "variable": "var(--colors-custom-alpha-3)"
  },
  "colors.custom-alpha.4": {
    "value": "var(--colors-custom-alpha-4)",
    "variable": "var(--colors-custom-alpha-4)"
  },
  "colors.custom-alpha.5": {
    "value": "var(--colors-custom-alpha-5)",
    "variable": "var(--colors-custom-alpha-5)"
  },
  "colors.custom-alpha.6": {
    "value": "var(--colors-custom-alpha-6)",
    "variable": "var(--colors-custom-alpha-6)"
  },
  "colors.custom-alpha.7": {
    "value": "var(--colors-custom-alpha-7)",
    "variable": "var(--colors-custom-alpha-7)"
  },
  "colors.custom-alpha.8": {
    "value": "var(--colors-custom-alpha-8)",
    "variable": "var(--colors-custom-alpha-8)"
  },
  "colors.custom-alpha.9": {
    "value": "var(--colors-custom-alpha-9)",
    "variable": "var(--colors-custom-alpha-9)"
  },
  "spacing.-1": {
    "value": "calc(var(--spacing-1) * -1)",
    "variable": "var(--spacing-1)"
  },
  "spacing.-2": {
    "value": "calc(var(--spacing-2) * -1)",
    "variable": "var(--spacing-2)"
  },
  "spacing.-3": {
    "value": "calc(var(--spacing-3) * -1)",
    "variable": "var(--spacing-3)"
  },
  "spacing.-4": {
    "value": "calc(var(--spacing-4) * -1)",
    "variable": "var(--spacing-4)"
  },
  "spacing.-5": {
    "value": "calc(var(--spacing-5) * -1)",
    "variable": "var(--spacing-5)"
  },
  "spacing.-6": {
    "value": "calc(var(--spacing-6) * -1)",
    "variable": "var(--spacing-6)"
  },
  "spacing.-7": {
    "value": "calc(var(--spacing-7) * -1)",
    "variable": "var(--spacing-7)"
  },
  "spacing.-8": {
    "value": "calc(var(--spacing-8) * -1)",
    "variable": "var(--spacing-8)"
  },
  "spacing.-9": {
    "value": "calc(var(--spacing-9) * -1)",
    "variable": "var(--spacing-9)"
  },
  "spacing.-10": {
    "value": "calc(var(--spacing-10) * -1)",
    "variable": "var(--spacing-10)"
  },
  "spacing.-11": {
    "value": "calc(var(--spacing-11) * -1)",
    "variable": "var(--spacing-11)"
  },
  "spacing.-12": {
    "value": "calc(var(--spacing-12) * -1)",
    "variable": "var(--spacing-12)"
  },
  "spacing.-14": {
    "value": "calc(var(--spacing-14) * -1)",
    "variable": "var(--spacing-14)"
  },
  "spacing.-16": {
    "value": "calc(var(--spacing-16) * -1)",
    "variable": "var(--spacing-16)"
  },
  "spacing.-20": {
    "value": "calc(var(--spacing-20) * -1)",
    "variable": "var(--spacing-20)"
  },
  "spacing.-24": {
    "value": "calc(var(--spacing-24) * -1)",
    "variable": "var(--spacing-24)"
  },
  "spacing.-28": {
    "value": "calc(var(--spacing-28) * -1)",
    "variable": "var(--spacing-28)"
  },
  "spacing.-32": {
    "value": "calc(var(--spacing-32) * -1)",
    "variable": "var(--spacing-32)"
  },
  "spacing.-36": {
    "value": "calc(var(--spacing-36) * -1)",
    "variable": "var(--spacing-36)"
  },
  "spacing.-40": {
    "value": "calc(var(--spacing-40) * -1)",
    "variable": "var(--spacing-40)"
  },
  "spacing.-44": {
    "value": "calc(var(--spacing-44) * -1)",
    "variable": "var(--spacing-44)"
  },
  "spacing.-48": {
    "value": "calc(var(--spacing-48) * -1)",
    "variable": "var(--spacing-48)"
  },
  "spacing.-52": {
    "value": "calc(var(--spacing-52) * -1)",
    "variable": "var(--spacing-52)"
  },
  "spacing.-56": {
    "value": "calc(var(--spacing-56) * -1)",
    "variable": "var(--spacing-56)"
  },
  "spacing.-60": {
    "value": "calc(var(--spacing-60) * -1)",
    "variable": "var(--spacing-60)"
  },
  "spacing.-64": {
    "value": "calc(var(--spacing-64) * -1)",
    "variable": "var(--spacing-64)"
  },
  "spacing.-72": {
    "value": "calc(var(--spacing-72) * -1)",
    "variable": "var(--spacing-72)"
  },
  "spacing.-80": {
    "value": "calc(var(--spacing-80) * -1)",
    "variable": "var(--spacing-80)"
  },
  "spacing.-96": {
    "value": "calc(var(--spacing-96) * -1)",
    "variable": "var(--spacing-96)"
  },
  "spacing.-0.5": {
    "value": "calc(var(--spacing-0\\.5) * -1)",
    "variable": "var(--spacing-0\\.5)"
  },
  "spacing.-1.5": {
    "value": "calc(var(--spacing-1\\.5) * -1)",
    "variable": "var(--spacing-1\\.5)"
  },
  "spacing.-2.5": {
    "value": "calc(var(--spacing-2\\.5) * -1)",
    "variable": "var(--spacing-2\\.5)"
  },
  "spacing.-3.5": {
    "value": "calc(var(--spacing-3\\.5) * -1)",
    "variable": "var(--spacing-3\\.5)"
  },
  "spacing.-4.5": {
    "value": "calc(var(--spacing-4\\.5) * -1)",
    "variable": "var(--spacing-4\\.5)"
  },
  "spacing.-5.5": {
    "value": "calc(var(--spacing-5\\.5) * -1)",
    "variable": "var(--spacing-5\\.5)"
  },
  "colors.colorPalette": {
    "value": "var(--colors-color-palette)",
    "variable": "var(--colors-color-palette)"
  },
  "colors.colorPalette.0": {
    "value": "var(--colors-color-palette-0)",
    "variable": "var(--colors-color-palette-0)"
  },
  "colors.colorPalette.1": {
    "value": "var(--colors-color-palette-1)",
    "variable": "var(--colors-color-palette-1)"
  },
  "colors.colorPalette.2": {
    "value": "var(--colors-color-palette-2)",
    "variable": "var(--colors-color-palette-2)"
  },
  "colors.colorPalette.3": {
    "value": "var(--colors-color-palette-3)",
    "variable": "var(--colors-color-palette-3)"
  },
  "colors.colorPalette.4": {
    "value": "var(--colors-color-palette-4)",
    "variable": "var(--colors-color-palette-4)"
  },
  "colors.colorPalette.5": {
    "value": "var(--colors-color-palette-5)",
    "variable": "var(--colors-color-palette-5)"
  },
  "colors.colorPalette.6": {
    "value": "var(--colors-color-palette-6)",
    "variable": "var(--colors-color-palette-6)"
  },
  "colors.colorPalette.7": {
    "value": "var(--colors-color-palette-7)",
    "variable": "var(--colors-color-palette-7)"
  },
  "colors.colorPalette.8": {
    "value": "var(--colors-color-palette-8)",
    "variable": "var(--colors-color-palette-8)"
  },
  "colors.colorPalette.9": {
    "value": "var(--colors-color-palette-9)",
    "variable": "var(--colors-color-palette-9)"
  }
}

export function token(path, fallback) {
  return tokens[path]?.value || fallback
}

function tokenVar(path, fallback) {
  return tokens[path]?.variable || fallback
}

token.var = tokenVar