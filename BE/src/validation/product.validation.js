import Joi from "joi";

const createProductValidation = Joi.object({
    name: Joi.string().max(100).required(),
    price: Joi.number().positive().min(10000).required(),
    stock: Joi.number().positive().min(5).max(50).required()
});

const getByIdProductValidation = Joi.number().positive().required();

const updateProductValidation = Joi.object({
    id: Joi.number().positive().required(),
    name: Joi.string().max(100).optional(),
    price: Joi.number().positive().min(10000).optional(),
    stock: Joi.number().positive().min(5).max(50).required()
});

const searchProductValidation = Joi.object({
    page: Joi.number().positive().default(1),
    size: Joi.number().positive().default(10),
    name: Joi.string().optional(),
    price: Joi.number().positive().optional(),
    stock: Joi.number().positive().optional()
});

export { createProductValidation, getByIdProductValidation, updateProductValidation, searchProductValidation };