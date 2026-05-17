import Joi from "joi";
import { ResponseError } from "../error/response-error.js";

function errorMiddleware(err, req, res, next) {
    if (err instanceof ResponseError) {
        res.status(err.status).json({
            success: false,
            errors: err.message
        }).end()
    } else if (err instanceof Joi.ValidationError) {
        res.status(400).json({
            success: false,
            errors: err.message
        }).end();
    } else {
        res.status(500).json({
            success: false,
            errors: err.message
        }).end();
    }
};

export { errorMiddleware };