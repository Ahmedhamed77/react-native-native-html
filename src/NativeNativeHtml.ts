import { TurboModuleRegistry, type TurboModule } from 'react-native';

export interface HtmlPart {
  type: 'text' | 'link';
  text: string;
  href?: string;
  color?: string;
  fontWeight?: 'normal' | 'bold';
  fontStyle?: 'normal' | 'italic';
  textDecorationLine?: 'none' | 'underline' | 'line-through';
}

export interface Spec extends TurboModule {
  parseHtml(html: string): string;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeHtml');
