import { createAsyncThunk } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { api } from "../../../../shared/api";
import type { Category } from "../../../../shared/types";

type ResultType = {
	categories: Category[];
	message: string;
	isSuccess: boolean;
};

type RejectValue = {
	status?: number;
	message: string;
	isSuccess: boolean;
};

export const getAllCategories = createAsyncThunk<ResultType, void, { rejectValue: RejectValue }>(
	"getAllCategories",
	async (_, { rejectWithValue }) => {
		try {
			// await new Promise(resolve => setTimeout(resolve, 1000)); // искусственная задержка

			const response = await api.get("/categories");
			return {
				categories: response.data.categories,
				message: response.data.message,
				isSuccess: response.status === 200 ? true : false,
			};
		} catch (error) {
			if (isAxiosError(error)) {
				return rejectWithValue({
					status: error.response?.status,
					message: error.response?.data.message || "Ошибка получения категорий",
					isSuccess: false,
				});
			}
			return rejectWithValue({
				status: 500,
				message: "Неизвестная ошибка при получении всех категорий",
				isSuccess: false,
			});
		}
	}
);
