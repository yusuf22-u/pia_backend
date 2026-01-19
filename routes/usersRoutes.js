import express from 'express'
// import multer from 'multer';
import { registerUser,loginUser, logoutUser } from '../controllers/userController.js'
import path from 'path';
// import { authenticateJWT, isAdmin } from '../middlewares/verifyJwt.js'
import { upload } from '../utils/cloudinary.js';



const router = express.Router()

router.post('/signUp',
    (req, res, next) => {
      req.folder = 'users_profilesweb'; // Dynamic folder for Cloudinary
      next();
    },
    upload.single('profile'), // This parses req.body and req.file
    registerUser
  );
  router.post("/login",loginUser)
  router.get("/logout",logoutUser)

export { router as userRouter };