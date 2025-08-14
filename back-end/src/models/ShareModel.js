const mongoose = require('mongoose');

const shareSchema = new mongoose.Schema({
    userSendID: { type: String, required: true },
    userReceiveID: { type: String, required: true },
    noteID: { type: String, required: true },
    shareAt: { type: String, required: true }
});

module.exports = mongoose.model('ShareModel', shareSchema, 'shares');