const mongoose=require("mongoose");
const crypto=require("crypto");
const { timeStamp } = require("console");
const {createTokenForUser}=require("../services/auth.js");
const userSchema=mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    email:
    {
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    salt:{
        type:String
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    profilePic:{
        type:String,
        default:"/images/default.jpeg"
    }
},
    {
        timestamps:true
    }
);

userSchema.pre("save",async function(next){
    const user=this;
    if(!user.isModified())return;
    const salt=crypto.randomBytes(16).toString();
    const hash=crypto.createHmac('sha256',salt).
    update(user.password).digest("hex");
    this.salt=salt;
    this.password=hash;
    next();
})
userSchema.static("matchPasswordAndCreateToken",async function(email,password){
     const data=await this.findOne({email});

    if(!data)throw new Error("Wrong email or password!");

    const salt=data.salt;

    const newHash=crypto.createHmac("sha256",salt).
    update(password).digest("hex");

    if(newHash!==data.password)throw new Error("Wrong email or password!");

    const token=createTokenForUser(data);
    
    return token;
})

const user=mongoose.model("user",userSchema);

module.exports=user;