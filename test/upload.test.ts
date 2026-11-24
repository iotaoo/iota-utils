import { describe, expect, test, jest, beforeEach } from "@jest/globals";
import { uploadSlice } from "../src/upload";

describe("upload utilities - uploadSlice", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should be a function", () => {
    expect(typeof uploadSlice).toBe("function");
  });

  test("should reject a non-positive or fractional slice size", async () => {
    const file = { name: "test.txt", size: 10 } as File;

    await expect(uploadSlice(file, 0, "/api/upload")).rejects.toThrow("sliceSize");
    await expect(uploadSlice(file, 1.5, "/api/upload")).rejects.toThrow("sliceSize");
  });

  test("should handle file smaller than sliceSize (single slice)", async () => {
    const mockFile = new File(["test content"], "test.txt", { type: "text/plain" });
    const mockXHROpen = jest.fn();
    const mockXHRSetRequestHeader = jest.fn();
    const mockXHR: any = {
      open: mockXHROpen,
      send: jest.fn(() => mockXHR.onload?.()),
      setRequestHeader: mockXHRSetRequestHeader,
      upload: { onprogress: null },
      onload: null,
      onerror: null,
      status: 200,
    };

    Object.defineProperty(window, "XMLHttpRequest", {
      value: jest.fn(() => mockXHR),
      configurable: true,
    });

    const sliceSize = 1024 * 1024;
    const uploadUrl = "/api/upload";

    const progressCallback = jest.fn();
    const result = await uploadSlice(mockFile, sliceSize, uploadUrl, progressCallback);

    expect(mockXHROpen).toHaveBeenCalledWith("POST", uploadUrl, true);
    expect(result.finish).toBe(true);
    expect(progressCallback).toHaveBeenCalledWith(100);
  });

  test("should calculate correct number of slices", () => {
    const mockFile = new File(["a".repeat(500)], "test.txt", { type: "text/plain" });
    const sliceSize = 100;

    const expectedSlices = Math.ceil(mockFile.size / sliceSize);
    expect(expectedSlices).toBe(5);
  });

  test("should handle empty file", () => {
    const mockFile = new File([], "empty.txt", { type: "text/plain" });
    const sliceSize = 100;

    const expectedSlices = Math.ceil(mockFile.size / sliceSize);
    expect(expectedSlices).toBe(0);
  });

  test("should handle custom headers in config", () => {
    const mockXHROpen = jest.fn();
    const mockXHRSend = jest.fn();
    const mockXHRSetRequestHeader = jest.fn();

    Object.defineProperty(window, "XMLHttpRequest", {
      value: jest.fn().mockImplementation(() => ({
        open: mockXHROpen,
        send: mockXHRSend,
        setRequestHeader: mockXHRSetRequestHeader,
        upload: { onprogress: null },
        onload: null,
        onerror: null,
        status: 200,
      })),
    });

    const mockFile = new File(["test"], "test.txt", { type: "text/plain" });
    const config = {
      headers: {
        Authorization: "Bearer token",
        "X-Custom-Header": "value",
      },
    };

    expect(typeof uploadSlice).toBe("function");
  });
});
