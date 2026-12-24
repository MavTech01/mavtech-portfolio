import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  res.status(201).json({
    message: "Project created successfully"
  })
});

router.get("/project", () => {
  res.status(201).json({
    message: "Get all projects"
  })
})

export router;