import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import { createUserTable } from "./models/usersModels.js";
import { createStudentFormTable } from "./models/studentFormModel.js";
import { createCommentTable } from "./models/commentModel.js";
import { createLikesTable } from "./models/likesModel.js";
import { userRouter } from "./routes/usersRoutes.js";
import { studentRouter } from "./routes/studentRoutes.js";
import {PostsRouter} from "./routes/PostsRoutes.js"
import {createPostTable} from "./models/postModel.js"
// import { userRouter } from './routers/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cookieParser());
app.use(
  cors({
    // origin: 'https://hr-management-sys-app.netlify.app',
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // For parsing URL-encoded form data

// table creation
// createUserTable();
// createStudentFormTable()
// createPostTable()
createCommentTable()
createLikesTable()
// Routes
// app.use("/v1");
app.use("/v1",userRouter);
app.use("/v1/students", studentRouter);
app.use("/v1/posts",PostsRouter)
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
