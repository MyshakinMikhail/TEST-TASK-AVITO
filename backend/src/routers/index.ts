import { Router } from "express";
import AdsRouter from "./AdsRoutes";

const router = Router();

router.use("ads", AdsRouter);

export default router;
