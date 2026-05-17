import userService from "../services/user.service.js";

async function registerUser(req, res, next) {
    try {
        const request = req.body;
        const result = await userService.register(request);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
}

async function loginUser(req, res, next) {
    try {
        const request = req.body;
        const result = await userService.login(request);
        res.status(200).json({
            success: true,
            accessToken: result.token,
            data: {
                email: result.email,
                username: result.username
            }
        })
    } catch (error) {
        next(error);
    }
}

async function getUser(req, res, next) {
    try {
        const email = req.user.email;
        const result = await userService.get(email);
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
}

export default { registerUser, loginUser, getUser };