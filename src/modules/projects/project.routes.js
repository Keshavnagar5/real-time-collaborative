import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorizeRoles } from "../../middlewares/role.middleware.js";
import { create, list, remove } from "./project.controller.js";

const router = Router();

router.use(authenticate);

router.post("/", authorizeRoles("Owner"), create);
router.get("/", list);
router.delete("/:id", authorizeRoles("Owner"), remove);

export default router;
