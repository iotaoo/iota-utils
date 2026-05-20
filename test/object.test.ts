import { describe, expect, test } from "@jest/globals";
import { flattenObject, unflattenObject } from "../src";

let obj = { name: "zs", age: 12, like: { fruit: "apply", test: { blob: true } } };
let unobj = { name: "zs", age: 12, "like.fruit": "apply", "like.test.blob": true };

describe("utools", () => {
  test("value is unobj", () => {
    expect(flattenObject(obj)).toStrictEqual(unobj);
  });
});

describe("utools", () => {
  test("value is unobj", () => {
    expect(unflattenObject(unobj)).toStrictEqual(obj);
  });
});
