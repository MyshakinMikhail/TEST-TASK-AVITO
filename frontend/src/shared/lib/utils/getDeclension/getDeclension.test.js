import { describe, expect, it } from "vitest";
import { getDeclension } from "./getDeclension";

describe("getDeclension", () => {
	it("should return 'объявление' for 1", () => {
		expect(getDeclension(1)).toBe("объявление");
	});

	it("should return 'объявления' for 2, 3, 4", () => {
		expect(getDeclension(2)).toBe("объявления");
		expect(getDeclension(3)).toBe("объявления");
		expect(getDeclension(4)).toBe("объявления");
	});

	it("should return 'объявлений' for 0 and 5–20", () => {
		expect(getDeclension(0)).toBe("объявлений");
		expect(getDeclension(5)).toBe("объявлений");
		expect(getDeclension(6)).toBe("объявлений");
		expect(getDeclension(10)).toBe("объявлений");
		expect(getDeclension(11)).toBe("объявлений");
		expect(getDeclension(15)).toBe("объявлений");
		expect(getDeclension(19)).toBe("объявлений");
		expect(getDeclension(20)).toBe("объявлений");
	});

	it("should handle numbers ending with 1 but not 11", () => {
		expect(getDeclension(21)).toBe("объявление");
		expect(getDeclension(31)).toBe("объявление");
	});

	it("should handle numbers ending with 2,3,4 but not 12-14", () => {
		expect(getDeclension(22)).toBe("объявления");
		expect(getDeclension(23)).toBe("объявления");
		expect(getDeclension(24)).toBe("объявления");
		expect(getDeclension(32)).toBe("объявления");
		expect(getDeclension(33)).toBe("объявления");
		expect(getDeclension(34)).toBe("объявления");
	});

	it("should return 'объявлений' for numbers ending with 5-9 or 0", () => {
		expect(getDeclension(25)).toBe("объявлений");
		expect(getDeclension(26)).toBe("объявлений");
		expect(getDeclension(30)).toBe("объявлений");
		expect(getDeclension(111)).toBe("объявлений");
		expect(getDeclension(112)).toBe("объявлений");
		expect(getDeclension(115)).toBe("объявлений");
	});
});
