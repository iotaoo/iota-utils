import { describe, expect, test, jest, beforeEach, afterEach } from "@jest/globals";
import {
  getTypeof,
  isArray,
  isNumber,
  isString,
  isBoolean,
  isObject,
  isFunction,
  catchError,
  wrapCatch,
  debounce,
  throttle,
  sleep,
  copyText,
} from "../src/index";

describe("utools", () => {
  test("get value typeof", () => {
    expect(getTypeof("string")).toBe("String");
  });
});

describe("utools", () => {
  test("get value typeof", () => {
    expect(getTypeof(1024)).toBe("Number");
  });
});

describe("utools", () => {
  test("get value typeof", () => {
    expect(getTypeof(false)).toBe("Boolean");
  });
});

describe("utools", () => {
  test("value is Array", () => {
    expect(isArray([1, 2, 3])).toBe(true);
  });
});

describe("utools", () => {
  test("value is Array", () => {
    expect(isArray({ name: "lx" })).toBe(false);
  });
});

describe("utools", () => {
  test("value is number", () => {
    expect(isNumber("hello world")).toBe(false);
  });
});

describe("utools", () => {
  test("value is number", () => {
    expect(isNumber(1024)).toBe(true);
  });
});

describe("utools", () => {
  test("value is string", () => {
    expect(isString(1024)).toBe(false);
  });
});

describe("utools", () => {
  test("value is String", () => {
    expect(isString("hello world")).toBe(true);
  });
});

describe("utools", () => {
  test("value is bol", () => {
    expect(isObject({ name: "lx" })).toBe(true);
  });
});

describe("utools", () => {
  test("value is bol", () => {
    expect(isBoolean(false)).toBe(true);
  });
});

describe("utools", () => {
  test("value is bol", () => {
    expect(isFunction({ name: "lx" })).toBe(false);
  });
});

// ------------------------
// errorCatch / wrapper tests
// ------------------------

describe("errorCatch utilities", () => {
  test("sync function returns value", async () => {
    const fn = (x: number) => x * 2;
    const [err, data] = await catchError(fn, 5);
    expect(err).toBeNull();
    expect(data).toBe(10);
  });

  test("sync function throws", async () => {
    const fn = () => {
      throw new Error("fail");
    };
    const [err, data] = await catchError(fn);
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toBe("fail");
    expect(data).toBeUndefined();
  });

  test("async function resolves", async () => {
    const fn = async (a: string) => `hello ${a}`;
    const [err, data] = await catchError(fn, "world");
    expect(err).toBeNull();
    expect(data).toBe("hello world");
  });

  test("async function rejects", async () => {
    const fn = async () => {
      throw "oops";
    };
    const [err, data] = await catchError(fn);
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toBe("oops");
    expect(data).toBeUndefined();
  });

  test("wrapped function behaves the same", () => {
    const original = (n: number) => n + 1;
    const wrapped = wrapCatch(original);
    const [err, data] = wrapped(9);
    expect(err).toBeNull();
    expect(data).toBe(10);
  });

  test("unified catchError for sync fn", () => {
    const syncFn = (x: number) => x * 2;
    const [err, data] = catchError(syncFn, 5);
    expect(err).toBeNull();
    expect(data).toBe(10);
  });

  test("unified catchError for async fn", async () => {
    const asyncFn = async (x: number) => x * 2;
    const [err, data] = await catchError(asyncFn, 5);
    expect(err).toBeNull();
    expect(data).toBe(10);
  });

  test("unified catchError sync error", () => {
    const syncFn = () => {
      throw new Error("sync error");
    };
    const [err, data] = catchError(syncFn);
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toBe("sync error");
    expect(data).toBeUndefined();
  });

  test("unified catchError async error", async () => {
    const asyncFn = async () => {
      throw new Error("async error");
    };
    const [err, data] = await catchError(asyncFn);
    expect(err).toBeInstanceOf(Error);
    expect(err?.message).toBe("async error");
    expect(data).toBeUndefined();
  });

  test("sync wrapped function", () => {
    const original = (n: number) => n + 1;
    const wrapped = wrapCatch(original);
    const [err, data] = wrapped(9);
    expect(err).toBeNull();
    expect(data).toBe(10);
  });

  test("unified wrapCatch for sync fn", () => {
    const syncFn = (x: number) => x * 2;
    const wrapped = wrapCatch(syncFn);
    const result = wrapped(5);
    // 由于 syncFn 返回 number，不是 Promise，所以 wrapped 返回 [err, data]
    expect(Array.isArray(result)).toBe(true);
    const [err, data] = result as [Error | null, number | undefined];
    expect(err).toBeNull();
    expect(data).toBe(10);
  });

  test("unified wrapCatch for async fn", async () => {
    const asyncFn = async (x: number) => x * 2;
    const wrapped = wrapCatch(asyncFn);
    const result = wrapped(5);
    // asyncFn 返回 Promise，所以 wrapped 返回 Promise
    expect(result).toBeInstanceOf(Promise);
    const [err, data] = await result;
    expect(err).toBeNull();
    expect(data).toBe(10);
  });
});

// ------------------------
// debounce tests
// ------------------------

describe("debounce utilities", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("should delay function execution", () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 100);

    debouncedFunc();
    expect(func).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledTimes(1);
  });

  test("should only execute once for multiple rapid calls", () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 100);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc();

    jest.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledTimes(1);
  });

  test("should pass arguments to the debounced function", () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 100);

    debouncedFunc("arg1", "arg2");
    jest.advanceTimersByTime(100);

    expect(func).toHaveBeenCalledWith("arg1", "arg2");
  });

  test("should reset timer on each call", () => {
    const func = jest.fn();
    const debouncedFunc = debounce(func, 100);

    debouncedFunc();
    jest.advanceTimersByTime(50);
    debouncedFunc();
    jest.advanceTimersByTime(50);

    expect(func).not.toHaveBeenCalled();

    jest.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledTimes(1);
  });
});

// ------------------------
// throttle tests
// ------------------------

describe("throttle utilities", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("should execute function immediately on first call", () => {
    const func = jest.fn();
    const throttledFunc = throttle(func, 100);

    throttledFunc();
    expect(func).toHaveBeenCalledTimes(1);
  });

  test("should not execute again within limit period", () => {
    const func = jest.fn();
    const throttledFunc = throttle(func, 100);

    throttledFunc();
    throttledFunc();

    jest.advanceTimersByTime(50);
    expect(func).toHaveBeenCalledTimes(1);
  });

  test("should execute again after limit period", () => {
    const func = jest.fn();
    const throttledFunc = throttle(func, 100);

    throttledFunc();
    jest.advanceTimersByTime(100);
    throttledFunc();
    jest.runAllTimers();

    expect(func).toHaveBeenCalledTimes(2);
  });
});

// ------------------------
// sleep tests
// ------------------------

describe("sleep utilities", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("should return a promise", () => {
    const result = sleep(1000);
    expect(result).toBeInstanceOf(Promise);
  });

  test("should resolve after specified time", async () => {
    const promise = sleep(100);
    jest.advanceTimersByTime(100);
    await expect(promise).resolves.toBeUndefined();
  });

  test("should work with async/await", async () => {
    const start = Date.now();
    jest.useRealTimers();

    const waitTime = 50;
    const start2 = Date.now();
    await sleep(waitTime);
    const elapsed = Date.now() - start2;

    expect(elapsed).toBeGreaterThanOrEqual(waitTime - 10);
    expect(elapsed).toBeLessThan(waitTime + 50);
  });
});

// ------------------------
// copyText tests
// ------------------------

describe("copyText utilities", () => {
  const originalClipboard = { ...navigator.clipboard };

  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: jest.fn<() => Promise<void>>().mockResolvedValue(undefined),
      },
      configurable: true,
    });
  });

  afterEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: originalClipboard,
      configurable: true,
    });
  });

  test("should copy text to clipboard", async () => {
    const text = "Hello World";
    const result = await copyText(text);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(text);
    expect(result).toBe(text);
  });

  test("should handle clipboard API errors", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: jest.fn<() => Promise<void>>().mockRejectedValue(new Error("Clipboard API not available")),
      },
      configurable: true,
    });

    const text = "Test text";
    await expect(copyText(text, { fallbackToExecCommand: false })).rejects.toThrow();
  });
});
