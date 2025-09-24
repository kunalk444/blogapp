const {Router}=require("express");
const user=require("../model/user.js");
const userRouter=Router();
const crypto=require("crypto");
const {createTokenForUser}=require("../services/auth.js");
userRouter.route("/signup")
.get((req,res)=>{
    return res.render("signup");
}).post(async(req,res)=>{
    const{fullname,email,password}=req.body;
    const userData=await user.create({
        fullname,
        email,
        password
    })
    const token=createTokenForUser(userData);
    console.log("token");
    return res.cookie("token",token).redirect("/");
})

userRouter.route("/signin")
.get((req,res)=>{
    return res.render("signin");
})
.post(async(req,res)=>{
    const {email,password}=req.body;
    try{
    const token= await user.matchPasswordAndCreateToken(email,password);
    return res.cookie("token",token).redirect("/"); 
    }
    catch(error){
        return res.render("signin",{err:"Wrong email or Password!"});
    }

})

userRouter.get("/logout",(req,res)=>{
    return res.clearCookie("token").redirect("/");
})
module.exports={userRouter};