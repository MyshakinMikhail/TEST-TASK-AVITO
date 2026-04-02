import { Router } from "express";
import AdsRouter from "./AdsRoutes";

const router = Router();

router.use("/items", AdsRouter);

export default router;
