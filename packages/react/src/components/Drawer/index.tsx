import type { ElementOrRef } from '../../types';
import React, {
  forwardRef,
  useState,
  useEffect,
  useCallback,
  useRef
} from 'react';
import { createPortal } from 'react-dom';
import classnames from 'classnames';
import Scrim from '../Scrim';
import ClickOutsideListener from '../ClickOutsideListener';
import useEscapeKey from '../../utils/useEscapeKey';
import useSharedRef from '../../utils/useSharedRef';
import useFocusTrap from '../../utils/useFocusTrap';
import useNestedOverlays, {
  NestedOverlaysProvider
} from '../../utils/useNestedOverlays';
import resolveElement from '../../utils/resolveElement';
import AriaIsolate from '../../utils/aria-isolate';
import { isBrowser } from '../../utils/is-browser';

export interface DrawerProps<
  T extends HTMLElement = HTMLElement
> extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  position: 'top' | 'bottom' | 'left' | 'right';
  open?: boolean;
  behavior?: 'modal' | 'non-modal';
  focusOptions?: {
    initialFocus?: ElementOrRef<T>;
    returnFocus?: ElementOrRef<T>;
  };
  onClose?: () => void;
  portal?: React.RefObject<HTMLElement | null> | HTMLElement;
}

const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      children,
      className,
      position,
      open = false,
      behavior = 'modal',
      focusOptions = {},
      portal,
      onClose,
      style,
      ...props
    },
    ref
  ) => {
    const drawerRef = useSharedRef(ref);
    const openRef = useRef(!!open);
    const nestedOverlays = useNestedOverlays(drawerRef);
    const { initialFocus: focusInitial, returnFocus: focusReturn } =
      focusOptions;
    const [isTransitioning, setIsTransitioning] = useState(!!open);
    const isModal = behavior === 'modal';

    const handleClose = useCallback(() => {
      // istanbul ignore next
      if (open && typeof onClose === 'function') {
        onClose();
      }
    }, [open, onClose]);

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (!nestedOverlays.contains(event.target)) {
        handleClose();
      }
    };

    useEffect(() => {
      // jsdom does not trigger transitionend event
      // istanbul ignore next
      const transitionEndHandler = () => setIsTransitioning(false);

      document.addEventListener('transitionend', transitionEndHandler);
      return () => {
        document.removeEventListener('transitionend', transitionEndHandler);
      };
    }, [setIsTransitioning]);

    useEffect(() => {
      if (openRef.current !== open) {
        setIsTransitioning(true);
      }

      openRef.current = open;
    }, [open, setIsTransitioning]);

    useEffect(() => {
      if (!isModal || !drawerRef.current) {
        return;
      }

      const isolator = new AriaIsolate(drawerRef.current, {
        keepVisible: nestedOverlays.getElements
      });
      if (open) {
        isolator.activate();
      } else {
        isolator.deactivate();
      }

      return () => {
        isolator.deactivate();
      };
    }, [isModal, open]);

    useEscapeKey(
      { callback: handleClose, active: open, defaultPrevented: true },
      [onClose]
    );

    // istanbul ignore next
    if (!isBrowser()) {
      return null;
    }

    useFocusTrap(drawerRef, {
      disabled: !isModal || !open,
      initialFocusElement: focusInitial || drawerRef,
      returnFocus: true,
      returnFocusElement: focusReturn,
      contains: nestedOverlays.contains
    });

    const portalElement = resolveElement(portal);

    return createPortal(
      <>
        <ClickOutsideListener
          onClickOutside={handleClickOutside}
          mouseEvent={open ? undefined : false}
          touchEvent={open ? undefined : false}
          target={drawerRef}
        >
          <div
            ref={drawerRef}
            className={classnames(className, 'Drawer', {
              'Drawer--open': !!open,
              'Drawer--top': position === 'top',
              'Drawer--bottom': position === 'bottom',
              'Drawer--left': position === 'left',
              'Drawer--right': position === 'right'
            })}
            aria-hidden={!open || undefined}
            style={{
              visibility: !open && !isTransitioning ? 'hidden' : undefined,
              ...style
            }}
            tabIndex={open ? -1 : undefined}
            {...props}
          >
            <NestedOverlaysProvider value={nestedOverlays.register}>
              {children}
            </NestedOverlaysProvider>
          </div>
        </ClickOutsideListener>
        <Scrim show={!!open && !!isModal} />
      </>,
      portalElement ||
        // eslint-disable-next-line ssr-friendly/no-dom-globals-in-react-fc
        document?.body
    ) as React.JSX.Element;
  }
);

Drawer.displayName = 'Drawer';

export default Drawer;
