import { Op, OrderItem } from "sequelize";
import { Ad, Category } from "../models";
import { AdAttributes } from "../models/Ad";
import { isAdNeedRevision } from "../utils";

type paramsType = {
	q?: string; // +
	limit?: number; // +
	skip?: number; // +
	categories?: string; // +
	needsRevision?: boolean; // +
	sortColumn?: "title" | "createdAt"; // +
	sortDirection?: "ASC" | "DESC"; // +
};

export const AdService = {
	getAds: async (query: paramsType) => {
		const {
			q,
			limit = 10000,
			skip = 0,
			needsRevision,
			categories,
			sortColumn = "title",
			sortDirection = "ASC",
		} = query;

		const where: any = {};

		if (q) {
			where.title = { [Op.iLike]: `%${q}%` };
		}

		if (categories) {
			const categoryArray = categories.split(",");
			where.categorySlug = { [Op.in]: categoryArray };
		}

		const order: OrderItem[] = [[sortColumn, sortDirection]];

		let { rows, count } = await Ad.findAndCountAll({
			where,
			limit: Number(limit),
			offset: Number(skip),
			include: [
				{
					model: Category,
					as: "category",
					attributes: ["name", "slug"],
				},
			],
			order,
		});

		if (needsRevision) rows = rows.filter(ad => isAdNeedRevision(ad));

		const items = rows.map((ad: AdAttributes) => ({
			id: ad.id,
			category: ad.category?.slug,
			title: ad.title,
			price: ad.price,
			needsRevision: isAdNeedRevision(ad),
		}));

		return {
			items,
			total: count,
		};
	},
};
