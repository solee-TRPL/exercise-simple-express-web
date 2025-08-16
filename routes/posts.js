import express from "express";
import { getAllPosts, getPostById, createNewPost, updatePost, deletePost } from "../controller/postController.js";
const router = express.Router();

// Get all posts
router.get("/", getAllPosts);

// Get single post
router.get("/:id", getPostById);

// Crate new post
router.post("/", createNewPost);

// Update post
router.put("/:id", updatePost);

// Delete post
router.delete("/:id", deletePost);

export default router;
