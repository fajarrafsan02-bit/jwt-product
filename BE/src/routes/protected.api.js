import express from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import userControllers from "../controllers/user.controllers.js";
import productController from "../controllers/product.controller.js";
const protectedApi = express.Router();
// USER API
protectedApi.use(authMiddleware);
protectedApi.get('/api/users/current', userControllers.getUser);

// PRODUCT API
protectedApi.post('/api/products', productController.createProduct);
protectedApi.get('/api/products/:productId', productController.getByIdProduct);
protectedApi.patch('/api/products/:productId', productController.updateProduct);
protectedApi.delete('/api/products/:productId', productController.removeProduct);
protectedApi.get('/api/products', productController.searchProduct);

export { protectedApi };