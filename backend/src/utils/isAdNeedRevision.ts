import { AdAttributes } from "../models/Ad";
import { AutoItemParams, ElectronicsItemParams, RealEstateItemParams } from "../types/ad.types";

export function isAdNeedRevision(item: AdAttributes): boolean {
	const { category, params } = item;

	switch (category?.slug) {
		case "auto": {
			const p = params as AutoItemParams;
			return (
				!("brand" in p) ||
				!("model" in p) ||
				!("yearOfManufacture" in p) ||
				!("transmission" in p) ||
				!("mileage" in p) ||
				!("enginePower" in p)
			);
		}

		case "real-estate": {
			const p = params as RealEstateItemParams;
			return !("type" in p) || !("address" in p) || !("area" in p) || !("floor" in p);
		}

		case "electronics": {
			const p = params as ElectronicsItemParams;
			return (
				!("type" in p) ||
				!("brand" in p) ||
				!("model" in p) ||
				!("condition" in p) ||
				!("color" in p)
			);
		}

		default:
			return true;
	}
}
