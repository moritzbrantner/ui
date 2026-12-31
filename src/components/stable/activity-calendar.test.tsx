import { fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";

import { ActivityCalendar } from "./activity-calendar";

describe("activity calendar", () => {
  test("defers an implicit date range until after hydration", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-31T23:59:59Z"));
    const beforeMidnight = renderToString(<ActivityCalendar data={[]} variant="compact" />);
    vi.setSystemTime(new Date("2026-09-01T00:00:01Z"));
    const afterMidnight = renderToString(<ActivityCalendar data={[]} variant="compact" />);
    vi.useRealTimers();

    expect(beforeMidnight).toBe(afterMidnight);
    expect(beforeMidnight).toContain('aria-busy="true"');
    expect(beforeMidnight).not.toContain("data-date");
  });

  test.each([
    // 00:30 on 2 January in Berlin, still 1 January in UTC.
    { timeZone: "Europe/Berlin", now: "2026-01-01T23:30:00Z", today: "2026-01-02" },
    // 20:00 on 1 January in New York, already 2 January in UTC.
    { timeZone: "America/New_York", now: "2026-01-02T01:00:00Z", today: "2026-01-01" },
  ])(
    "ends an implicit date range on the reader's local day in $timeZone",
    ({ timeZone, now, today }) => {
      vi.stubEnv("TZ", timeZone);
      vi.useFakeTimers();
      vi.setSystemTime(new Date(now));

      try {
        const { container } = render(<ActivityCalendar data={[]} variant="compact" />);
        // The grid lists days weekday by weekday, so sort them to find the last one.
        const dates = Array.from(container.querySelectorAll("[data-date]"), (day) =>
          day.getAttribute("data-date"),
        ).sort();

        expect(dates).toHaveLength(91);
        expect(dates.at(-1)).toBe(today);
      } finally {
        vi.useRealTimers();
        vi.unstubAllEnvs();
      }
    },
  );

  test("renders a date-indexed intensity calendar with generic labels", () => {
    render(
      <ActivityCalendar
        data={[
          { date: "2026-08-03", value: 5 },
          { date: "2026-08-04", value: 10 },
        ]}
        startDate="2026-08-01"
        endDate="2026-08-14"
      />,
    );

    expect(screen.getByRole("grid", { name: "Activity calendar" })).toBeTruthy();
    expect(screen.getByText("Aug")).toBeTruthy();
    expect(screen.getByLabelText("5 activities on August 3, 2026").getAttribute("data-level")).toBe(
      "2",
    );
    expect(
      screen.getByLabelText("10 activities on August 4, 2026").getAttribute("data-level"),
    ).toBe("4");
  });

  test("combines duplicate dates before calculating intensity", () => {
    render(
      <ActivityCalendar
        data={[
          { date: "2026-08-03", value: 2 },
          { date: "2026-08-03", value: 3 },
        ]}
        startDate="2026-08-03"
        endDate="2026-08-03"
      />,
    );

    expect(screen.getByLabelText("5 activities on August 3, 2026")).toBeTruthy();
  });

  test("supports arrow-key navigation between days", () => {
    render(
      <ActivityCalendar
        data={[]}
        startDate="2026-08-01"
        endDate="2026-08-14"
        showMonthLabels={false}
        showWeekdayLabels={false}
      />,
    );

    const first = screen.getByLabelText("0 activities on August 3, 2026");
    const nextDay = screen.getByLabelText("0 activities on August 4, 2026");
    const nextWeek = screen.getByLabelText("0 activities on August 11, 2026");

    fireEvent.focus(first);
    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(document.activeElement).toBe(nextDay);

    fireEvent.keyDown(nextDay, { key: "ArrowRight" });
    expect(document.activeElement).toBe(nextWeek);
  });

  test("stops vertical navigation at weekday-row boundaries", () => {
    render(
      <ActivityCalendar
        data={[]}
        startDate="2026-08-01"
        endDate="2026-08-14"
        showMonthLabels={false}
        showWeekdayLabels={false}
      />,
    );

    const sunday = screen.getByLabelText("0 activities on August 2, 2026");
    const saturday = screen.getByLabelText("0 activities on August 8, 2026");

    sunday.focus();
    fireEvent.keyDown(sunday, { key: "ArrowUp" });
    expect(document.activeElement).toBe(sunday);

    saturday.focus();
    fireEvent.keyDown(saturday, { key: "ArrowDown" });
    expect(document.activeElement).toBe(saturday);
  });

  test("aligns ARIA rows with the visual weekday rows", () => {
    render(
      <ActivityCalendar
        data={[]}
        startDate="2026-08-01"
        endDate="2026-08-14"
        showMonthLabels={false}
        showWeekdayLabels={false}
      />,
    );

    const augustSecond = screen.getByLabelText("0 activities on August 2, 2026");
    const augustNinth = screen.getByLabelText("0 activities on August 9, 2026");
    const augustThird = screen.getByLabelText("0 activities on August 3, 2026");

    const sundayRow = augustSecond.closest('[role="row"]');

    expect(sundayRow?.contains(augustNinth)).toBe(true);
    expect(sundayRow?.contains(augustThird)).toBe(false);
    expect(screen.getAllByRole("row")).toHaveLength(7);
    expect(
      screen.getAllByRole("row").every((row) => within(row).getAllByRole("gridcell").length === 3),
    ).toBe(true);
  });

  test("moves between visual week columns in RTL direction", () => {
    render(
      <div dir="rtl">
        <ActivityCalendar
          data={[]}
          startDate="2026-08-01"
          endDate="2026-08-14"
          showMonthLabels={false}
          showWeekdayLabels={false}
        />
      </div>,
    );

    const currentWeek = screen.getByLabelText("0 activities on August 2, 2026");
    const visuallyLeftWeek = screen.getByLabelText("0 activities on August 9, 2026");

    fireEvent.focus(currentWeek);
    fireEvent.keyDown(currentWeek, { key: "ArrowLeft" });

    expect(document.activeElement).toBe(visuallyLeftWeek);
  });

  test("uses logical month-label spacing for RTL layouts", () => {
    render(
      <div dir="rtl">
        <ActivityCalendar data={[]} startDate="2026-08-01" endDate="2026-08-14" />
      </div>,
    );

    const monthLabels = document.querySelector('[data-slot="activity-calendar-months"]');
    const weekdayLabel = document.querySelector('[data-slot="activity-calendar-weekdays"] > div');

    expect(monthLabels?.className).toContain("ps-10");
    expect(monthLabels?.className).not.toContain("pl-10");
    expect(weekdayLabel?.className).toContain("pe-2");
    expect(weekdayLabel?.className).not.toContain("pr-2");
  });

  test("activates days without embedding product-specific activity semantics", () => {
    const onDayClick = vi.fn();

    render(
      <ActivityCalendar
        data={[{ date: "2026-08-03", value: 7, label: "Seven completed items" }]}
        startDate="2026-08-03"
        endDate="2026-08-03"
        onDayClick={onDayClick}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Seven completed items" }));

    expect(onDayClick).toHaveBeenCalledWith({
      date: "2026-08-03",
      value: 7,
      label: "Seven completed items",
    });
  });

  test("supports presentation variants and custom value formatting", () => {
    render(
      <ActivityCalendar
        data={[{ date: "2026-08-03", value: 1 }]}
        startDate="2026-08-03"
        endDate="2026-08-03"
        variant="compact"
        formatValue={(value) => `${value} contribution`}
      />,
    );

    expect(screen.getByLabelText("1 contribution on August 3, 2026")).toBeTruthy();
    expect(
      document.querySelector('[data-slot="activity-calendar"]')?.getAttribute("data-variant"),
    ).toBe("compact");
  });
});
