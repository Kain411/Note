const express = require('express');
const AuthMiddleware = require('../middleware/AuthMiddleware');
const UserService = require('../services/UserService');
const { serverErrorResponse, successResponse, customResponse } = require('../utils/response');

const router = express.Router();

router.get('/me', AuthMiddleware, async (req, res) => {
    try {
        const email = req.user.email;
        const user = await UserService.getUserByEmail(email);

        return successResponse(res, user);
    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.put('/update', AuthMiddleware, async (req, res) => {
    try {
        const data = req.body;
        await UserService.updateUser(data);

        return customResponse(res, 200, true, "Cập nhật thành công")
    } catch (error) {
        return serverErrorResponse(res);
    }
})

module.exports = router;