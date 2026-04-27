const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).send("home page")
})

const port = 6006;

app.listen(port, () => {
    console.log("started on http://localhost:"+port);
})