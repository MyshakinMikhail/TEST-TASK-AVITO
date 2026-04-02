import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import "./models";
import router from "./routers";
import seeders from "./seeders";
import { connectDB } from "./db";

dotenv.config();
const PORT = process.env.SERVER_PORT || 3001;

const app = express();

app.use(express.json());

app.use(
	cors({
		origin: "http://localhost:5173",
		methods: ["GET", "POST", "PUT", "DELETE"],
		allowedHeaders: ["Content-Type", "Authorization"],
	})
);

app.use("/api", router);

const start = async () => {
	try {
		await connectDB();
		// await createDB();

		await seeders.clearAndCreateAllData();

		app.listen(PORT, () => {
			console.log(`🚀 Server is running on port ${PORT}`);
		});
	} catch (error) {
		console.error("❌ Error starting server:", error);
	}
};

start().catch(console.error);
