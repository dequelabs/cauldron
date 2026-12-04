import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './index';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: [undefined, 'border'] },
    children: { table: { disable: true } }
  }
};

export default meta;

type Story = StoryObj<typeof Table>;

type SortDirection = 'ascending' | 'descending' | 'none';
type Contact = { name: string; email: string; lastActive: string };
type SortableColumn = keyof Contact;

const contacts: Contact[] = [
  { name: 'Frank Zappa', email: 'frank@zappa.io', lastActive: '2026-03-14' },
  {
    name: 'Duane Allman',
    email: 'duane@almond.biz',
    lastActive: '2026-11-02'
  },
  {
    name: 'Yamandu Costa',
    email: 'yamandu_costa@gmail.br',
    lastActive: '2025-12-25'
  },
  {
    name: 'Jimmy Herring',
    email: 'jamesHerring@hotmail.gov',
    lastActive: '2026-07-04'
  }
];

const sortAnnouncements = {
  name: { ascending: 'Name, A to Z', descending: 'Name, Z to A' },
  email: { ascending: 'Email, A to Z', descending: 'Email, Z to A' },
  lastActive: {
    ascending: 'Last active, oldest first',
    descending: 'Last active, newest first'
  }
};

const columnNames: Record<SortableColumn, string> = {
  name: 'Name',
  email: 'Email',
  lastActive: 'Last active'
};

const SortableTemplate = (args: React.ComponentProps<typeof Table>) => {
  const [sortBy, setSortBy] = useState<SortableColumn | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('none');

  const sortedContacts = sortBy
    ? [...contacts].sort((a, b) =>
        sortDirection === 'ascending'
          ? a[sortBy].localeCompare(b[sortBy])
          : b[sortBy].localeCompare(a[sortBy])
      )
    : contacts;

  const directionFor = (column: SortableColumn): SortDirection =>
    column === sortBy ? sortDirection : 'none';

  const sort = (column: SortableColumn) => {
    setSortDirection(
      directionFor(column) === 'ascending' ? 'descending' : 'ascending'
    );
    setSortBy(column);
  };

  return (
    <Table {...args}>
      <TableHead>
        <TableRow>
          {(Object.keys(columnNames) as SortableColumn[]).map((column) => (
            <TableHeader
              key={column}
              scope="col"
              sortDirection={directionFor(column)}
              onSort={() => sort(column)}
              sortAnnouncements={sortAnnouncements[column]}
            >
              {columnNames[column]}
            </TableHeader>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {sortedContacts.map((contact) => (
          <TableRow key={contact.email}>
            <TableCell>{contact.name}</TableCell>
            <TableCell>{contact.email}</TableCell>
            <TableCell>{contact.lastActive}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export const Sortable: Story = {
  render: (args) => <SortableTemplate {...args} />
};
