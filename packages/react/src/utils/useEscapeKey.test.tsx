import React from 'react';
import { render, fireEvent, createEvent } from '@testing-library/react';
import useEscapeKey from './useEscapeKey';

const renderHook = (hookFn: () => void) => {
  const RenderHook = () => {
    hookFn();
    return null;
  };

  render(<RenderHook />);
};

afterEach(() => {
  jest.restoreAllMocks();
});

it('should listen to event in bubble phase', () => {
  const callback = jest.fn();
  const addEventListener = jest.spyOn(document.body, 'addEventListener');
  renderHook(() =>
    useEscapeKey({
      callback,
      capture: false
    })
  );

  expect(addEventListener.mock.lastCall?.[2]).toEqual(false);
});

it('should call callback with escape', async () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyUp(document.body, { key: 'Escape' });
  expect(callback).toBeCalled();
});

it('should call callback with esc', async () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyUp(document.body, { key: 'Esc' });
  expect(callback).toBeCalled();
});

it('should call callback with keyCode', async () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyUp(document.body, { keyCode: 27 });
  expect(callback).toBeCalled();
});

it('should listen to keydown event', async () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback,
      event: 'keydown'
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(callback).toBeCalled();
});

it('should listen to keypress event', async () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback,
      event: 'keypress'
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyPress(document.body, { key: 'Escape' });
  expect(callback).toBeCalled();
});

it('should listen to keypress event', async () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback,
      event: 'keyup'
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyUp(document.body, { key: 'Escape' });
  expect(callback).toBeCalled();
});

it('should listen to target', async () => {
  const target = document.createElement('div');
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback,
      target
    })
  );

  expect(callback).not.toBeCalled();
  await fireEvent.keyUp(target, { key: 'Escape' });
  expect(callback).toBeCalled();
});

it('should use capture', () => {
  const callback = jest.fn();
  const addEventListener = jest.spyOn(document.body, 'addEventListener');
  renderHook(() =>
    useEscapeKey({
      callback,
      capture: true
    })
  );

  expect(addEventListener.mock.lastCall?.[2]).toEqual(true);
});

it('should check for default prevented', () => {
  const callback = jest.fn();
  renderHook(() =>
    useEscapeKey({
      callback,
      defaultPrevented: true
    })
  );

  const fireKeyUpEvent = (defaultPrevented: boolean) => {
    const event = createEvent.keyUp(document.body, { key: 'Escape' });
    // rtl doesn't let us mock defaultPrevented
    // see: https://github.com/testing-library/react-testing-library/issues/572
    Object.defineProperty(event, 'defaultPrevented', {
      get: () => defaultPrevented,
      enumerable: true
    });
    fireEvent(document.body, event);
  };

  fireKeyUpEvent(true);
  expect(callback).not.toBeCalled();
  fireKeyUpEvent(false);
  expect(callback).toBeCalledTimes(1);
});

describe('when the keydown was handled', () => {
  const preventEscape = (event: KeyboardEvent) => event.preventDefault();
  let button: HTMLButtonElement;

  beforeEach(() => {
    button = document.createElement('button');
    document.body.appendChild(button);
  });

  afterEach(() => {
    button.remove();
  });

  const renderEscapeKey = (defaultPrevented?: boolean) => {
    const callback = jest.fn();
    // a new callback on each render re-subscribes the hook's listeners
    const Component = () => {
      useEscapeKey({ callback: () => callback(), defaultPrevented });
      return null;
    };
    const { rerender } = render(<Component />);
    return { callback, rerender: () => rerender(<Component />) };
  };

  it('should skip the press when defaultPrevented is true', () => {
    const { callback } = renderEscapeKey(true);
    button.addEventListener('keydown', preventEscape);

    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyUp(button, { key: 'Escape' });
    expect(callback).not.toBeCalled();
  });

  it('should call callback when defaultPrevented is not set', () => {
    const { callback } = renderEscapeKey();
    button.addEventListener('keydown', preventEscape);

    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyUp(button, { key: 'Escape' });
    expect(callback).toBeCalledTimes(1);
  });

  it('should call callback for the next press', () => {
    const { callback } = renderEscapeKey(true);
    button.addEventListener('keydown', preventEscape, { once: true });

    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyUp(button, { key: 'Escape' });
    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyUp(button, { key: 'Escape' });
    expect(callback).toBeCalledTimes(1);
  });

  it('should skip the press when only the first of its repeated keydowns was handled', () => {
    const { callback } = renderEscapeKey(true);
    button.addEventListener('keydown', preventEscape, { once: true });

    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyDown(button, { key: 'Escape', repeat: true });
    fireEvent.keyUp(button, { key: 'Escape' });
    expect(callback).not.toBeCalled();
  });

  it('should skip the press when a render happens before the keyup', () => {
    const { callback, rerender } = renderEscapeKey(true);
    button.addEventListener('keydown', preventEscape);

    fireEvent.keyDown(button, { key: 'Escape' });
    rerender();
    fireEvent.keyUp(button, { key: 'Escape' });
    expect(callback).not.toBeCalled();
  });

  it('should forget a handled keydown whose keyup never arrived', () => {
    const { callback } = renderEscapeKey(true);
    button.addEventListener('keydown', preventEscape, { once: true });

    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyDown(button, { key: 'Escape' });
    fireEvent.keyUp(button, { key: 'Escape' });
    expect(callback).toBeCalledTimes(1);
  });

  describe('with keydownDefaultPrevented', () => {
    const renderKeydownDefaultPrevented = () => {
      const callback = jest.fn();
      renderHook(() =>
        useEscapeKey({ callback, keydownDefaultPrevented: true })
      );
      return callback;
    };

    it('should skip the press when the keydown was handled', () => {
      const callback = renderKeydownDefaultPrevented();
      button.addEventListener('keydown', preventEscape);

      fireEvent.keyDown(button, { key: 'Escape' });
      fireEvent.keyUp(button, { key: 'Escape' });
      expect(callback).not.toBeCalled();
    });

    it('should call callback when only the keyup was handled', () => {
      const callback = renderKeydownDefaultPrevented();
      button.addEventListener('keyup', preventEscape);

      fireEvent.keyDown(button, { key: 'Escape' });
      fireEvent.keyUp(button, { key: 'Escape' });
      expect(callback).toBeCalledTimes(1);
    });
  });
});
