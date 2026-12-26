const express=require("express");
const authRouter=express.Router();
const bcrypt=require("bcrypt");
const {isvalidaData, isValidData}=require("../utils/validator");
const User = require("../model/user");
authRouter.post("/signup",async (req,res)=>{
    try{
    const {firstName,lastName,emailId,password}=req.body;
   isValidData(req);
   const hashPassword=await bcrypt.hash(password,10);
   const user=new User({
    firstName,
    lastName,
    emailId,
    password:hashPassword,
   })
   await user.save();
   res.send("User Added Successfully");
}catch (err) {
    res.status(400).send("Error saving the user:" + err.message);
  }
})

authRouter.post("/login",async (req,res)=>{
   try{
    //get the email and pass
    const {emailId,password}=req.body;
    //checking whether the email exist or not
    const user=await User.findOne({emailId:emailId})
    if(!user){
      throw new Error("User Not Found")
    }
    //if email exisit then validating the password
    const isPasswordValid=await user.validatePassword(password);
    if(!isPasswordValid){
      throw new Error("Invalid Credintials")
    }
    //create a JWT token
   const token=await  user.getJWT();
    //Add the token to cookie and send the repsone back to user
    res.cookie("token",token,{expires : new Date(Date.now()+8*3600000)});
    res.send("Login Successfully")

  }catch (err) {
    res.status(400).send("Error Logging the user:" + err.message);
  }

})

authRouter.post("/logout",async(req,res)=>{
  res.cookie("token",null,{expires:new Date(Date.now())});
  res.send(` Logout Successfull`);
})
module.exports=authRouter;
