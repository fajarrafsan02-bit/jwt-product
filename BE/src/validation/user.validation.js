import Joi from "joi";

const userRegisterValidation = Joi.object({
    username: Joi.string().max(100).required(),
    email: Joi.string().max(100).email().required(),
    password: Joi.string().max(100).required()
});

const userLoginValidation = Joi.object({
    email: Joi.string().max(100).required(),
    password: Joi.string().max(100).required()
});

const userEmailValidation = Joi.string().email().max(100).required();

export { userRegisterValidation, userLoginValidation, userEmailValidation };