const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    avatar: { type: String, default: null },
    gender: { type: String, default: "Nam"},
    dob: { type: String, default: "01/01/1990" },
    email: { type: String, required: true },
    password: { type: String, required: true },
    tel: { type: String, default: null },
    location: { type: String, default: null }
});

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
})

module.exports = mongoose.model('UserModel', userSchema, 'users');