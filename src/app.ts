import express from "express";
import cors from "cors";
import sumRoutes from "./routes/sum.route";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", sumRoutes);

app.use(errorMiddleware);

export default app;