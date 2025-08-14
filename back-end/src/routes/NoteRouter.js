const express = require('express');
const { serverErrorResponse, notFoundResponse, successResponse, customResponse } = require('../utils/response');
const NoteService = require('../services/NoteService');
const AuthMiddleware = require('../middleware/AuthMiddleware');
const NoteActionService = require('../services/NoteActionService');

const router = express.Router();

// body: all attribute except 'createdAt'
router.post('/', AuthMiddleware, async (req, res) => {
    const note = req.body;

    const now = new Date();
    const createdAt = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth()+1).toString().padStart(2, '0')}/${now.getFullYear()}`

    try {
        const noteID = await NoteService.postNewNote(note);

        const action = {
            userID: note.userID,
            noteID: noteID,
            important: false,
            deleted: false,
            createdAt: createdAt
        }

        await NoteActionService.postNewAction(action)
        
        return successResponse(res);
    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.get('/:userID', AuthMiddleware, async (req, res) => {
    const { userID } = req.params;

    try {
        const notes = await NoteService.getNotesByUserID(userID);

        if (!notes || notes.length === 0) {
            return notFoundResponse(res);
        }

        const data = []

        for (const note of notes) {
            const action = await NoteActionService.getActionByNoteID(userID, note._id)
            if (!action) continue;
            const tmp = {
                note: note,
                action: action
            }
            data.push(tmp)
        }

        return successResponse(res, data);

    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.put('/:noteID', AuthMiddleware, async (req, res) => {
    const data = req.body;

    try {
        await NoteService.putNoteByID(data.note._id, data.note);
        await NoteActionService.putActionByID(data.action._id, data.action)

        return customResponse(res, 201, true, "Cập nhật thành công")

    } catch (error) {
        return serverErrorResponse(res);
    }
})

router.delete('/:noteID/:actionID', AuthMiddleware, async (req, res) => {
    const { noteID, actionID } = req.params;

    try {
        await NoteActionService.deleteActionByID(actionID);

        return customResponse(res, 201, true, "Cập nhật thành công")

    } catch (error) {
        return serverErrorResponse(res);
    }
})

module.exports = router;