import type { ColumnAlignment } from './Table';
import React, { forwardRef, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import Icon from '../Icon';
import { useTable } from './TableContext';
import useTableGridStyles from './useTableGridStyles';
import useSharedRef from '../../utils/useSharedRef';

// these match aria-sort's values
type SortDirection = 'ascending' | 'descending' | 'none';

const SORT_ANNOUNCEMENT_TEXT_DOCS =
  'https://cauldron.dequelabs.com/components/Table#writing-sort-announcements';

/**
 * Text a screen reader announces after the user activates a sortable
 * header's button. Describe the new order in words that fit the column,
 * and start with the column name so the user knows which column changed.
 *
 * Do not say "ascending" or "descending". Some screen readers read the
 * direction from `aria-sort` when the user activates the sort button, and
 * some do not. Words such as "A to Z" or "newest first" tell every user
 * what the sort does, whichever screen reader they use.
 *
 * @example
 * // A text column
 * { ascending: 'Name, A to Z', descending: 'Name, Z to A' }
 * @example
 * // A date column
 * { ascending: 'Last active, oldest first', descending: 'Last active, newest first' }
 * @example
 * // A number column
 * { ascending: 'Issues, fewest first', descending: 'Issues, most first' }
 */
export type TableHeaderSortAnnouncements = {
  /** Announced when the column becomes sorted ascending, such as "Name, A to Z". */
  ascending: string;
  /** Announced when the column becomes sorted descending, such as "Name, Z to A". */
  descending: string;
};

interface TableHeaderProps extends Omit<
  React.ThHTMLAttributes<HTMLTableHeaderCellElement>,
  'align'
> {
  sortDirection?: SortDirection;
  /**
   * Called when the user activates the sort button. If sorting waits on a
   * request, return a promise that settles after the new `sortDirection` is
   * set. When the promise rejects, or resolves without a new
   * `sortDirection`, a later change to `sortDirection` is not announced.
   */
  onSort?: (() => void) | (() => Promise<unknown>);
  /**
   * Text announced to screen readers after the user activates this header's
   * sort button. Recommended for every sortable header, and required in
   * version 8.
   */
  sortAnnouncements?: TableHeaderSortAnnouncements;
  /** @deprecated No longer used. Use `sortAnnouncements` instead. */
  sortAscendingAnnouncement?: string;
  /** @deprecated No longer used. Use `sortAnnouncements` instead. */
  sortDescendingAnnouncement?: string;
  align?: ColumnAlignment;
  /* Only applies a visual style to the header, does not change semantics */
  variant?: 'header' | 'cell';
}

const SORT_DIRECTION_WORDS = /ascending|descending/i;

const TableHeader = forwardRef<HTMLTableHeaderCellElement, TableHeaderProps>(
  (
    {
      children,
      sortDirection,
      onSort,
      sortAnnouncements,
      className,
      sortAscendingAnnouncement: _sortAscendingAnnouncement,
      sortDescendingAnnouncement: _sortDescendingAnnouncement,
      align,
      variant = 'header',
      style,
      ...other
    },
    ref
  ) => {
    const tableHeaderRef = useSharedRef<HTMLTableHeaderCellElement>(ref);
    const {
      layout,
      columns,
      announceSort,
      registerSortAnnouncements,
      reportMissingSortAnnouncements
    } = useTable();
    const tableGridStyles = useTableGridStyles({
      elementRef: tableHeaderRef,
      align,
      columns,
      layout
    });
    const isSortable = !!onSort && !!sortDirection;
    const hasSortAnnouncements =
      !!sortAnnouncements?.ascending && !!sortAnnouncements?.descending;
    const headerName = typeof children === 'string' ? ` "${children}"` : '';
    const sortActivatedRef = useRef(false);
    const sortActivationIdRef = useRef(0);
    const [settledSortActivationId, setSettledSortActivationId] = useState(0);

    useEffect(() => {
      if (process.env.NODE_ENV === 'production') return;
      if (
        _sortAscendingAnnouncement !== undefined ||
        _sortDescendingAnnouncement !== undefined
      ) {
        console.warn(
          '[TableHeader] The following props are deprecated and no longer used: sortAscendingAnnouncement, sortDescendingAnnouncement. ' +
            'Use sortAnnouncements instead. ' +
            'See https://cauldron.dequelabs.com/components/Table for more information.'
        );
      }
    }, [_sortAscendingAnnouncement, _sortDescendingAnnouncement]);

    useEffect(() => {
      if (process.env.NODE_ENV === 'production') return;
      if (!isSortable || hasSortAnnouncements) return;
      reportMissingSortAnnouncements(
        typeof children === 'string' ? children : null
      );
    }, []);

    useEffect(() => {
      if (process.env.NODE_ENV === 'production') return;
      if (!sortAnnouncements) return;
      const { ascending, descending } = sortAnnouncements;
      if (
        SORT_DIRECTION_WORDS.test(ascending) ||
        SORT_DIRECTION_WORDS.test(descending)
      ) {
        console.warn(
          `[TableHeader] The sortAnnouncements for header${headerName} say "ascending" or "descending". ` +
            'Describe the order instead, such as "Name, A to Z", which tells users more than "ascending". ' +
            `See ${SORT_ANNOUNCEMENT_TEXT_DOCS}`
        );
      }
    }, [sortAnnouncements?.ascending, sortAnnouncements?.descending]);

    useEffect(() => {
      if (!hasSortAnnouncements) return;
      return registerSortAnnouncements();
    }, [hasSortAnnouncements, registerSortAnnouncements]);

    useEffect(() => {
      if (!sortActivatedRef.current) return;
      sortActivatedRef.current = false;
      if (!sortAnnouncements) return;
      if (sortDirection === 'ascending') {
        announceSort(sortAnnouncements.ascending);
      } else if (sortDirection === 'descending') {
        announceSort(sortAnnouncements.descending);
      }
    }, [sortDirection]);

    useEffect(() => {
      if (settledSortActivationId !== sortActivationIdRef.current) return;
      sortActivatedRef.current = false;
    }, [settledSortActivationId]);

    const handleSort = () => {
      sortActivatedRef.current = true;
      const activationId = ++sortActivationIdRef.current;
      announceSort('');
      const result = onSort?.();
      if (!(result instanceof Promise)) return;
      result.then(
        () => setSettledSortActivationId(activationId),
        (error: unknown) => {
          if (activationId === sortActivationIdRef.current) {
            sortActivatedRef.current = false;
          }
          throw error;
        }
      );
    };

    return (
      <th
        ref={tableHeaderRef}
        aria-sort={sortDirection}
        className={classNames(
          variant === 'cell'
            ? ['TableCell', 'TableHeader--cell-variant']
            : 'TableHeader',
          className,
          {
            'TableHeader--sort-ascending': sortDirection === 'ascending',
            'TableHeader--sort-descending': sortDirection === 'descending'
          }
        )}
        style={{ ...tableGridStyles, ...style }}
        {...other}
      >
        {isSortable ? (
          <button
            onClick={handleSort}
            className="TableHeader__sort-button"
            type="button"
          >
            {children}
            <span aria-hidden="true">
              {sortDirection === 'none' ? (
                <Icon type="sort-triangle" />
              ) : sortDirection === 'ascending' ? (
                <Icon type="table-sort-ascending" />
              ) : (
                <Icon type="table-sort-descending" />
              )}
            </span>
          </button>
        ) : (
          children
        )}
      </th>
    );
  }
);

TableHeader.displayName = 'TableHeader';

export default TableHeader;
