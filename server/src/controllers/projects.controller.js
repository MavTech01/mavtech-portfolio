/** @format */

import Project from "../models/project.model.js";

export const getAllProjects = async (req, res) => {
	try {
		const project = await Project.find();

		res.status(200).json({
			message: "Fetched all projects successfully",
			data: project,
		});
	} catch (error) {
		console.error("Error in getAllProject controller", error);

		res.status(500).json({
			message: "Failed to create project",
		});
	}
};

export const createProject = async (req, res) => {
	try {
		const { title, description, technologies, liveUrl } = req.body;

		const project = await Project.create({ title, description, technologies, liveUrl });

		res.status(201).json({
			message: "Created project successfully",
			data: project,
		});
	} catch (error) {
		console.error("Error in createProject controller", error);

		res.status(500).json({
			message: "Failed to create project",
		});
	}
};

export const updateProject = (req, res) => {
	res.status(201).json({
		message: "Updated project successfully",
	});
};
