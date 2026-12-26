import Project from "../models/project.model.js";

export const getAllProjects = async (req, res) => {
	try {
		const project = await Project.find();

    res.status()
    
	} catch (error) {
		console.error(error);
	} 
};

export const createProject = async (req, res) => {
	try {
    const 
    await Project.create({})
	} catch (error) {
		console.error(error);
	}
};

export const updateProject = (req, res) => {
	res.status(201).json({
		message: "Updated project successfully"
	});
};
