import { CATEGORY_PARAMS } from "../const";
import { AdAttributes } from "../models/Ad";

type ParamsCheckResult = {
	filled: string[];
	empty: string[];
};

export function checkAdParamsAndDescripton(item: AdAttributes): ParamsCheckResult {
	const { category, params } = item;

	if (!category?.slug || !params) {
		return { filled: [], empty: [] };
	}

	const requiredFields = CATEGORY_PARAMS[category.slug] || [];

	const filled: string[] = [];
	const empty: string[] = [];

	if (item.description === "") {
		empty.push("description");
	} else {
		filled.push("description");
	}

	const safeParams = params as Record<string, unknown>;

	for (const field of requiredFields) {
		const value = safeParams[field];

		if (value !== undefined && value !== null) {
			filled.push(field);
		} else {
			empty.push(field);
		}
	}

	return { filled, empty };
}
