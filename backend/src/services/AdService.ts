import { Ad } from "../models";

export const AdService = {
	getAds: async () => {
		const ads = await Ad.findAll({ where: {} });
		return ads;
	},
};
