import { Router } from "express";
import { AdController } from "../controllers";

const router = Router();

router.get("/", AdController.getAllItems);
router.get("/:id", AdController.getItemById);

export default router;
