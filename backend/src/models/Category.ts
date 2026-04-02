import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../db";

export interface CategoryAttributes {
	id: number;
	name: string;
	slug: string;
}

type CategoryCreationAttributes = Optional<CategoryAttributes, "id">;

class Category
	extends Model<CategoryAttributes, CategoryCreationAttributes>
	implements CategoryAttributes
{
	declare id: number;
	declare name: string;
	declare slug: string;
}

Category.init(
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		name: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		slug: {
			type: DataTypes.STRING,
			allowNull: false,
		},
	},
	{
		sequelize,
		tableName: "categories",
		modelName: "Category",
		timestamps: true,
	}
);

export default Category;
