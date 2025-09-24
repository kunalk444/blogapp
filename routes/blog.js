const {Router}=require("express");
const blogRouter=Router();
const multer=require("multer");
const blog=require("../model/blog.js");
const path=require("path");
const Comment=require("../model/comments.js");
const moment=require("moment");
const storage=multer.diskStorage({
    destination:function(req,file,cb){
        return cb(null,path.resolve("./public/uploads"));
    },
    filename:function(req,file,cb){
        return cb(null,`${Date.now()}-${req.user._id}`);
    }
})
const upload=multer({storage});


blogRouter.get("/",(req,res)=>{
  
    res.render("blog",{
        user:req.user
    });
})
blogRouter.get("/:id",async(req,res)=>{
    const id=req.params.id;
    const blogData=await blog.findById(id).populate("createdBy");
    const tempCommentData=await Comment.find({blogId:req.params.id}).populate("userId");
    const commentData=tempCommentData.map(comment=>{
            return{
            ...comment.toObject(),
            timeAgo:moment(comment.createdAt).fromNow()
            };
    })
    if(!blogData)return res.end("no blog data found!");
    return res.render("blogBody",{
        user:req.user,
        blogData,
        commentData
    });

})
blogRouter.post("/comments/:id",async(req,res)=>{
    const newComment=await Comment.create({
        content:req.body.content,
        userId:req.user._id,
        blogId:req.params.id
    });
    console.log(newComment);
    return res.redirect(`/blog/${req.params.id}`);
})
blogRouter.post("/addBlog",upload.single("profilePic"),async(req,res)=>{
    const {title,blogBody}=req.body;
    const profilePic=req.file.filename;
    const createBlog=await blog.create({
        title:title,
        body:blogBody,
        coverImage:'/uploads/'+profilePic,
        createdBy:req.user._id
    })
    return res.redirect(`/blog/${createBlog._id}`);
})
module.exports={blogRouter};