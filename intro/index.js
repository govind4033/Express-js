const express = require("express");

const app = express();

app.use(express.json());

const port = 8008;

app.get('/', (req, res) => {
    res.send("hello");
})

app.listen(port, () => {
    console.log(`started on port no http://localhost:${port}`);
})