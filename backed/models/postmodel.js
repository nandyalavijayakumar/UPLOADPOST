import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String },
    createdAt: { type: Date, default: Date.now }
});

const Post = mongoose.model("newPost", postSchema);

export default Post;
