const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

/*
-----------------------------------------
GET ROUTE - Display all posts
URL: /getPosts
-----------------------------------------
*/
router.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find(); // find all posts
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
-----------------------------------------
POST ROUTE - Add a new post
URL: /addPosts
-----------------------------------------
*/
router.post("/addPosts", async (req, res) => {
  try {
    const { title, content } = req.body;

    const newPost = new Post({
      title,
      content,
    });

    await newPost.save(); // save post to DB
    res.status(201).json({ message: "Post added successfully", newPost });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
-----------------------------------------
DELETE ROUTE - Delete a post by ID
URL: /delPosts
-----------------------------------------
*/
router.delete("/delPosts", async (req, res) => {
  try {
    const { id } = req.body;

    await Post.findByIdAndDelete(id);
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
-----------------------------------------
PATCH ROUTE - Update a post by ID
URL: /post/:id
-----------------------------------------
*/
router.patch("/post/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.status(200).json({ message: "Post updated successfully", updatedPost });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
