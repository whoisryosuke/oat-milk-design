import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { ColorProp } from '@/constants/theme';
import { radius, RadiusRamp, space, SpaceRamp } from '@whoisryosuke/oat-milk-design-system/src/tokens/spacing';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  bg?: ColorProp;
  borderRadius?: RadiusRamp;
  p?: SpaceRamp;
};

export function ThemedView({ style, lightColor, darkColor, bg = "gray-1", borderRadius = 1, p = 0, ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, bg);
  const borderRadiusProp = radius[borderRadius];
  const padding = space[p];

  return <View style={[{ backgroundColor, borderRadius: borderRadiusProp, padding }, style]} {...otherProps} />;
}
