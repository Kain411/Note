const { Types } = require('mongoose');
const NoteModel = require('../models/NoteModel');

class NoteService {
    constructor() {}

    async postNewNote(data) {
        const newNote = new NoteModel(data)

        try {
            const note = await newNote.save()
            return note._id;
        } catch (error) {
            throw new Error("Lỗi thêm mới: " + error.message);
        }
    }

    async getNoteByID(id) {
        try {
            const note = await NoteModel.findById(id);
            return note;
        } catch (error) {
            throw new Error("Lỗi truy vấn DB: " + error.message);
        }
    }

    async getNotesByUserID(userID) {
        try {
            const notes = await NoteModel.find({ userID: userID });
            return notes;
        } catch (error) {
            throw new Error("Lỗi truy vấn DB: " + error.message);
        }
    }

    async putNoteByID(noteID, data) {
        try {
            const objectID = Types.ObjectId.isValid(noteID) ? new Types.ObjectId(noteID) : null;
            
            if (!objectID) throw new Error("ID không hợp lệ");
            
            const result = await NoteModel.replaceOne(
                { _id: objectID },
                { ...data, _id: objectID }
            );

            if (result.modifiedCount === 0) {
                throw new Error("Không tìm thấy hoặc dữ liệu không thay đổi.");
            }

            const updatedNote = await NoteModel.findById(noteID);

            return updatedNote;
        } catch (error) {
            throw new Error("Lỗi cập nhật: " + error.message);
        }
    }

    async deleteNoteByID(noteID) {
        try {
            const objectID = Types.ObjectId.isValid(noteID) ? new Types.ObjectId(noteID) : null;

            if (!objectID) throw new Error("ID không hợp lệ");

            const deletedNote = await NoteModel.findByIdAndDelete(objectID);

            if (!deletedNote) {
                throw new Error("Không tìm thấy ghi chú để xóa");
            }

            return deletedNote;
        } catch (error) {
            throw new Error("Lỗi cập nhật: " + error.message);
        }
    }
} 

module.exports = new NoteService();