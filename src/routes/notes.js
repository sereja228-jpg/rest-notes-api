const express = require('express');
const router = express.Router();
const controller = require('../controllers/notesController');

router.get('/notes', controller.getAllNotes);
router.get('/note/:id', controller.getNoteById);
router.get('/note/read/:title', controller.getNoteByTitle);
router.post('/note', controller.createNote);
router.delete('/note/:id', controller.deleteNote);
router.put('/note/:id', controller.updateNote);

module.exports = router;
