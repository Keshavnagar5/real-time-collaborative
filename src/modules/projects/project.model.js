import db from "../../config/db.js";

export const createProject = async (id, name, ownerId) => {
  await db.execute(
    "INSERT INTO projects (id, name, owner_id) VALUES (?, ?, ?)",
    [id, name, ownerId]
  );
};

export const getProjectsByUser = async (userId) => {
  const [rows] = await db.execute(
    "SELECT * FROM projects WHERE owner_id = ?",
    [userId]
  );
  return rows;
};

export const deleteProject = async (projectId) => {
  await db.execute(
    "DELETE FROM projects WHERE id = ?",
    [projectId]
  );
};
