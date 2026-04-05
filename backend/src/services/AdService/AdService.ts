import { Op, OrderItem } from "sequelize";
import { Ad, Category } from "../../models";
import { AdAttributes } from "../../models/Ad";
import { ItemUpdateIn } from "../../types";
import { checkAdParamsAndDescripton } from "../../utils";

type paramsType = {
	q?: string; // +
	limit?: number; // +
	skip?: number; // +
	categories?: string; // +
	needsRevision?: string; // +
	sortColumn?: "title" | "createdAt"; // +
	sortDirection?: "ASC" | "DESC"; // +
};

export const AdService = {
	getAds: async (query: paramsType) => {
		const {
			q,
			limit = 20,
			skip = 0,
			needsRevision,
			categories,
			sortColumn = "title",
			sortDirection = "DESC",
		} = query;

		const where: any = {};

		if (q) {
			where.title = { [Op.iLike]: `%${q}%` };
		}

		if (categories) {
			const categorySlugs = categories.split(",");
			const allCategories = await Category.findAll({
				where: { slug: { [Op.in]: categorySlugs } },
			});
			const categoryIds = allCategories.map(c => c.id);
			where.categoryId = { [Op.in]: categoryIds };
		}

		const order: OrderItem[] = [[sortColumn, sortDirection]];

		let { rows, count } = await Ad.findAndCountAll({
			where,
			include: [
				{
					model: Category,
					as: "category",
					attributes: ["name", "slug"],
				},
			],
			order,
		});

		if (needsRevision === "true") {
			rows = rows.filter(ad => checkAdParamsAndDescripton(ad).empty.length !== 0);
			count = rows.length;
		}

		const paginatedRows = rows.slice(Number(skip), Number(skip) + Number(limit));

		const items = paginatedRows.map((ad: AdAttributes) => {
			return {
				id: ad.id,
				category: ad.category,
				title: ad.title,
				price: ad.price,
				needsRevision: checkAdParamsAndDescripton(ad).empty.length !== 0,
			};
		});

		return {
			items,
			total: count,
		};
	},

	getAdById: async (id: number) => {
		const ad = await Ad.findByPk(id, {
			include: [
				{
					model: Category,
					as: "category",
				},
			],
		});
		return ad;
	},
	updateAdById: async (id: number, data: ItemUpdateIn) => {
		let ad = await Ad.findByPk(id);
		if (!ad) return null;

		await ad.update({
			categoryId: data.categoryId,
			title: data.title,
			description: data.description,
			price: data.price,
			params: data.params,
		});

		return ad;
	},
};
