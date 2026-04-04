import type { Request, Response } from "express";
import { AdService } from "../services";
import { checkAdParamsAndDescripton } from "../utils";

export const AdController = {
	getAllItems: async (req: Request, res: Response) => {
		const ads = await AdService.getAds(req.query);
		res.status(200).json({ ads, message: "Успешное получение объявлений" });
	},

	getItemById: async (req: Request, res: Response) => {
		const { id } = req.params;
		const ad = await AdService.getAdById(Number(id));
		if (!ad) {
			return res.status(404).json({ message: "Объявление с данным id не найден" });
		}

		const { empty, filled } = checkAdParamsAndDescripton(ad);

		res.status(200).json({
			ad,
			empty: empty,
			filled: filled,
			message: "Успешное получение объявления по id",
		});
	},
};
