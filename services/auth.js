const jwt=require("jsonwebtoken");
const secret=process.env.SECRET_KEY
function createTokenForUser(user){
    const payload={
        _id:user._id,
        full:user.fullname,
        email:user.email,
        profilePic:user.profilePic
    }
    const token=jwt.sign(payload,secret);
    return token;
}
function verifyUserByToken(token){
    const payload=jwt.verify(token,secret);
    return payload;
}
module.exports={
    createTokenForUser,
    verifyUserByToken
}