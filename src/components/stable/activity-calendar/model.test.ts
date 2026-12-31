import { describe, expect, test, vi } from "vitest";

import { buildActivityCalendarModel, toLocalDateKey } from "./model";

describe("activity calendar model", () => {
  test("uses the stable date snapshot supplied for the implicit range", () => {
    const model = buildActivityCalendarModel({
      data: [],
      implicitEndDate: "2026-08-31",
      levels: 5,
      weekStartsOn: 0,
      variant: "compact",
      formatMonth: () => "",
    });

    expect(model.endDate).toBe("2026-08-31");
  });

  test("keys a date by its local calendar day whatever the zone of the machine", () => {
    expect(toLocalDateKey(new Date(2026, 0, 2, 0, 30))).toBe("2026-01-02");
    expect(toLocalDateKey(new Date(2026, 0, 1, 20, 0))).toBe("2026-01-01");
    expect(toLocalDateKey(new Date(2026, 8, 5, 12, 0))).toBe("2026-09-05");
  });

  test.each([
    { timeZone: "Europe/Berlin", instant: "2026-01-01T23:30:00Z", localDay: "2026-01-02" },
    { timeZone: "America/New_York", instant: "2026-01-02T01:00:00Z", localDay: "2026-01-01" },
    { timeZone: "UTC", instant: "2026-01-01T23:30:00Z", localDay: "2026-01-01" },
  ])("keys $instant as $localDay for a reader in $timeZone", ({ timeZone, instant, localDay }) => {
    vi.stubEnv("TZ", timeZone);

    try {
      expect(toLocalDateKey(new Date(instant))).toBe(localDay);
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
