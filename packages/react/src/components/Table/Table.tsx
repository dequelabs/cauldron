import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import classNames from 'classnames';
import { TableProvider } from './TableContext';
import Offscreen from '../Offscreen';

export const SORT_ANNOUNCEMENT_DELAY = 150;

export const SORT_ANNOUNCEMENTS_REQUIRED_ISSUE =
  'https://github.com/dequelabs/cauldron/issues/TODO-sort-announcements-required';

export type Column = {
  align: ColumnAlignment;
  width?: ColumnWidth;
  maxWidth?: ColumnWidth;
};
export type ColumnAlignment = 'start' | 'center' | 'end';
export type ColumnWidth =
  | 'auto'
  | 'min-content'
  | 'max-content'
  | `${number}`
  | `${number}%`
  | `${number}fr`;
export type RowAlignment = 'start' | 'center';

type TableBaseProps = {
  layout: never;
  columns: never;
  variant?: 'border';
};

type TableGridProps = {
  layout: 'grid';
  columns?: Array<Column> | number;
  variant?: 'border';
};

type TableProps = (TableBaseProps | Partial<TableGridProps>) &
  React.TableHTMLAttributes<HTMLTableElement>;

function parseColumnWidth(width?: ColumnWidth): string {
  const number = Number(width);
  if (!isNaN(number)) {
    return `${number}px`;
  }

  if (!width) {
    return 'auto';
  }

  return width;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      children,
      className,
      variant,
      layout,
      columns: columnsProp = [],
      style,
      ...other
    },
    ref
  ) => {
    const isGridLayout = layout === 'grid';
    const columns: Column[] = useMemo(() => {
      if (typeof columnsProp === 'number') {
        return columnsProp > 0
          ? Array(columnsProp).fill({ align: 'start' })
          : [{ align: 'start' }];
      }

      return columnsProp;
    }, [columnsProp]);

    const styleTemplateColumns = useMemo(() => {
      if (layout !== 'grid') {
        return;
      }

      if (!columns) {
        return 'auto';
      }

      return columns
        .map(({ width, maxWidth }) => {
          if (maxWidth) {
            return `minmax(${parseColumnWidth(width)}, ${parseColumnWidth(
              maxWidth
            )})`;
          }

          return parseColumnWidth(width);
        })
        .join(' ');
    }, [layout, columns]);

    const tableGridStyles: React.CSSProperties = isGridLayout
      ? ({
          '--table-grid-template-columns': styleTemplateColumns
        } as React.CSSProperties)
      : {};

    const [sortAnnouncement, setSortAnnouncement] = useState('');
    const sortAnnouncementTimeout = useRef<
      ReturnType<typeof setTimeout> | undefined
    >(undefined);
    const announceSort = useCallback((text: string) => {
      clearTimeout(sortAnnouncementTimeout.current);
      setSortAnnouncement('');
      if (!text) return;
      // Browsers update the accessibility tree about once per frame. Setting the
      // text after the empty region renders makes a repeated text a change.
      sortAnnouncementTimeout.current = setTimeout(
        () => setSortAnnouncement(text),
        SORT_ANNOUNCEMENT_DELAY
      );
    }, []);
    useEffect(() => () => clearTimeout(sortAnnouncementTimeout.current), []);
    const [sortAnnouncementsCount, setSortAnnouncementsCount] = useState(0);
    const registerSortAnnouncements = useCallback(() => {
      setSortAnnouncementsCount((count) => count + 1);
      return () => setSortAnnouncementsCount((count) => count - 1);
    }, []);
    const headersMissingSortAnnouncements = useRef<Array<string | null>>([]);
    const missingSortAnnouncementsWarned = useRef(false);
    const reportMissingSortAnnouncements = useCallback(
      (headerName: string | null) => {
        headersMissingSortAnnouncements.current.push(headerName);
      },
      []
    );
    useEffect(() => {
      if (process.env.NODE_ENV === 'production') return;
      if (missingSortAnnouncementsWarned.current) return;
      missingSortAnnouncementsWarned.current = true;
      const headers = headersMissingSortAnnouncements.current;
      if (headers.length === 0) return;
      const names = headers
        .filter((name): name is string => name !== null)
        .map((name) => `"${name}"`);
      const unnamedCount = headers.length - names.length;
      if (unnamedCount > 0) {
        names.push(
          `${unnamedCount} ${unnamedCount === 1 ? 'header' : 'headers'} without text content`
        );
      }
      console.warn(
        `[TableHeader] These sortable headers have no sortAnnouncements: ${names.join(', ')}. ` +
          'Without them, some screen readers do not announce the new sort order when the user sorts the column. ' +
          'sortAnnouncements will be required in version 8. ' +
          `See ${SORT_ANNOUNCEMENTS_REQUIRED_ISSUE}`
      );
    }, []);

    return (
      <>
        <table
          ref={ref}
          style={{
            ...tableGridStyles,
            ...style
          }}
          className={classNames('Table', className, {
            'Table--border': variant === 'border',
            TableGrid: isGridLayout
          })}
          {...other}
        >
          <TableProvider
            layout={isGridLayout ? 'grid' : 'table'}
            columns={columns}
            announceSort={announceSort}
            registerSortAnnouncements={registerSortAnnouncements}
            reportMissingSortAnnouncements={reportMissingSortAnnouncements}
          >
            {children}
          </TableProvider>
        </table>
        {sortAnnouncementsCount > 0 && (
          <Offscreen role="status" className="Offscreen Table__sort-status">
            {sortAnnouncement}
          </Offscreen>
        )}
      </>
    );
  }
);

Table.displayName = 'Table';

export default Table;
