import { StyleSheet, Text, TextStyle, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { ColorProp } from '@/constants/theme';
import { TextStyleKeys, textStyles } from '@whoisryosuke/oat-milk-design-system/src/tokens/typography';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: TextStyleKeys;
  color?: ColorProp;
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'p',
  color = "gray-12",
  ...rest
}: ThemedTextProps) {
  const colorStyle = useThemeColor({ light: lightColor, dark: darkColor }, color);

  return (
    <Text
      style={[
        { color: colorStyle },
        type === 'billboard' ? styles.billboard : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'h1' ? styles.h1 : undefined,
        type === 'h2' ? styles.h2 : undefined,
        type === 'h3' ? styles.h3 : undefined,
        type === 'h4' ? styles.h4 : undefined,
        type === 'h5' ? styles.h5 : undefined,
        type === 'h6' ? styles.h6 : undefined,
        type === 'p' ? styles.p : undefined,
        type === 'label' ? styles.label : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  ...textStyles as Record<string, TextStyle>,
});
