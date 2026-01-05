const mongoose = require("mongoose");

// Create Schema
const postSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

// Create Model
const Post = mongoose.model("Post", postSchema);

module.exports = Post;
