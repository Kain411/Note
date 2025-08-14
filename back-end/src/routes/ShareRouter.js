const express = require('express');
const AuthMiddleware = require('../middleware/AuthMiddleware');
const ShareService = require('../services/ShareService');
const { successResponse, serverErrorResponse, customResponse } = require('../utils/response');
const UserService = require('../services/UserService');
const NoteService = require('../services/NoteService');
const NoteActionService = require('../services/NoteActionService');

const router = express.Router();

router.get('/:userID/receive', AuthMiddleware, async (req, res) => {
    const { userID } = req.params;

    try {
        const shares = await ShareService.getByUserID(userID);

        const result = []
        for (const data of shares) {
            const user = await UserService.getUserByID(data.userSendID);
            const note = await NoteService.getNoteByID(data.noteID);
            const action = await NoteActionService.getActionByNoteID(userID, data.noteID);
            const tmp = {
                user: user,
                note: note,
                action: action
            }
            result.push(tmp)
        }

        return successResponse(res, result)
        
    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.post('/', AuthMiddleware, async (req, res) => {
    const data = req.body;

    const now = new Date();
    const shareAt = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth()+1).toString().padStart(2, '0')}/${now.getFullYear()}`

    const userReceive = await UserService.getUserByEmail(data.userReceiveID);
    const share = {
        userSendID: data.userSendID.toString(),
        userReceiveID: userReceive._id,
        noteID: data.note._id.toString(),
        shareAt: shareAt
    }

    const action = {
        userID: userReceive._id,
        noteID: data.note._id,
        important: false,
        deleted: false,
        createdAt: shareAt
    }
 
    try {
        console.log('share')
        await ShareService.postNewShare(share);
        await NoteActionService.postNewAction(action);

        return customResponse(res, 200, true, "Thành công");
    } catch (error) {
        return serverErrorResponse(res);
    }
})

module.exports = router;