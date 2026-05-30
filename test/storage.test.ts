import { describe, expect, test, beforeEach, afterEach } from "@jest/globals";
import {
  getLocalStorage,
  setLocalStorage,
  removeLocalStorageKey,
  getSessionStorage,
  setSessionStorage,
  removeSessionStorageKey,
  monitorStorage,
} from "../src/storage";

describe("storage utilities - localStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("getLocalStorage", () => {
    test("should return null for non-existent key", () => {
      expect(getLocalStorage("nonexistent")).toBeNull();
    });

    test("should return string value", () => {
      localStorage.setItem("test", "hello");
      expect(getLocalStorage("test")).toBe("hello");
    });

    test("should parse JSON value", () => {
      localStorage.setItem("test", JSON.stringify({ name: "test" }));
      expect(getLocalStorage("test")).toEqual({ name: "test" });
    });

    test("should return raw string if JSON parse fails", () => {
      localStorage.setItem("test", "not json");
      expect(getLocalStorage("test")).toBe("not json");
    });
  });

  describe("setLocalStorage", () => {
    test("should set string value", () => {
      setLocalStorage("key", "value");
      expect(localStorage.getItem("key")).toBe("value");
    });

    test("should JSON stringify object value", () => {
      setLocalStorage("key", { name: "test" });
      expect(localStorage.getItem("key")).toBe(JSON.stringify({ name: "test" }));
    });
  });

  describe("removeLocalStorageKey", () => {
    test("should remove single key", () => {
      localStorage.setItem("key1", "value1");
      localStorage.setItem("key2", "value2");
      removeLocalStorageKey("key1");
      expect(localStorage.getItem("key1")).toBeNull();
      expect(localStorage.getItem("key2")).toBe("value2");
    });

    test("should remove multiple keys", () => {
      localStorage.setItem("key1", "value1");
      localStorage.setItem("key2", "value2");
      removeLocalStorageKey("key1", "key2");
      expect(localStorage.getItem("key1")).toBeNull();
      expect(localStorage.getItem("key2")).toBeNull();
    });

    test("should return error for non-string arguments", () => {
      const result = removeLocalStorageKey(123 as any);
      expect(result).toEqual({ errMsg: "error param", errKey: [123] });
    });

    test("should return undefined when all keys are valid", () => {
      localStorage.setItem("key1", "value1");
      const result = removeLocalStorageKey("key1");
      expect(result).toBeUndefined();
    });
  });
});

describe("storage utilities - sessionStorage", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  describe("getSessionStorage", () => {
    test("should return null for non-existent key", () => {
      expect(getSessionStorage("nonexistent")).toBeNull();
    });

    test("should return string value", () => {
      sessionStorage.setItem("test", "hello");
      expect(getSessionStorage("test")).toBe("hello");
    });

    test("should parse JSON value", () => {
      sessionStorage.setItem("test", JSON.stringify({ name: "test" }));
      expect(getSessionStorage("test")).toEqual({ name: "test" });
    });
  });

  describe("setSessionStorage", () => {
    test("should set string value", () => {
      setSessionStorage("key", "value");
      expect(sessionStorage.getItem("key")).toBe("value");
    });

    test("should JSON stringify object value", () => {
      setSessionStorage("key", { name: "test" });
      expect(sessionStorage.getItem("key")).toBe(JSON.stringify({ name: "test" }));
    });
  });

  describe("removeSessionStorageKey", () => {
    test("should remove single key", () => {
      sessionStorage.setItem("key1", "value1");
      removeSessionStorageKey("key1");
      expect(sessionStorage.getItem("key1")).toBeNull();
    });

    test("should remove multiple keys", () => {
      sessionStorage.setItem("key1", "value1");
      sessionStorage.setItem("key2", "value2");
      removeSessionStorageKey("key1", "key2");
      expect(sessionStorage.getItem("key1")).toBeNull();
      expect(sessionStorage.getItem("key2")).toBeNull();
    });

    test("should return error for non-string arguments", () => {
      const result = removeSessionStorageKey(123 as any);
      expect(result).toEqual({ errMsg: "error param", errKey: [123] });
    });
  });
});

describe("storage utilities - monitorStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  test("should return cleanup function", () => {
    const cleanup = monitorStorage({ type: "local" });
    expect(typeof cleanup).toBe("function");
    cleanup();
  });

  test("should return cleanup function for session type", () => {
    const cleanup = monitorStorage({ type: "session" });
    expect(typeof cleanup).toBe("function");
    cleanup();
  });

  test("should return cleanup function for both type", () => {
    const cleanup = monitorStorage({ type: "both" });
    expect(typeof cleanup).toBe("function");
    cleanup();
  });

  test("should accept emitUnchanged option", () => {
    const cleanup = monitorStorage({ type: "local", emitUnchanged: true });
    expect(typeof cleanup).toBe("function");
    cleanup();
  });

  test("should accept onError option", () => {
    const cleanup = monitorStorage({
      type: "local",
      onError: (error: Error) => console.error(error),
    });
    expect(typeof cleanup).toBe("function");
    cleanup();
  });
});
