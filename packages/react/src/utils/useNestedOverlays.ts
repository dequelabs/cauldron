import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type RefObject
} from 'react';

type OverlayRef = RefObject<HTMLElement | null>;
type Register = (overlay: OverlayRef) => () => void;

const NestedOverlaysContext = createContext<Register | null>(null);

/** Wrap a container's children with this, passing `register` as its value. */
export const NestedOverlaysProvider = NestedOverlaysContext.Provider;

/**
 * Lets a container know about the overlays nested in it, including those
 * portaled elsewhere in the DOM. Also registers `ref` as an overlay with every
 * container around it. The returned functions never change between renders.
 */
export default function useNestedOverlays(ref: OverlayRef) {
  const registerWithParent = useContext(NestedOverlaysContext);
  const [overlays] = useState(() => new Set<OverlayRef>());

  useEffect(() => registerWithParent?.(ref), [ref, registerWithParent]);

  const register: Register = useCallback(
    (overlay) => {
      overlays.add(overlay);
      const unregisterFromParent = registerWithParent?.(overlay);
      return () => {
        overlays.delete(overlay);
        unregisterFromParent?.();
      };
    },
    [overlays, registerWithParent]
  );

  const getElements = useCallback(
    () =>
      Array.from(overlays, (overlay) => overlay.current).filter(
        (element): element is HTMLElement => !!element
      ),
    [overlays]
  );

  const contains = useCallback(
    (node: EventTarget | null) =>
      node instanceof Node &&
      getElements().some((element) => element.contains(node)),
    [getElements]
  );

  return { register, getElements, contains };
}
