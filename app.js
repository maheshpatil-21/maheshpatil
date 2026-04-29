const express = require('express');
const app = express();

app.use(express.json());

let tasks = [];

// Create task
app.post('/add', (req, res) => {
    tasks.push(req.body.task);
    res.send("Task Added");
});

// Read tasks
app.get('/view', (req, res) => {
    res.send(tasks);
});

// Update task
app.put('/update/:id', (req, res) => {
    tasks[req.params.id] = req.body.task;
    res.send("Task Updated");
});

// Delete task
app.delete('/delete/:id', (req, res) => {
    tasks.splice(req.params.id, 1);
    res.send("Task Deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});