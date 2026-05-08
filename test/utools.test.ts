import { describe, expect, test } from "@jest/globals";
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
