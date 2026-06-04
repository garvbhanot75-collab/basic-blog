const express = require("express");



const app = express();

app.use(express.json());
app.use (express.static(__dirname));

const cors= require("cors");
const bcrypt= require("bcrypt");

const fs= require("fs");

app.use(cors());

let users = [];

if (fs.existsSync("users.json")) {
    users = JSON.parse(
        fs.readFileSync("users.json")
    );
}

app.post("/signup", async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword =
        await bcrypt.hash(password, 10);

    users.push({
        name,
        email,
        password: hashedPassword
    });

    fs.writeFileSync(
    "users.json",
    JSON.stringify(users, null, 2)
);

    console.log(users);

    res.json({
        message: "Signup Successful"
    });

});

app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = users.find(u => u.email === email);

    if (!user) {
        return res.json({
            success: false,
            message: "User not found"
        });
    }

    const match = await bcrypt.compare(
        password,
        user.password
    );

    if (match) {
        res.json({
            success: true,
            name: user.name
        });
    } else {
        res.json({
            success: false,
            message: "Wrong password"
        });
    }

});

// GET USERS
app.get("/users", (req, res) => {
    res.json(users);
});

app.get("/members", (req, res) => {
    res.json({
        totalMembers: users.length
    });
});

// SIGNUP
app.post("/signup", async (req, res) => {
    console.log("SIGNUP REQUEST RECEIVED");

    const { name, email, password } = req.body;

    const hashedPassword =
        await bcrypt.hash(password, 10);

    users.push({
        name: name,
        email: email,
        password: hashedPassword
    });

    res.json({
        message: "Signup Successful"
    });

});

app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email
    );

    if (!user) {
        return res.json({
            success: false,
            message: "User not found"
        });
    }

    const match =
        await bcrypt.compare(
            password,
            user.password
        );

    if (match) {
        res.json({
            success: true,
            name: user.name
        });
    } else {
        res.json({
            success: false,
            message: "Wrong password"
        });
    }

});

let blogs = [];

// Home Route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

// Get Blogs Route
app.get("/blogs", (req, res) => {
    res.json(blogs);
});

// ADD THIS HERE 👇

app.post("/blogs", (req, res) => {

    const newBlog = req.body;
    console.log(newBlog);

    blogs.push(newBlog);

    res.json({
        message: "Blog added successfully"
    });

});

// Server Start

app.get("/test", (req, res) => {
    res.send("POST route added successfully!");
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});