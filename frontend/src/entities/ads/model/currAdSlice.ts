import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Ad } from "../../../shared/types";
import { getItemById } from "./asyncThunks";

type initialStateType = {
	item: Ad | null;
	emptyParams: string[];
	filledParams: string[];
	loading: boolean;
	error: string | null;
};

const initialState: initialStateType = {
	item: null,
	emptyParams: [],
	filledParams: [],
	loading: false,
	error: null,
};

const currAdSlice = createSlice({
	name: "currAd",
	initialState,
	reducers: {
		updateAd: (state, action: PayloadAction<{ item: Ad }>) => {
			if (action.payload.item) {
				state.item = action.payload.item;
			}
		},
	},
	extraReducers: builder => {
		builder.addCase(getItemById.pending, state => {
			state.loading = true;
			state.error = null;
		});
		builder.addCase(getItemById.fulfilled, (state, action) => {
			console.log("updateOne");
			state.loading = false;
			state.item = action.payload.ad;
			state.filledParams = action.payload.filled;
			state.emptyParams = action.payload.empty;
		});
		builder.addCase(getItemById.rejected, (state, action) => {
			state.loading = false;
			state.error =
				"Ошибка со статусом " +
				String(action.payload?.status) +
				": " +
				action.payload?.message;
		});
	},
});

export const {} = currAdSlice.actions;
export const currAdReducer = currAdSlice.reducer;
