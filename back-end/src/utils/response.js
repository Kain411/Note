exports.successResponse = (res, data) => {
    return res.status(200).json({
        success: true,
        message: "Thành công",
        data: data
    })
}

exports.createResponse = (res) => {
    return res.status(201).json({
        success: true,
        message: "Tạo mới thành công"
    })
}

exports.notFoundResponse = (res) => {
    return res.status(404).json({
        success: false,
        message: "Không tìm thấy tài nguyên"
    })
}

exports.serverErrorResponse = (res) => {
    return res.status(500).json({
        success: false,
        message: "Lỗi hệ thống"
    })
}

exports.validateError = (res, message) => {
    return res.status(400).json({
        success: false,
        message: message
    })
}

exports.customResponse = (res, code, success, message) => {
    return res.status(code).json({
        success: success,
        message: message
    })
}