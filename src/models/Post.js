import { Schema, model, Types } from 'mongoose'
import User from './User.js'
import Comment from './Comment.js'


const postSchema = new Schema({
    media:{type:String},
    description: {type: String},
    comments: [{type:Types.ObjectId,ref: Comment}],
    userId:{type: Types.ObjectId, ref: User}

})


export default model("Post", postSchema)