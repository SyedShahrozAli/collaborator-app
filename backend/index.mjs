// Load environment variables
import "./loadEnvironment.mjs";
import posts from "./posts/posts.mjs"


import express from "express";
const app = express();
const port = 3000;

// Load the /posts routes
app.use("/posts", posts);

app.get('/', (req, res)=>{
    res.send('Hello World')
})

app.listen(port, ()=>{
    console.log("The server is running at port: " + port)
});