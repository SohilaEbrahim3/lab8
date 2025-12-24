const express = require('express');
const app = express();
const userRouter = require('./userRouter');
const postRouter = require('./postRouter');

app.use(express.json());

app.use('/api/users', userRouter);
app.use('/api/posts', postRouter);

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
