import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { ColorProp } from '@/constants/theme';
import { radius, RadiusRamp } from '@whoisryosuke/oat-milk-design-system/src/tokens/spacing';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  bg?: ColorProp;
  borderRadius?: RadiusRamp;
};

export function ThemedView({ style, lightColor, darkColor, bg = "gray-1", borderRadius = 1, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, bg);
  const borderRadiusProp = radius[borderRadius];

  return <View style={[{ backgroundColor, borderRadius: borderRadiusProp }, style]} {...otherProps} />;
}
