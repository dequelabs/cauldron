/**
 * Overlays portaled out of a container still belong to it.
 * See https://github.com/dequelabs/cauldron/issues/2647
 */
import React, { useRef, useState } from 'react';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AnchoredOverlay from '../components/AnchoredOverlay';
import Combobox, { ComboboxOption } from '../components/Combobox';
import Drawer from '../components/Drawer';
import Modal, { ModalContent } from '../components/Modal';
import Popover from '../components/Popover';

type ContainerProps = {
  children: React.ReactNode;
  onClose: () => void;
};

const DrawerContainer = ({ children, onClose }: ContainerProps) => (
  <Drawer data-testid="container" position="left" open onClose={onClose}>
    {children}
  </Drawer>
);

const ModalContainer = ({ children, onClose }: ContainerProps) => (
  <Modal data-testid="container" heading="Container" show onClose={onClose}>
    <ModalContent>{children}</ModalContent>
  </Modal>
);

const PopoverContainer = ({ children, onClose }: ContainerProps) => {
  const targetRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={targetRef}>target</button>
      <Popover
        data-testid="container"
        variant="custom"
        aria-label="Container"
        target={targetRef}
        show
        onClose={onClose}
      >
        {children}
      </Popover>
    </>
  );
};

type OverlayProps = {
  children: React.ReactNode;
  target: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
};

const PopoverOverlay = ({ children, target, open }: OverlayProps) => (
  <Popover
    variant="custom"
    aria-label="Overlay"
    target={target}
    show={open}
    onClose={() => null}
  >
    {children}
  </Popover>
);

const ModalOverlay = ({ children, open }: OverlayProps) => (
  <Modal heading="Overlay" show={open} onClose={() => null}>
    <ModalContent>{children}</ModalContent>
  </Modal>
);

const DrawerOverlay = ({ children, open }: OverlayProps) => (
  <Drawer position="right" open={open} onClose={() => null}>
    {children}
  </Drawer>
);

/** Has no focus trap of its own. */
const PortaledAnchoredOverlay = ({ children, target, open }: OverlayProps) => (
  <AnchoredOverlay target={target} open={open} portal={document.body}>
    {open && children}
  </AnchoredOverlay>
);

const NestedOverlay = ({
  Overlay
}: {
  Overlay: (props: OverlayProps) => React.JSX.Element;
}) => {
  const targetRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button ref={targetRef} onClick={() => setOpen(true)}>
        open overlay
      </button>
      <Overlay target={targetRef} open={open}>
        <button>inside overlay</button>
      </Overlay>
    </>
  );
};

const PortaledCombobox = () => (
  <Combobox label="Fruit" portal={document.body}>
    <ComboboxOption>Apple</ComboboxOption>
    <ComboboxOption>Banana</ComboboxOption>
  </Combobox>
);

const button = (name: string) =>
  screen.getByRole('button', { name, hidden: true });

const renderInContainer = async (
  Container: (props: ContainerProps) => React.JSX.Element,
  children: React.ReactNode
) => {
  const user = userEvent.setup();
  const onClose = jest.fn();
  render(
    <>
      <button>unrelated</button>
      <Container onClose={onClose}>{children}</Container>
    </>
  );
  // the container moves focus inside once it is open
  await waitFor(() =>
    expect(screen.getByTestId('container')).toContainElement(
      document.activeElement as HTMLElement
    )
  );
  return { user, onClose };
};

describe.each([
  ['Drawer', DrawerContainer],
  ['Modal', ModalContainer],
  ['Popover', PopoverContainer]
])('%s', (_name, Container) => {
  test.each([
    ['Popover', PopoverOverlay],
    ['Modal', ModalOverlay],
    ['Drawer', DrawerOverlay],
    ['portaled AnchoredOverlay', PortaledAnchoredOverlay]
  ])('stays open on a click in a nested %s', async (_overlay, Overlay) => {
    const { user, onClose } = await renderInContainer(
      Container,
      <NestedOverlay Overlay={Overlay} />
    );

    await user.click(button('open overlay'));
    await user.click(button('inside overlay'));
    expect(onClose).not.toHaveBeenCalled();
  });

  test('stays open when picking an option of a portaled Combobox', async () => {
    const { user, onClose } = await renderInContainer(
      Container,
      <PortaledCombobox />
    );

    await user.click(screen.getByRole('combobox'));
    await user.click(
      screen.getByRole('option', { name: 'Banana', hidden: true })
    );
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.getByRole('combobox')).toHaveValue('Banana');
  });

  test('stays open on a click in an overlay nested two levels deep', async () => {
    const { user, onClose } = await renderInContainer(
      Container,
      <NestedOverlay
        Overlay={(props) => (
          <PopoverOverlay {...props}>
            <PortaledCombobox />
          </PopoverOverlay>
        )}
      />
    );

    await user.click(button('open overlay'));
    await user.click(screen.getByRole('combobox', { hidden: true }));
    await user.click(
      screen.getByRole('option', { name: 'Banana', hidden: true })
    );
    expect(onClose).not.toHaveBeenCalled();
  });

  test('closes on a click outside while a nested overlay is open', async () => {
    const { user, onClose } = await renderInContainer(
      Container,
      <NestedOverlay Overlay={PortaledAnchoredOverlay} />
    );

    await user.click(button('open overlay'));
    await user.click(button('unrelated'));
    expect(onClose).toHaveBeenCalled();
  });

  test('lets focus into a nested overlay but not to unrelated content', async () => {
    const { user } = await renderInContainer(
      Container,
      <NestedOverlay Overlay={PortaledAnchoredOverlay} />
    );
    await user.click(button('open overlay'));

    act(() => button('inside overlay').focus());
    expect(button('inside overlay')).toHaveFocus();

    act(() => button('unrelated').focus());
    expect(screen.getByTestId('container')).toContainElement(
      document.activeElement as HTMLElement
    );
  });

  test('returns focus to the last focused element when focus leaves', async () => {
    await renderInContainer(
      Container,
      <>
        <button>first</button>
        <button>second</button>
      </>
    );

    act(() => button('second').focus());
    act(() => button('unrelated').focus());
    expect(button('second')).toHaveFocus();
  });

  test('hides unrelated content but not a portaled Combobox list', async () => {
    const { user } = await renderInContainer(Container, <PortaledCombobox />);

    await user.click(screen.getByRole('combobox'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'unrelated' })
    ).not.toBeInTheDocument();
  });
});

test('Modal stays open on a click in an overlay opened from its heading', async () => {
  const user = userEvent.setup();
  const onClose = jest.fn();
  render(
    <Modal
      heading={<NestedOverlay Overlay={PopoverOverlay} />}
      show
      onClose={onClose}
    >
      <ModalContent>content</ModalContent>
    </Modal>
  );

  await user.click(button('open overlay'));
  await user.click(button('inside overlay'));
  expect(onClose).not.toHaveBeenCalled();
});

test('AnchoredOverlay with focusTrap lets focus into a nested overlay but not to unrelated content', async () => {
  const user = userEvent.setup();
  const FocusTrapContainer = () => {
    const targetRef = useRef<HTMLButtonElement>(null);
    return (
      <>
        <button>unrelated</button>
        <button ref={targetRef}>target</button>
        <AnchoredOverlay
          data-testid="container"
          target={targetRef}
          open
          focusTrap
        >
          <NestedOverlay Overlay={PortaledAnchoredOverlay} />
        </AnchoredOverlay>
      </>
    );
  };
  render(<FocusTrapContainer />);
  await user.click(button('open overlay'));

  act(() => button('inside overlay').focus());
  expect(button('inside overlay')).toHaveFocus();

  act(() => button('unrelated').focus());
  expect(screen.getByTestId('container')).toContainElement(
    document.activeElement as HTMLElement
  );
});
