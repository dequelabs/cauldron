import React, { useState } from 'react';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
  type TableHeaderSortAnnouncements
} from './';
import {
  SORT_ANNOUNCEMENT_DELAY,
  SORT_ANNOUNCEMENTS_REQUIRED_ISSUE
} from './Table';
import Dialog from '../Dialog';
import axe from '../../axe';

const renderDefaultTable = (props: React.ComponentProps<typeof Table> = {}) => {
  return render(
    <Table className="my-table" data-foo="true" {...props}>
      <TableHead data-testid="thead" className="my-table-head" data-foo="true">
        <TableRow className="my-table-row" data-foo="true">
          <TableHeader className="my-table-header" scope="col" data-foo="true">
            A
          </TableHeader>
          <TableHeader className="my-table-header" scope="col">
            B
          </TableHeader>
        </TableRow>
      </TableHead>
      <TableBody data-testid="tbody" className="my-table-body" data-foo="true">
        <TableRow className="my-table-row">
          <TableCell className="my-table-cell" data-foo="true">
            1
          </TableCell>
          <TableCell className="my-table-cell">2</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter
        data-testid="tfoot"
        className="my-table-footer"
        data-foo="true"
      >
        <TableRow className="my-table-row">
          <TableCell className="my-table-cell" data-foo="true">
            foo
          </TableCell>
          <TableCell className="my-table-cell">bar</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

test('should render table and its components correctly', () => {
  renderDefaultTable();

  const table = screen.getByRole('table');
  const tableHead = screen.getByTestId('thead');
  const tableBody = screen.getByTestId('tbody');
  const tableRows = screen.getAllByRole('row');
  const tableHeaders = screen.getAllByRole('columnheader');
  const tableCells = screen.getAllByRole('cell');
  const tableFooter = screen.getByTestId('tfoot');

  // Accessing the first elements of each type for more detailed assertions
  const firstTableRow = tableRows[0];
  const firstTableHeader = tableHeaders[0];
  const firstTableCell = tableCells[0];

  // Assertions on the lengths of various table components
  expect(tableRows).toHaveLength(3); // Assuming there are three rows
  expect(tableHeaders).toHaveLength(2); // Assuming there are two column headers
  expect(tableCells).toHaveLength(4); // Assuming there are four cells

  const tableItems = [
    table,
    tableHead,
    tableBody,
    firstTableRow,
    firstTableHeader,
    firstTableCell,
    tableFooter
  ];

  tableItems.forEach((element) => {
    expect(element).toBeInTheDocument();
  });
});

test('should pass classNames through', () => {
  renderDefaultTable();

  const table = screen.getByRole('table');
  const tableHead = screen.getByTestId('thead');
  const tableBody = screen.getByTestId('tbody');
  const tableRows = screen.getAllByRole('row');
  const tableHeaders = screen.getAllByRole('columnheader');
  const tableCells = screen.getAllByRole('cell');
  const tableFooter = screen.getByTestId('tfoot');

  const firstTableRow = tableRows[0];
  const firstTableHeader = tableHeaders[0];
  const firstTableCell = tableCells[0];

  expect(table).toHaveClass('Table', 'my-table');
  expect(tableHead).toHaveClass('TableHead', 'my-table-head');
  expect(tableBody).toHaveClass('TableBody', 'my-table-body');
  expect(firstTableRow).toHaveClass('TableRow', 'my-table-row');
  expect(firstTableHeader).toHaveClass('TableHeader', 'my-table-header');
  expect(firstTableCell).toHaveClass('TableCell', 'my-table-cell');
  expect(tableFooter).toHaveClass('TableFooter', 'my-table-footer');
});

test('should pass arbitrary props through', () => {
  renderDefaultTable();

  const table = screen.getByRole('table');
  const tableHead = screen.getByTestId('thead');
  const tableBody = screen.getByTestId('tbody');
  const tableRows = screen.getAllByRole('row');
  const tableHeaders = screen.getAllByRole('columnheader');
  const tableCells = screen.getAllByRole('cell');
  const tableFooter = screen.getByTestId('tfoot');

  const firstTableRow = tableRows[0];
  const firstTableHeader = tableHeaders[0];
  const firstTableCell = tableCells[0];

  const tableItems = [
    table,
    tableHead,
    tableBody,
    firstTableRow,
    firstTableHeader,
    firstTableCell,
    tableFooter
  ];

  tableItems.forEach((element) => {
    expect(element).toHaveAttribute('data-foo', 'true');
  });

  expect(firstTableHeader).toHaveAttribute('scope', 'col');
});

test('should render the expected semantic HTML elements', () => {
  renderDefaultTable();

  const table = screen.getByRole('table');
  const tableHead = screen.getByTestId('thead');
  const tableBody = screen.getByTestId('tbody');
  const tableRows = screen.getAllByRole('row');
  const tableHeaders = screen.getAllByRole('columnheader');
  const tableCells = screen.getAllByRole('cell');
  const tableFooter = screen.getByTestId('tfoot');

  const firstTableRow = tableRows[0];
  const firstTableHeader = tableHeaders[0];
  const firstTableCell = tableCells[0];

  expect(table.tagName).toBe('TABLE');
  expect(tableHead.tagName).toBe('THEAD');
  expect(tableBody.tagName).toBe('TBODY');
  expect(firstTableRow.tagName).toBe('TR');
  expect(firstTableHeader.tagName).toBe('TH');
  expect(firstTableCell.tagName).toBe('TD');
  expect(tableFooter.tagName).toBe('TFOOT');
});

test('should support ref prop', () => {
  const ref = React.createRef<HTMLTableElement>();
  renderDefaultTable({ ref });
  expect(ref.current).toBeTruthy();
  expect(ref.current).toEqual(screen.getByRole('table'));
});

test('should render with border variant', () => {
  render(
    <Table variant="border">
      <TableHead>
        <TableRow>
          <TableHeader>Header</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Cell</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  expect(screen.getByRole('table')).toHaveClass('Table', 'Table--border');
});

test('should render sort button and sort-triangle icon with sortDirection "none" and onSort', () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'none'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  expect(screen.getByRole('button')).toBeInTheDocument();
  expect(screen.getByRole('columnheader')).toHaveAttribute('aria-sort', 'none');
});

test('should render className "TableHeader--sorting" when actively sorting', () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'ascending'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  expect(screen.getByRole('columnheader')).toHaveAttribute(
    'aria-sort',
    'ascending'
  );
  expect(screen.getByRole('columnheader')).toHaveClass(
    'TableHeader',
    'TableHeader--sort-ascending'
  );
});

test('should render triangle up Icon and set aria-sort when sortDirection is ascending', () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'ascending'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  expect(screen.getByRole('columnheader')).toHaveAttribute(
    'aria-sort',
    'ascending'
  );
});

test('should render triangle down Icon and set aria-sort when sortDirection is descending', () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'descending'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  expect(screen.getByRole('columnheader')).toHaveAttribute(
    'aria-sort',
    'descending'
  );
});

test('should call onSort when sort button is clicked', async () => {
  const onSortMock = jest.fn();

  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection="none" onSort={onSortMock}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  const button = screen.getByRole('button');

  await userEvent.click(button);
  await waitFor(() => {
    expect(onSortMock).toHaveBeenCalledTimes(1);
  });
});

test('should maintain focus on the sort button after it is clicked', async () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader
            id="button-focused"
            sortDirection="none"
            onSort={() => null}
          >
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  const button = screen.getByRole('button');

  await userEvent.click(button);
  await waitFor(() => {
    expect(button).toHaveFocus();
  });
});

test('should support grid layout', () => {
  renderDefaultTable({ layout: 'grid', columns: 2 });
  const table = screen.getByRole('table');
  expect(table).toHaveClass('Table', 'TableGrid');
  expect(table).toHaveStyle('--table-grid-template-columns: auto auto');
});

test('should support column definitions with grid layout', () => {
  renderDefaultTable({
    layout: 'grid',
    columns: [
      { width: '1fr', align: 'start' },
      { width: 'min-content', align: 'end' }
    ]
  });
  const table = screen.getByRole('table');
  expect(table).toHaveStyle('--table-grid-template-columns: 1fr min-content');
  const tableHeaderCells = screen.getAllByRole('columnheader');
  expect(tableHeaderCells[0]).toHaveStyle('text-align: start');
  expect(tableHeaderCells[1]).toHaveStyle('text-align: end');
  const tableCells = screen.getAllByRole('cell');
  expect(tableCells[0]).toHaveStyle('text-align: start');
  expect(tableCells[1]).toHaveStyle('text-align: end');
});

test('should support column definitions with maxWidth with grid layout', () => {
  renderDefaultTable({
    layout: 'grid',
    columns: [
      { width: '1fr', align: 'start' },
      { width: 'min-content', align: 'end' },
      { width: 'min-content', maxWidth: '789', align: 'end' },
      { maxWidth: '789', align: 'end' }
    ]
  });
  const table = screen.getByRole('table');
  expect(table).toHaveStyle(
    '--table-grid-template-columns: 1fr min-content minmax(min-content, 789px) minmax(auto, 789px)'
  );
});

test('should apply colspan styles to cells in grid layout', () => {
  render(
    <Table layout="grid">
      <TableBody>
        <TableRow>
          <TableCell data-testid="colspan-cell" colSpan={2}>
            2
          </TableCell>
          <TableCell data-testid="cell">1</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  expect(screen.getByTestId('colspan-cell')).toHaveStyle('gridColumn: span 2');
  expect(screen.getByTestId('cell')).not.toHaveStyle('gridColumn: span 1');
});

test('should apply rowspan styles to cells in grid layout', () => {
  render(
    <Table layout="grid">
      <TableBody>
        <TableRow>
          <TableCell data-testid="rowspan-cell" rowSpan={2}>
            2
          </TableCell>
          <TableCell data-testid="cell">1</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  expect(screen.getByTestId('rowspan-cell')).toHaveStyle('gridRow: span 2');
  expect(screen.getByTestId('cell')).not.toHaveStyle('gridRow: span 1');
});

test('returns 0 axe violations for default table layout', async () => {
  const { container } = renderDefaultTable();
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test('returns 0 axe violations for grid table layout', async () => {
  const { container } = renderDefaultTable({ layout: 'grid' });
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test('returns 0 axe violations without any sorting', async () => {
  const { container } = render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'none'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test('returns 0 axe violations with ascending sorting', async () => {
  const { container } = render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'ascending'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test('returns 0 axe violations with descending sorting', async () => {
  const { container } = render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader sortDirection={'descending'} onSort={() => null}>
            Sortable Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

test('should render TableHeader with cell variant', () => {
  render(
    <Table>
      <TableBody>
        <TableRow>
          <TableHeader scope="row" variant="cell">
            Row Header
          </TableHeader>
          <TableCell>Cell Content</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  const tableHeader = screen.getByRole('rowheader');
  expect(tableHeader).toHaveClass('TableCell');
  expect(tableHeader).not.toHaveClass('TableHeader');
});

test('should render TableHeader with default header variant', () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader scope="col">Column Header</TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  const tableHeader = screen.getByRole('columnheader');
  expect(tableHeader).toHaveClass('TableHeader');
  expect(tableHeader).not.toHaveClass('TableCell');
});

test('should render TableHeader with explicit header variant', () => {
  render(
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader scope="col" variant="header">
            Column Header
          </TableHeader>
        </TableRow>
      </TableHead>
    </Table>
  );

  const tableHeader = screen.getByRole('columnheader');
  expect(tableHeader).toHaveClass('TableHeader');
  expect(tableHeader).not.toHaveClass('TableCell');
});

test('should render cell variant with custom className', () => {
  render(
    <Table>
      <TableBody>
        <TableRow>
          <TableHeader scope="row" variant="cell" className="custom-class">
            Row Header
          </TableHeader>
          <TableCell>Cell Content</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  const tableHeader = screen.getByRole('rowheader');
  expect(tableHeader).toHaveClass('TableCell', 'custom-class');
});

test('should render cell variant with sort functionality', () => {
  const handleSort = jest.fn();
  render(
    <Table>
      <TableBody>
        <TableRow>
          <TableHeader
            scope="row"
            variant="cell"
            sortDirection="none"
            onSort={handleSort}
          >
            Sortable Row Header
          </TableHeader>
          <TableCell>Cell Content</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  const tableHeader = screen.getByRole('rowheader');
  expect(tableHeader).toHaveClass('TableCell');

  const sortButton = screen.getByRole('button', {
    name: /Sortable Row Header/i
  });
  expect(sortButton).toBeInTheDocument();
});

describe('sort announcements', () => {
  type SortDirection = 'ascending' | 'descending' | 'none';

  const nameAnnouncements: TableHeaderSortAnnouncements = {
    ascending: 'Name, A to Z',
    descending: 'Name, Z to A'
  };
  const emailAnnouncements: TableHeaderSortAnnouncements = {
    ascending: 'Email, A to Z',
    descending: 'Email, Z to A'
  };

  const nextDirection = (direction: SortDirection): SortDirection =>
    direction === 'ascending' ? 'descending' : 'ascending';

  const SortableTable = ({
    announcements = nameAnnouncements,
    initialDirection = 'none'
  }: {
    announcements?: TableHeaderSortAnnouncements;
    initialDirection?: SortDirection;
  }) => {
    const [sort, setSort] = useState<{
      column: 'name' | 'email';
      direction: SortDirection;
    }>({ column: 'name', direction: initialDirection });
    const directionFor = (column: 'name' | 'email') =>
      sort.column === column ? sort.direction : 'none';
    const sortBy = (column: 'name' | 'email') =>
      setSort({ column, direction: nextDirection(directionFor(column)) });

    return (
      <>
        <button
          type="button"
          onClick={() => setSort({ column: 'name', direction: 'descending' })}
        >
          Reset sort
        </button>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader
                scope="col"
                sortDirection={directionFor('name')}
                onSort={() => sortBy('name')}
                sortAnnouncements={announcements}
              >
                Name
              </TableHeader>
              <TableHeader
                scope="col"
                sortDirection={directionFor('email')}
                onSort={() => sortBy('email')}
                sortAnnouncements={emailAnnouncements}
              >
                Email
              </TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>Ada</TableCell>
              <TableCell>ada@example.com</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </>
    );
  };

  let consoleWarn: jest.SpyInstance;
  let user: ReturnType<typeof userEvent.setup>;

  const waitForAnnouncementDelay = () =>
    act(() => {
      jest.advanceTimersByTime(SORT_ANNOUNCEMENT_DELAY);
    });

  const clickSortButton = async (name: string) => {
    await user.click(screen.getByRole('button', { name }));
    waitForAnnouncementDelay();
  };

  beforeEach(() => {
    jest.useFakeTimers();
    user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    consoleWarn = jest.spyOn(console, 'warn').mockImplementation(() => null);
  });

  afterEach(() => {
    consoleWarn.mockRestore();
    jest.useRealTimers();
  });

  test('should not render a status region when no header passes sortAnnouncements', () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader sortDirection="none" onSort={() => null}>
              Name
            </TableHeader>
          </TableRow>
        </TableHead>
      </Table>
    );

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  test('should render an empty status region on first render', () => {
    render(<SortableTable initialDirection="ascending" />);

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('should announce the ascending text when the sort button is activated', async () => {
    render(<SortableTable />);

    await clickSortButton('Name');

    expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
  });

  test('should announce the descending text when the sort button is activated again', async () => {
    render(<SortableTable />);

    await clickSortButton('Name');
    await clickSortButton('Name');

    expect(screen.getByRole('status')).toHaveTextContent('Name, Z to A');
  });

  test('should announce the text of the header that was activated', async () => {
    render(<SortableTable />);

    await clickSortButton('Name');
    await clickSortButton('Email');

    expect(screen.getByRole('status')).toHaveTextContent('Email, A to Z');
  });

  test('should leave the region empty until the announcement delay passes', async () => {
    render(<SortableTable />);

    await user.click(screen.getByRole('button', { name: 'Name' }));

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('should empty the region before repeating the same announcement', async () => {
    render(<SortableTable />);
    await clickSortButton('Name');
    await user.click(screen.getByRole('button', { name: 'Reset sort' }));

    await user.click(screen.getByRole('button', { name: 'Name' }));

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('should repeat the same announcement after the delay', async () => {
    render(<SortableTable />);
    await clickSortButton('Name');
    await user.click(screen.getByRole('button', { name: 'Reset sort' }));

    await clickSortButton('Name');

    expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
  });

  test('should drop a pending announcement when another sort button is activated', async () => {
    render(<SortableTable />);
    await user.click(screen.getByRole('button', { name: 'Name' }));
    act(() => {
      jest.advanceTimersByTime(SORT_ANNOUNCEMENT_DELAY - 50);
    });

    await user.click(screen.getByRole('button', { name: 'Email' }));
    act(() => {
      jest.advanceTimersByTime(50);
    });

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('should cancel a pending announcement when the table unmounts', async () => {
    const { unmount } = render(<SortableTable />);
    await user.click(screen.getByRole('button', { name: 'Name' }));

    unmount();

    expect(jest.getTimerCount()).toBe(0);
  });

  test('should clear the announcement when an activated header becomes unsorted', async () => {
    const CyclingTable = () => {
      const order: SortDirection[] = ['ascending', 'none'];
      const [index, setIndex] = useState(1);
      return (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader
                sortDirection={order[index]}
                onSort={() => setIndex((index + 1) % order.length)}
                sortAnnouncements={nameAnnouncements}
              >
                Name
              </TableHeader>
            </TableRow>
          </TableHead>
        </Table>
      );
    };
    render(<CyclingTable />);

    await clickSortButton('Name');
    await clickSortButton('Name');

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('should not announce a sort change that does not follow a sort button activation', async () => {
    render(<SortableTable />);

    await user.click(screen.getByRole('button', { name: 'Reset sort' }));
    waitForAnnouncementDelay();

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  test('should keep the announcement when a header whose sort was ignored becomes unsorted', async () => {
    const IgnoredSortTable = () => {
      const [nameDirection, setNameDirection] = useState<SortDirection>('none');
      return (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader
                sortDirection={nameDirection}
                onSort={() => setNameDirection('ascending')}
                sortAnnouncements={nameAnnouncements}
              >
                Name
              </TableHeader>
              <TableHeader
                sortDirection={nameDirection === 'none' ? 'ascending' : 'none'}
                onSort={() => null}
                sortAnnouncements={emailAnnouncements}
              >
                Email
              </TableHeader>
            </TableRow>
          </TableHead>
        </Table>
      );
    };
    render(<IgnoredSortTable />);

    await clickSortButton('Email');
    await clickSortButton('Name');

    expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
  });

  describe('when onSort returns a promise', () => {
    type SortRequest = {
      promise: Promise<void>;
      resolve: () => void;
      reject: () => void;
      handlerResults: Promise<unknown>[];
    };

    const createSortRequest = (): SortRequest => {
      const request = {} as SortRequest;
      request.handlerResults = [];
      request.promise = new Promise<void>((resolve, reject) => {
        request.resolve = resolve;
        request.reject = () => reject(new Error('Sort failed'));
      });
      const then = request.promise.then.bind(request.promise);
      jest
        .spyOn(request.promise, 'then')
        .mockImplementation((onFulfilled, onRejected) => {
          const result = then(onFulfilled, onRejected);
          result.catch(() => undefined);
          request.handlerResults.push(result);
          return result;
        });
      return request;
    };

    const RequestSortTable = ({ requests }: { requests: SortRequest[] }) => {
      const [direction, setDirection] = useState<SortDirection>('none');
      const [clickCount, setClickCount] = useState(0);
      return (
        <>
          <button type="button" onClick={() => setDirection('ascending')}>
            Apply sort
          </button>
          <button type="button" onClick={() => setDirection('descending')}>
            Change sort in code
          </button>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader
                  sortDirection={direction}
                  onSort={() => {
                    setClickCount(clickCount + 1);
                    return requests[clickCount].promise;
                  }}
                  sortAnnouncements={nameAnnouncements}
                >
                  Name
                </TableHeader>
              </TableRow>
            </TableHead>
          </Table>
        </>
      );
    };

    const settle = (action: () => void) =>
      act(async () => {
        action();
      });

    test('should pass the rejection on to the promise its handlers return', async () => {
      const request = createSortRequest();
      render(<RequestSortTable requests={[request]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));

      await settle(request.reject);

      await expect(request.handlerResults[0]).rejects.toThrow('Sort failed');
    });

    test('should not announce a change in code after the promise rejects', async () => {
      const request = createSortRequest();
      render(<RequestSortTable requests={[request]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await settle(request.reject);

      await clickSortButton('Change sort in code');

      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    test('should not announce a change in code after the promise resolves without a new sort direction', async () => {
      const request = createSortRequest();
      render(<RequestSortTable requests={[request]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await settle(request.resolve);

      await clickSortButton('Change sort in code');

      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    test('should announce a sort direction set before the promise resolves', async () => {
      const request = createSortRequest();
      render(<RequestSortTable requests={[request]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));

      await clickSortButton('Apply sort');

      expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
    });

    test('should announce a sort direction set as the promise resolves', async () => {
      const request = createSortRequest();
      render(<RequestSortTable requests={[request]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));

      await settle(() => {
        screen.getByRole('button', { name: 'Apply sort' }).click();
        request.resolve();
      });
      waitForAnnouncementDelay();

      expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
    });

    test('should ignore a resolved promise from an earlier activation', async () => {
      const firstRequest = createSortRequest();
      const secondRequest = createSortRequest();
      render(<RequestSortTable requests={[firstRequest, secondRequest]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await settle(firstRequest.resolve);

      await clickSortButton('Apply sort');

      expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
    });

    test('should ignore a rejected promise from an earlier activation', async () => {
      const firstRequest = createSortRequest();
      const secondRequest = createSortRequest();
      render(<RequestSortTable requests={[firstRequest, secondRequest]} />);
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await user.click(screen.getByRole('button', { name: 'Name' }));
      await settle(firstRequest.reject);

      await clickSortButton('Apply sort');

      expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
    });
  });

  test('should announce a change in code after an ignored activation when onSort returns nothing', async () => {
    const IgnoredSortTable = () => {
      const [direction, setDirection] = useState<SortDirection>('none');
      return (
        <>
          <button type="button" onClick={() => setDirection('descending')}>
            Change sort in code
          </button>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader
                  sortDirection={direction}
                  onSort={() => undefined}
                  sortAnnouncements={nameAnnouncements}
                >
                  Name
                </TableHeader>
              </TableRow>
            </TableHead>
          </Table>
        </>
      );
    };
    render(<IgnoredSortTable />);
    await user.click(screen.getByRole('button', { name: 'Name' }));

    await clickSortButton('Change sort in code');

    expect(screen.getByRole('status')).toHaveTextContent('Name, Z to A');
  });

  test('should render the status region outside the table', () => {
    render(<SortableTable />);

    expect(
      within(screen.getByRole('table')).queryByRole('status')
    ).not.toBeInTheDocument();
  });

  test('should render the status region as the next sibling of the table', () => {
    render(<SortableTable />);

    expect(screen.getByRole('table').nextElementSibling).toBe(
      screen.getByRole('status')
    );
  });

  test('should announce the sort inside an open dialog', async () => {
    const outside = document.createElement('div');
    outside.setAttribute('data-testid', 'outside');
    document.body.appendChild(outside);
    render(
      <Dialog show heading={{ text: 'Members', level: 2 }}>
        <SortableTable />
      </Dialog>
    );
    await waitFor(() =>
      expect(screen.getByTestId('outside')).toHaveAttribute(
        'aria-hidden',
        'true'
      )
    );

    await clickSortButton('Name');

    expect(screen.getByRole('status')).toHaveTextContent('Name, A to Z');
    outside.remove();
  });

  test('should not add the announcement to the column header name', async () => {
    render(<SortableTable />);

    await clickSortButton('Name');

    expect(
      screen.getByRole('columnheader', { name: 'Name' })
    ).toBeInTheDocument();
  });

  describe('missing sortAnnouncements warning', () => {
    const UnlabeledTable = ({ headers }: { headers: React.ReactNode[] }) => (
      <Table>
        <TableHead>
          <TableRow>
            {headers.map((header, index) => (
              <TableHeader key={index} sortDirection="none" onSort={() => null}>
                {header}
              </TableHeader>
            ))}
          </TableRow>
        </TableHead>
      </Table>
    );

    const missingAnnouncementsWarning = (headers: string) =>
      `[TableHeader] These sortable headers have no sortAnnouncements: ${headers}. ` +
      'Without them, some screen readers do not announce the new sort order when the user sorts the column. ' +
      'sortAnnouncements will be required in version 8. ' +
      `See ${SORT_ANNOUNCEMENTS_REQUIRED_ISSUE}`;

    test('should warn when a sortable header has no sortAnnouncements', () => {
      render(<UnlabeledTable headers={['Name']} />);

      expect(consoleWarn).toHaveBeenCalledWith(
        missingAnnouncementsWarning('"Name"')
      );
    });

    test('should name every header without sortAnnouncements in one warning', () => {
      render(<UnlabeledTable headers={['Name', 'Email']} />);

      expect(consoleWarn).toHaveBeenCalledTimes(1);
      expect(consoleWarn).toHaveBeenCalledWith(
        missingAnnouncementsWarning('"Name", "Email"')
      );
    });

    test('should warn once in StrictMode', () => {
      render(
        <React.StrictMode>
          <UnlabeledTable headers={['Name', <span key="email">Email</span>]} />
        </React.StrictMode>
      );

      expect(consoleWarn).toHaveBeenCalledTimes(1);
    });

    test('should count each header without text content once in StrictMode', () => {
      render(
        <React.StrictMode>
          <UnlabeledTable headers={['Name', <span key="email">Email</span>]} />
        </React.StrictMode>
      );

      expect(consoleWarn).toHaveBeenCalledWith(
        missingAnnouncementsWarning('"Name", 1 header without text content')
      );
    });

    test('should not warn again when the table renders again', () => {
      const { rerender } = render(<UnlabeledTable headers={['Name']} />);

      rerender(<UnlabeledTable headers={['Name']} />);

      expect(consoleWarn).toHaveBeenCalledTimes(1);
    });

    test('should warn separately for each table', () => {
      render(
        <>
          <UnlabeledTable headers={['Name']} />
          <UnlabeledTable headers={['Email']} />
        </>
      );

      expect(consoleWarn).toHaveBeenCalledTimes(2);
    });

    test('should name only its own headers in each table’s warning', () => {
      render(
        <>
          <UnlabeledTable headers={['Name']} />
          <UnlabeledTable headers={['Email']} />
        </>
      );

      expect(consoleWarn).toHaveBeenLastCalledWith(
        missingAnnouncementsWarning('"Email"')
      );
    });

    test('should count headers without text content', () => {
      render(
        <UnlabeledTable
          headers={[
            'Name',
            <span key="email">Email</span>,
            <b key="role">Role</b>
          ]}
        />
      );

      expect(consoleWarn).toHaveBeenCalledWith(
        missingAnnouncementsWarning('"Name", 2 headers without text content')
      );
    });

    test('should count one header without text content as a single header', () => {
      render(<UnlabeledTable headers={[<span key="name">Name</span>]} />);

      expect(consoleWarn).toHaveBeenCalledWith(
        missingAnnouncementsWarning('1 header without text content')
      );
    });
  });

  test('should not warn when a sortable header has sortAnnouncements', () => {
    render(<SortableTable />);

    expect(consoleWarn).not.toHaveBeenCalled();
  });

  test('should not warn when a header is not sortable', () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Name</TableHeader>
          </TableRow>
        </TableHead>
      </Table>
    );

    expect(consoleWarn).not.toHaveBeenCalled();
  });

  test('should warn when sortAnnouncements say "ascending" in any letter case', () => {
    render(
      <SortableTable
        announcements={{
          ascending: 'Name, Ascending',
          descending: 'Name, Z to A'
        }}
      />
    );

    expect(consoleWarn).toHaveBeenCalledWith(
      expect.stringContaining(
        '[TableHeader] The sortAnnouncements for header "Name" say "ascending" or "descending".'
      )
    );
  });

  test('should warn when sortAnnouncements say "descending"', () => {
    render(
      <SortableTable
        announcements={{
          ascending: 'Name, A to Z',
          descending: 'Sorted by name, descending'
        }}
      />
    );

    expect(consoleWarn).toHaveBeenCalledWith(
      expect.stringContaining('say "ascending" or "descending"')
    );
  });

  test('should not warn in production', () => {
    const nodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader
              sortDirection="none"
              onSort={() => null}
              sortAnnouncements={{
                ascending: 'Name, ascending',
                descending: 'Name, descending'
              }}
            >
              Name
            </TableHeader>
            <TableHeader sortDirection="none" onSort={() => null}>
              Email
            </TableHeader>
          </TableRow>
        </TableHead>
      </Table>
    );
    process.env.NODE_ENV = nodeEnv;

    expect(consoleWarn).not.toHaveBeenCalled();
  });

  test('returns 0 axe violations with sortAnnouncements', async () => {
    const { container } = render(<SortableTable />);

    await clickSortButton('Name');
    jest.useRealTimers();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
