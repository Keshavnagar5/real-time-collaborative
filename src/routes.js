import { Router } from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import projectRoutes from "./modules/projects/project.routes.js";
import jobRoutes from "./modules/jobs/job.routes.js";

const router = Router();

router.use("/jobs", jobRoutes);
router.use("/auth", authRoutes);
router.use("/projects", projectRoutes);

export default router;
