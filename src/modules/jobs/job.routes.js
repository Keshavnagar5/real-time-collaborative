import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { submitJob, getJobStatus } from "./job.controller.js";

const router = Router();

router.use(authenticate);

router.post("/", submitJob);
router.get("/:id", getJobStatus);

export default router;
