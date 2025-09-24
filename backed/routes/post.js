import express from 'express';
import {getAllPosts,createPost,updatePost,deletePost} from '../controllers/postController.js';
const postRoutes = express.Router();

postRoutes.get('/', getAllPosts);
postRoutes.post('/', createPost);
postRoutes.put('/:id', updatePost);
postRoutes.delete('/:id', deletePost);

export default postRoutes;
