import 'react';
import '@tanstack/react-table';

declare module 'react' {
  interface CSSProperties {
    '--normal-bg'?: string;
    '--normal-text'?: string;
    '--normal-border'?: string;
  }
}

declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    className?: string;
  }
}
