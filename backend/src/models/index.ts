import Ad from "./Ad";
import Category from "./Category";

Category.hasMany(Ad, {
	foreignKey: "categoryId",
	as: "ads",
});

Ad.belongsTo(Category, {
	foreignKey: "categoryId",
});

export { Ad, Category };
