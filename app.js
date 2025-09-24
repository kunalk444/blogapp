const express=require("express");
const app=express();
const port=process.env.PORT || 8002;
require('dotenv').config();
const path=require("path");
const {connectDb}=require("./connection.js");
connectDb(process.env.MONGO_URL).then(()=>{
    console.log("db connected!");
});
const cookieParser=require("cookie-parser");
const {checkForAuthenticationCookie}=require("./middleware/auth.js");

app.use(express.static(path.resolve("./public")));

const blog=require("./model/blog.js");

app.use(express.urlencoded({extended:false}));
app.use(cookieParser());

const {userRouter}=require("./routes/user.js");
app.use(checkForAuthenticationCookie("token"));
app.use("/user",userRouter);

const {blogRouter}=require("./routes/blog.js");
app.use("/blog",blogRouter);

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.get("/",async(req,res)=>{
    const allBlogs=await blog.find({}).sort("createdAt");
    return res.render("home",{
        user:req.user,
        blogs:allBlogs
    });
})

app.listen(port,()=>{
    console.log(`Server started at port ${port}`);
})