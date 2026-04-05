import { Category } from "../../models";

export const CategoryService = {
	getAllCategories: async () => {
		const categories = await Category.findAll({ where: {} });
		return categories;
	},
};
