const express = require('express');
const router = express.Router();

let users = [];
let nextUserId = 1;

router.post('/', (req, res) => {
    const { name } = req.body;
    const user = {
        id: nextUserId++,
        name,
    };
    users.push(user);
    res.status(201).json(user);
});

router.get('/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    res.json(user);
});

router.delete('/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: "User not found" });
    }
    const deletedUser = users.splice(userIndex, 1)[0];
    res.json(deletedUser);
});

module.exports = router;

