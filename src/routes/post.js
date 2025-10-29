import postController from '../controllers/postController.js'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'

import { upload } from '../services/upload.js'

import express from 'express'

export const postRouter = express.Router()
postRouter.use(isAuthenticated)
postRouter.post("/posts", upload.single("media"), postController.createPost)
postRouter.post("/post/:id/comment", postController.createComment)
postRouter.delete("/comment/:id",postController.deleteComment)