import { createSlice } from "@reduxjs/toolkit";
import type { Ad } from "../../../shared/types/Ad";
import { getAllItems } from "./asyncThunks";

type InitialStateType = {
	items: Ad[];
	total: number;
	loading: boolean;
	error: string | null;
};

const initialState: InitialStateType = {
	items: [],
	total: 0,
	loading: false,
	error: null,
};

const adsSlice = createSlice({
	name: "adsReducer",
	initialState,
	reducers: {
		updateAd: () => {},
	},
	extraReducers: buider => {
		buider.addCase(getAllItems.pending, state => {
			state.loading = true;
			state.error = null;
		});
		buider.addCase(getAllItems.fulfilled, (state, action) => {
			console.log("updateAll");
			state.loading = false;
			state.items = action.payload.items;
			state.total = action.payload.total;
			state.error = null;
		});
		buider.addCase(getAllItems.rejected, (state, action) => {
			console.log("actino", action.payload);
			state.loading = false;
			state.error =
				"Ошибка с кодом " +
					String(action.payload?.status) +
					": " +
					action.payload?.message || "Неизвестная ошибка при получении объявлений";
		});
	},
});

export const { updateAd } = adsSlice.actions;
export const adsReducer = adsSlice.reducer;
