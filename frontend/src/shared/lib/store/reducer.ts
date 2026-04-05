import { combineReducers } from "@reduxjs/toolkit";
import { adsReducer } from "../../../entities/ads/model/adsSlice";
import { currAdReducer } from "../../../entities/ads/model/currAdSlice";
import { categoriesReducer } from "../../../entities/categories/model/categoriesSlice";

export const rootReducer = combineReducers({
	ads: adsReducer,
	currAd: currAdReducer,
	categories: categoriesReducer,
});
