const express = require("express")

const app = express();

app.use(express.json());

const nums = ["c++ ", "java" , "python", "javascript", "springboot", "govind"];

app.get("/", (req, res) => {
    res.status(200).send("Home page");
})

app.get("/todos", (req, res) => {
    res.status(200).send(nums);
})

app.post("/todos", (req, res) => {
    let todo = req.body.name;
    nums.push(todo);

    res.status(200).send(
        {message: "added"}
    )
})

app.delete("/todos", (req, res) => {
    let todo = req.body.name;
    for(let i=0; i<nums.length; i++){
        if(todo == nums[i]){
            nums.splice(i, 1);
            break;
        }
    }

    res.status(200).send({
        message: "Deleted",
        data: nums
    })
})

const port = 7007;

app.listen(port, () => {
    console.log(`started on port no http://localhost:${port}`);
})
