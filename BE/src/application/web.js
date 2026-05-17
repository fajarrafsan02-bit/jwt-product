import express from "express";
import { errorMiddleware } from "../middleware/error.middleware.js";
import { publicRouter } from "../routes/public.api.js";
import { protectedApi } from "../routes/protected.api.js";
import cors from "cors"
export const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(publicRouter);
app.use(protectedApi);
app.use(errorMiddleware);