import type { AutoItemParams, ElectronicsItemParams, RealEstateItemParams } from "./Ad";

export const isAutoParams = (
	params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams
): params is AutoItemParams => "brand" in params && "enginePower" in params;

export const isRealEstateParams = (
	params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams
): params is RealEstateItemParams => "address" in params && "area" in params;

export const isElectronicsParams = (
	params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams
): params is ElectronicsItemParams => "condition" in params;
