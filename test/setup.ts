import { jest } from "@jest/globals";

// jsdom 未实现这些浏览器 API，这里提供最小可用的 mock。
// 真实浏览器行为由各模块自己的测试覆盖。

Object.defineProperty(URL, "createObjectURL", {
  value: jest.fn(() => "blob:mock-url"),
  writable: true,
  configurable: true,
});

Object.defineProperty(URL, "revokeObjectURL", {
  value: jest.fn(),
  writable: true,
  configurable: true,
});

Object.defineProperty(document, "execCommand", {
  value: jest.fn(() => true),
  writable: true,
  configurable: true,
});

Object.defineProperty(window, "isSecureContext", {
  value: true,
  writable: true,
  configurable: true,
});

const mockCanvasContext = {
  translate: jest.fn(),
  rotate: jest.fn(),
  fillText: jest.fn(),
  clearRect: jest.fn(),
  font: "",
  fillStyle: "",
  textAlign: "",
  textBaseline: "",
};

HTMLCanvasElement.prototype.getContext = jest.fn(() => mockCanvasContext) as any;
HTMLCanvasElement.prototype.toDataURL = jest.fn(() => "data:image/png;base64,mock") as any;
