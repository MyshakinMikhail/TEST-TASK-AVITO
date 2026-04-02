import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import router from "./routers";

dotenv.config();
const PORT = process.env.PORT || 3001;

const app = express();

app.use(express.json());
app.use(
	cors({
		origin: "http://localhost:5173",
		methods: ["GET", "POST", "PUT", "DELETE"],
		allowedHeaders: ["Content-Type", "Authorization"],
	})
);

app.use("api", router);

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
