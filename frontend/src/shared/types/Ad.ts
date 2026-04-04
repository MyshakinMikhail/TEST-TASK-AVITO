import type { Category } from "./Category";

export type Ad =
	| {
			id: string;
			title: string;
			price: number;
			category: Category & { slug: "auto" };
			params: AutoItemParams;
			description?: string;
			createdAt: string;
			updatedAt: string;
	  }
	| {
			id: string;
			title: string;
			price: number;
			category: Category & { slug: "real_estate" };
			params: RealEstateItemParams;
			description: string;
			createdAt: string;
			updatedAt: string;
	  }
	| {
			id: string;
			title: string;
			price: number;
			category: Category & { slug: "electronics" };
			params: ElectronicsItemParams;
			description: string;
			createdAt: string;
			updatedAt: string;
	  };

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
