import { prismaClient } from "../application/database.js";
import { logger } from "../application/logging.js";
import { ResponseError } from "../error/response-error.js";
import { userEmailValidation, userLoginValidation, userRegisterValidation } from "../validation/user.validation.js";
import { validate } from "../validation/validation.js";
import argon2 from "argon2";
import { generateToken } from "./token.service.js";

async function register(request) {
    const user = validate(userRegisterValidation, request);

    const totalUserInDatabase = await prismaClient.user.count({
        where: {
            email: user.email
        }
    });

    if (totalUserInDatabase === 1) {
        throw new ResponseError(400, "Email already exist");
    }

    const hashedPassword = await argon2.hash(user.password);
    user.password = hashedPassword;

    return prismaClient.user.create({
        data: user,
        select: {
            username: true,
            email: true
        }
    });
};

async function login(request) {
    request = validate(userLoginValidation, request);

    const user = await prismaClient.user.findUnique({
        where: {
            email: request.email
        }
    });

    if (!user) {
        throw new ResponseError(404, "User not found");
    }

    const isPasswordValid = await argon2.verify(user.password, request.password);

    if (!isPasswordValid) {
        throw new ResponseError(401, "Username or password wrong");
    }

    const token = generateToken(user);
    return {
        token,
        email: user.email,
        username: user.username
    };
}

async function get(email) {
    email = validate(userEmailValidation, email);

    const user = await prismaClient.user.findUnique({
        where: {
            email: email
        },
        select: {
            email: true,
            username: true
        }
    });

    if (!email) {
        throw new ResponseError(404, "User is not found");
    }

    return user;
}

export default { register, login, get };