import { DataTypes, Model, Optional } from "sequelize";
import type { AutoItemParams, ElectronicsItemParams, RealEstateItemParams } from "../types";
import sequelize from "./../db/sequelize";
import { CategoryAttributes } from "./Category";

export interface AdAttributes {
	id: number;
	categoryId: number;
	title: string;
	description: string;
	price: number;
	params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;
	category?: CategoryAttributes;
}

type AdCreationAttributes = Optional<AdAttributes, "id">;

class Ad extends Model<AdAttributes, AdCreationAttributes> implements AdAttributes {
	declare id: number;
	declare categoryId: number;
	declare title: string;
	declare description: string;
	declare price: number;
	declare params: AutoItemParams | RealEstateItemParams | ElectronicsItemParams;

	declare category: CategoryAttributes;
}

Ad.init(
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		categoryId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		title: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		description: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		price: {
			type: DataTypes.INTEGER,
			allowNull: false,
			validate: {
				min: 0,
			},
		},
		params: {
			type: DataTypes.JSONB,
			allowNull: false,
		},
	},
	{
		sequelize,
		tableName: "ad",
		modelName: "Ad",
		timestamps: true,
	}
);

export default Ad;
