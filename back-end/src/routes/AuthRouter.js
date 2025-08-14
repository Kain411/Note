const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { serverErrorResponse, validateError, customResponse } = require('../utils/response');
const { validateLogin, validateSignup } = require('../utils/validator');
const UserService = require('../services/UserService');

const router = express.Router();

router.post('/login', async (req, res) => {
    const { error, value } = validateLogin(req.body);

    if (error) return validateError(res, error.message);

    try {
        const { email, password } = value;

        const user = await UserService.getUserByEmail(email);
        if (!user) return customResponse(res, 401, false, "Email không tồn tại");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return customResponse(res, 401, false, "Mật khẩu sai");

        const token = jwt.sign(
            { is: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        return res.status(200).json({
            success: true,
            message: "Đăng nhập thành công",
            token: token,
        })

    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.post('/signup', async (req, res) => {
    const { error, value } = validateSignup(req.body);

    if (error) return validateError(res, error.message);

    try {
        const { email, password } = value;

        const user = await UserService.getUserByEmail(email);
        if (user) return customResponse(res, 400, "Email đã tồn tại");

        await UserService.postNewUser(email, password);

        return customResponse(res, 201, true, "Đăng ký thành công")

    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.post('/change-password', async (req, res) => {
    const { error, value } = validateSignup(req.body);

    if (error) return validateError(res, error.message);

    try {
        const { email, password } = value;

        const user = await UserService.getUserByEmail(email);
        if (!user) return customResponse(res, 400, "Email không tồn tại");

        user.password = password;
        user.save();

        return customResponse(res, 201, true, "Đổi mật khẩu thành công")

    } catch (error) {
        return serverErrorResponse(res);
    }
})

module.exports = router;