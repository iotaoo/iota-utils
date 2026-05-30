import { describe, expect, test } from "@jest/globals";
import { formatStr, templateReplace, decodeParams, encodeParams } from "../src/string";

describe("string utilities - formatStr", () => {
  test("should replace %u placeholder", () => {
    expect(formatStr("Hello %u", "World")).toBe("Hello World");
  });

  test("should handle multiple placeholders", () => {
    expect(formatStr("a%ub%u", "x")).toBe("axb%u");
  });
});

describe("string utilities - templateReplace", () => {
  test("should replace template placeholders", () => {
    const result = templateReplace("Hello ((name)), you are ((age)", {
      name: "John",
      age: "25",
    });
    expect(result).toBe("Hello John, you are 25");
  });

  test("should keep placeholder if key not found", () => {
    const result = templateReplace("Hello ((name)), you are ((age))", {
      name: "John",
    });
    expect(result).toBe("Hello John, you are ((age))");
  });

  test("should replace empty string for undefined values", () => {
    const result = templateReplace("Value: ((val))", { val: undefined });
    expect(result).toBe("Value: ");
  });

  test("should use custom regex", () => {
    const result = templateReplace(
      "Hello {{name}}",
      { name: "World" },
      /\{\{(\w+)\}\}/g
    );
    expect(result).toBe("Hello World");
  });

  test("should throw error for non-string first argument", () => {
    expect(() => {
      templateReplace(123 as any, {});
    }).toThrow("First argument must be a string.");
  });

  test("should throw error for non-object second argument", () => {
    expect(() => {
      templateReplace("test", "not an object" as any);
    }).toThrow("Second argument must be a non-null object.");
  });
});

describe("string utilities - decodeParams", () => {
  test("should decode query string to object", () => {
    const result = decodeParams("name=zhangsan&age=12&sex=1");
    expect(result).toEqual({
      name: "zhangsan",
      age: "12",
      sex: "1",
    });
  });

  test("should handle single parameter", () => {
    const result = decodeParams("name=test");
    expect(result).toEqual({ name: "test" });
  });

  test("should handle empty string", () => {
    const result = decodeParams("");
    expect(result).toEqual({});
  });

  test("should handle URL encoded values", () => {
    const result = decodeParams("name=hello%20world");
    expect(result).toEqual({ name: "hello world" });
  });
});

describe("string utilities - encodeParams", () => {
  test("should encode object to query string", () => {
    const result = encodeParams({ name: "zhangsan", age: "12" });
    expect(result).toMatch(/^\?/);
    expect(result).toContain("name=zhangsan");
    expect(result).toContain("age=12");
  });

  test("should handle single parameter", () => {
    const result = encodeParams({ name: "test" });
    expect(result).toBe("?name=test");
  });

  test("should encode array values", () => {
    const result = encodeParams({ names: ["a", "b"] });
    expect(result).toContain("names=a");
    expect(result).toContain("names=b");
  });
});
