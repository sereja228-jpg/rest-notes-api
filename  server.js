const express = require('express');
const app = express();
app.use(express.json());

const notesRouter = require('./src/routes/notes');

app.use('/', notesRouter);

const HOST = '127.0.0.1';
const PORT = 5000;

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
