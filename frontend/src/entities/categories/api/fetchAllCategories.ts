import { api } from "../../../shared/api";

export const fetchAllCategories = async () => {
	const response = await api.get("/categories");
	return response.data.categories;
};
