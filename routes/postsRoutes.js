import express from 'express';

import { getAllPosts, createPost,  addComment, getCommentsByPost, toggleLike } from '../controllers/postController.js';
import { isAdmin, authenticateJWT } from '../middlewares/verifyJwt.js';
const router = express.Router();
import { uploadPost_pic } from '../utils/cloudinary.js';


// /import { authenticateJWT } from '../middlewares/verifyJwt.js';

router.post(
  '/createPost',
  authenticateJWT,          // 🔑 injects req.user
  (req, res, next) => {
    req.folder = 'post_pic';
    next();
  },
  uploadPost_pic.single('postpic'),
  createPost
);
router.post("/addcomment", authenticateJWT, addComment);

router.post('/addcomment',addComment)
router.get('/comments/:post_id',getCommentsByPost)
router.get('/posts_list',getAllPosts)
router.post("/like", authenticateJWT, toggleLike);



export { router as PostsRouter };
