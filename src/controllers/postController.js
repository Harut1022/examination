import { Comment, Post, User } from "../models/index.js"

class postController {
    async createPost(req, res) { // 
        try {
            const { id } = req.user
            if (!id) return res.status(401).send({ message: "Unauthorized" })
            const { description } = req.body
        
            const post = await Post.create({ description, media: req.file.filename, userId: id })

            return res.status(200).send({ ok: true, postID: post._id })
        } catch (err) {
            return res.status(400).send({ message: err.message })
        }

    }

    async createComment(req, res) {
        try {
            const postId = req.params.id
            const { id } = req.user
            const { text } = req.body
            if (!id) return res.status(401).send({ message: "Unauthorized" })
            if (!postId) return res.status(400).send({ message: "Post not valid" })
                console.log(postId,id)
            const post = await Post.updateOne({ id: postId }, { $push: { comments: { text, userId: id } } })
            if (post.matchedCount == 0) return res.status(200).send({ ok: true })

        } catch (err) {

            return res.status(400).send({ message: err.message })
        }
    }

    async deleteComment(req, res) {
        try {
            const commentId = req.params.id
            const { id } = req.user
            if (!id) return res.status(401).send({ message: "Unauthorized" })
            const comment = await Comment.findOne({ id: commentId, userId: id })
            if (!comment) return res.status(400).send({ message: "Comment is not found" })
            await Comment.deleteOne({ id: commentId })
            return res.status(200).send({ message: "deleted" })
        } catch (err) {
            return res.status(400).send({ message: err.message })
        }
    }
    async getPost(req, res) {
        try {
            const postId = req.params.id
            const { id } = req.user
            const post = await Post.findOne({ id: postId, userId: id }).populate("comments")
        
            if (!post) return res.status(400).send({ message: "chkan" })

            return res.status(200).send(post)

        }catch(err){
            return res.status(400).send({ message: err.message })
        }
    }
}



export default new postController()