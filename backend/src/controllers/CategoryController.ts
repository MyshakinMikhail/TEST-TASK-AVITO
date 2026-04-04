import type { Request, Response } from "express";
import { CategoryService } from "../services";

export const CategoryController = {
	getCategories: async (req: Request, res: Response) => {
		const categories = await CategoryService.getAllCategories();
		res.status(200).json({ categories, message: "Категории успешно получены" });
	},
};
