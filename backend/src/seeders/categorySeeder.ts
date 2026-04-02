import Category from "../models/Category";

export const seedCategories = async () => {
	await Category.bulkCreate([
		{
			name: "Авто",
			slug: "auto",
		},
		{
			name: "Недвижимость",
			slug: "real-estate",
		},
		{
			name: "Электроника",
			slug: "electronics",
		},
	]);

	console.log("✅ Categories seeded");
};
