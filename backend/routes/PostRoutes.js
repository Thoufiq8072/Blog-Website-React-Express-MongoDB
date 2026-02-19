import express from 'express';
import { getSinglePost, getPosts, deletePost, createPost } from '../controllers/PostController.js';

// Routes for blog post CRUD operations.
const router = express.Router();

router.get("/posts", getPosts);
router.get("/posts/:id", getSinglePost);
router.delete("/posts/:id", deletePost);
router.post("/posts", createPost)

export default router;
