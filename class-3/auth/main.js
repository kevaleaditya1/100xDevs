const express = require('express');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const jwtpass = "7385055199";

mongoose.connect("mongodb+srv://kevaleaditya1_db_user:QUKWNGC2tPW0ukb1@cluster0.4qb8enl.mongodb.net/");

const user = mongoose.model("user",{
    name: String,
    username: String,
    password: String
});

const app = express();
app.use(express.json());

/*const ALL_USERS = [
    {
        username: "johndeo",
        password: "password123",
        name: "John Deo"
    },{
        username: "janedoe",
        password: "janny786",
        name: "Jane Doe"
    },{
        username: "donald",
        password: "don789",
        name: "Donald Trump"
    },{
        username: "jane",
        password: "jane123",
        name: "Jane Smith"
    }
];*/

async function UserExists(username,password){
    let UserExists = await user.findOne({username: username, password: password}); 
    return UserExists !== null;
}

app.post("/signup", async function(req,res){
    const name = req.body.name;
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await user.findOne({username:username});
   if(userExists){
        res.status(403).json({
            message: "User already exists"
        })
    }

    const newUser = new user({
        name: name,
        username: username,
        password: password
    });

    newUser.save();
    res.json({
        message: "User created successfully"
    });
});

app.post("/signin",async function(req,res){
    const username = req.body.username;
    const password = req.body.password;
    
    if(!await UserExists(username,password)){
        res.status(403).json({
            message: "User does not exist"
        })
    }

    var token = jwt.sign({username: username},jwtpass);
    res.json({
        "Token": token
    });
});

app.get("/users", async function(req, res) {
    try {
        jwt.verify(req.headers.authorization, jwtpass);

        const users = await user.find({}, { password: 0 });
        return res.json({ Users: users });
    } catch (err) {
        return res.status(403).json({ message: "Invalid token or unable to fetch users" });
    }
});

app.listen(3000,function(){
    console.log("Server is running on port 3000");
});