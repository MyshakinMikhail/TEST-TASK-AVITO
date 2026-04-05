import { createAsyncThunk } from "@reduxjs/toolkit";
import { isAxiosError } from "axios";
import { api } from "../../../../shared/api";
import type { Ad } from "../../../../shared/types";

type ResultType = {
	ad: Ad;
	empty: string[];
	filled: string[];
	message: string;
	isSuccess: boolean;
};

type RejectValue = {
	status?: number;
	message: string;
	isSuccess: boolean;
};

export const getItemById = createAsyncThunk<ResultType, number, { rejectValue: RejectValue }>(
	"getItemById",
	async (id, { rejectWithValue }) => {
		try {
			// await new Promise(resolve => setTimeout(resolve, 1000)); // искусственная задержка

			const response = await api.get(`/items/${id}`);
			return {
				ad: response.data.ad,
				empty: response.data.empty,
				filled: response.data.filled,
				message: response.data.message,
				isSuccess: response.status === 200,
			};
		} catch (error) {
			if (isAxiosError(error)) {
				return rejectWithValue({
					status: error.response?.status,
					message: error.response?.data?.message || "Ошибка при получении объявления",
					isSuccess: false,
				});
			}
			return rejectWithValue({
				status: 500,
				message: "Неизвестная ошибка при получении объявления",
				isSuccess: false,
			});
		}
	}
);
