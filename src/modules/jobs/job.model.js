import db from "../../config/db.js";

export const createJob = async (id) => {
  await db.execute(
    "INSERT INTO jobs (id, status) VALUES (?, ?)",
    [id, "pending"]
  );
};

export const updateJob = async (id, status, result = null) => {
  await db.execute(
    "UPDATE jobs SET status = ?, result = ? WHERE id = ?",
    [status, result, id]
  );
};

export const getJob = async (id) => {
  const [rows] = await db.execute(
    "SELECT * FROM jobs WHERE id = ?",
    [id]
  );
  return rows[0];
};
