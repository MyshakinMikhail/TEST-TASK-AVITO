export type Category = {
	id: number;
	name: CategoryNames;
	slug: CategorySlugs;
};

export type CategorySlugs = "auto" | "real_estate" | "electronics";

export type CategoryNames = "Авто" | "Недвижимость" | "Электроника";
