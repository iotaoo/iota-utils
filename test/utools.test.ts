import { describe, expect, test } from "@jest/globals";
import { getTypeof } from "../src/main";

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
