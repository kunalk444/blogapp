const mongoose=require("mongoose");
const commentSchema=mongoose.Schema({
    content:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    blogId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"blog"
    }
},
{
    timestamps:true
}
);
const Comment=mongoose.model("comments",commentSchema);
module.exports=Comment;