/**
 * Handles aria-hidden for dialogs.
 */
export default class AriaIsolate {
  private element: HTMLElement;
  private keepVisible?: () => HTMLElement[];
  private affectedElements: HTMLElement[];

  constructor(
    el: HTMLElement,
    options: {
      /** Returns other elements that should not be hidden. */
      keepVisible?: () => HTMLElement[];
    } = {}
  ) {
    // eslint-disable-next-line ssr-friendly/no-dom-globals-in-constructor
    if (typeof HTMLElement === 'undefined' || !(el instanceof HTMLElement)) {
      throw new Error(
        'AriaIsolate must be instantiated with a valid HTML element'
      );
    }

    this.element = el;
    this.keepVisible = options.keepVisible;
    this.affectedElements = [];
  }

  /**
   * applies aria-hidden to everything except `this.element`, the `keepVisible`
   * elements, and their direct parents
   */
  activate() {
    const elements = [this.element, ...(this.keepVisible?.() ?? [])];
    // Anything inside another visible element is already visible
    const visibleElements = elements.filter(
      (element) =>
        !elements.some((other) => other !== element && other.contains(element))
    );

    visibleElements.forEach((element) => {
      let parent = element.parentNode;

      while (parent && parent.nodeName !== 'HTML') {
        Array.prototype.slice
          .call(parent.children)
          .forEach((child: HTMLElement) => {
            if (!visibleElements.some((visible) => child.contains(visible))) {
              if (child.getAttribute('aria-hidden') === 'true') {
                return;
              }

              this.affectedElements.push(child);
              child.setAttribute('aria-hidden', 'true');
            }
          });

        parent = parent.parentNode;
      }
    });
  }

  /**
   * restores aria-hidden state by removing aria-hidden="true"
   * from everything affected by 'activate'
   */
  deactivate() {
    this.affectedElements.forEach((affected) =>
      affected.removeAttribute('aria-hidden')
    );
    this.affectedElements = [];
  }
}
