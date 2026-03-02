import { Router } from "express";
import { SumController } from "../controllers/sum.controller";

const router = Router();

router.post("/sum", SumController.calculate);

export default router;