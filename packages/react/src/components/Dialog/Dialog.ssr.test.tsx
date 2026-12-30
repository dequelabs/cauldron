/**
 * @jest-environment node
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import Dialog from './';

test('renders without error when document is undefined (SSR)', () => {
  expect(typeof document).toBe('undefined');
  expect(
    renderToString(
      <Dialog heading="Dialog" show>
        Content
      </Dialog>
    )
  ).toBe('');
});
