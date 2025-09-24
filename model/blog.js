const mongoose=require("mongoose");
const blogSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true
    },
    coverImage:{
        type:String,
        default:"public/images/default.jpeg"
    },
    createdBy:{
         type:mongoose.Schema.Types.ObjectId,
         ref:"user"
    }
},{timestamps:true});
const blog=mongoose.model("blog",blogSchema);
module.exports=blog;