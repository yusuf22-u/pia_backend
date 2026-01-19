import express from "express";
import { createStudentform,getAllStudents,updateStatus,getStudentById,getAcceptedStudents,exportAcceptedStudentsExcel } from "../controllers/studentForm.js";
import path from "path";
// import { authenticateJWT, isAdmin } from '../middlewares/verifyJwt.js'
import { upload } from "../utils/cloudinary.js";

const router = express.Router();
router.post("/apply", createStudentform);
router.get("/getAllStudents", getAllStudents);
router.put("/updateStatus/:id", updateStatus);
router.get("/getStudent/:id", getStudentById);
router.get("/accepted", getAcceptedStudents);
router.get("/accepted/export", exportAcceptedStudentsExcel);


export { router as studentRouter };
