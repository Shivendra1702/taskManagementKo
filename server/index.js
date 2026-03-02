import express from "express";
import pkg from 'mongodb';
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();
const { MongoClient, ObjectId } = pkg;

const MONGO_CONNECTION_URL = "mongodb://127.0.0.1:27017";
const PORT = 8000;

const client = new MongoClient(MONGO_CONNECTION_URL);
const SECRET_KEY = "mysecretkey";

const connectDB = async () => {
    try {
        await client.connect();
        console.log("Connected to MongoDB");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true,
}));

app.post("/sign-up", async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({message: "Username and password are required"});
    }

    const user = await client.db("task-management").collection("users").findOne({ username });
    if (user) {
        return res.status(400).json({message: "User already exists"});
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    await client.db("task-management").collection("users").insertOne({ username, password: hashedPassword });
    res.status(200).json({message: "User created successfully"});
});

app.post("/sign-in", async (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({message: "Username and password are required"});
    }

    const user = await client.db("task-management").collection("users").findOne({ username });
    if (!user) {
        return res.status(400).json({message: "User not found"});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({message: "Invalid password"});
    }

    const token = jwt.sign({ username: user.username, id: user._id }, SECRET_KEY, { expiresIn: "1h" });
    
    res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 3600000
    });

    res.status(200).json({message: "Logged in successfully", username: user.username});
});

const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({message: "Unauthorized"});
    }
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).json({message: "Unauthorized"});
        }
        req.user = decoded;
        next();
    });
};

app.get("/check-auth", verifyToken, (req, res) => {
    res.status(200).json({ username: req.user.username });
});
app.post("/add-task", verifyToken, async (req, res) => {
    const {title, description} = req.body;
    if (!title || !description) {
        return res.status(400).json({message: "Title and description are required"});
    }
    const createdAt = new Date();
    const task = { title, description, createdAt, status: "Pending", user: req.user.username };
    await client.db("task-management").collection("tasks").insertOne(task);
    res.status(200).json({message: "Task added successfully"});
});

app.get("/get-tasks", verifyToken, async (req, res) => {
    const tasks = await client.db("task-management").collection("tasks").find({ user: req.user.username }).toArray();
    res.status(200).json(tasks);
});

app.put("/toggle-task-status", verifyToken, async (req, res) => {
    const { id, status } = req.body;
    if (!id || !status) {
        return res.status(400).json({message: "Id and status are required"});
    }
    await client.db("task-management").collection("tasks").updateOne({ _id: new ObjectId(id), user: req.user.username }, { $set: { status } })
    res.status(200).json({message: "Task status updated successfully"});
});

