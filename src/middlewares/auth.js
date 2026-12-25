const jwt=require("jsonwebtoken")
const User=require("../model/user")
const userAuth=async(req,res,next)=>{
   try{
      const {token}=req.cookies;

     const decodedMessage=await jwt.verify(token,"DEV@TINDER2552");
     
     const {_id}=decodedMessage;

     const user=await User.findById(_id)
     
     if(!user){
      throw new Error("User not found")
     }

     req.user=user;

     next();

   }catch(err){
      res.status(401).send("User Authenticaion failed "+err.message)
   }
}
module.exports=userAuth