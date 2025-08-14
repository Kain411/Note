const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  userID: { type: String, required: true },
  title: { type: String, required: true },
  type: String,
  content: { type: String, required: true },
  htmlContent: { type: String, required: true },
});

module.exports = mongoose.model('NoteModel', noteSchema, 'notes');
