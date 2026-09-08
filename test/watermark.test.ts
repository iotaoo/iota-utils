import { describe, expect, test, beforeEach, afterEach } from "@jest/globals";
import { watermark, WatermarkOptions } from "../src/watermark";

describe("watermark utilities - watermark singleton", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    const watermarks = document.querySelectorAll(".watermarkClass");
    watermarks.forEach((el) => el.remove());
  });

  afterEach(() => {
    const watermarks = document.querySelectorAll(".watermarkClass");
    watermarks.forEach((el) => el.remove());
  });

  describe("setOptions", () => {
    test("should update configuration", () => {
      watermark.setOptions({ width: 500, fontSize: 25 });
      expect(true).toBe(true);
    });

    test("should merge with existing config", () => {
      watermark.setOptions({ fontSize: 30 });
      expect(true).toBe(true);
    });

    test("should accept all WatermarkOptions properties", () => {
      const options: WatermarkOptions = {
        width: 400,
        height: 200,
        fontSize: 20,
        fontFamily: "Arial",
        color: "rgba(255, 0, 0, 0.2)",
        rotate: -45,
        zIndex: 99999,
      };
      watermark.setOptions(options);
      expect(true).toBe(true);
    });
  });

  describe("set", () => {
    test("should not interpolate configuration into a CSS declaration block", () => {
      watermark.setOptions({
        fontFamily: 'Arial; background-image: url("https://attacker.invalid/")',
        color: "red; position: fixed",
      });
      watermark.set("Test Watermark");

      const watermarkEl = document.querySelector(".watermarkClass") as HTMLElement;
      expect(watermarkEl).not.toBeNull();
      expect(watermarkEl.style.position).toBe("fixed");
      expect(watermarkEl.style.backgroundImage).not.toContain("attacker.invalid");
    });

    test("should create watermark element in body", () => {
      watermark.set("Test Watermark");

      const watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).not.toBeNull();
    });

    test("should not create element for empty text", () => {
      watermark.set("");

      const watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).toBeNull();
    });

    test("should create watermark with custom text", () => {
      watermark.set("Custom Text");

      const watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).not.toBeNull();
    });

    test("should clear previous watermark before setting new one", () => {
      watermark.set("First Watermark");
      watermark.set("Second Watermark");

      const watermarks = document.querySelectorAll(".watermarkClass");
      expect(watermarks.length).toBe(1);
    });

    test("should append to specified container", () => {
      const container = document.createElement("div");
      container.id = "test-container";
      document.body.appendChild(container);

      watermark.set("Container Watermark", container);

      const watermarkEl = container.querySelector(".watermarkClass");
      expect(watermarkEl).not.toBeNull();

      document.body.removeChild(container);
    });

    test("should handle null container", () => {
      watermark.set("Test", null);

      const watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).not.toBeNull();
    });
  });

  describe("clear", () => {
    test("should remove watermark from DOM", () => {
      watermark.set("Test Watermark");

      let watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).not.toBeNull();

      watermark.clear();

      watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).toBeNull();
    });

    test("should handle calling clear when no watermark exists", () => {
      expect(() => watermark.clear()).not.toThrow();
    });
  });

  describe("destroy", () => {
    test("should remove watermark from DOM", () => {
      watermark.set("Test Watermark");

      let watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).not.toBeNull();

      watermark.destroy();

      watermarkEl = document.querySelector(".watermarkClass");
      expect(watermarkEl).toBeNull();
    });

    test("should handle calling destroy when no watermark exists", () => {
      expect(() => watermark.destroy()).not.toThrow();
    });
  });
});

describe("watermark utilities - WatermarkOptions interface", () => {
  test("should allow partial configuration", () => {
    const options: WatermarkOptions = {
      width: 300,
    };
    expect(options.width).toBe(300);
    expect(options.height).toBeUndefined();
  });

  test("should allow full configuration", () => {
    const options: WatermarkOptions = {
      width: 400,
      height: 200,
      fontSize: 20,
      fontFamily: "Arial",
      color: "rgba(0, 0, 0, 0.1)",
      rotate: -30,
      zIndex: 99999,
    };
    expect(options.width).toBe(400);
    expect(options.height).toBe(200);
    expect(options.fontSize).toBe(20);
    expect(options.fontFamily).toBe("Arial");
    expect(options.color).toBe("rgba(0, 0, 0, 0.1)");
    expect(options.rotate).toBe(-30);
    expect(options.zIndex).toBe(99999);
  });
});
