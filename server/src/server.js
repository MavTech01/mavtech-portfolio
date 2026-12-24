import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio API is healthy",
    status: "ok"
  })
})

const PORT = process.env.PORT || 5000 ;

app.listen(PORT, () => {
  console.log("server is running on", PORT);
})