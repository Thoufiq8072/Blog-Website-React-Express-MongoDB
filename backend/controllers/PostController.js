import Post from '../models/Post.js';

// List posts with simple page + limit pagination.
export const getPosts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit =  parseInt(req.query.limit) || 10; 
  const skip = (page - 1) * limit;

  try {
    const totalPosts = await Post.countDocuments();
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      posts,
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit), 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch one post by MongoDB ObjectId.
export const getSinglePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: "Not found" });
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: `Server error : ${error}` });
    }
};

// Delete one post by id.
export const deletePost = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedPost = await Post.findByIdAndDelete(id);
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({ message: `Post ID: ${id} deleted`, data: deletedPost });
  } catch (error) {
    res.status(500).json({ message: "Error deleting post", error });
  }
};

// Create a new post document.
export const createPost = async (req, res) => {
    try {
        const newPost = await Post.create(req.body); 
        
        res.status(201).json({
            status: 'success',
            message: 'Post created Succesfully',
            data: newPost
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message 
        });
    }
};

// Editing Existing post
export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedPost = await Post.findByIdAndUpdate(id, req.body, {
            returnDocument: "after", // Returns the modified document instead of the original
            runValidators: true // Ensures the new data follows your Schema rules
        });
        
        if (!updatedPost) return res.status(404).json({ message: "Post not found" });
        
        res.status(200).json({ status: 'success', data: updatedPost, message: `Post ID ${id} Edited Succesfully` });
    } catch (err) {
        res.status(400).json({ status: 'fail', message: err.message });
    }
};