import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const sequelize = new Sequelize({
	database: process.env.DB_NAME,
	username: process.env.DB_USER,
	password: String(process.env.DB_PASSWORD || ""),
	host: process.env.DB_HOST,
	port: parseInt(process.env.DB_PORT || "5432"),
	dialect: "postgres",
	logging: false,
});

export default sequelize;
