/** @format */

import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import projectRouter from "./routes/projects.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/projects", projectRouter);

app.get("/api/health", (req, res) => {
	res.status(200).json({
		success: true,
		message: "Portfolio API is healthy",
		status: "ok",
	});
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
	app.listen(PORT, () => {
		console.log("server is running on", PORT);
	});
});
