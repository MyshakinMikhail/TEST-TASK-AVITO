import type { Category } from "./Category";

type BaseAd = {
	id: number;
	categoryId: number;
	title: string;
	price: number;
	description?: string;
	needsRevision?: boolean; // !!!
	createdAt: string;
	updatedAt: string;
};

export type Ad =
	| (BaseAd & {
			category: Category & { slug: "auto" };
			params: AutoItemParams;
	  })
	| (BaseAd & {
			category: Category & { slug: "real_estate" };
			params: RealEstateItemParams;
	  })
	| (BaseAd & {
			category: Category & { slug: "electronics" };
			params: ElectronicsItemParams;
	  });

export type AutoItemParams = {
	brand?: string;
	model?: string;
	yearOfManufacture?: number;
	transmission?: "automatic" | "manual";
	mileage?: number;
	enginePower?: number;
};

export type RealEstateItemParams = {
	type?: "flat" | "house" | "room";
	address?: string;
	area?: number;
	floor?: number;
};

export type ElectronicsItemParams = {
	type?: "phone" | "laptop" | "misc";
	brand?: string;
	model?: string;
	condition?: "new" | "used";
	color?: string;
};
