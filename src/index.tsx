import React, { memo, useMemo } from 'react';
import {
  Linking,
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import NativeHtml from './NativeNativeHtml';
import type { HtmlPart } from './NativeNativeHtml';

export type { HtmlPart };
export { htmlTestCases } from './htmlTestCases';

export function parseHtml(html: string): HtmlPart[] {
  const jsonString = NativeHtml.parseHtml(html);
  return JSON.parse(jsonString) as HtmlPart[];
}

export interface NativeHtmlTextProps {
  html: string;
  style?: TextStyle;
  linkStyle?: TextStyle;
  numberOfLines?: number;
}

export const NativeHtmlText: React.FC<NativeHtmlTextProps> = memo(
  ({ html, style, linkStyle, numberOfLines }) => {
    const parts = useMemo(() => parseHtml(html), [html]);

    const baseStyle = useMemo(
      () =>
        StyleSheet.flatten([
          {
            fontSize: 14,
            color: '#000000',
            lineHeight: 20,
          },
          style,
        ]),
      [style]
    );

    const defaultLinkStyle = useMemo(
      () =>
        StyleSheet.flatten([
          { color: '#3B82F6', textDecorationLine: 'underline' as const },
        ]),
      []
    );

    return (
      <Text style={baseStyle} numberOfLines={numberOfLines}>
        {parts.map((part, index) => {
          const href = part.href;
          const partStyle = getPartStyle(part);

          if (part.type === 'link' && href) {
            return (
              <Text
                key={index}
                style={[defaultLinkStyle, partStyle, linkStyle]}
                onPress={() => {
                  if (isSafeUrl(href)) {
                    Linking.openURL(href);
                  }
                }}
              >
                {part.text}
              </Text>
            );
          }
          return (
            <Text key={index} style={partStyle}>
              {part.text}
            </Text>
          );
        })}
      </Text>
    );
  }
);

NativeHtmlText.displayName = 'NativeHtmlText';

function getPartStyle(part: HtmlPart): StyleProp<TextStyle> {
  const styles: TextStyle[] = [];

  if (part.color) {
    styles.push({ color: part.color });
  }

  if (part.fontWeight) {
    styles.push({ fontWeight: part.fontWeight });
  }

  if (part.fontStyle) {
    styles.push({ fontStyle: part.fontStyle });
  }

  if (part.textDecorationLine) {
    styles.push({ textDecorationLine: part.textDecorationLine });
  }

  return styles.length ? styles : undefined;
}

function isSafeUrl(url: string | undefined): boolean {
  if (!url) return false;
  const allowed = ['http:', 'https:', 'mailto:', 'tel:'];
  try {
    const parsed = new URL(url);
    return allowed.includes(parsed.protocol);
  } catch {
    return url.startsWith('/') && !url.startsWith('//');
  }
}
