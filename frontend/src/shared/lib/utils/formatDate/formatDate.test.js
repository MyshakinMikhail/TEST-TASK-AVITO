import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
	it("should return 'Дата не сохранена' if input is undefined", () => {
		expect(formatDate(undefined)).toBe("Дата не сохранена");
	});

	it("should return 'Дата некорректна' if input is invalid", () => {
		expect(formatDate("invalid-date")).toBe("Дата некорректна");
	});

	it("should format valid ISO date correctly", () => {
		const isoDate = "2026-04-05T12:34:00Z";
		const result = formatDate(isoDate);

		expect(result).toMatch(/\d{1,2} \D+ \d{2}:\d{2}/);
	});

	it("should include leading zeros in hours and minutes", () => {
		const isoDate = "2026-04-05T03:05:00Z";
		const result = formatDate(isoDate);

		expect(result).toMatch(/\d{1,2} \D+ 0[0-9]:0[0-9]/);
	});

	it("should format month names correctly", () => {
		const isoDate = "2026-12-25T15:45:00Z";
		const result = formatDate(isoDate);

		expect(result).toContain("декабря");
		expect(result).toMatch(/\d{1,2} \D+ \d{2}:\d{2}/);
	});
});
