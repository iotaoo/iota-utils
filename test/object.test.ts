import { describe, expect, test } from "@jest/globals";
import {
  flattenObject,
  restoreObject,
  pick,
  omit,
  merge,
  getNestedValue,
  isEmpty,
} from "../src/object";

describe("object utilities - flattenObject", () => {
  test("should keep prototype keys as data without polluting the result", () => {
    const input = JSON.parse('{"__proto__":{"polluted":true}}');
    const result = flattenObject(input);

    expect(Object.prototype.hasOwnProperty.call(result, "__proto__.polluted")).toBe(true);
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  test("should flatten nested object", () => {
    const obj = { name: "zs", age: 12, like: { fruit: "apple", test: { blob: true } } };
    const result = flattenObject(obj);
    expect(result).toEqual({
      name: "zs",
      age: 12,
      "like.fruit": "apple",
      "like.test.blob": true,
    });
  });

  test("should handle null values", () => {
    const obj = { name: null, age: 12 };
    const result = flattenObject(obj);
    expect(result).toEqual({ name: null, age: 12 });
  });

  test("should handle empty object", () => {
    expect(flattenObject({})).toEqual({});
  });
});

describe("object utilities - restoreObject", () => {
  test("should reject prototype pollution paths", () => {
    expect(() => restoreObject({ "__proto__.polluted": true })).toThrow("非法路径键");
    expect(() => restoreObject({ "constructor.prototype.polluted": true })).toThrow("非法路径键");
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  test("should restore flattened object", () => {
    const flatObj = { name: "zs", age: 12, "like.fruit": "apple", "like.test.blob": true };
    const result = restoreObject(flatObj);
    expect(result).toEqual({
      name: "zs",
      age: 12,
      like: { fruit: "apple", test: { blob: true } },
    });
  });

  test("should handle array values in nested path", () => {
    const flatObj = { "info.skills": ["js", "ts"] };
    const result = restoreObject(flatObj);
    expect(result).toEqual({ info: { skills: ["js", "ts"] } });
  });

  test("should handle null values", () => {
    const flatObj = { "info.education": null };
    const result = restoreObject(flatObj);
    expect(result).toEqual({ info: { education: null } });
  });
});

describe("object utilities - pick", () => {
  test("should safely pick prototype property names", () => {
    const source = JSON.parse('{"__proto__":{"polluted":true}}');
    const result = pick(source, ["__proto__"]);

    expect(Object.prototype.hasOwnProperty.call(result, "__proto__")).toBe(true);
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  test("should pick specified keys", () => {
    const obj = { name: "zs", age: 12, gender: "male", address: "beijing" };
    expect(pick(obj, ["name", "age"])).toEqual({ name: "zs", age: 12 });
  });

  test("should return empty object when no keys match", () => {
    const obj = { name: "zs", age: 12 };
    expect(pick(obj, ["nonexistent"])).toEqual({});
  });

  test("should handle single key", () => {
    const obj = { name: "zs", age: 12 };
    expect(pick(obj, ["name"])).toEqual({ name: "zs" });
  });
});

describe("object utilities - omit", () => {
  test("should omit specified keys", () => {
    const obj = { name: "zs", age: 12, gender: "male", address: "beijing" };
    expect(omit(obj, ["gender", "address"])).toEqual({ name: "zs", age: 12 });
  });

  test("should return full object when no keys to omit", () => {
    const obj = { name: "zs", age: 12 };
    expect(omit(obj, [])).toEqual({ name: "zs", age: 12 });
  });

  test("should handle omitting all keys", () => {
    const obj = { name: "zs" };
    expect(omit(obj, ["name"])).toEqual({});
  });
});

describe("object utilities - merge", () => {
  test("should reject prototype pollution keys", () => {
    expect(() => merge(JSON.parse('{"__proto__":{"polluted":true}}'))).toThrow("非法对象键");
    expect(() => merge(JSON.parse('{"constructor":{"prototype":{"polluted":true}}}'))).toThrow("非法对象键");
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  test("should merge two objects", () => {
    const obj1 = { a: { x: 1 }, b: 2 };
    const obj2 = { a: { y: 2 }, c: 3 };
    const result = merge(obj1, obj2);
    expect(result).toEqual({ a: { x: 1, y: 2 }, b: 2, c: 3 });
  });

  test("should merge multiple objects", () => {
    const result = merge({ a: 1 }, { b: 2 }, { c: 3 });
    expect(result).toEqual({ a: 1, b: 2, c: 3 });
  });

  test("should handle null/undefined objects", () => {
    const result = merge({ a: 1 }, null, { b: 2 }, undefined);
    expect(result).toEqual({ a: 1, b: 2 });
  });

  test("should handle nested object merging", () => {
    const obj1 = { settings: { theme: "dark", lang: "en" } };
    const obj2 = { settings: { fontSize: 14 } };
    const result = merge(obj1, obj2);
    expect(result).toEqual({ settings: { theme: "dark", lang: "en", fontSize: 14 } });
  });
});

describe("object utilities - getNestedValue", () => {
  test("should get nested value by path", () => {
    const obj = { a: { b: { c: [1, 2, 3] } } };
    expect(getNestedValue(obj, "a.b.c")).toEqual([1, 2, 3]);
  });

  test("should get array element by index", () => {
    const obj = { a: { b: { c: [1, 2, 3] } } };
    expect(getNestedValue(obj, "a.b.c.0")).toBe(1);
  });

  test("should return default value when path not found", () => {
    const obj = { a: { b: 1 } };
    expect(getNestedValue(obj, "a.c", "default")).toBe("default");
  });

  test("should return undefined when path not found and no default", () => {
    const obj = { a: { b: 1 } };
    expect(getNestedValue(obj, "a.c")).toBeUndefined();
  });

  test("should handle empty path", () => {
    const obj = { a: 1 };
    expect(getNestedValue(obj, "")).toBeUndefined();
  });
});

describe("object utilities - isEmpty", () => {
  test("should return true for empty object", () => {
    expect(isEmpty({})).toBe(true);
  });

  test("should return true for empty array", () => {
    expect(isEmpty([])).toBe(true);
  });

  test("should return true for null", () => {
    expect(isEmpty(null)).toBe(true);
  });

  test("should return true for undefined", () => {
    expect(isEmpty(undefined)).toBe(true);
  });

  test("should return false for non-empty object", () => {
    expect(isEmpty({ a: 1 })).toBe(false);
  });

  test("should return false for non-empty array", () => {
    expect(isEmpty([1, 2, 3])).toBe(false);
  });

  test("should return false for string", () => {
    expect(isEmpty("hello")).toBe(false);
  });
});
