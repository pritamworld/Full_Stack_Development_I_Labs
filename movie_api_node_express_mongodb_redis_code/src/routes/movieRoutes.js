import { Router } from "express";
import * as c from "../controllers/movieController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();

router.get("/", asyncHandler(c.list));
router.get("/n-plus-one-demo", asyncHandler(c.n1));
router.get("/:id", asyncHandler(c.get));
router.post("/", asyncHandler(c.create));
router.patch("/:id", asyncHandler(c.update));
router.delete("/:id", asyncHandler(c.remove));

export default router;
