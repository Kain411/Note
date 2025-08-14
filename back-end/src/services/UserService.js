const { Types } = require("mongoose");
const UserModel = require("../models/UserModel");

class UserService {
    constructor() {}

    async postNewUser(email, password) {

        const data = new UserModel({ 
            username: email.split('@')[0],
            email,
            password, 
        })

        try {
            const user = await data.save();
            return user;
        } catch (error) {
            throw new Error("Lỗi thêm mới: " + error.message);
        }
    }

    async updateUser(data) {
        try {
            const objectID = Types.ObjectId.isValid(data._id) ? new Types.ObjectId(data._id) : null;

            if (!objectID) throw new Error("ID không hợp lệ");

            const result = await UserModel.replaceOne(
                { _id: objectID },
                { ...data, _id: objectID }
            );

            if (result.modifiedCount === 0) {
                throw new Error("Không tìm thấy hoặc dữ liệu không thay đổi.")
            }

            const updatedUser = await UserModel.findById(data._id);

            return updatedUser;

        } catch (error) {
            throw new Error("Lỗi cập nhật: " + error.messaage);
        }
    }

    async getUserByEmail(email) {
        try {
            const user = await UserModel.findOne({ email: email });
            return user;
        } catch (error) {
            throw new Error("Lỗi truy vấn DB: " + error.message);
        }
    }

    async getUserByID(id) {
        try {
            const user = await UserModel.findById(id);
            return user;
        } catch (error) {
            throw new Error("Lỗi truy vấn DB: " + error.message);
        }
    }
}

module.exports = new UserService();