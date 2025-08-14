const express = require('express');
const EmailService = require('../services/EmailService');
const { customResponse, serverErrorResponse, successResponse } = require('../utils/response');

const router = express.Router();

router.post('/sendEmail', async (req, res) => {
    try {
        const data = req.body

        if (!data.to) {
            return customResponse(res, 400, false, "Không có email người nhận");
        }

        const response = await EmailService.sendEmail(data);

        return customResponse(res, 200, true, "Gửi thành công");

    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.post('/code', async (req, res) => {
    try {
        const email = req.body.email

        if (!email) {
            return customResponse(res, 401, false, "Chưa nhập email")
        }

        const code = await EmailService.getCode(email);

        return successResponse(res, code);

    } catch (error) {
        return serverErrorResponse(res);
    }
})

module.exports = router;
