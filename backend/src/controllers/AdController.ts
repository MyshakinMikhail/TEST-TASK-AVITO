import type { Request, Response } from "express";
import { AdService } from "../services";

export const AdController = {
	getAllItems: async (req: Request, res: Response) => {
		const ads = await AdService.getAds();
		res.status(200).json({ ads: ads, message: "Успешное получение объявлений" });
	},
};
