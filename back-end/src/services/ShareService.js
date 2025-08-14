const NoteModel = require('../models/NoteModel');
const ShareModel = require('../models/ShareModel');
const UserModel = require('../models/UserModel');
const NoteActionModel = require('../models/NoteActionModel');

class ShareService {
    constructor() {}

    async getByUserID(userID) {
        try {
            const shares = await ShareModel.find({ userReceiveID: userID });

            return shares;

        } catch (error) {
            throw new Error("Lỗi truy vấn DB: " + error.message);
        }
    }

    async postNewShare(data) {
        const newShare = new ShareModel(data)
        try {
            const share = await newShare.save();
            return share;
        } catch (error) {
            throw new Error("Lỗi truy vấn DB: " + error.message);
        }
    }
}

module.exports = new ShareService();