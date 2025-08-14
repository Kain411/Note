const { Types } = require('mongoose');
const NoteActionModel = require("../models/NoteActionModel");

class NoteActionService {
    constructor() {}

    async postNewAction(data) {
        const newAction = new NoteActionModel(data)
        console.log(data)
        try {
            const action = await newAction.save()
            return action;
        } catch (error) {
            throw new Error("Lỗi thêm mới: " + error.message);
        }
    }

    async getActionByNoteID(userID, noteID) {
        try {
            const action = await NoteActionModel.findOne({ userID: userID, noteID: noteID });
            return action;
        } catch (error) {
            return null;
        }
    }

    async putActionByID(actionID, data) {
        try {
            const objectID = Types.ObjectId.isValid(actionID) ? new Types.ObjectId(actionID) : null;
            
            if (!objectID) throw new Error("ID không hợp lệ");
            
            const result = await NoteActionModel.replaceOne(
                { _id: objectID },
                { ...data, _id: objectID }
            );

            if (result.modifiedCount === 0) {
                throw new Error("Không tìm thấy hoặc dữ liệu không thay đổi.");
            }

            const updatedAction = await NoteActionModel.findById(actionID);

            return updatedAction;
        } catch (error) {
            throw new Error("Lỗi cập nhật: " + error.message);
        }
    }

    async deleteActionByID(actionID) {
        try {
            const objectID = Types.ObjectId.isValid(actionID) ? new Types.ObjectId(actionID) : null;

            if (!objectID) throw new Error("ID không hợp lệ");

            const deletedAction = await NoteActionModel.findByIdAndDelete(objectID);

            if (!deletedAction) {
                throw new Error("Không tìm thấy ghi chú để xóa");
            }

            return deletedAction;
        } catch (error) {
            throw new Error("Lỗi cập nhật: " + error.message);
        }
    }
}

module.exports = new NoteActionService();