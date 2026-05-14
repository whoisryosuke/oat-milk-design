import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { ColorProp } from '@/constants/theme';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  bg?: ColorProp;
};

export function ThemedView({ style, lightColor, darkColor, bg = "gray-1", ...otherProps }: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, bg);

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
