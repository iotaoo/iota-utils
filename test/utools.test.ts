import { describe, expect, test } from "@jest/globals";
import { getTypeof, isArray, isNumber, isString, isBoolean, isObject, isFunction } from "../src/index";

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
