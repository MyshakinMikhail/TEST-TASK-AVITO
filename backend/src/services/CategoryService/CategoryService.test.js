import { beforeEach, describe, expect, it, vi } from "vitest";
import { Category } from "../../models";
import { CategoryService } from "./CategoryService";

vi.mock("../../models", () => ({
	Category: {
		findAll: vi.fn(),
	},
}));

describe("CategoryService", () => {
	beforeEach(() => {
		vi.clearAllMocks();
	});

	describe("getAllCategories", () => {
		it("should return categories from DB", async () => {
			const mockCategories = [
				{ id: 1, name: "Auto", slug: "auto" },
				{ id: 2, name: "Electronics", slug: "electronics" },
			];

			Category.findAll.mockResolvedValue(mockCategories);

			const result = await CategoryService.getAllCategories();

			expect(Category.findAll).toHaveBeenCalledWith({ where: {} });
			expect(result).toEqual(mockCategories);
		});

		it("should return empty array if no categories", async () => {
			Category.findAll.mockResolvedValue([]);

			const result = await CategoryService.getAllCategories();

			expect(result).toEqual([]);
		});

		it("should throw if DB request fails", async () => {
			Category.findAll.mockRejectedValue(new Error("DB error"));

			await expect(CategoryService.getAllCategories()).rejects.toThrow("DB error");
		});

		it("should call findAll once", async () => {
			Category.findAll.mockResolvedValue([]);

			await CategoryService.getAllCategories();

			expect(Category.findAll).toHaveBeenCalledTimes(1);
		});
	});
});
