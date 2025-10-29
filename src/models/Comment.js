import { Schema, Types, model } from 'mongoose'
import {User} from './index.js'
import {Post} from './index.js'


export const commentSchema = new Schema({
    text:{type:String}, 
    userId:{type: Types.ObjectId,  ref:User}


})


export default model("Comment", commentSchema)