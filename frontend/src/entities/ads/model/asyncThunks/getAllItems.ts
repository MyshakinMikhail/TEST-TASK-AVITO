import { createAsyncThunk } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { api } from "../../../../shared/api";
import type { Ad } from "../../../../shared/types";

type GetAllItemsParams = {
	q?: string;
	limit?: number;
	skip?: number;
	categories?: string;
	needsRevision?: boolean;
	sortColumn?: string;
	sortDirection?: string;
};

type ResultType = {
	items: Ad[];
	total: number;
	message: string;
	isSuccess: boolean;
};

type RejectValue = {
	status?: number;
	message: string;
	isSuccess: boolean;
};

export const getAllItems = createAsyncThunk<
	ResultType,
	GetAllItemsParams,
	{ rejectValue: RejectValue }
>("getAllItems", async (params, { rejectWithValue }) => {
	try {
		// await new Promise(resolve => setTimeout(resolve, 1000)); // искусственная задержка

		const response = await api.get("/items", { params });
		return {
			items: response.data.ads.items,
			total: response.data.ads.total,
			message: response.data.message,
			isSuccess: response.status === 200,
		};
	} catch (error) {
		if (isAxiosError(error)) {
			return rejectWithValue({
				status: error.response?.status,
				message: error.response?.data?.message || "Ошибка при получении объявлений",
				isSuccess: false,
			});
		}
		return rejectWithValue({
			status: 500,
			message: "Неизвестная ошибка при получении всех объявлений",
			isSuccess: false,
		});
	}
});
