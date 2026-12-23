import { useEffect, useRef, type DependencyList } from 'react';
import type { ElementOrRef } from '../types';
import resolveElement from './resolveElement';

const isEscapeKey = (event: KeyboardEvent) =>
  event.key === 'Escape' || event.key === 'Esc' || event.keyCode === 27;

/**
 * When a component needs to implement an escape handler, such as in modal
 * dialogs, useEscapeKey will handle the events and call the provided callback
 * handler when an escape key event has been fired.
 *
 * With `defaultPrevented: true`, a press is skipped when either its keydown or
 * the event being listened for was already handled with `preventDefault()`.
 * With `keydownDefaultPrevented: true`, only the keydown is checked.
 *
 * @example
 * useEscapeKey(() => close())
 */
export default function useEscapeKey<T extends HTMLElement = HTMLElement>(
  options: {
    active?: boolean;
    callback: (event: KeyboardEvent) => void;
    event?: 'keydown' | 'keypress' | 'keyup';
    target?: ElementOrRef<T>;
    defaultPrevented?: boolean;
    keydownDefaultPrevented?: boolean;
    capture?: boolean;
  },
  dependencies: DependencyList = []
) {
  const callback = options.callback;
  const event = options.event || 'keyup';
  const active = typeof options.active === 'boolean' ? options.active : true;
  const checkKeydown =
    options.defaultPrevented || options.keydownDefaultPrevented;
  // A ref, since the effects can re-run between the keydown and the keyup
  const keydownHandledRef = useRef(false);

  useEffect(() => {
    if (!active || !checkKeydown) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEscapeKey(event)) {
        // Holding the key repeats the keydown, but it is still the same press
        keydownHandledRef.current =
          event.defaultPrevented || (event.repeat && keydownHandledRef.current);
      }
    };

    // Bubbling to window runs this after the other handlers on the page
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [active, checkKeydown]);

  useEffect(() => {
    // Resolved here because a ref may not be attached until after mount
    const target = options.target
      ? resolveElement(options.target)
      : document.body;

    const eventListener = (event: KeyboardEvent) => {
      if (!isEscapeKey(event)) {
        return;
      }

      const keydownHandled = keydownHandledRef.current;
      if (event.type === 'keyup') {
        keydownHandledRef.current = false;
      }

      if (
        (checkKeydown && keydownHandled) ||
        (options.defaultPrevented && event.defaultPrevented)
      ) {
        return;
      }

      callback(event);
    };

    if (active) {
      target?.addEventListener(event, eventListener, options.capture);
    }

    return () => {
      target?.removeEventListener(event, eventListener, options.capture);
    };
  }, [
    active,
    callback,
    event,
    options.target,
    options.capture,
    options.defaultPrevented,
    checkKeydown,
    ...dependencies
  ]);
}
