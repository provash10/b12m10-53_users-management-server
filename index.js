const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req,res)=>{
    res.send("Users Server is Running!");
})

const users =[
    { id: 1,name: "John Doe", email: "john@example.com"},
    { id: 2,name: "Jane Smith", email: "jane@example.com"},
    { id: 3,name: "Bob Johnson", email: "bob@example.com"},
    { id: 4,name: "Alice Williams", email: "alice@example.com"},
    { id: 5,name: "Charlie Brown", email: "charlie@example.com"},
]

app.get("/users",(req,res)=>{
    res.send(users);
})

app.post("/users",(req,res)=>{
    console.log("Post Request Received");
    // res.send("Post Request Successful");
    // res.json({
    //     success: true,
    //     message: " User Added Successfully",
    // })
    const newUser = req.body;
    newUser.id = users.length +1;
    users.push(newUser);
    res.send(newUser);
})

app.listen(port, ()=>{
    console.log(`Server is running on port: ${port}`);
})