const mongoose = require('mongoose');

const noteActionSchema = new mongoose.Schema({
  userID: { type: String, required: true },
  noteID: { type: String, required: true },
  important: { type: Boolean, required: true },
  createdAt: { type: String, required: true },
  deleted: { type: Boolean, require: true }
});

module.exports = mongoose.model('NoteActionModel', noteActionSchema, 'noteActions');
