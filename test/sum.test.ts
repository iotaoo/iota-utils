/*
 * @Description:
 * @FilePath: \iota-utils\test\sum.test.ts
 * @LastEditTime: 2023-03-21 17:02:28
 */
import { describe, expect, test } from "@jest/globals";
import { add } from "../src/main";

describe("sum module", () => {
  test("adds 1 + 2 to equal 3", () => {
    expect(add(1, 2)).toBe(3);
  });
});
