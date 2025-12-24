const express = require('express');
const router = express.Router();

let allPosts = [];
let currentPostId = 1;


router.post('/', (req, res) => {
    const { title, body, author } = req.body;
    const newPost = {
        id: currentPostId++,
        title,
        body: body || "",
        author: author || "anonymous",
        createdAt: new Date(),
        comments: []
    };
    allPosts.push(newPost);
    res.status(201).json(newPost);
});

router.get('/', (req, res) => {
    res.json(allPosts);
});

router.get('/:id', (req, res) => {
    const pid = parseInt(req.params.id);
    const foundPost = allPosts.find(p => p.id === pid);
    if (!foundPost) return res.status(404).json({ error: "Post not found" });
    res.json(foundPost);
});

router.post('/:id/comments', (req, res) => {
    const pid = parseInt(req.params.id);
    const foundPost = allPosts.find(p => p.id === pid);
    if (!foundPost) return res.status(404).json({ error: "Post not found" });

    const { text, author } = req.body;
    const newComment = {
        id: foundPost.comments.length + 1,
        text,
        author: author || "anonymous"
    };
    foundPost.comments.push(newComment);
    res.status(201).json(newComment);
});

router.get('/:id/comments', (req, res) => {
    const pid = parseInt(req.params.id);
    const foundPost = allPosts.find(p => p.id === pid);
    if (!foundPost) return res.status(404).json({ error: "Post not found" });
    res.json(foundPost.comments);
});

router.delete('/:id/comments/:commentId', (req, res) => {
    const pid = parseInt(req.params.id);
    const cid = parseInt(req.params.commentId);

    const foundPost = allPosts.find(p => p.id === pid);
    if (!foundPost) return res.status(404).json({ error: "Post not found" });

    const commentIndex = foundPost.comments.findIndex(c => c.id === cid);
    if (commentIndex === -1) return res.status(404).json({ error: "Comment not found" });

    const deletedComment = foundPost.comments.splice(commentIndex, 1)[0];
    res.json(deletedComment);
});

router.delete('/:id', (req, res) => {
    const pid = parseInt(req.params.id);
    const postIndex = allPosts.findIndex(p => p.id === pid);
    if (postIndex === -1) return res.status(404).json({ error: "Post not found" });

    const deletedPost = allPosts.splice(postIndex, 1)[0];
    res.json(deletedPost);
});

module.exports = router;
