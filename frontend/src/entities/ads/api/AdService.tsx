import { api } from "../../../shared/api";
import type {
	AutoItemParams,
	ElectronicsItemParams,
	RealEstateItemParams,
} from "../../../shared/types";

type Props = {
	id?: number;
	categoryId?: number;
	title?: string;
	description?: string;
	price?: number;
	params?: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
};

export const AdService = {
	updateAd: async ({ id, categoryId, title, description, price, params }: Props) => {
		return await api.put(`/items/${id}`, {
			categoryId: categoryId,
			title: title,
			description: description,
			price: price,
			params: params,
		});
	},
};
