import productService from "../services/product.service.js";

async function createProduct(req, res, next) {
    try {
        const userId = req.user.id;
        const request = req.body;
        const result = await productService.create(userId, request);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
}

async function getByIdProduct(req, res, next) {
    try {
        const userId = req.user.id;
        const productId = req.params.productId;
        const result = await productService.getById(userId, productId);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
}

async function updateProduct(req, res, next) {
    try {
        const userId = req.user.id;
        const request = req.body;
        const productId = req.params.productId;
        request.id = productId;
        const result = await productService.update(userId, request);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
}

async function removeProduct(req, res, next) {
    try {
        const userId = req.user.id;
        const productId = req.params.productId;
        const result = await productService.remove(userId, productId);
        res.status(200).json({
            success: true,
            data: "OK"
        });
    } catch (error) {
        next(error);
    }
}

async function searchProduct(req, res, next) {
    try {
        const userId = req.user.id;
        const page = req.query.page;
        const size = req.query.size;
        const name = req.query.name;
        const price = req.query.price;
        const stock = req.query.stock;
        const request = {
            page, size, name, price, stock
        };
        const result = await productService.search(userId, request);
        res.status(200).json({
            success: true,
            data: result.data,
            paging: result.paging
        });
    } catch (error) {
        next(error);
    }
}

export default { createProduct, getByIdProduct, updateProduct, removeProduct, searchProduct };