import type { Request, Response } from "express";
import { AdService } from "../services";

export const AdController = {
	getAllItems: async (req: Request, res: Response) => {
		// const { q, limit, skip, needsRevision, sortColumn, sortDirection } = req.query;

		const ads = await AdService.getAds(req.query);
		res.status(200).json({ ads: ads, message: "Успешное получение объявлений" });
	},
};
