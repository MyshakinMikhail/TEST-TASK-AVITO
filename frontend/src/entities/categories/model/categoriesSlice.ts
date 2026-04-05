import { createSlice } from "@reduxjs/toolkit";
import type { Category } from "../../../shared/types";
import { getAllCategories } from "./asyncThunks";

type InitialStateType = {
	categories: Category[];
	loadingCategories: boolean;
	errorCategories: string | null;
};

const initialState: InitialStateType = {
	categories: [],
	loadingCategories: false,
	errorCategories: null,
};

const categorySlice = createSlice({
	name: "categoryReducer",
	initialState,
	reducers: {},
	extraReducers: buider => {
		buider.addCase(getAllCategories.pending, state => {
			state.loadingCategories = true;
			state.errorCategories = null;
		});
		buider.addCase(getAllCategories.fulfilled, (state, action) => {
			state.loadingCategories = false;
			state.categories = action.payload.categories;
			state.errorCategories = null;
		});
		buider.addCase(getAllCategories.rejected, (state, action) => {
			state.loadingCategories = false;
			state.errorCategories =
				"Ошибка с кодом " +
					String(action.payload?.status) +
					": " +
					action.payload?.message || "Неизвестная ошибка при получении категорий";
		});
	},
});

export const {} = categorySlice.actions;
export const categoriesReducer = categorySlice.reducer;
