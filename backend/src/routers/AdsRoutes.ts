import { Router } from "express";
import { AdController } from "../controllers";

const router = Router();

router.get("/", AdController.getAllItems);

export default router;
