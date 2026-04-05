import { combineReducers } from "@reduxjs/toolkit";
import { adsReducer } from "../../../entities/ads/model/slices/adsSlice/adsSlice";
import { currAdReducer } from "../../../entities/ads/model/slices/currAdSlice/currAdSlice";
import { categoriesReducer } from "../../../entities/categories/model/categoriesSlice";

export const rootReducer = combineReducers({
	ads: adsReducer,
	currAd: currAdReducer,
	categories: categoriesReducer,
});
