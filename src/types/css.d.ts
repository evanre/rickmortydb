import 'react';

declare module 'react' {
  interface CSSProperties {
    '--normal-bg'?: string;
    '--normal-text'?: string;
    '--normal-border'?: string;
  }
}
