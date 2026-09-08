import { describe, expect, test } from "@jest/globals";
import { generateUUID, generateString } from "../src/uuid";

describe("uuid utilities - generateUUID", () => {
  test("should generate a valid UUID format", () => {
    const uuid = generateUUID();
    expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  test("should generate unique UUIDs", () => {
    const uuid1 = generateUUID();
    const uuid2 = generateUUID();
    expect(uuid1).not.toBe(uuid2);
  });

  test("should use custom template", () => {
    const uuid = generateUUID("xxxx-xxxx");
    expect(uuid).toMatch(/^[0-9a-f]{4}-[0-9a-f]{4}$/);
  });

  test("should generate multiple UUIDs with same template", () => {
    const template = "xxxx";
    const uuid1 = generateUUID(template);
    const uuid2 = generateUUID(template);
    expect(uuid1).not.toBe(uuid2);
  });
});

describe("uuid utilities - generateString", () => {
  test("should generate string with default length 8", () => {
    const str = generateString();
    expect(str.length).toBe(8);
  });

  test("should generate string with custom length", () => {
    const str = generateString(16);
    expect(str.length).toBe(16);
  });

  test("should start with a letter", () => {
    const str = generateString();
    expect(str[0]).toMatch(/[A-Z]/);
  });

  test("should contain only alphanumeric characters", () => {
    const str = generateString(100);
    expect(str).toMatch(/^[A-Z0-9]+$/);
  });

  test("should generate unique strings", () => {
    const str1 = generateString();
    const str2 = generateString();
    expect(str1).not.toBe(str2);
  });

  test("should handle length of 1", () => {
    const str = generateString(1);
    expect(str.length).toBe(1);
    expect(str[0]).toMatch(/[A-Z]/);
  });

  test("should reject non-positive or fractional lengths", () => {
    expect(() => generateString(0)).toThrow("length");
    expect(() => generateString(1.5)).toThrow("length");
  });

  test("should handle large length", () => {
    const str = generateString(1000);
    expect(str.length).toBe(1000);
  });
});
