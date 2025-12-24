const { notes } = require('../data/notes');
let { nextId } = require('../data/notes');
const { getTime } = require('../utils/time');

exports.getAllNotes = (req, res) => {
    if (notes.length === 0) {
        return res.status(404).json({ error: "No notes found" });
    }
    res.status(200).json(notes);
};

exports.getNoteById = (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json(note);
};

exports.getNoteByTitle = (req, res) => {
    const title = req.params.title;
    const note = notes.find(n => n.title === title);

    if (!note) {
        return res.status(404).json({ error: "Note not found" });
    }

    res.status(200).json(note);
};

exports.createNote = (req, res) => {
    const { title, content } = req.body;

    if (notes.some(n => n.title === title)) {
        return res.status(409).json({ error: "Note with this title already exists" });
    }

    const now = getTime();

    const newNote = {
        id: nextId++,
        title,
        content,
        created: now,
        changed: now
    };

    notes.push(newNote);
    res.status(201).json(newNote);
};

exports.deleteNote = (req, res) => {
    const id = Number(req.params.id);
    const index = notes.findIndex(n => n.id === id);

    if (index === -1) {
        return res.status(409).json({ error: "Note not found" });
    }

    notes.splice(index, 1);
    res.status(204).send();
};

exports.updateNote = (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(n => n.id === id);

    if (!note) {
        return res.status(409).json({ error: "Note not found" });
    }

    const { title, content } = req.body;

    if (title && notes.some(n => n.title === title && n.id !== id)) {
        return res.status(409).json({ error: "Another note with this title already exists" });
    }

    if (title) note.title = title;
    if (content) note.content = content;

    note.changed = getTime();

    res.status(204).send();
};
