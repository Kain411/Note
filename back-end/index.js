require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Kết nối thành công"))
    .catch(err => console.error("Lỗi kết nối MongoDB:", err))

const AuthRouter = require('./src/routes/AuthRouter');
app.use('/api/auth', AuthRouter)

const UserRouter = require('./src/routes/UserRouter');
app.use('/api/users', UserRouter)

const NoteRouter = require('./src/routes/NoteRouter');
app.use('/api/notes', NoteRouter)

const EmailRouter = require('./src/routes/EmailRouter');
app.use('/api/email', EmailRouter)

const ShareRouter = require('./src/routes/ShareRouter');
app.use('/api/shares', ShareRouter)

app.listen(process.env.PORT, () => {
    console.log(`Server running: http://localhost:${process.env.PORT}`)
})