import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";
import { createProductValidation, getByIdProductValidation, searchProductValidation, updateProductValidation } from "../validation/product.validation.js";
import { validate } from "../validation/validation.js";

async function create(userId, request) {
    request = validate(createProductValidation, request);

    const product = await prismaClient.product.create({
        data: {
            user_id: userId,
            name: request.name,
            price: request.price,
            stock: request.stock
        },
        select: {
            id: true,
            name: true,
            price: true,
            stock: true
        }
    });

    return {
        ...product,
        price: product.price.toLocaleString("id-ID")
    }
};

async function getById(userId, productId) {
    productId = validate(getByIdProductValidation, productId);

    const product = await prismaClient.product.findFirst({
        where: {
            id: productId,
            user_id: userId
        },
        select: {
            id: true,
            name: true,
            price: true,
            stock: true
        }
    });

    if (!product) {
        throw new ResponseError(404, "Product is not found");
    }

    return {
        ...product,
        price: product.price.toLocaleString("id-ID")
    }
}

async function update(userId, request) {
    request = validate(updateProductValidation, request);
    const productId = request.id;

    const totalProductInDatabase = await prismaClient.product.count({
        where: {
            id: productId,
            user_id: userId
        }
    });

    if (totalProductInDatabase !== 1) {
        throw new ResponseError(404, "Product is not found");
    }

    delete request.id;
    Object.keys(request).forEach((key) => {
        if (request[key] === undefined) {
            delete request[key];
        }
    });

    return prismaClient.product.update({
        where: {
            id: productId,
            user_id: userId
        },
        data: request,
        select: {
            id: true,
            name: true,
            price: true,
            stock: true
        }
    });
}

async function remove(userId, productId) {
    productId = validate(getByIdProductValidation, productId);

    const totalProductInDatabase = await prismaClient.product.count({
        where: {
            id: productId,
            user_id: userId
        }
    });

    if (totalProductInDatabase !== 1) {
        throw new ResponseError(404, "Product is not found");
    }

    return prismaClient.product.delete({
        where: {
            id: productId
        }
    });
}

async function search(userId, request) {
    request = validate(searchProductValidation, request);

    const size = request.size;
    const skip = (request.page - 1) * size;

    const filters = [];

    filters.push({
        user_id: userId
    });

    if (request.name) {
        filters.push({
            name: request.name
        });
    }

    if (request.price) {
        filters.push({
            price: request.price
        });
    }

    if (request.stock) {
        filters.push({
            stock: request.stock
        });
    }

    const products = await prismaClient.product.findMany({
        where: {
            AND: filters,
        },
        skip: skip,
        take: size
    });

    const totalItems = await prismaClient.product.count({
        where: {
            AND: filters
        }
    });

    const totalPage = Math.ceil(totalItems / size);

    return {
        data: products,
        paging: {
            page: request.page,
            totalItems,
            totalPage
        }
    }
}

export default { create, getById, update, remove, search };