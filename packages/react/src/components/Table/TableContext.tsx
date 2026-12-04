import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useRef
} from 'react';
import type { Column } from './Table';

type TableContext = {
  layout: 'table' | 'grid';
  columns: Array<Column>;
  announceSort: (announcement: string) => void;
  registerSortAnnouncements: () => () => void;
  reportMissingSortAnnouncements: (headerName: string | null) => void;
};

type TableProvider = {
  children: React.ReactNode;
  layout: 'table' | 'grid';
  columns: Array<Column>;
  announceSort: (announcement: string) => void;
  registerSortAnnouncements: () => () => void;
  reportMissingSortAnnouncements: (headerName: string | null) => void;
};

const TableContext = createContext<TableContext>({
  layout: 'table',
  columns: [],
  announceSort: () => undefined,
  registerSortAnnouncements: () => () => undefined,
  reportMissingSortAnnouncements: () => undefined
});

function TableProvider({
  children,
  layout,
  columns,
  announceSort,
  registerSortAnnouncements,
  reportMissingSortAnnouncements
}: TableProvider): React.JSX.Element {
  const { Provider } = TableContext as React.Context<TableContext>;
  const contextValue: TableContext = useMemo(
    () => ({
      layout,
      columns,
      announceSort,
      registerSortAnnouncements,
      reportMissingSortAnnouncements
    }),
    [
      layout,
      columns,
      announceSort,
      registerSortAnnouncements,
      reportMissingSortAnnouncements
    ]
  );

  return <Provider value={contextValue}>{children}</Provider>;
}

function useTable(): TableContext {
  return useContext(TableContext);
}

export { TableProvider, useTable };
