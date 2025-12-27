import { v4 as uuidv4 } from "uuid";
import {
  createProject,
  getProjectsByUser,
  deleteProject
} from "./project.model.js";

export const create = async (req, res) => {
  const { name } = req.body;

  await createProject(uuidv4(), name, req.user.id);
  res.status(201).json({ message: "Project created" });
};

export const list = async (req, res) => {
  const projects = await getProjectsByUser(req.user.id);
  res.json(projects);
};

export const remove = async (req, res) => {
  await deleteProject(req.params.id);
  res.json({ message: "Project deleted" });
};
