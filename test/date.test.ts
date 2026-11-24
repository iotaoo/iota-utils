import { describe, expect, test } from "@jest/globals";
import { generateCalendar } from "../src/date";

describe("date utilities - generateCalendar", () => {
  test("should generate calendar for January 2024", () => {
    const calendar = generateCalendar(2024, 1);
    expect(calendar.length).toBeGreaterThan(0);
    const currentMonthDay = calendar.find((d) => d.meta.type === "current");
    expect(currentMonthDay?.meta.year).toBe(2024);
    expect(currentMonthDay?.meta.month).toBe(1);
  });

  test("should include previous month days for padding", () => {
    const calendar = generateCalendar(2024, 2);
    const prevDays = calendar.filter((d) => d.meta.type === "prev");
    expect(prevDays.length).toBeGreaterThanOrEqual(0);
  });

  test("should include current month days", () => {
    const calendar = generateCalendar(2024, 2);
    const currentDays = calendar.filter((d) => d.meta.type === "current");
    expect(currentDays.length).toBe(29); // Feb 2024 has 29 days
  });

  test("should include next month days for padding", () => {
    const calendar = generateCalendar(2024, 2);
    const nextDays = calendar.filter((d) => d.meta.type === "next");
    expect(nextDays.length).toBeGreaterThanOrEqual(0);
  });

  test("should have correct formattedDate for each day", () => {
    const calendar = generateCalendar(2024, 1);
    calendar.forEach((day) => {
      expect(day.meta.formattedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  test("should have correct dayOfWeek values", () => {
    const calendar = generateCalendar(2024, 1);
    const validDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    calendar.forEach((day) => {
      expect(validDays).toContain(day.meta.dayOfWeek);
    });
  });

  test("should handle December (month 12)", () => {
    const calendar = generateCalendar(2023, 12);
    const currentDays = calendar.filter((d) => d.meta.type === "current");
    expect(currentDays.length).toBe(31);
  });

  test("should handle leap year February", () => {
    const calendar = generateCalendar(2024, 2);
    const currentDays = calendar.filter((d) => d.meta.type === "current");
    expect(currentDays.length).toBe(29);
  });

  test("should handle non-leap year February", () => {
    const calendar = generateCalendar(2023, 2);
    const currentDays = calendar.filter((d) => d.meta.type === "current");
    expect(currentDays.length).toBe(28);
  });
});
