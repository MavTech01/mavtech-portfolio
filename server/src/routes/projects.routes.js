import express from "express";
import { getAllProjects, createProject, updateProject } from "../controllers/projects.controller.js"

const router = express.Router();

router.post("/", createProject);

router.get("/", getAllProjects);

router.get("/:id", updateProject)

export default router;