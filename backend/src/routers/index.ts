import { Router } from "express";
import AdsRoutes from "./AdsRoutes";
import CategoryRoutes from "./CategoryRoutes";

const router = Router();

router.use("/items", AdsRoutes);
router.use("/categories", CategoryRoutes);

export default router;
