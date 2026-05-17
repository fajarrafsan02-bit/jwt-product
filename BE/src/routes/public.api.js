import express from "express";
import userControllers from "../controllers/user.controllers.js";
const publicRouter = express.Router();
publicRouter.post('/api/users/register', userControllers.registerUser);
publicRouter.post('/api/users/login', userControllers.loginUser);

export { publicRouter };