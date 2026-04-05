import { beforeEach, describe, expect, it, vi } from "vitest";
import { Ad, Category } from "../../models";
import { checkAdParamsAndDescripton } from "../../utils";
import { AdService } from "./AdService";

vi.mock("../../models", () => ({
	Ad: {
		findAndCountAll: vi.fn(),
		findByPk: vi.fn(),
	},
	Category: {
		findAll: vi.fn(),
	},
}));

vi.mock("../../utils", () => ({
	checkAdParamsAndDescripton: vi.fn(),
}));

describe("AdService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getAds", () => {
		it("should return ads without filters", async () => {
			Ad.findAndCountAll.mockResolvedValue({
				rows: [{ id: 1, title: "Test", price: 100, category: {} }],
				count: 1,
			});

			checkAdParamsAndDescripton.mockReturnValue({ empty: [] });

			const result = await AdService.getAds({});

			expect(Ad.findAndCountAll).toHaveBeenCalled();
			expect(result.total).toBe(1);
			expect(result.items.length).toBe(1);
		});

		it("should apply search filter (q)", async () => {
			Ad.findAndCountAll.mockResolvedValue({ rows: [], count: 0 });

			await AdService.getAds({ q: "bmw" });

			const callArgs = Ad.findAndCountAll.mock.calls[0][0];
			expect(callArgs.where.title).toBeDefined();
		});

		it("should filter by categories", async () => {
			Category.findAll.mockResolvedValue([{ id: 1 }, { id: 2 }]);

			Ad.findAndCountAll.mockResolvedValue({ rows: [], count: 0 });

			await AdService.getAds({ categories: "auto,electronics" });

			expect(Category.findAll).toHaveBeenCalled();

			const callArgs = Ad.findAndCountAll.mock.calls[0][0];
			expect(callArgs.where.categoryId).toBeDefined();
		});

		it("should apply sorting", async () => {
			Ad.findAndCountAll.mockResolvedValue({ rows: [], count: 0 });

			await AdService.getAds({
				sortColumn: "createdAt",
				sortDirection: "ASC",
			});

			const callArgs = Ad.findAndCountAll.mock.calls[0][0];
			expect(callArgs.order).toEqual([["createdAt", "ASC"]]);
		});

		it("should filter by needsRevision", async () => {
			const ads = [
				{ id: 1, title: "A", price: 1, category: {} },
				{ id: 2, title: "B", price: 2, category: {} },
			];

			Ad.findAndCountAll.mockResolvedValue({
				rows: ads,
				count: 2,
			});

			checkAdParamsAndDescripton
				.mockReturnValueOnce({ empty: [] })
				.mockReturnValueOnce({ empty: ["field"] });

			const result = await AdService.getAds({ needsRevision: "true" });

			expect(result.total).toBe(1);
			expect(result.items.length).toBe(1);
		});

		it("should apply pagination", async () => {
			const ads = Array.from({ length: 10 }, (_, i) => ({
				id: i,
				title: `Ad ${i}`,
				price: i,
				category: {},
			}));

			Ad.findAndCountAll.mockResolvedValue({
				rows: ads,
				count: 10,
			});

			checkAdParamsAndDescripton.mockReturnValue({ empty: [] });

			const result = await AdService.getAds({
				limit: 5,
				skip: 2,
			});

			expect(result.items.length).toBe(5);
			expect(result.items[0].id).toBe(2);
		});

		it("should map needsRevision correctly", async () => {
			Ad.findAndCountAll.mockResolvedValue({
				rows: [{ id: 1, title: "A", price: 1, category: {} }],
				count: 1,
			});

			checkAdParamsAndDescripton.mockReturnValue({ empty: ["field"] });

			const result = await AdService.getAds({});

			expect(result.items[0].needsRevision).toBe(true);
		});
	});

	describe("getAdById", () => {
		it("should return ad by id", async () => {
			const ad = { id: 1 };

			Ad.findByPk.mockResolvedValue(ad);

			const result = await AdService.getAdById(1);

			expect(Ad.findByPk).toHaveBeenCalledWith(1, expect.any(Object));
			expect(result).toBe(ad);
		});

		it("should return null if ad not found", async () => {
			Ad.findByPk.mockResolvedValue(null);

			const result = await AdService.getAdById(999);

			expect(result).toBeNull();
		});
	});

	describe("updateAdById", () => {
		it("should update ad", async () => {
			const updateMock = vi.fn();

			const ad = {
				update: updateMock,
			};

			Ad.findByPk.mockResolvedValue(ad);

			const data = {
				categoryId: 1,
				title: "New",
				description: "Desc",
				price: 100,
				params: {},
			};

			const result = await AdService.updateAdById(1, data);

			expect(updateMock).toHaveBeenCalledWith(data);
			expect(result).toBe(ad);
		});

		it("should return null if ad not found", async () => {
			Ad.findByPk.mockResolvedValue(null);

			const result = await AdService.updateAdById(1, {});

			expect(result).toBeNull();
		});
	});
});
