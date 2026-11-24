import { afterEach, beforeEach, describe, expect, jest, test } from "@jest/globals";
import { downFile } from "../src/down";

describe("down utilities - downFile", () => {
  let clickedLinks: HTMLAnchorElement[];
  let clickSpy: any;

  beforeEach(() => {
    clickedLinks = [];
    clickSpy = jest.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clickedLinks.push(this);
    });
  });

  afterEach(() => {
    clickSpy.mockRestore();
    document.body.innerHTML = "";
  });

  test("should create download link for string content", () => {
    downFile("Hello World", "test.txt");

    expect(clickedLinks).toHaveLength(1);
    expect(clickedLinks[0].download).toBe("test.txt");
    expect(clickedLinks[0].style.display).toBe("none");
  });

  test("should normalize path separators and control characters in names", () => {
    downFile("content", "../private\nfile.txt");

    expect(clickedLinks[0].download).toBe(".._private_file.txt");
  });

  test("should create download link for ArrayBuffer content", () => {
    downFile(new ArrayBuffer(8), "test.bin");

    expect(clickedLinks[0].download).toBe("test.bin");
  });

  test("should set correct href with blob URL", () => {
    downFile("Test content", "test.txt", "text/plain");

    expect(clickedLinks[0].href).toContain("blob:");
  });

  test("should use custom mimeType", () => {
    downFile('{"name":"test"}', "test.json", "application/json");

    expect(clickedLinks[0].href).toContain("blob:");
  });

  test("should remove link after click", () => {
    let countDuringClick = -1;
    clickSpy.mockImplementation(function (this: HTMLAnchorElement) {
      clickedLinks.push(this);
      countDuringClick = document.querySelectorAll("a").length;
    });

    downFile("Test", "test.txt");

    expect(countDuringClick).toBe(1);
    expect(document.querySelectorAll("a").length).toBe(0);
  });
});
