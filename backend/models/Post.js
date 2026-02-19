import mongoose from "mongoose"
import dotenv from 'dotenv'
dotenv.config()
import process from 'process'

// Post schema used by create/list/read/delete APIs.
const postSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, "A post must have a title"], 
    trim: true 
  },
  content: { 
    type: String, 
    required: [true, "Post content cannot be empty"],
    trim: true, 
    minlength: [10, "Post content must be at least 10 characters"]
  }
}, { 
  collection: process.env.collection,
  timestamps: true
});

const Post = mongoose.model('Post', postSchema);

export default Post;
