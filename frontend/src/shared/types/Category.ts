export type Category = {
	id: number;
	name: CategoryNames;
	slug: CategorySlugs;
	createdAt: string;
	updatedAt: string;
};

export type CategorySlugs = "auto" | "real_estate" | "electronics";

export type CategoryNames = "Авто" | "Недвижимость" | "Электроника";
