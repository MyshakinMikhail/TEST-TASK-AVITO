import { seedAds } from "./adSeeder";
import { seedCategories } from "./categorySeeder";

export const seedAll = async () => {
	await seedCategories();
	await seedAds();
};

export const clearAll = async () => {
	const { default: sequelize } = await import("../db/sequelize");

	const models = Object.values(sequelize.models);

	for (const model of models) {
		await model.destroy({
			where: {},
			truncate: true,
			cascade: true,
			restartIdentity: true,
		});
	}

	console.log("🧹 All data cleared");
};

export const clearAndCreateAllData = async () => {
	await clearAll();
	await seedAll();
};

export default { clearAndCreateAllData, seedAll, clearAll };
