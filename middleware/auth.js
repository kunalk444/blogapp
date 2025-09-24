const {verifyUserByToken}=require("../services/auth.js");
function checkForAuthenticationCookie(cookieName){
    return async(req,res,next)=>{
        const tokenValue=req.cookies?.[cookieName];
        if(!tokenValue)return next();
        try{
            const tokenPayload=verifyUserByToken(tokenValue);
            req.user=tokenPayload;
        }
        catch(err){}
        return next();
    }
}
module.exports={checkForAuthenticationCookie};