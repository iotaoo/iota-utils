import { describe, expect, test } from "@jest/globals";
import { downFile } from "../src/down";

describe("down utilities - downFile", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  test("should create download link for string content", () => {
    const content = "Hello World";
    downFile(content, "test.txt");

    const link = document.querySelector("a") as HTMLAnchorElement;
    expect(link).not.toBeNull();
    expect(link.download).toBe("test.txt");
    expect(link.style.display).toBe("none");
  });

  test("should normalize path separators and control characters in names", () => {
    downFile("content", "../private\nfile.txt");

    const link = document.querySelector("a") as HTMLAnchorElement;
    expect(link.download).toBe(".._private_file.txt");
  });

  test("should create download link for ArrayBuffer content", () => {
    const buffer = new ArrayBuffer(8);
    downFile(buffer, "test.bin");

    const link = document.querySelector("a") as HTMLAnchorElement;
    expect(link).not.toBeNull();
    expect(link.download).toBe("test.bin");
  });

  test("should set correct href with blob URL", () => {
    const content = "Test content";
    downFile(content, "test.txt", "text/plain");

    const link = document.querySelector("a") as HTMLAnchorElement;
    expect(link.href).toContain("blob:");
  });

  test("should use custom mimeType", () => {
    const content = '{"name":"test"}';
    downFile(content, "test.json", "application/json");

    const link = document.querySelector("a") as HTMLAnchorElement;
    expect(link.href).toContain("blob:");
  });

  test("should remove link after click", () => {
    const content = "Test";
    downFile(content, "test.txt");

    expect(document.querySelectorAll("a").length).toBe(1);

    const link = document.querySelector("a") as HTMLAnchorElement;
    link.click();

    expect(document.querySelectorAll("a").length).toBe(0);
  });
});
