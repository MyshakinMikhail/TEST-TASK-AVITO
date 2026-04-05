import { describe, expect, it } from "vitest";
import { checkAdParamsAndDescripton } from "./checkAdParamsAndDescripton";

describe("checkAdParamsAndDescripton", () => {
	const baseItem = {
		id: 1,
		categoryId: 1,
		title: "Test",
		price: 100,
	};

	it("returns empty arrays if category.slug is missing", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			category: {},
			params: {},
		});

		expect(result).toEqual({ filled: [], empty: [] });
	});

	it("returns empty arrays if params is missing", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			category: { slug: "auto" },
			params: null,
		});

		expect(result).toEqual({ filled: [], empty: [] });
	});

	it("adds description to empty if it is empty string", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "",
			category: { slug: "auto" },
			params: {},
		});

		expect(result.empty).toContain("description");
	});

	it("all required fields are empty", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "ok",
			category: { slug: "auto" },
			params: {},
		});

		expect(result.filled).toEqual([]);
		expect(result.empty).toEqual(
			expect.arrayContaining([
				"brand",
				"model",
				"yearOfManufacture",
				"transmission",
				"mileage",
				"enginePower",
			])
		);
	});

	it("partially filled params", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "ok",
			category: { slug: "auto" },
			params: {
				brand: "BMW",
				model: "X5",
				mileage: 100000,
			},
		});

		expect(result.filled).toEqual(expect.arrayContaining(["brand", "model", "mileage"]));

		expect(result.empty).toEqual(
			expect.arrayContaining(["yearOfManufacture", "transmission", "enginePower"])
		);
	});

	it("all params filled", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "full",
			category: { slug: "auto" },
			params: {
				brand: "BMW",
				model: "X5",
				yearOfManufacture: 2020,
				transmission: "auto",
				mileage: 50000,
				enginePower: 300,
			},
		});

		expect(result.empty).toEqual([]);
		expect(result.filled.length).toBe(6);
	});

	it("null and undefined values are treated as empty", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "ok",
			category: { slug: "auto" },
			params: {
				brand: null,
				model: undefined,
				yearOfManufacture: 2020,
			},
		});

		expect(result.empty).toEqual(expect.arrayContaining(["brand", "model"]));

		expect(result.filled).toContain("yearOfManufacture");
	});

	it("unknown category returns empty lists", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "ok",
			category: { slug: "unknown" },
			params: { any: "value" },
		});

		expect(result).toEqual({ filled: [], empty: [] });
	});

	it("description not empty is not added to empty", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "hello",
			category: { slug: "electronics" },
			params: {},
		});

		expect(result.empty).not.toContain("description");
	});

	it("works with electronics category", () => {
		const result = checkAdParamsAndDescripton({
			...baseItem,
			description: "ok",
			category: { slug: "electronics" },
			params: {
				type: "phone",
				brand: "Apple",
				model: "iPhone",
			},
		});

		expect(result.filled).toEqual(expect.arrayContaining(["type", "brand", "model"]));

		expect(result.empty).toEqual(expect.arrayContaining(["condition", "color"]));
	});
});
