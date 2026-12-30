import { useEffect, useRef, type RefObject } from 'react';

type Layer = {
  ref: RefObject<HTMLElement | null>;
  order: number;
};

const layers = new Set<Layer>();
const eventLayers = new WeakMap<Event, HTMLElement | null>();
let lastOrder = 0;

/**
 * Tracks an open overlay that closes on Escape, so that a press only closes
 * the innermost one. See `getEscapeLayer`.
 */
export default function useEscapeLayer(
  ref: RefObject<HTMLElement | null>,
  open: boolean
) {
  // Taken while rendering, since a container renders before the overlays inside
  // it but runs its effects after them
  const orderRef = useRef(0);
  if (!open) {
    orderRef.current = 0;
  } else if (!orderRef.current) {
    orderRef.current = ++lastOrder;
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    const layer = { ref, order: orderRef.current };
    layers.add(layer);

    return () => {
      layers.delete(layer);
    };
  }, [ref, open]);
}

const isTooltip = ({ ref }: Layer) =>
  ref.current?.getAttribute('role') === 'tooltip';

/**
 * Returns the overlay an Escape press should close: a showing tooltip first,
 * otherwise the overlay that opened last.
 *
 * The answer is kept for the whole event, since closing one overlay can remove
 * it before the event reaches the next listener.
 */
export function getEscapeLayer(event: Event): HTMLElement | null {
  if (!eventLayers.has(event)) {
    const [innermost] = [...layers].sort(
      (a, b) => Number(isTooltip(b)) - Number(isTooltip(a)) || b.order - a.order
    );
    eventLayers.set(event, innermost?.ref.current ?? null);
  }

  return eventLayers.get(event) ?? null;
}
