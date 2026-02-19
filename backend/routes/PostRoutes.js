import express from 'express';
import { getSinglePost, getPosts, deletePost, createPost, updatePost } from '../controllers/PostController.js';

// Routes for blog post CRUD operations.
const router = express.Router();

router.get("/posts", getPosts);
router.get("/posts/:id", getSinglePost);
router.delete("/posts/:id", deletePost);
router.post("/posts", createPost)
router.put("/posts/:id", updatePost)

export default router;
